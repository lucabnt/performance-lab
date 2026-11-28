"""Field-level comparison for CSV corrections of existing records (STORICO-CORR-01).

A corrected CSV never deletes records and never rewrites revisions: every
changed record receives a new revision whose base is the revision read during
the preview. Columns missing from the file are left untouched; a column that
is present but empty clears the previous value and is shown as such.
"""

import math

# Historical columns renamed by CSV-LINGUA-01, read under their current name.
RENAMED = {'map_w': 'pstep_w', 'map_alt_w': 'pint_w'}
DEFAULT_REASON = 'Correzione da CSV aggiornato'


def current_fields(fields):
    out = dict(fields or {})
    for old, new in RENAMED.items():
        if old in out:
            value = out.pop(old)
            out.setdefault(new, value)
    return out


def _text(value):
    if value is None:
        return ''
    if isinstance(value, float) and value.is_integer():
        return str(int(value))
    return str(value).strip()


def same(a, b):
    a, b = _text(a), _text(b)
    if a == b:
        return True
    try:
        x, y = float(a.replace(',', '.')), float(b.replace(',', '.'))
    except ValueError:
        return False
    return math.isfinite(x) and math.isfinite(y) and x == y


def diff(previous, row, ignore=()):
    """Columns of the incoming row whose value differs from the stored one."""
    return [
        {'column': c, 'previous': _text(previous.get(c)), 'incoming': _text(row.get(c))}
        for c in row
        if c not in ignore and not same(previous.get(c), row.get(c))
    ]


def superseded_zone_adoptions(store, org, test_ids):
    """Athletes whose profile zones were adopted from a test that will change."""
    out = []
    for athlete in store.list('athlete'):
        if athlete.get('organization_id') != org:
            continue
        selection = athlete.get('training_zone_selection') or {}
        source = selection.get('test_id') or (selection.get('source') or {}).get('test_id')
        if selection.get('mode') == 'test' and source in test_ids:
            out.append(
                {
                    'athlete_id': athlete['id'],
                    'athlete_external_id': athlete.get('external_id', athlete['id']),
                    'athlete_name': (athlete.get('surname', '') + ' ' + athlete.get('name', '')).strip(),
                    'test_id': source,
                }
            )
    return out
