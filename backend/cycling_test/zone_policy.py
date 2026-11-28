"""Society zone schemes (ZONE-04).

The society chooses the default HR and power schemes. Every choice is a
period appended to the organization record (field ``zone_policy``), never a
rewrite: a period applies either to every test date ("also to the past") or
from a given date. The latest applicable period wins. Without any choice the
built-in periods apply: PCRS v1 for earlier tests, PCRS v2 (training guide
2.4.0) from 25 November 2026, without touching earlier tests.

Saved test snapshots are never rewritten. A period that applies to the past
is used when reading tests without a trace (historical or manual), whose
zones have no time-in-zone; traced tests keep the zones and times computed
during their analysis. The organization record is extended with optional
fields that previous clients preserve when they edit the society.
"""

from copy import deepcopy
from datetime import date as Date, datetime, timezone
from uuid import uuid4

from .zones import preset, validate

GUIDE_V2_DATE = '2026-11-25'
FTHR_OF_HRMAX = 0.91


def _hrmax_v2():
    """PCRS v2 HR bands expressed on maximum HR through FTHR = 0.91 × HRmax (guide 6.6)."""
    scheme = preset('hr', '2')
    for z in scheme['zones']:
        if z['upper'] is not None:
            z['upper'] = round(z['upper'] * FTHR_OF_HRMAX, 1)
    return {**scheme, 'name': 'PCRS-FCMAX-5Z', 'reference': 'fc_max_reference_bpm'}


def builtin_library():
    out = []
    for version, label in (('1', 'specifica 0.5'), ('2', 'guida all’allenamento 2.4.0')):
        for channel in ('hr', 'power'):
            out.append(
                {**preset(channel, version), 'id': f'pcrs-v{version}-{channel}', 'builtin': True, 'origin': label}
            )
    out.append(
        {
            **_hrmax_v2(),
            'id': 'pcrs-fcmax-v2-hr',
            'builtin': True,
            'origin': 'guida 2.4.0, fasce FC riportate sulla FC massima con FTHR provvisoria = 0,91 × FC massima',
        }
    )
    return out


BUILTIN_PERIODS = [
    {'id': 'builtin-v1', 'hr': 'pcrs-v1-hr', 'power': 'pcrs-v1-power', 'from_date': None, 'builtin': True},
    {'id': 'builtin-v2', 'hr': 'pcrs-v2-hr', 'power': 'pcrs-v2-power', 'from_date': GUIDE_V2_DATE, 'builtin': True},
]


def library(organization):
    custom = (organization or {}).get('zone_library') or []
    return builtin_library() + [deepcopy(s) for s in custom]


def periods(organization):
    return BUILTIN_PERIODS + list((organization or {}).get('zone_policy') or [])


def effective(organization, on=None):
    """Period and HR/power schemes applying to a test date (None = today)."""
    on = on or Date.today().isoformat()
    chosen = None
    for period in periods(organization):
        if period.get('from_date') is None or period['from_date'] <= on:
            chosen = period
    schemes = {s['id']: s for s in library(organization)}
    return chosen, {channel: deepcopy(schemes[chosen[channel]]) for channel in ('hr', 'power')}


def scheme_body(scheme):
    """Scheme as stored in tests and profiles, without library metadata."""
    return {k: deepcopy(v) for k, v in scheme.items() if k in ('name', 'version', 'channel', 'reference', 'zones')}


def organization_of(store, record):
    org = record.get('organization_id')
    if not org:
        return None
    try:
        return store.get(org)
    except KeyError:
        return None


def install(app, store, require):
    from typing import Literal
    from pydantic import Field
    from .api import Model

    class Scheme(Model):
        base: str
        name: str = Field(min_length=1, max_length=100)
        channel: Literal['hr', 'power']
        reference: str
        zones: list[dict] = Field(min_length=2, max_length=100)
        notes: str = Field(default='', max_length=1000)

    class Period(Model):
        base: str
        hr: str = Field(min_length=1, max_length=100)
        power: str = Field(min_length=1, max_length=100)
        apply_to_past: bool
        from_date: Date | None = None
        notes: str = Field(default='', max_length=1000)

    def view(org):
        period, schemes = effective(org)
        return {
            'organization_revision': org['revision'],
            'library': library(org),
            'periods': periods(org),
            'current': {'period': period, 'schemes': schemes},
            'guide_v2_date': GUIDE_V2_DATE,
        }

    @app.get('/api/v1/organizations/{id}/zone-policy')
    def zone_policy(id: str):
        return view(require(id, 'organization'))

    @app.get('/api/v1/zones/presets')
    def presets(organization_id: str = '', on: str = ''):
        """Schemes proposed for a new test: the society default for the test date."""
        org = require(organization_id, 'organization') if organization_id else None
        _, schemes = effective(org, on or None)
        return [scheme_body(schemes['hr']), scheme_body(schemes['power'])]

    @app.post('/api/v1/organizations/{id}/zone-schemes')
    def add_scheme(id: str, data: Scheme):
        org = require(id, 'organization')
        existing = org.get('zone_library') or []
        if len(existing) >= 100:
            raise ValueError('Troppi schemi personalizzati.')
        if any(s['name'] == data.name.strip() and s['channel'] == data.channel for s in library(org)):
            raise ValueError('Esiste già uno schema con questo nome per il canale.')
        scheme = {
            'id': 'custom-' + uuid4().hex[:12],
            'name': data.name.strip(),
            'version': '1',
            'channel': data.channel,
            'reference': data.reference,
            'zones': data.zones,
            'notes': data.notes,
            'builtin': False,
            'origin': 'definito dalla società',
            'created_at': datetime.now(timezone.utc).isoformat(),
        }
        validate(scheme)
        saved = store.save('organization', {**org, 'zone_library': existing + [scheme]}, id, data.base)
        return view(saved)

    @app.post('/api/v1/organizations/{id}/zone-policy')
    def add_period(id: str, data: Period):
        org = require(id, 'organization')
        schemes = {s['id']: s for s in library(org)}
        for channel in ('hr', 'power'):
            scheme = schemes.get(getattr(data, channel))
            if not scheme or scheme['channel'] != channel:
                raise ValueError('Scegliere uno schema FC e uno schema potenza esistenti.')
        if not data.apply_to_past and data.from_date is None:
            raise ValueError('Indicare la data da cui applicare lo schema.')
        period = {
            'id': uuid4().hex,
            'hr': data.hr,
            'power': data.power,
            'from_date': None if data.apply_to_past else data.from_date.isoformat(),
            'notes': data.notes,
            'builtin': False,
            'saved_at': datetime.now(timezone.utc).isoformat(),
        }
        saved = store.save(
            'organization', {**org, 'zone_policy': list(org.get('zone_policy') or []) + [period]}, id, data.base
        )
        return view(saved)
