"""Training bounds from saved references; profile choices never rewrite tests."""

from copy import deepcopy
from datetime import datetime, timezone
import math
from .zones import calculate, validate
from . import threshold_power

CHANNELS = ('hr', 'power')
REFERENCE_COLUMNS = {
    'fthr_bpm': 'fthr_bpm',
    'fc_max_test_bpm': 'fc_max_test_bpm',
    'fc_max_reference_bpm': 'fc_max_riferimento_bpm',
    'threshold_w': 'soglia_w',
    'map_w': 'map_w',
    'ftp_w': 'ftp_w',
}


def positive(value):
    if isinstance(value, bool):
        return None
    try:
        value = float(str(value).replace(',', '.'))
    except (TypeError, ValueError):
        return None
    return value if math.isfinite(value) and value > 0 else None


def aerobic(test):
    from .anaerobic import is_anaerobic

    return test.get('status') != 'deleted' and test.get('test_type') != 'custom' and not is_anaerobic(test)


def references(test):
    historical = test.get('historical_fields') or {}
    values = {key: historical.get(column) for key, column in REFERENCE_COLUMNS.items()}
    values.update({k: v for k, v in test.get('settings', {}).items() if k in REFERENCE_COLUMNS})
    values.update({k: v for k, v in test.get('analysis', {}).items() if k in REFERENCE_COLUMNS})
    return {k: positive(v) for k, v in values.items()}


def bounds(scheme, reference):
    result = calculate(deepcopy(scheme), positive(reference), [], 0, 0)
    for row in result['zones']:
        if any(v is not None and not math.isfinite(v) for v in (row['lower_value'], row['upper_value'])):
            raise ValueError('Limiti delle zone fuori intervallo numerico.')
    return result


def from_references(scheme, refs):
    """Bounds from the test references, with the stored key when another method provides the value."""
    value, key = threshold_power.reference(refs, scheme['reference'])
    result = bounds(scheme, value)
    if value is not None and key != scheme['reference']:
        result['reference_key'] = key
    return result


def complete(zone, refs):
    """Saved snapshot, or its missing bounds when the test has threshold power by another method.

    Snapshots with zones are never touched; times stay unavailable here.
    """
    if zone.get('zones') or zone['scheme'].get('reference') not in threshold_power.KEYS:
        return zone
    filled = from_references(zone['scheme'], refs)
    return filled if filled['zones'] else zone


def same_scheme(a, b):
    keys = ('name', 'version', 'channel', 'reference', 'zones')
    return {k: a.get(k) for k in keys} == {k: b.get(k) for k in keys}


def for_test(test, organization=None):
    """Prefer archived zone snapshots, fill absent channels without changing input.

    Missing channels use the society scheme for the test date (ZONE-04). A
    society period chosen to apply to the past also replaces, when reading,
    the snapshot of tests without a trace; traced tests keep the zones and the
    times computed during their analysis. Nothing is written back.
    """
    from .zone_policy import effective, scheme_body

    if not aerobic(test):
        raise ValueError('Le zone aerobiche richiedono un test aerobico disponibile.')
    saved = {
        z['scheme']['channel']: deepcopy(z)
        for z in test.get('analysis', {}).get('zones', [])
        if z.get('scheme', {}).get('channel') in CHANNELS
    }
    configured = {s['channel']: s for s in test.get('settings', {}).get('zone_schemes') or []}
    refs = references(test)
    period, society = effective(organization, test.get('date') or None)
    traced = bool(test.get('trace_hash'))
    result = []
    for channel in CHANNELS:
        policy = scheme_body(society[channel])
        analysis = test.get('analysis', {})
        sources = analysis.get('zone_sources') or {}
        protocol_zones = sources.get(channel, analysis.get('zone_source')) == 'protocol'
        if channel in saved and (
            period.get('builtin') or traced or protocol_zones or same_scheme(saved[channel]['scheme'], policy)
        ):
            value = complete(saved[channel], refs)
            value['definition_source'] = 'saved_test' if value is saved[channel] else 'saved_references'
        elif channel in saved:
            value = from_references(policy, refs)
            value['definition_source'] = 'society_policy'
            value['saved_scheme'] = {k: saved[channel]['scheme'].get(k) for k in ('name', 'version', 'reference')}
        else:
            scheme = configured.get(channel) or policy
            value = from_references(scheme, refs)
            value['definition_source'] = 'saved_references'
        value['test_id'] = test.get('id')
        value['test_revision'] = test.get('revision')
        value['test_date'] = test.get('date')
        result.append(value)
    return result


def candidates(store, athlete):
    rows = [
        t
        for t in store.list('test')
        if t.get('athlete_id') == athlete['id']
        and t.get('organization_id') == athlete['organization_id']
        and aerobic(t)
    ]
    return sorted(rows, key=lambda t: t.get('date', ''), reverse=True)


def organization_of(store, athlete):
    try:
        return store.get(athlete['organization_id'])
    except KeyError:
        return None


def profile(store, athlete):
    """Profile zones. Automatic mode: current society scheme × latest reference (ZONE-04)."""
    from .athlete_references import current
    from .zone_policy import effective, scheme_body

    selection = athlete.get('training_zone_selection') or {'mode': 'latest'}
    tests = candidates(store, athlete)
    protocols = {p['id']: p for p in store.list('protocol')}
    organization = organization_of(store, athlete)
    if selection['mode'] == 'latest':
        period, schemes = effective(organization)
        values = current(athlete, tests)
        zones = []
        for channel in CHANNELS:
            scheme = scheme_body(schemes[channel])
            reference = values.get(scheme['reference'])
            zone = bounds(scheme, reference['value'] if reference else None)
            zone['definition_source'] = 'society_policy'
            zone['period_id'] = period['id']
            if reference:
                zone['reference'] = reference
                zone['reference_date'] = reference['date']
                if reference['origin'] == 'test':
                    zone.update(
                        test_id=reference['test_id'],
                        test_revision=reference['test_revision'],
                        test_date=reference['date'],
                    )
            zones.append(zone)
    else:
        zones = deepcopy(selection['zones'])
    return {
        'mode': selection['mode'],
        'selection': selection,
        'zones': zones,
        'athlete_revision': athlete['revision'],
        'available_tests': [
            {
                'id': t['id'],
                'revision': t['revision'],
                'date': t['date'],
                'protocol_id': t.get('protocol_id'),
                'protocol_name': protocols.get(t.get('protocol_id'), {}).get('name', ''),
                'protocol_version': protocols.get(t.get('protocol_id'), {}).get('version', ''),
                'available_channels': [z['scheme']['channel'] for z in for_test(t, organization) if z['zones']],
            }
            for t in tests
        ],
    }


def install(app, store, require):
    from typing import Literal
    from pydantic import Field
    from .api import Model

    class Choice(Model):
        base: str
        mode: Literal['latest', 'test', 'custom']
        test_id: str | None = None
        test_revision: str | None = None
        schemes: list[dict] = Field(default_factory=list, max_length=2)
        references: dict[str, float] = Field(default_factory=dict)

    @app.get('/api/v1/tests/{id}/zones')
    def test_zones(id: str):
        test = require(id, 'test')
        zones = for_test(test, organization_of(store, test))
        return {'zones': zones, 'test_id': id, 'test_revision': test['revision']}

    @app.get('/api/v1/athletes/{id}/training-zones')
    def athlete_zones(id: str):
        return profile(store, require(id, 'athlete'))

    @app.put('/api/v1/athletes/{id}/training-zones')
    def select_zones(id: str, data: Choice):
        athlete = require(id, 'athlete')
        choice = {
            'mode': data.mode,
            'version': 'training-zones/1',
            'updated_at': datetime.now(timezone.utc).isoformat(),
        }
        if data.mode == 'test':
            from .store import ConflictError

            test = require(data.test_id or '', 'test')
            if test.get('athlete_id') != id or test.get('organization_id') != athlete['organization_id']:
                raise ValueError('Il test deve appartenere allo stesso atleta e alla stessa società.')
            if test['revision'] != data.test_revision:
                raise ConflictError('Il test è cambiato: ricaricare prima di adottarne le zone.')
            choice.update(
                test_id=test['id'],
                test_revision=test['revision'],
                test_date=test['date'],
                zones=for_test(test, organization_of(store, test)),
            )
        elif data.mode == 'custom':
            from uuid import uuid4

            if len(data.schemes) != 2 or {s.get('channel') for s in data.schemes} != {'hr', 'power'}:
                raise ValueError('Definire uno schema FC e uno schema potenza.')
            for key, value in data.references.items():
                if (
                    key not in REFERENCE_COLUMNS
                    or positive(value) is None
                    or value > (250 if key.startswith(('fc_', 'fthr')) else 3000)
                ):
                    raise ValueError('Riferimenti delle zone personalizzate non validi.')
            zones = []
            schemes = []
            version = 'custom-' + uuid4().hex[:12]
            for original in data.schemes:
                scheme = {**deepcopy(original), 'version': version, 'source': 'profile_custom'}
                if not isinstance(scheme.get('name'), str) or not scheme['name'].strip():
                    raise ValueError('Indicare il nome di entrambi gli schemi.')
                validate(scheme)
                if scheme['reference'] not in data.references:
                    raise ValueError('Indicare il valore del riferimento per entrambi gli schemi.')
                zones.append(bounds(scheme, data.references[scheme['reference']]))
                schemes.append(scheme)
            choice.update(zones=zones, schemes=schemes, references=data.references)
        saved = store.save('athlete', {**athlete, 'training_zone_selection': choice}, id, data.base)
        return profile(store, saved)
