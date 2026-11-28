"""CSV profile for athlete references outside tests (FC-OSS-01, ZONE-04 point 5).

One row is one dated reference: an observed maximum HR from a race or a
training session, an FTHR from a 30-minute test, a threshold corrected by a
field check, a critical power from road efforts. Rows are appended to the
``training_references`` list of the athlete record, the same entries created
from the profile, so revisions, sync, backups and recoverable deletion are
unchanged and no new record kind is introduced.

Estimates are never imported: they are computed in the profile with their
inputs and method version. A provisional value from elsewhere is imported as
``dichiarato`` with status ``provvisorio``.
"""

from copy import deepcopy
from uuid import uuid5, NAMESPACE_URL

from .csv_update import DEFAULT_REASON

COLUMNS = [
    'riferimento_id',
    'atleta_id',
    'data',
    'tipo',
    'valore',
    'metodo',
    'stato',
    'contesto',
    'segnale_attendibile',
    'note',
]

# CSV value -> reference type. Internal keys are also accepted (English files).
TYPE_VALUES = {
    'fc_max': 'hr_max_bpm',
    'fthr': 'fthr_bpm',
    'fc_soglia1': 'hr_lt1_bpm',
    'fc_soglia2': 'hr_lt2_bpm',
    'soglia': 'threshold_w',
    'p1': 'p1_w',
    'p2': 'p2_w',
    'cp': 'cp_w',
    'ftp': 'ftp_w',
}
TYPE_CODES = {v: k for k, v in TYPE_VALUES.items()}
ESTIMATES = ('stima_pint', 'stima_pstep', 'stima_fcmax')
YES = ('si', 'sì', 'yes', 'true', '1')
NO = ('no', 'false', '0')
MAX_PER_ATHLETE = 500


def reference_type(value):
    from .athlete_references import TYPES

    v = value.strip().lower()
    kind = TYPE_VALUES.get(v, v)
    if kind not in TYPES:
        raise ValueError('tipo non valido: usare ' + ', '.join(TYPE_VALUES) + '.')
    return kind


def reliable(value):
    v = (value or '').strip().lower()
    if not v:
        return None
    if v in YES:
        return True
    if v in NO:
        return False
    raise ValueError('segnale_attendibile deve essere si, no o vuoto.')


def stored_fields(entry):
    """Reference as CSV columns, for the column-by-column comparison."""

    def num(v):
        return '' if v is None else ('%g' % v)

    flag = entry.get('signal_reliable')
    return {
        'data': entry.get('date', ''),
        'tipo': TYPE_CODES.get(entry.get('type'), entry.get('type', '')),
        'valore': num(entry.get('value')),
        'metodo': entry.get('method', ''),
        'stato': entry.get('status', ''),
        'contesto': entry.get('context') or '',
        'segnale_attendibile': '' if flag is None else ('si' if flag else 'no'),
        'note': entry.get('notes', ''),
    }


def plan_references(store, org, raw, mode='create'):
    import hashlib
    from datetime import date as Date

    from .athlete_references import CONTEXTS, METHODS, STATUSES, TYPES
    from .csv_import import SCHEMAS, number, read

    rows = read(raw)
    if rows:
        missing = set(SCHEMAS['riferimenti']['required']) - set(rows[0])
        if missing:
            raise ValueError('Colonne obbligatorie mancanti: ' + ', '.join(sorted(missing)))
    if len(rows) > 20000:
        raise ValueError('Troppe righe nel lotto.')
    digest = hashlib.sha256(raw).hexdigest()
    athletes = [a for a in store.list('athlete') if a.get('organization_id') == org]
    by_key = {a.get('external_id') or a['id']: a for a in athletes}
    by_key.update({a['id']: a for a in athletes})
    changed = {}  # athlete id -> working copy of the references list
    entries_meta = {}
    preview, updates, errors, notices = [], [], [], []
    skipped = 0
    seen = set()
    for i, r in enumerate(rows, 2):
        try:
            key = r.get('atleta_id', '').strip()
            athlete = by_key.get(key)
            if not athlete:
                raise ValueError(f'Atleta {key or "—"} non presente nella società: importare prima le anagrafiche.')
            if athlete.get('status', 'active') != 'active':
                raise ValueError('Atleta archiviato: ripristinarlo prima di aggiungere riferimenti.')
            try:
                on = Date.fromisoformat(r.get('data', '').strip()).isoformat()
            except ValueError:
                raise ValueError('data nel formato AAAA-MM-GG.') from None
            if on > Date.today().isoformat():
                raise ValueError('Data futura.')
            kind = reference_type(r.get('tipo', ''))
            channel, _, unit = TYPES[kind]
            value = number(r.get('valore'))
            if value is None or value <= 0:
                raise ValueError('valore obbligatorio e positivo.')
            if channel == 'hr' and not 40 <= value <= 250:
                raise ValueError('FC fuori intervallo (40–250 bpm).')
            if channel == 'power' and value > 3000:
                raise ValueError('Potenza fuori intervallo (oltre 3000 W).')
            method = r.get('metodo', '').strip().lower() or ('osservata' if kind == 'hr_max_bpm' else 'dichiarato')
            if method in ESTIMATES:
                raise ValueError(
                    'Le stime si calcolano nel profilo con i loro input; per un valore provvisorio usare metodo dichiarato e stato provvisorio.'
                )
            if method not in METHODS:
                raise ValueError('metodo non valido: ' + ', '.join(m for m in METHODS if m not in ESTIMATES) + '.')
            status = r.get('stato', '').strip().lower() or 'misurato'
            if status not in STATUSES:
                raise ValueError('stato deve essere misurato oppure provvisorio.')
            context = r.get('contesto', '').strip().lower() or None
            if context is not None and context not in CONTEXTS:
                raise ValueError('contesto non valido: ' + ', '.join(CONTEXTS) + '.')
            flag = reliable(r.get('segnale_attendibile'))
            if flag is not None and channel != 'hr':
                raise ValueError('segnale_attendibile vale solo per i riferimenti di frequenza cardiaca.')
            external = r.get('riferimento_id', '').strip()
            identity = external or '|'.join((kind, on, '%g' % value, method))
            if (athlete['id'], identity) in seen:
                raise ValueError('Riferimento ripetuto nel file.')
            seen.add((athlete['id'], identity))
            working = changed.get(athlete['id'])
            if working is None:
                working = deepcopy(athlete.get('training_references') or [])
            notes = r.get('note', '').strip()
            fields = {
                'type': kind,
                'date': on,
                'value': value,
                'unit': unit,
                'method': method,
                'status': status,
                'context': context,
                'signal_reliable': flag,
                'notes': notes,
            }
            if external:
                old = next((e for e in working if e.get('external_id') == external), None)
            else:
                old = next(
                    (
                        e
                        for e in working
                        if (e['type'], e['date'], e.get('value'), e['method']) == (kind, on, value, method)
                    ),
                    None,
                )
            label = (athlete.get('surname', '') + ' ' + athlete.get('name', '')).strip()
            if old:
                if old.get('record_status', 'active') != 'active':
                    notices.append(
                        {'row': i, 'message': f'{label}: riferimento eliminato, ripristinarlo dal profilo se serve.'}
                    )
                    skipped += 1
                    continue
                if mode == 'create' or not external:
                    skipped += 1
                    continue
                before = stored_fields(old)
                after = stored_fields({**old, **fields})
                changes = [
                    {'column': c, 'previous': before[c], 'incoming': after[c]} for c in before if before[c] != after[c]
                ]
                if not changes:
                    skipped += 1
                    continue
                old.update(fields, source='csv', import_hash=digest)
                updates.append(
                    {
                        'row': i,
                        'id': athlete['id'],
                        'kind': 'reference',
                        'label': external,
                        'athlete_external_id': athlete.get('external_id', athlete['id']),
                        'athlete_name': label,
                        'date': on,
                        'changes': changes,
                    }
                )
            else:
                if len(working) >= MAX_PER_ATHLETE:
                    raise ValueError('Troppi riferimenti per l’atleta.')
                entry = {
                    # Deterministic id: preview and commit compute the same plan.
                    'id': uuid5(NAMESPACE_URL, f"{athlete['id']}|reference|{identity}").hex,
                    **fields,
                    'source': 'csv',
                    'external_id': external or None,
                    'import_hash': digest,
                    'record_status': 'active',
                }
                working.append(entry)
                preview.append(
                    {
                        'kind': 'reference',
                        'id': entry['id'],
                        'external_id': external,
                        'athlete_id': athlete['id'],
                        'athlete_external_id': athlete.get('external_id', athlete['id']),
                        'athlete_name': label,
                        **fields,
                    }
                )
            changed[athlete['id']] = working
            entries_meta[athlete['id']] = athlete
        except (ValueError, KeyError, TypeError) as exc:
            errors.append({'row': i, 'error': str(exc)})
    entries, bases = [], {}
    for athlete_id, working in changed.items():
        athlete = entries_meta[athlete_id]
        bases[athlete_id] = athlete['revision']
        entries.append(
            (
                'athlete',
                {
                    **athlete,
                    'training_references': working,
                    'reason': 'Riferimenti da CSV' if mode == 'create' else DEFAULT_REASON,
                },
            )
        )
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
        'preview_rows': preview,
    }
