"""Athlete references outside tests (ZONE-04 points 4-5, SOGLIA-STIMA-01, FC-OSS-01).

A reference is a dated value with type, method, status and provenance: an
observed maximum HR from a race, a threshold corrected by a field check, a
critical power from road efforts, an FTHR from a 30-minute test, or an
explicit provisional estimate. The list lives in the athlete record
(``training_references``), so revisions, signatures, sync and backups follow
the athlete and previous clients preserve it when editing the profile.
Entries are never removed: deletion is a recoverable status.

Estimates follow the society convention of the training guide 2.4.0 and are
computed only on request, with inputs stored next to the result:
- threshold = coefficient × (Pint − 10 W), or coefficient × Pstep without the
  seconds of the incomplete stage, rounded down to 5 W (guide 6.5);
- provisional FTHR = fraction × reference maximum HR, fraction 0.91 by default
  (guide 6.6).
"""

from copy import deepcopy
from datetime import date as Date, datetime, timezone
import math
from uuid import uuid4
from . import threshold_power

# type -> channel, zone reference key, unit
TYPES = {
    'hr_max_bpm': ('hr', 'fc_max_reference_bpm', 'bpm'),
    'fthr_bpm': ('hr', 'fthr_bpm', 'bpm'),
    'hr_lt1_bpm': ('hr', 'hr_lt1_bpm', 'bpm'),
    'hr_lt2_bpm': ('hr', 'hr_lt2_bpm', 'bpm'),
    'threshold_w': ('power', 'threshold_w', 'W'),
    'p1_w': ('power', 'p1_w', 'W'),
    'p2_w': ('power', 'p2_w', 'W'),
    'cp_w': ('power', 'cp_w', 'W'),
    'ftp_w': ('power', 'ftp_w', 'W'),
}
METHODS = (
    'dichiarato',
    'osservata',
    'lattato',
    'ventilatorio',
    'test_30min',
    'verifica_campo',
    'cp_strada',
    'stima_pint',
    'stima_pstep',
    'stima_fcmax',
)
CONTEXTS = ('laboratorio', 'test_interno', 'gara', 'allenamento', 'altro')
STATUSES = ('misurato', 'provvisorio')
SUSTAINED_HR_S = 5.0


def floor5(value):
    return math.floor(value / 5 + 1e-9) * 5


def estimate_threshold(test, coefficient, base):
    """Threshold from an aerobic test with the category coefficient (guide 6.5)."""
    a = test.get('analysis') or {}
    pstep, pint = a.get('map_w'), a.get('map_alt_w')
    if not 0 < coefficient <= 1:
        raise ValueError('Coefficiente fra 0 e 1.')
    if base == 'pint':
        if pint is None:
            raise ValueError('Pint non disponibile nel test: usare la base Pstep.')
        if pstep is not None and pint < pstep:
            raise ValueError('Pint inferiore a Pstep: verificare il test.')
        start, method = pint - 10, 'stima_pint'
    elif base == 'pstep':
        if pstep is None:
            raise ValueError('Pstep (MAP) non disponibile nel test.')
        start, method = pstep, 'stima_pstep'
    else:
        raise ValueError('Base della stima non valida.')
    value = floor5(coefficient * start)
    if value <= 0:
        raise ValueError('Stima non positiva.')
    return {
        'type': 'threshold_w',
        'value': value,
        'method': method,
        'status': 'provvisorio',
        'method_id': 'threshold.pint-coefficient/1' if base == 'pint' else 'threshold.pstep-coefficient/1',
        'inputs': {
            'test_id': test['id'],
            'test_revision': test.get('revision'),
            'test_date': test.get('date'),
            'pstep_w': pstep,
            'pint_w': pint,
            'base': 'pint-10' if base == 'pint' else 'pstep',
            'base_w': start,
            'coefficient': coefficient,
            'rounding': 'floor-5W',
        },
    }


def estimate_fthr(hr_max, fraction, source):
    if not 0.5 <= fraction <= 1:
        raise ValueError('Frazione della FC massima fra 0,5 e 1.')
    if not 40 <= hr_max <= 250:
        raise ValueError('FC massima fuori intervallo.')
    return {
        'type': 'fthr_bpm',
        'value': round(hr_max * fraction),
        'method': 'stima_fcmax',
        'status': 'provvisorio',
        'method_id': 'fthr.hrmax-fraction/1',
        'inputs': {'hr_max_bpm': hr_max, 'fraction': fraction, 'hr_max_source': source},
    }


def category_coefficient(athlete, on):
    """Category coefficient suggested by age in the test year (guide 6.5); the operator confirms it."""
    year = athlete.get('birth_year')
    if not year:
        return None
    age = int(on[:4]) - int(year)
    if age in (13, 14):
        return {'category': 'Esordienti', 'coefficient': 0.80}
    if age in (15, 16):
        return {
            'category': 'Allievi',
            'coefficient': 0.75,
            'note': '0,775 solo nel primo anno da Allievo se con 0,75 la soglia scende rispetto all’ultimo test da Esordiente con base non calata.',
        }
    return None


def sustained_max(samples, window=SUSTAINED_HR_S):
    """Highest HR held for at least ``window`` seconds: isolated spikes are ignored.

    A run is interrupted by missing values, pauses or gaps over 5 s, which are
    never treated as observations.
    """
    points = [(s['t'], s.get('hr')) for s in samples if not s.get('paused')]
    best = None
    for i, (start, first) in enumerate(points):
        if not first:
            continue
        low, j = first, i
        while j + 1 < len(points) and points[j + 1][1] and points[j + 1][0] - points[j][0] <= 5:
            j += 1
            low = min(low, points[j][1])
            if points[j][0] - start >= window:
                best = low if best is None else max(best, low)
                break
    return best


def active(athlete):
    return [r for r in athlete.get('training_references') or [] if r.get('record_status', 'active') == 'active']


def test_candidates(tests):
    """Reference values carried by aerobic tests, with their provenance."""
    from .training_zones import references

    out = []
    for t in tests:
        refs = references(t)
        interrupted = str((t.get('historical_fields') or {}).get('segnale_fc_interrotto', '')).strip() == 'si'
        source = (t.get('analysis') or {}).get('threshold_source') or ''
        calculations = {r.get('result'): r for r in (t.get('analysis') or {}).get('references') or []}
        estimated = set((t.get('analysis') or {}).get('estimated_keys') or [])
        for key, value in refs.items():
            if value is None:
                continue
            out.append(
                {
                    'key': key,
                    'value': value,
                    'date': t.get('date', ''),
                    'origin': 'test',
                    'test_id': t['id'],
                    'test_revision': t.get('revision'),
                    'status': 'provvisorio'
                    if key in estimated or (key == 'threshold_w' and source.startswith('stimata'))
                    else 'dichiarato',
                    'signal_reliable': not interrupted,
                    **(
                        {
                            'threshold_source': 'stimata_protocollo'
                            if key in calculations
                            else 'dichiarata_ftp'
                            if key == 'ftp_w'
                            else source or 'dichiarato',
                            'calculation': (calculations.get(key) or {}).get('calculation'),
                        }
                        if key in threshold_power.KEYS
                        else {}
                    ),
                }
            )
    return out


def reference_candidates(athlete):
    return [
        {
            'key': TYPES[r['type']][1],
            'value': r['value'],
            'date': r['date'],
            'origin': 'riferimento',
            'reference_id': r['id'],
            'status': r['status'],
            'method': r['method'],
            'context': r.get('context'),
            'signal_reliable': r.get('signal_reliable') is not False,
        }
        for r in active(athlete)
    ]


def current(athlete, tests):
    """Value used by the profile for each zone reference key, with provenance.

    The latest value by date wins; for the same date an explicit reference
    precedes a test value. The reference maximum HR is the highest value
    observed with a reliable signal (guide 6.6), from tests and observations.
    Threshold power is one quantity: both of its keys give the latest value by
    any method, and ``key`` in the entry tells which one it is.
    """
    candidates = test_candidates(tests) + reference_candidates(athlete)
    out = {}
    for c in candidates:
        key = c['key']
        if key in ('fc_max_test_bpm', 'fc_max_reference_bpm'):
            continue
        previous = out.get(key)
        if previous is None or (c['date'], c['origin'] == 'riferimento') > (
            previous['date'],
            previous['origin'] == 'riferimento',
        ):
            out[key] = c
    power = [out[k] for k in threshold_power.KEYS if k in out]
    for name in threshold_power.KEYS if power else ():
        out[name] = max(power, key=lambda c: (c['date'], c['origin'] == 'riferimento', c['key'] == name))
    hrmax = [
        c
        for c in candidates
        if c['key'] in ('fc_max_reference_bpm', 'fc_max_test_bpm') and c.get('signal_reliable', True)
    ]
    if hrmax:
        best = max(hrmax, key=lambda c: (c['value'], c['date']))
        out['fc_max_reference_bpm'] = {**best, 'key': 'fc_max_reference_bpm', 'rule': 'massima osservata'}
    latest_test_hr = [c for c in candidates if c['key'] == 'fc_max_test_bpm']
    if latest_test_hr:
        out['fc_max_test_bpm'] = max(latest_test_hr, key=lambda c: c['date'])
    return out


def install(app, store, require):
    from typing import Literal
    from fastapi import File, Form, UploadFile
    from pydantic import Field
    from .api import Model

    class Estimate(Model):
        kind: Literal['threshold', 'fthr']
        test_id: str | None = None
        coefficient: float | None = Field(default=None, gt=0, le=1)
        base: Literal['pint', 'pstep'] = 'pint'
        fraction: float = Field(default=0.91, ge=0.5, le=1)
        hr_max_bpm: float | None = Field(default=None, gt=0, le=250)
        hr_max_source: str = Field(default='', max_length=300)

    class Reference(Model):
        base: str
        type: Literal[tuple(TYPES)]
        date: Date
        value: float | None = Field(default=None, gt=0, le=3000)
        method: Literal[METHODS] = 'dichiarato'
        status: Literal[STATUSES] = 'misurato'
        context: Literal[CONTEXTS] | None = None
        source: Literal['manuale', 'fit', 'test'] = 'manuale'
        signal_reliable: bool | None = None
        notes: str = Field(default='', max_length=2000)
        estimate: Estimate | None = None
        fit: dict | None = None

    class Status(Model):
        base: str
        status: Literal['active', 'deleted']

    def athlete_tests(athlete):
        from .training_zones import candidates

        return candidates(store, athlete)

    def compute(athlete, e: Estimate, on):
        if e.kind == 'threshold':
            test = require(e.test_id or '', 'test')
            if test.get('athlete_id') != athlete['id']:
                raise ValueError('Il test deve appartenere all’atleta.')
            if e.coefficient is None:
                raise ValueError('Indicare il coefficiente.')
            return estimate_threshold(test, e.coefficient, e.base)
        hr_max = e.hr_max_bpm
        source = e.hr_max_source
        if hr_max is None:
            reference = current(athlete, athlete_tests(athlete)).get('fc_max_reference_bpm')
            if not reference:
                raise ValueError('Nessuna FC massima di riferimento disponibile.')
            hr_max = reference['value']
            source = f"{reference['origin']} {reference['date']}"
        return estimate_fthr(hr_max, e.fraction, source)

    def view(athlete):
        tests = athlete_tests(athlete)
        return {
            'athlete_revision': athlete['revision'],
            'references': athlete.get('training_references') or [],
            # One entry for threshold power, whatever its method.
            'current': {k: v for k, v in current(athlete, tests).items() if k != 'ftp_w'},
            'tests': [
                {
                    'id': t['id'],
                    'date': t['date'],
                    'revision': t.get('revision'),
                    'pstep_w': (t.get('analysis') or {}).get('map_w'),
                    'pint_w': (t.get('analysis') or {}).get('map_alt_w'),
                    'suggested': category_coefficient(athlete, t['date']),
                }
                for t in tests
            ],
        }

    @app.get('/api/v1/athletes/{id}/references')
    def list_references(id: str):
        return view(require(id, 'athlete'))

    @app.post('/api/v1/athletes/{id}/references/estimate')
    def preview_estimate(id: str, data: Estimate):
        athlete = require(id, 'athlete')
        return compute(athlete, data, Date.today().isoformat())

    def entry(athlete, data: Reference, previous=None):
        kind = TYPES[data.type]
        value = data.value
        extra = {}
        if data.estimate:
            computed = compute(athlete, data.estimate, data.date.isoformat())
            if computed['type'] != data.type:
                raise ValueError('La stima non corrisponde al tipo di riferimento.')
            value = computed['value']
            extra = {k: computed[k] for k in ('method', 'status', 'method_id', 'inputs')}
        if value is None:
            raise ValueError('Indicare il valore.')
        if kind[0] == 'hr' and not 40 <= value <= 250:
            raise ValueError('FC fuori intervallo (40–250 bpm).')
        if data.fit:
            extra['inputs'] = {
                k: data.fit.get(k)
                for k in ('file_sha256', 'file_name', 'window_s', 'raw_max_bpm', 'sustained_max_bpm', 'started_at')
            }
            extra['method_id'] = 'hr.sustained-max/1'
        return {
            **(previous or {'id': uuid4().hex, 'created_at': datetime.now(timezone.utc).isoformat()}),
            'type': data.type,
            'date': data.date.isoformat(),
            'value': value,
            'unit': kind[2],
            'method': data.method,
            'status': data.status,
            'context': data.context,
            'source': 'fit' if data.fit else data.source,
            'signal_reliable': data.signal_reliable,
            'notes': data.notes,
            'record_status': 'active',
            'updated_at': datetime.now(timezone.utc).isoformat(),
            **extra,
        }

    @app.post('/api/v1/athletes/{id}/references')
    def add_reference(id: str, data: Reference):
        athlete = require(id, 'athlete')
        rows = list(athlete.get('training_references') or [])
        if len(rows) >= 500:
            raise ValueError('Troppi riferimenti per l’atleta.')
        rows.append(entry(athlete, data))
        return view(store.save('athlete', {**athlete, 'training_references': rows}, id, data.base))

    @app.put('/api/v1/athletes/{id}/references/{ref}')
    def edit_reference(id: str, ref: str, data: Reference):
        athlete = require(id, 'athlete')
        rows = deepcopy(athlete.get('training_references') or [])
        index = next((i for i, r in enumerate(rows) if r['id'] == ref), None)
        if index is None:
            raise KeyError(ref)
        rows[index] = entry(athlete, data, {k: rows[index][k] for k in ('id', 'created_at')})
        return view(store.save('athlete', {**athlete, 'training_references': rows}, id, data.base))

    @app.post('/api/v1/athletes/{id}/references/{ref}/status')
    def reference_status(id: str, ref: str, data: Status):
        athlete = require(id, 'athlete')
        rows = deepcopy(athlete.get('training_references') or [])
        row = next((r for r in rows if r['id'] == ref), None)
        if row is None:
            raise KeyError(ref)
        row['record_status'] = data.status
        row['updated_at'] = datetime.now(timezone.utc).isoformat()
        return view(store.save('athlete', {**athlete, 'training_references': rows}, id, data.base))

    @app.post('/api/v1/athletes/{id}/references/fit-hr')
    def fit_hr(id: str, file: UploadFile = File(...), session_index: int | None = Form(None)):
        import hashlib
        from .fit import decode_fit

        require(id, 'athlete')
        raw = file.file.read(50_000_001)
        if len(raw) > 50_000_000:
            raise ValueError('File FIT troppo grande.')
        decoded = decode_fit(raw, session_index=session_index)
        values = [s['hr'] for s in decoded['samples'] if s.get('hr')]
        if not values:
            raise ValueError('Il file non contiene frequenza cardiaca.')
        sustained = sustained_max(decoded['samples'])
        return {
            'file_sha256': hashlib.sha256(raw).hexdigest(),
            'file_name': file.filename,
            'started_at': decoded['started_at'],
            'duration_s': decoded['duration_s'],
            'raw_max_bpm': max(values),
            'sustained_max_bpm': sustained,
            'window_s': SUSTAINED_HR_S,
            'date': decoded['started_at'][:10],
        }
