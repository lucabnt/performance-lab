"""Aerobic tests made of fixed-duration efforts (TEST-PROVE-01).

The protocol version declares its phases and how the references are derived
from the efforts, chosen from a closed list (quantity, efforts, combination,
coefficient, rounding): there is no free formula and no built-in method in
the code. Window durations always come from the protocol, never from FIT
laps; laps only suggest where an effort starts and the operator confirms.
Results are provisional estimates of the declared method, never measurements.
"""

import bisect
import hashlib
import json
import math
from datetime import date, datetime
from typing import Literal
from copy import deepcopy
from pydantic import BaseModel, ConfigDict, Field, model_validator
from .access import viewer_allowed
from .store import encoded
from . import threshold_power
from .custom_fields import FieldDefinition, protocol_metadata, attach

TEST_TYPE = 'efforts'
ENGINE = 'efforts-1'
RESULTS = {'ftp_w': ('power',), 'threshold_w': ('power',), 'fthr_bpm': ('hr', 'hr_max')}
RESULT_NAMES = {'ftp_w': 'FTP', 'threshold_w': 'Soglia', 'fthr_bpm': 'FTHR'}
REFERENCE_NAMES = {**RESULT_NAMES, 'ftp_w': 'Potenza di soglia', 'threshold_w': 'Potenza di soglia'}
QUANTITY_NAMES = {'power': 'potenza media', 'hr': 'FC media', 'hr_max': 'FC massima'}
QUANTITY_FIELDS = {'power': 'power_w', 'hr': 'hr_bpm', 'hr_max': 'hr_max_bpm'}
UNITS = {'power': 'W', 'hr': 'bpm', 'hr_max': 'bpm'}
CHANNELS = ('hr', 'power')
COVERAGE_MIN = 0.95
MAX_GAP_S = 5.0
SPREAD_WARNING = 0.05
LAP_TOLERANCE_W = 5.0


class Model(BaseModel):
    model_config = ConfigDict(extra='forbid', allow_inf_nan=False)


class Phase(Model):
    phase: Literal['warmup', 'effort', 'recovery', 'cooldown']
    duration_s: float = Field(gt=0, le=86400)
    target_w: float | None = Field(default=None, ge=0, le=3000)
    analysis_last_s: float | None = Field(default=None, gt=0, le=86400)

    @model_validator(mode='after')
    def window(self):
        if self.analysis_last_s is not None and (self.phase != 'effort' or self.analysis_last_s > self.duration_s):
            raise ValueError('La finestra di analisi vale solo per una prova e non supera la sua durata.')
        return self


class Calculation(Model):
    result: Literal['ftp_w', 'threshold_w', 'fthr_bpm']
    quantity: Literal['power', 'hr', 'hr_max']
    efforts: list[int] = Field(min_length=1, max_length=20)
    combine: Literal['mean', 'max', 'single'] = 'mean'
    coefficient: float = Field(default=1, ge=0.5, le=1.2)
    rounding: Literal['int', 'floor5', 'none'] = 'int'

    @model_validator(mode='after')
    def coherent(self):
        if self.quantity not in RESULTS[self.result]:
            allowed = ' o la '.join(QUANTITY_NAMES[q] for q in RESULTS[self.result])
            raise ValueError(
                f'{RESULT_NAMES[self.result]} richiede la {allowed}, non la {QUANTITY_NAMES[self.quantity]}.'
            )
        if len(set(self.efforts)) != len(self.efforts):
            raise ValueError('Prove ripetute nel calcolo.')
        if self.combine == 'single' and len(self.efforts) != 1:
            raise ValueError('«Una sola prova» richiede esattamente una prova.')
        return self


class Protocol(Model):
    organization_id: str
    name: str = Field(min_length=1, max_length=300)
    code: str = Field(min_length=1, max_length=100)
    version: str = Field(min_length=1, max_length=100)
    parent_id: str | None = None
    reason: str = Field(default='', max_length=3000)
    description: str = Field(default='', max_length=10000)
    method_source: str = Field(default='', max_length=1000)
    phases: list[Phase] = Field(min_length=1, max_length=100)
    calculations: list[Calculation] = Field(default_factory=list, max_length=3)
    zone_schemes: list[dict] = Field(default_factory=list, max_length=2)
    custom_fields: list[FieldDefinition] = Field(default_factory=list, max_length=50)
    custom_values: dict = Field(default_factory=dict, max_length=50)

    @model_validator(mode='after')
    def coherent(self):
        count = sum(p.phase == 'effort' for p in self.phases)
        if not count:
            raise ValueError('Il protocollo deve contenere almeno una prova.')
        if len({c.result for c in self.calculations}) != len(self.calculations):
            raise ValueError('Un risultato può essere calcolato una sola volta.')
        for c in self.calculations:
            if any(not 1 <= n <= count for n in c.efforts):
                raise ValueError(f'Il calcolo usa una prova inesistente: le prove sono {count}.')
        from .zones import validate

        if len({s.get('channel') for s in self.zone_schemes}) != len(self.zone_schemes):
            raise ValueError('Al massimo uno schema di zone per canale.')
        for s in self.zone_schemes:
            if not isinstance(s.get('name'), str) or not s['name'].strip():
                raise ValueError('Indicare il nome dello schema di zone.')
            validate(s)
        return self


def efforts_of(phases):
    """Efforts with their nominal start from the beginning of the protocol."""
    out, at = [], 0.0
    for p in phases:
        if p['phase'] == 'effort':
            out.append(
                {
                    'number': len(out) + 1,
                    'nominal_start_s': at,
                    'duration_s': p['duration_s'],
                    'analysis_s': p.get('analysis_last_s') or p['duration_s'],
                    'target_w': p.get('target_w'),
                }
            )
        at += p['duration_s']
    return out


def number_text(value):
    return f'{value:g}'.replace('.', ',')


def describe(c):
    """Readable sentence of a calculation; stored with the protocol and shown in reports."""
    efforts = c['efforts']
    listed = ' e '.join([', '.join(map(str, efforts[:-1])), str(efforts[-1])]) if len(efforts) > 1 else str(efforts[0])
    of = 'della prova ' + listed if len(efforts) == 1 else 'delle prove ' + listed
    combine = {
        'mean': 'media della ' + QUANTITY_NAMES[c['quantity']] + ' ' + of,
        'max': 'valore più alto della ' + QUANTITY_NAMES[c['quantity']] + ' ' + of,
        'single': QUANTITY_NAMES[c['quantity']] + ' ' + of,
    }[c['combine']]
    rounding = {
        'int': ', arrotondata all’intero',
        'floor5': ', arrotondata ai 5 ' + UNITS[c['quantity']] + ' inferiori',
        'none': '',
    }[c['rounding']]
    coefficient = '' if c['coefficient'] == 1 else number_text(c['coefficient']) + ' × '
    return f"{RESULT_NAMES[c['result']]} = {coefficient}{combine}{rounding}"


def round_value(value, rounding):
    if rounding == 'int':
        return float(math.floor(value + 0.5))
    if rounding == 'floor5':
        return float(math.floor(value / 5 + 1e-9) * 5)
    return value


def compute(calculation, efforts):
    """Apply one declared calculation; any missing chosen effort leaves the result absent."""
    field = QUANTITY_FIELDS[calculation['quantity']]
    chosen = [efforts[n - 1] for n in calculation['efforts']]
    values = [e.get(field) for e in chosen]
    if calculation['quantity'] == 'hr_max':
        # The maximum of a trace needs the same HR coverage as the mean.
        values = [
            None if e.get('hr_coverage') is not None and e['hr_coverage'] < COVERAGE_MIN else v
            for e, v in zip(chosen, values)
        ]
    missing = [e['number'] for e, v in zip(chosen, values) if v is None]
    entry = {
        'result': calculation['result'],
        'calculation': calculation,
        'description': describe(calculation),
        'inputs': [{'effort': e['number'], 'value': v} for e, v in zip(chosen, values)],
        'value': None,
        'unrounded': None,
        'missing_efforts': missing,
    }
    if missing:
        return entry
    base = max(values) if calculation['combine'] == 'max' else sum(values) / len(values)
    raw = calculation['coefficient'] * base
    entry.update(unrounded=raw, value=round_value(raw, calculation['rounding']))
    return entry


class Cumulative:
    """Piecewise-linear integral of a channel; gaps, pauses and invalid values add nothing."""

    def __init__(self, samples, field, max_gap=MAX_GAP_S):
        from .analysis import valid_channel

        self.times = [s['t'] for s in samples]
        self.energy, self.valid, self.rates = [0.0], [0.0], []
        for row, nxt in zip(samples, samples[1:]):
            dt = nxt['t'] - row['t']
            value = row.get(field)
            ok = valid_channel(value, field) and 0 < dt <= max_gap and not row.get('paused')
            rate = (value, 1.0) if ok else (0.0, 0.0)
            self.rates.append(rate)
            self.energy.append(self.energy[-1] + rate[0] * dt)
            self.valid.append(self.valid[-1] + rate[1] * dt)
        self.rates.append((0.0, 0.0))

    def at(self, x):
        if not self.times or x <= self.times[0]:
            return 0.0, 0.0
        i = min(bisect.bisect_right(self.times, x) - 1, len(self.times) - 1)
        dt = x - self.times[i]
        return self.energy[i] + self.rates[i][0] * dt, self.valid[i] + self.rates[i][1] * dt

    def mean(self, a, b):
        e1, v1 = self.at(a)
        e2, v2 = self.at(b)
        return ((e2 - e1) / (v2 - v1) if v2 > v1 else None), ((v2 - v1) / (b - a) if b > a else 0.0)


def laps_seconds(trace):
    out = []
    try:
        start = datetime.fromisoformat(trace['started_at'])
    except (KeyError, TypeError, ValueError):
        return out
    for lap in trace.get('laps') or []:
        try:
            out.append((datetime.fromisoformat(lap['start']) - start).total_seconds())
        except (KeyError, TypeError, ValueError):
            continue
    return sorted(set(out))


def best_starts(power, efforts, gaps, first, end):
    """Highest-power start of every effort, chosen together so that order and recoveries always fit.

    Choosing one effort at a time would give the window of a stronger later effort to
    an earlier one. An effort without a valid window is left out, never the others.
    """
    size = max(0, math.floor(end - first + 1e-9) + 1)
    later = [(0, 0.0)] * (size + 1)
    plans = []
    for e, gap in zip(reversed(efforts), reversed(gaps)):
        duration = e['duration_s']
        step = math.ceil(duration + 0.5 * gap - 1e-9)
        score, plan = [(0, 0.0)] * (size + 1), [None] * (size + 1)
        for k in range(size, -1, -1):
            # Leaving this effort out, or starting it after k; on a tie the earlier effort is the one placed.
            score[k] = later[k]
            if k < size and plan[k + 1] and score[k + 1] >= score[k]:
                score[k], plan[k] = score[k + 1], plan[k + 1]
            x = first + k
            if k == size or x + duration > end + 1e-9:
                continue
            mean, coverage = power.mean(x, x + duration)
            if mean is None or coverage < COVERAGE_MIN:
                continue
            count, total = later[min(k + step, size)]
            here = (count + 1, round(total + mean, 6))
            if here >= score[k]:
                score[k], plan[k] = here, (k, mean)
        plans.append((plan, step))
        later = score
    out, k = [], 0
    for plan, step in reversed(plans):
        found = plan[k]
        out.append((found[1], first + found[0]) if found else None)
        if found:
            k = min(found[0] + step, size)
    return out


def suggest(trace, spec):
    """Proposed start of every effort; the operator confirms or moves each window."""
    samples = trace['samples']
    if len(samples) < 2:
        raise ValueError('Tracciato senza campioni sufficienti.')
    power = Cumulative(samples, 'power')
    first, end = samples[0]['t'], samples[-1]['t']
    laps = laps_seconds(trace)
    efforts = efforts_of(spec['phases'])
    gaps = [b['nominal_start_s'] - a['nominal_start_s'] - a['duration_s'] for a, b in zip(efforts, efforts[1:])] + [0]
    starts = best_starts(power, efforts, gaps, first, end)
    cursor = first
    out = []
    for i, (e, best) in enumerate(zip(efforts, starts)):
        if not best:
            out.append({'number': e['number'], 'start_s': None, 'source': 'none', 'mean_w': None})
            continue
        duration, rest = e['duration_s'], 0.5 * gaps[i]
        following = next((s[1] for s in starts[i + 1 :] if s), None)
        limit = end if following is None else following - rest
        chosen, source = best, 'best'
        near = []
        for lap in laps:
            if cursor <= lap and lap + duration <= limit + 1e-9:
                mean, coverage = power.mean(lap, lap + duration)
                if mean is not None and coverage >= COVERAGE_MIN and mean >= best[0] - LAP_TOLERANCE_W:
                    near.append((mean, lap))
        if near:
            chosen, source = max(near, key=lambda c: (c[0], -c[1])), 'lap'
        out.append({'number': e['number'], 'start_s': chosen[1], 'source': source, 'mean_w': chosen[0]})
        cursor = chosen[1] + duration + rest
    return {'efforts': out, 'laps_s': laps}


def measure(samples, spec, windows):
    from .athlete_references import sustained_max

    efforts = efforts_of(spec['phases'])
    if len(windows) != len(efforts):
        raise ValueError(f'Indicare l’inizio di tutte le {len(efforts)} prove.')
    end = samples[-1]['t']
    cumulative = {f: Cumulative(samples, f) for f in ('power', 'hr', 'cadence')}
    out, previous = [], None
    for e, start in zip(efforts, windows):
        if start is None or not math.isfinite(start):
            raise ValueError(f'Inizio della prova {e["number"]} mancante.')
        stop = start + e['duration_s']
        if start < samples[0]['t'] or stop > end + 1e-9:
            raise ValueError(f'La prova {e["number"]} esce dal tracciato.')
        if previous is not None and start < previous - 1e-9:
            raise ValueError(f'La prova {e["number"]} si sovrappone alla precedente.')
        previous = stop
        a = stop - e['analysis_s']
        p, p_cov = cumulative['power'].mean(a, stop)
        h, h_cov = cumulative['hr'].mean(a, stop)
        c, _ = cumulative['cadence'].mean(a, stop)
        recorded = [s for s in samples if start <= s['t'] <= stop]
        # Highest recorded sample, as in the anaerobic tests; missing values stay absent.
        cadences = [s['cadence'] for s in recorded if s.get('cadence') is not None and not s.get('paused')]
        out.append(
            {
                'number': e['number'],
                'start_s': start,
                'end_s': stop,
                'analysis_start_s': a,
                'duration_s': e['duration_s'],
                'power_coverage': p_cov,
                'hr_coverage': h_cov,
                'power_w': p if p_cov >= COVERAGE_MIN else None,
                'hr_bpm': h if h_cov >= COVERAGE_MIN else None,
                'observed_power_w': p,
                'observed_hr_bpm': h,
                'cadence_rpm': c,
                'cadence_max_rpm': max(cadences) if cadences else None,
                'hr_max_bpm': sustained_max(recorded),
            }
        )
    return out


def manual_efforts(spec, rows):
    efforts = efforts_of(spec['phases'])
    if len(rows) != len(efforts):
        raise ValueError(f'Inserire i risultati delle {len(efforts)} prove.')
    out = []
    for e, r in zip(efforts, rows):
        out.append(
            {
                'number': e['number'],
                'duration_s': e['duration_s'],
                'power_w': r.power_w,
                'hr_bpm': r.hr_bpm,
                'hr_max_bpm': r.hr_max_bpm,
                'power_coverage': None,
                'hr_coverage': None,
            }
        )
    if all(r['power_w'] is None and r['hr_bpm'] is None and r['hr_max_bpm'] is None for r in out):
        raise ValueError('Inserire almeno un risultato.')
    return out


def zone_schemes(spec, organization, on):
    """Per channel: the protocol scheme when the protocol defines one, otherwise the society scheme.

    Protocol schemes apply only to the tests of that protocol: they never change
    the society schemes or the zones of the athlete profile.
    """
    from .zone_policy import effective, scheme_body

    own = {s['channel']: s for s in spec.get('zone_schemes') or []}
    society = None
    out, origins = [], {}
    for channel in CHANNELS:
        if channel in own:
            out.append(deepcopy(own[channel]))
            origins[channel] = 'protocol'
        else:
            if society is None:
                _, society = effective(organization, on)
            out.append(scheme_body(society[channel]))
            origins[channel] = 'society'
    return out, origins


def zone_times(scheme, reference, samples, efforts):
    """Zones with the time spent in the efforts; warm-up, recoveries and cool-down stay separate."""
    from .zones import calculate

    def window(start, stop):
        return calculate(deepcopy(scheme), reference, samples, start, stop)

    if not samples:
        return window(0, 0)
    first, last = samples[0]['t'], samples[-1]['t']
    inside = [window(e['start_s'], e['end_s']) for e in efforts]
    outside = {
        'warmup': [window(first, efforts[0]['start_s'])],
        'recovery': [window(a['end_s'], b['start_s']) for a, b in zip(efforts, efforts[1:])],
        'cooldown': [window(efforts[-1]['end_s'], last)],
    }
    result = inside[0]
    for i, zone in enumerate(result['zones']):
        zone['seconds'] = sum(w['zones'][i]['seconds'] for w in inside)
        zone['phase_seconds'] = {k: sum(w['zones'][i]['seconds'] for w in ws) for k, ws in outside.items()}
    result['unclassified_s'] = sum(w['unclassified_s'] or 0 for w in inside)
    result['phase_unclassified_s'] = {k: sum(w['unclassified_s'] or 0 for w in ws) for k, ws in outside.items()}
    # Tests saved before this key count the whole session in ``seconds``.
    result['time_scope'] = 'efforts'
    return result


def analyze(spec, efforts, settings, samples, organization, on, source, declared=None):
    references = [compute(c, efforts) for c in spec.get('calculations', [])]
    a = {
        'engine': ENGINE,
        'source': source,
        'efforts': efforts,
        'references': references,
        'estimated_keys': [r['result'] for r in references if r['value'] is not None],
        'map_w': None,
        'map_alt_w': None,
        'map_wkg': None,
        'ftp_w': None,
        'threshold_w': None,
        'fthr_bpm': None,
        'threshold_source': None,
        'steps': [],
        'recovery': [],
        'power_coverage': None,
        'duration_s': sum(e['duration_s'] for e in efforts),
        'method': 'Test aerobico a prove: medie sulle finestre delle prove e riferimenti calcolati come dichiarato nella versione del protocollo. '
        + ' '.join(r['description'] + '.' for r in references),
        'warnings': [
            'Riferimenti stimati con il calcolo dichiarato nel protocollo: sono stime provvisorie, non misure.'
        ],
    }
    for r in references:
        a[r['result']] = r['value']
        if r['missing_efforts']:
            a['warnings'].append(
                f"{RESULT_NAMES[r['result']]} non calcolata: mancano valori validi per le prove "
                + ', '.join(map(str, r['missing_efforts']))
                + '.'
            )
    if declared:
        # A stated value keeps its origin; the protocol calculation stays visible among the references.
        a['declared_references'] = declared
        for key, d in declared.items():
            a[key] = d['value']
            estimated = [k for k in a['estimated_keys'] if k != key]
            a['estimated_keys'] = estimated + ([key] if d.get('fraction') else [])
            a['warnings'].append(describe_declared(d))
    if a['threshold_w'] is not None:
        a['threshold_source'] = 'stimata_protocollo'
    weight = settings.get('weight_kg')
    for key in ('ftp', 'threshold'):
        a[key + '_wkg'] = a[key + '_w'] / weight if weight and a[key + '_w'] is not None else None
    maxima = [e['hr_max_bpm'] for e in efforts if e.get('hr_max_bpm') is not None]
    a['fc_max_test_bpm'] = max(maxima) if maxima else None
    powers = [e['power_w'] for e in efforts if e.get('power_w') is not None]
    if len(powers) >= 2 and max(powers) > 0 and (max(powers) - min(powers)) / max(powers) > SPREAD_WARNING:
        a['warnings'].append(
            'Le potenze medie delle prove differiscono di oltre il 5 %: verificare esecuzione e finestre.'
        )
    for e in efforts:
        for channel, name in (('power', 'potenza'), ('hr', 'FC')):
            coverage = e.get(channel + '_coverage')
            if coverage is not None and coverage < COVERAGE_MIN:
                a['warnings'].append(
                    f"Prova {e['number']}: copertura {name} {coverage * 100:.1f} % sotto il 95 %, esclusa dal calcolo."
                )
    if source == 'manual':
        a['warnings'].append('Valori dichiarati: medie inserite manualmente, finestre non verificabili sul tracciato.')
    schemes, origins = zone_schemes(spec, organization, on)
    a['zones'] = []
    for s in schemes:
        value, key = threshold_power.reference(a, s['reference'])
        zone = zone_times(s, value, samples, efforts)
        if value is not None and key != s['reference']:
            zone['reference_key'] = key
        a['zones'].append(zone)
    a['zone_sources'] = origins
    a['zone_source'] = origins['hr'] if origins['hr'] == origins['power'] else 'mixed'
    calculated = {r['result'] for r in references} | set(declared or {})
    if calculated & set(threshold_power.KEYS):
        # One quantity, two methods: either one is a valid threshold reference for the zones.
        calculated |= set(threshold_power.KEYS)
    for s in schemes:
        if s['reference'] not in calculated:
            name = REFERENCE_NAMES.get(s['reference'], s['reference'])
            a['warnings'].append(
                f"Zone {'FC' if s['channel'] == 'hr' else 'watt'} non calcolate: lo schema "
                f"{'del protocollo' if origins[s['channel']] == 'protocol' else 'della società'} usa il riferimento "
                f'{name}, che questo protocollo non calcola.'
            )
    return a


def signature(test):
    a = test['analysis']
    return (
        'efforts:'
        + hashlib.sha256(
            encoded(
                {
                    'spec': a['protocol_snapshot']['spec'],
                    'source': a['source'],
                    'engine': a['engine'],
                    'schema': a.get('custom_fields', []),
                    'conditions': test.get('settings', {}).get('conditions', {}),
                }
            ).encode()
        ).hexdigest()
    )


def is_efforts(record):
    return record.get('test_type') == TEST_TYPE


class Settings(Model):
    weight_kg: float | None = Field(default=None, gt=0, le=400)
    weight_source: Literal['misurato', 'arrotondato', 'dichiarato', 'derivato', 'stimato'] = 'dichiarato'
    windows: list[float | None] = Field(default_factory=list, max_length=20)
    conditions: dict[str, str] = Field(default_factory=dict, max_length=30)
    custom_values: dict = Field(default_factory=dict, max_length=50)
    extra_fields: list[FieldDefinition] = Field(default_factory=list, max_length=50)


class ManualEffort(Model):
    power_w: float | None = Field(default=None, ge=0, le=3000)
    hr_bpm: float | None = Field(default=None, gt=0, le=250)
    hr_max_bpm: float | None = Field(default=None, gt=0, le=250)


class TestInput(Model):
    athlete_id: str
    protocol_id: str
    date: date
    trace_hash: str | None = None
    settings: Settings = Field(default_factory=Settings)
    manual: list[ManualEffort] = Field(default_factory=list, max_length=20)
    notes: str = Field(default='', max_length=10000)
    revision: str | None = None
    reason: str = Field(default='', max_length=3000)

    @model_validator(mode='after')
    def source(self):
        if self.trace_hash and self.manual:
            raise ValueError('Con un tracciato le medie sono calcolate da Fuorigiri: non inserirle a mano.')
        if not self.trace_hash and not self.manual:
            raise ValueError('Caricare un tracciato oppure inserire i risultati delle prove.')
        return self


class SuggestInput(Model):
    protocol_id: str
    trace_hash: str


def assemble(
    store,
    athlete,
    protocol,
    *,
    on,
    settings,
    efforts,
    notes='',
    samples=(),
    objects=(),
    trace_hash=None,
    reason='',
    declared=None,
    entry_source=None,
):
    """Test record from measured or declared efforts, shared by the editor and the CSV import."""
    spec = protocol['efforts_spec']
    samples = list(samples)
    try:
        organization = store.get(athlete['organization_id'])
    except KeyError:
        organization = None
    source = 'computed' if trace_hash else 'manual'
    analysis = analyze(spec, efforts, settings, samples, organization, on, source, declared)
    analysis['protocol_snapshot'] = {
        'id': protocol['id'],
        'version': protocol['version'],
        'spec': spec,
        'hash': hashlib.sha256(encoded(spec).encode()).hexdigest(),
    }
    analysis = attach(analysis, protocol, settings)
    return {
        'organization_id': athlete['organization_id'],
        'athlete_id': athlete['id'],
        'athlete_snapshot': athlete,
        'protocol_id': protocol['id'],
        'test_type': TEST_TYPE,
        'date': on,
        'historical': not trace_hash,
        'entry_source': entry_source or ('trace' if trace_hash else 'manuale'),
        'trace_hash': trace_hash,
        'samples': samples,
        'settings': settings,
        'analysis': analysis,
        'notes': notes,
        'reason': reason,
        'objects': list(objects),
        'group_ids': [],
    }


def describe_declared(d):
    """Origin of an FTHR stated by an imported file."""
    text = f'FTHR dichiarata nel file: {number_text(d["value"])} bpm'
    if d.get('fraction') and d.get('hr_max_bpm'):
        text += f', {number_text(d["fraction"])} × FC massima di riferimento {number_text(d["hr_max_bpm"])} bpm'
    if d.get('hr_max_source'):
        text += f' ({d["hr_max_source"]})'
    return text + '.'


# Details of a declared effort that the editor does not show and must not lose.
EFFORT_DETAILS = ('cadence_rpm', 'cadence_max_rpm', 'hr_interrupted', 'notes')


def install_api(app, store):
    def require(id, kind):
        record = store.get(id)
        if record['kind'] != kind or record.get('status') == 'deleted':
            raise ValueError('Riferimento non disponibile.')
        return record

    @app.post('/api/v1/efforts/protocols')
    def protocol(data: Protocol):
        require(data.organization_id, 'organization')
        code = data.code.strip()
        siblings = [
            p
            for p in store.list('protocol')
            if p.get('organization_id') == data.organization_id
            and p['family'] == code
            # A code met only in historical aerobic imports has no definition to continue from.
            and (is_efforts(p) or not p.get('historical'))
        ]
        if any(p['version'] == data.version for p in siblings):
            raise ValueError('Codice e versione del protocollo già presenti.')
        if siblings and not data.parent_id:
            raise ValueError('Selezionare la versione precedente.')
        if data.parent_id:
            parent = require(data.parent_id, 'protocol')
            if parent.get('organization_id') != data.organization_id or not is_efforts(parent):
                raise ValueError('Versione precedente non valida.')
            if not data.reason.strip():
                raise ValueError('Motivare la nuova versione.')
        d = data.model_dump()
        phases = d['phases']
        spec = {
            'phases': phases,
            'efforts': efforts_of(phases),
            'calculations': d['calculations'],
            'descriptions': [describe(c) for c in d['calculations']],
            'zone_schemes': d['zone_schemes'],
            'method_source': d['method_source'],
            'coverage_min': COVERAGE_MIN,
            'max_gap_s': MAX_GAP_S,
        }
        points, at = [], 0.0
        if all(p['target_w'] is not None for p in phases):
            for p in phases:
                points.extend([[at, p['target_w']], [at + p['duration_s'], p['target_w']]])
                at += p['duration_s']
        return store.save(
            'protocol',
            {
                **protocol_metadata(d),
                'organization_id': data.organization_id,
                'name': data.name,
                'family': code,
                'test_type': TEST_TYPE,
                'version': data.version,
                'parent_id': data.parent_id,
                'reason': data.reason,
                'description': data.description,
                'status': 'active',
                'efforts_spec': spec,
                'definition': {
                    'points': points,
                    'segments': [],
                    'duration_s': sum(p['duration_s'] for p in phases),
                    'description': data.name,
                },
                'objects': [],
            },
        )

    @app.post('/api/v1/efforts/suggest')
    @viewer_allowed
    def suggest_windows(data: SuggestInput):
        p = require(data.protocol_id, 'protocol')
        if not is_efforts(p):
            raise ValueError('Selezionare un protocollo a prove.')
        return suggest(json.loads(store.read_object(data.trace_hash)), p['efforts_spec'])

    def prepare(data, editing=False, old=None):
        athlete = require(data.athlete_id, 'athlete')
        p = require(data.protocol_id, 'protocol')
        if not is_efforts(p):
            raise ValueError('Selezionare un protocollo aerobico a prove.')
        if p.get('organization_id') != athlete['organization_id']:
            raise ValueError('Atleta e protocollo appartengono a società diverse.')
        if not editing and (p.get('status', 'active') != 'active' or athlete.get('status', 'active') != 'active'):
            raise ValueError('Ripristinare atleta e protocollo.')
        spec = p['efforts_spec']
        settings = data.settings.model_dump()
        samples, objects = [], []
        stored = (old or {}).get('analysis', {})
        if data.trace_hash:
            trace = json.loads(store.read_object(data.trace_hash))
            samples = trace['samples']
            if len(samples) < 2:
                raise ValueError('Tracciato senza campioni sufficienti.')
            objects = [data.trace_hash] + ([trace['original_hash']] if trace.get('original_hash') else [])
            efforts = measure(samples, spec, settings['windows'])
            settings['offset_s'] = efforts[0]['start_s']
            settings['end_s'] = efforts[-1]['end_s']
            settings['effort_windows'] = [{'start_s': e['start_s'], 'end_s': e['end_s']} for e in efforts]
        else:
            settings['windows'] = []
            efforts = manual_efforts(spec, data.manual)
            if old and not old.get('trace_hash'):
                for e, before in zip(efforts, stored['efforts']):
                    e.update({k: before[k] for k in EFFORT_DETAILS if before.get(k) is not None})
        return assemble(
            store,
            athlete,
            p,
            on=data.date.isoformat(),
            settings=settings,
            efforts=efforts,
            notes=data.notes,
            samples=samples,
            objects=objects,
            trace_hash=data.trace_hash,
            reason=data.reason,
            declared=stored.get('declared_references'),
        )

    @app.post('/api/v1/efforts/preview')
    @viewer_allowed
    def preview(data: TestInput):
        # The stored test being corrected provides the declared values the form does not carry.
        old = None
        if data.revision:
            old = next(
                (t for t in store.list('test') if t['revision'] == data.revision and is_efforts(t)),
                None,
            )
        return prepare(data, bool(data.revision), old)['analysis']

    @app.post('/api/v1/efforts/tests')
    def save(data: TestInput):
        return store.save('test', prepare(data))

    @app.put('/api/v1/efforts/tests/{id}')
    def revise(id: str, data: TestInput):
        old = require(id, 'test')
        if not is_efforts(old):
            raise ValueError('Revisione disponibile solo per i test a prove.')
        if not data.reason.strip():
            raise ValueError('Motivare la correzione.')
        if data.athlete_id != old['athlete_id'] or data.protocol_id != old['protocol_id']:
            raise ValueError('Non cambiare atleta o protocollo durante una revisione.')
        payload = prepare(data, True, old)
        # Identity and original columns of an imported test survive a correction.
        payload.update({k: old[k] for k in ('external_id', 'import_hash', 'historical_fields') if k in old})
        if old.get('entry_source') == 'csv' and not data.trace_hash:
            payload['entry_source'] = 'csv'
        return store.save('test', payload, id=id, base=data.revision)
