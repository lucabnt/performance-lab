"""Versionable zone schemes. Boundaries classify unrounded ratios exactly once."""

from decimal import Decimal
import math


# Zone reference keys per channel. Only threshold_w and ftp_w name the same quantity (threshold_power.py).
REFERENCES = {
    'hr': ('fthr_bpm', 'fc_max_test_bpm', 'fc_max_reference_bpm', 'hr_lt1_bpm', 'hr_lt2_bpm'),
    'power': ('threshold_w', 'map_w', 'ftp_w', 'p1_w', 'p2_w', 'cp_w'),
}


def preset(channel, version='1'):
    """Built-in PCRS schemes. v1: specification 0.5; v2: training guide 2.4.0, chapter 7.3."""
    if version == '1':
        bounds = [81, 90, 100, 105] if channel == 'hr' else [55, 75, 90, 105]
        zones = [
            {'name': f'Z{i + 1}', 'upper': b, 'inclusive': channel != 'hr' or i == 3} for i, b in enumerate(bounds)
        ] + [{'name': 'Z5', 'upper': None, 'inclusive': False}]
    elif version == '2':
        if channel == 'hr':
            # Guide bands: up to 80, 81-89, 90-93, 94-102, over 102 % of FTHR.
            zones = [
                {'name': 'Z1', 'upper': 81, 'inclusive': False},
                {'name': 'Z2', 'upper': 90, 'inclusive': False},
                {'name': 'Z3', 'upper': 94, 'inclusive': False},
                {'name': 'Z4', 'upper': 102, 'inclusive': True},
                {'name': 'Z5', 'upper': None, 'inclusive': False},
            ]
        else:
            # Guide bands: up to 55, 56-75, 76-90, 91-105, 106-120 % of threshold, then sprint.
            zones = [
                {'name': f'Z{i + 1}', 'upper': b, 'inclusive': True} for i, b in enumerate([55, 75, 90, 105, 120])
            ] + [{'name': 'Sprint', 'upper': None, 'inclusive': False}]
    else:
        raise ValueError('Versione dello schema predefinito non disponibile.')
    return {
        'name': 'PCRS-SOGLIA-5Z',
        'version': version,
        'channel': channel,
        'reference': 'fthr_bpm' if channel == 'hr' else 'threshold_w',
        'zones': zones,
    }


def validate(scheme):
    if scheme.get('channel') not in ('hr', 'power'):
        raise ValueError('Canale zone non valido.')
    if scheme.get('reference') not in REFERENCES[scheme['channel']]:
        raise ValueError('Riferimento non compatibile con il canale.')
    zones = scheme.get('zones', [])
    if not 2 <= len(zones) <= 100:
        raise ValueError('Definire da 2 a 100 zone.')
    last = 0
    names = set()
    for i, z in enumerate(zones):
        if not isinstance(z.get('name'), str) or not z['name'].strip() or z['name'] in names:
            raise ValueError('Nomi delle zone obbligatori e univoci.')
        names.add(z['name'])
        upper = z.get('upper')
        if i == len(zones) - 1:
            if upper is not None:
                raise ValueError('L’ultima zona deve avere limite superiore aperto.')
        elif (
            isinstance(upper, bool) or not isinstance(upper, (float, int)) or not math.isfinite(upper) or upper <= last
        ):
            raise ValueError('Limiti percentuali positivi e strettamente crescenti richiesti.')
        else:
            last = upper
        if not isinstance(z.get('inclusive'), bool):
            raise ValueError('Inclusività del confine obbligatoria.')
    return scheme


def classify(value, reference, scheme):
    if value is None or reference is None or reference <= 0 or not math.isfinite(value) or value < 0:
        return None
    ratio = Decimal(str(value)) * 100 / Decimal(str(reference))
    for i, z in enumerate(scheme['zones']):
        if (
            z['upper'] is None
            or ratio < Decimal(str(z['upper']))
            or (z['inclusive'] and ratio == Decimal(str(z['upper'])))
        ):
            return i


def calculate(scheme, reference, samples, start, end, max_gap=5.0, excluded=()):
    validate(scheme)
    if reference is None or reference <= 0:
        return {
            'scheme': scheme,
            'reference_value': None,
            'zones': [],
            'unclassified_s': end - start if samples or end > start else None,
        }
    rows = []
    lower, lower_inclusive = 0, True
    for z in scheme['zones']:
        upper = None if z['upper'] is None else reference * z['upper'] / 100
        rows.append(
            {**z, 'lower_value': lower, 'lower_inclusive': lower_inclusive, 'upper_value': upper, 'seconds': 0.0}
        )
        lower, lower_inclusive = upper, not z['inclusive']
    field = 'hr' if scheme['channel'] == 'hr' else 'power'
    from .analysis import intervals

    for value, width, _, _ in intervals(samples, field, start, end, max_gap, excluded):
        i = classify(value, reference, scheme)
        if i is not None:
            rows[i]['seconds'] += width
    unclassified = max(0, end - start - sum(z['seconds'] for z in rows))
    if not samples:
        for zone in rows:
            zone['seconds'] = None
    return {
        'scheme': scheme,
        'reference_value': reference,
        'zones': rows,
        'unclassified_s': unclassified if samples or end > start else None,
    }
