"""CSV profile for protocol definitions (CSV-LINGUA-01, STORICO-CORR-01).

A row describes the protocol code used by historical tests. Aerobic codes get
or update the historical protocol record that test imports link to; the ramp
parameters are stored as declared and never generate steps that the file does
not describe (an open-ended ramp has no programmed end). Anaerobic codes only
update the descriptive fields of a historical protocol already created by the
test import, because their load specification belongs to the test family.
"""

from uuid import uuid5, NAMESPACE_URL

from .csv_update import DEFAULT_REASON, diff

COLUMNS = ['protocollo_id', 'tipo', 'ergometro', 'partenza_w', 'incremento_w', 'gradino_s', 'descrizione', 'note']
TYPES = ('aerobico', 'anaerobico')
# Tests made of efforts: phases and calculations are defined in Protocols, never by this file.
EFFORT_TYPES = ('ftp', 'prove')


def ramp_of(row):
    from .csv_import import number

    start, increment, step = (number(row.get(k)) for k in ('partenza_w', 'incremento_w', 'gradino_s'))
    if increment is None and step is None:
        if start is not None:
            raise ValueError('partenza_w richiede anche incremento_w e gradino_s.')
        return None
    if increment is None or step is None:
        raise ValueError('incremento_w e gradino_s vanno indicati insieme.')
    if not 0 < increment <= 500 or not 0 < step <= 3600 or (start is not None and not 0 <= start <= 3000):
        raise ValueError('Parametri della rampa fuori intervallo.')
    return {'start_w': start, 'increment_w': increment, 'step_s': step, 'open_ended': True}


def stored_fields(protocol):
    ramp = protocol.get('ramp') or {}
    anaerobic = bool(protocol.get('historical_code'))
    return {
        'tipo': protocol.get('protocol_type') or ('anaerobico' if anaerobic else 'aerobico'),
        'ergometro': protocol.get('ergometer', ''),
        'partenza_w': ramp.get('start_w'),
        'incremento_w': ramp.get('increment_w'),
        'gradino_s': ramp.get('step_s'),
        'descrizione': protocol.get('description', ''),
        'note': protocol.get('protocol_notes', ''),
    }


def plan_protocols(store, org, raw, mode='create'):
    import hashlib
    from .csv_import import read

    rows = read(raw)
    if len(rows) > 1000:
        raise ValueError('Troppe righe nel lotto.')
    digest = hashlib.sha256(raw).hexdigest()
    protocols = [p for p in store.list('protocol') if p.get('organization_id') == org]
    entries, errors, notices, updates, bases = [], [], [], [], {}
    skipped = 0
    seen = set()
    for i, r in enumerate(rows, 2):
        try:
            code = r.get('protocollo_id', '').strip()
            kind = r.get('tipo', '').strip().lower()
            if not code:
                raise ValueError('protocollo_id obbligatorio.')
            if code in seen:
                raise ValueError('Codice protocollo ripetuto nel file.')
            seen.add(code)
            if kind in EFFORT_TYPES:
                defined = any(p.get('test_type') == 'efforts' and p.get('family') == code for p in protocols)
                notices.append(
                    {
                        'row': i,
                        'message': f'{code}: protocollo a prove già definito nella sezione Protocolli, da versionare lì.'
                        if defined
                        else f'{code}: protocollo a prove non importato; crearlo nella sezione Protocolli (Aerobico a prove), con le sue fasi e i suoi calcoli.',
                    }
                )
                skipped += 1
                continue
            if kind not in TYPES:
                raise ValueError('tipo deve essere aerobico, anaerobico, ftp oppure prove.')
            ramp = ramp_of(r)
            if kind == 'anaerobico':
                if ramp:
                    raise ValueError('Un protocollo anaerobico non ha parametri di rampa.')
                old = next((p for p in protocols if p.get('historical_code') == code), None)
            else:
                old = next((p for p in protocols if p.get('historical') and p.get('family') == code), None)
                other = next((p for p in protocols if not p.get('historical') and p.get('family') == code), None)
                if not old and other:
                    notices.append(
                        {
                            'row': i,
                            'message': f'{code}: protocollo già definito nella sezione Protocolli, da versionare lì.',
                        }
                    )
                    skipped += 1
                    continue
            fields = {
                'protocol_type': kind,
                'ergometer': r.get('ergometro', '').strip(),
                'description': r.get('descrizione', '').strip(),
                'protocol_notes': r.get('note', '').strip(),
                'csv_fields': r,
            }
            if old:
                if mode == 'create':
                    skipped += 1
                    continue
                changes = diff(stored_fields(old), r, ignore=('protocollo_id',))
                if not changes:
                    skipped += 1
                    continue
                merged = {
                    **old,
                    **{
                        k: v
                        for k, v in fields.items()
                        if k in ('protocol_type', 'ergometer', 'description', 'protocol_notes', 'csv_fields')
                    },
                    'import_hash': digest,
                    'reason': DEFAULT_REASON,
                }
                if kind == 'aerobico':
                    merged['ramp'] = ramp
                bases[old['id']] = old['revision']
                entries.append(('protocol', merged))
                updates.append(
                    {
                        'row': i,
                        'id': old['id'],
                        'kind': 'protocol',
                        'label': code,
                        'athlete_external_id': '',
                        'athlete_name': '',
                        'date': '',
                        'changes': changes,
                    }
                )
                continue
            if kind == 'anaerobico':
                notices.append(
                    {
                        'row': i,
                        'message': f'{code}: i protocolli anaerobici storici nascono con l’import dei test; definire gli altri nella sezione Protocolli.',
                    }
                )
                skipped += 1
                continue
            entries.append(
                (
                    'protocol',
                    {
                        'id': str(uuid5(NAMESPACE_URL, org + '|historic-protocol|' + code)),
                        'organization_id': org,
                        'name': code,
                        'family': code,
                        'version': 'csv-1',
                        'historical': True,
                        'status': 'archived',
                        'reason': 'Definizione da CSV dei protocolli',
                        'parent_id': None,
                        'definition': {'points': [], 'segments': [], 'duration_s': 0},
                        'objects': [],
                        'ramp': ramp,
                        'external_id': code,
                        'import_hash': digest,
                        **fields,
                    },
                )
            )
        except (ValueError, KeyError, TypeError) as exc:
            errors.append({'row': i, 'error': str(exc)})
    return {
        'entries': entries,
        'bases': bases,
        'updates': updates,
        'superseded_zones': [],
        'notices': notices,
        'errors': errors,
        'skipped': skipped,
        'rows': len(rows),
        'hash': digest,
    }
