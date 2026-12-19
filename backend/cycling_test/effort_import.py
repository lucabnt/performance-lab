"""CSV import and export of tests made of efforts (IMPORT-PROVE-01).

Two files are read together: one row per test and one row per effort, linked by
``test_id``. The protocol must already be defined in Protocols: number, length
and calculations of the efforts come from its version, never from this module,
so every field test of the family uses the same two files. FTP and threshold
are computed by the protocol and compared with the declared ``soglia_w``; a
declared FTHR is kept with its stated origin.
"""

import csv
import hashlib
import io
from datetime import date
from uuid import uuid5, NAMESPACE_URL

from .csv_update import DEFAULT_REASON, diff, superseded_zone_adoptions

PROFILE = 'test_prove'
DETAIL = 'test_prove_dettaglio'
WEIGHT_SOURCES = ('misurato', 'arrotondato', 'dichiarato', 'derivato', 'stimato')
UNCONFIRMED = 'da_confermare'
# Declared values that the protocol replaces with its own calculation.
DECLARED = ('soglia_w', 'coeff_soglia', 'soglia_origine')


def main_calculation(spec, origin=''):
    """The calculation the single ``soglia_w`` column refers to."""
    found = {c['result']: c for c in spec.get('calculations', []) if c['result'] in ('ftp_w', 'threshold_w')}
    if origin.startswith('stimata_da_ftp'):
        return found.get('ftp_w')
    return found.get('ftp_w') or found.get('threshold_w')


def compact(value):
    return round(value, 2) if isinstance(value, float) else value


def csv_rows(test, protocol):
    """Current content of a test with the columns of the two files."""
    a, s = test['analysis'], test['settings']
    historical = test.get('historical_fields') or {}
    source = s.get('weight_source') or ''
    raw_source = (historical.get('peso_fonte') or '').strip()
    if source == 'dichiarato' and 'peso_fonte' in historical and raw_source in ('', UNCONFIRMED):
        source = raw_source
    spec = a['protocol_snapshot']['spec']
    calculation = main_calculation(spec, historical.get('soglia_origine') or '')
    value = a.get(calculation['result']) if calculation else None
    row = {
        'test_id': test.get('external_id') or test.get('id'),
        'atleta_id': test['athlete_id'],
        'data': test['date'],
        'protocollo_id': protocol['family'],
        'protocollo_versione': protocol['version'],
        'peso_kg': s.get('weight_kg'),
        'peso_fonte': source,
        'soglia_w': compact(value) if calculation else historical.get('soglia_w'),
        'coeff_soglia': calculation['coefficient'] if calculation else historical.get('coeff_soglia'),
        'soglia_origine': historical.get('soglia_origine') or ('stimata_protocollo' if value is not None else ''),
        'fc_max_riferimento_bpm': historical.get('fc_max_riferimento_bpm'),
        'fc_max_riferimento_fonte': historical.get('fc_max_riferimento_fonte'),
        'fthr_bpm': compact(a.get('fthr_bpm')),
        'fthr_pct_fcmax': historical.get('fthr_pct_fcmax'),
        'note': test.get('notes', ''),
    }
    windows = {e['number']: e['analysis_s'] for e in spec['efforts']}
    efforts = [
        {
            'test_id': row['test_id'],
            'prova_n': e['number'],
            'durata_s': e['duration_s'],
            'finestra_analisi_s': windows.get(e['number']),
            'media_w': compact(e.get('power_w')),
            'fc_media_bpm': compact(e.get('hr_bpm')),
            'fc_max_test_bpm': compact(e.get('hr_max_bpm')),
            'cadenza_media_rpm': compact(e.get('cadence_rpm')),
            'cadenza_max_rpm': compact(e.get('cadence_max_rpm')),
            'segnale_fc_interrotto': e.get('hr_interrupted') or '',
            'note': e.get('notes') or '',
        }
        for e in a['efforts']
    ]
    return row, efforts


def as_text(row):
    return {k: '' if v is None else str(v) for k, v in row.items()}


def field(row, column, low, high, required=False):
    """Number within its limits; an empty cell stays absent and is never zero."""
    from .csv_import import number

    try:
        value = number(row.get(column))
    except ValueError:
        raise ValueError(f'{column}: valore non numerico ({row.get(column)}).') from None
    if value is None:
        if required:
            raise ValueError(f'{column} obbligatorio.')
        return None
    if not low < value <= high:
        raise ValueError(f'{column} fuori intervallo.')
    return value


def choose_protocol(protocols, code, version, durations, previous=None):
    family = [p for p in protocols if p.get('family') == code and p.get('test_type') == 'efforts']
    if not family:
        raise ValueError(
            f'Protocollo a prove {code} non trovato: crearlo prima nella sezione Protocolli (Aerobico a prove).'
        )

    def fits(p):
        return [float(e['duration_s']) for e in p['efforts_spec']['efforts']] == durations

    described = ' + '.join(f'{d:g} s' for d in durations)
    if version:
        chosen = next((p for p in family if p['version'] == version), None)
        if not chosen:
            raise ValueError(f'Versione {version} del protocollo {code} non trovata.')
        if not fits(chosen):
            raise ValueError(f'Le prove del file ({described}) non corrispondono al protocollo {code}, {version}.')
        return chosen
    if previous and previous['id'] in {p['id'] for p in family} and fits(previous):
        return previous
    matching = [p for p in family if p.get('status', 'active') == 'active' and fits(p)]
    if not matching:
        raise ValueError(f'Le prove del file ({described}) non corrispondono a una versione attiva di {code}.')
    # Versions replaced by another matching one are left out.
    by_id, older = {p['id']: p for p in family}, set()
    for p in matching:
        parent = p.get('parent_id')
        while parent and parent not in older:
            older.add(parent)
            parent = by_id.get(parent, {}).get('parent_id')
    latest = [p for p in matching if p['id'] not in older]
    if len(latest) != 1:
        raise ValueError(f'Più versioni di {code} compatibili: indicare protocollo_versione.')
    return latest[0]


def read_profile(profile, raw, name):
    from .csv_headers import delimiter_of, normalize
    from .csv_import import SCHEMAS, read

    canonical, language, warnings = normalize(profile, raw)
    text = canonical.decode('utf-8-sig')
    headers = next(csv.reader(io.StringIO(text), delimiter=delimiter_of(text)))
    missing = [c for c in SCHEMAS[profile]['required'] if c not in headers]
    if missing:
        raise ValueError(
            f'{name}: colonne obbligatorie mancanti: {", ".join(missing)}. Controllare di non aver invertito i due file.'
        )
    rows = read(canonical)
    if len(rows) > 100000:
        raise ValueError('Troppe righe nel lotto.')
    return rows, language, warnings


def build_effort(nominal, row, notices):
    """Values and details of one effort, checked against its protocol definition."""
    from .efforts import ManualEffort

    window = field(row, 'finestra_analisi_s', 0, 86400)
    if window is not None and window != nominal['analysis_s']:
        raise ValueError(f'finestra_analisi_s {window:g} diversa da quella del protocollo ({nominal["analysis_s"]:g}).')
    values = ManualEffort(
        power_w=field(row, 'media_w', 0, 3000),
        hr_bpm=field(row, 'fc_media_bpm', 0, 250),
        hr_max_bpm=field(row, 'fc_max_test_bpm', 0, 250),
    )
    if values.hr_bpm and values.hr_max_bpm and values.hr_bpm > values.hr_max_bpm:
        raise ValueError('FC media superiore alla FC massima.')
    interrupted = (row.get('segnale_fc_interrotto') or '').strip().lower()
    if interrupted not in ('', 'si', 'no'):
        raise ValueError('segnale_fc_interrotto deve essere si, no o vuoto.')
    if window is None and nominal['analysis_s'] != nominal['duration_s']:
        notices.append(
            f'prova {nominal["number"]}, valori letti come medie degli ultimi {nominal["analysis_s"]:g} s, come da protocollo.'
        )
    return values, {
        'cadence_rpm': field(row, 'cadenza_media_rpm', 0, 300),
        'cadence_max_rpm': field(row, 'cadenza_max_rpm', 0, 300),
        'hr_interrupted': interrupted,
        'notes': (row.get('note') or '').strip(),
    }


def build(store, athlete, protocol, row, effort_rows, notices, stored=None):
    """Test record from the two canonical rows; raises on the first invalid value.

    ``stored`` are the settings of the test being corrected: what the files do not
    carry, such as conditions and optional fields, stays in the new revision.
    """
    from .efforts import Settings, assemble, manual_efforts

    spec = protocol['efforts_spec']
    manual, details = [], []
    for nominal, r in zip(spec['efforts'], effort_rows):
        try:
            values, detail = build_effort(nominal, r, notices)
        except ValueError as exc:
            raise ValueError(f'Prova {nominal["number"]}: {exc}') from None
        manual.append(values)
        details.append(detail)
    efforts = [{**e, **d} for e, d in zip(manual_efforts(spec, manual), details)]

    source = (row.get('peso_fonte') or '').strip() or 'dichiarato'
    if source == UNCONFIRMED:
        source = 'dichiarato'
        notices.append('peso da confermare, registrato come dichiarato; il valore originale è conservato.')
    if source not in WEIGHT_SOURCES:
        raise ValueError('peso_fonte non valida: usare ' + ', '.join(WEIGHT_SOURCES + (UNCONFIRMED,)) + '.')
    settings = Settings(weight_kg=field(row, 'peso_kg', 0, 400), weight_source=source).model_dump()
    if stored:
        settings = {**settings, **stored, **{k: settings[k] for k in ('weight_kg', 'weight_source')}}

    fthr = field(row, 'fthr_bpm', 0, 250)
    reference = field(row, 'fc_max_riferimento_bpm', 0, 250)
    fraction = field(row, 'fthr_pct_fcmax', 0, 1)
    declared = {}
    if fthr is not None:
        declared['fthr_bpm'] = {
            'value': fthr,
            'fraction': fraction,
            'hr_max_bpm': reference,
            'hr_max_source': (row.get('fc_max_riferimento_fonte') or '').strip(),
        }
    test = assemble(
        store,
        athlete,
        protocol,
        on=row['data'].strip(),
        settings=settings,
        efforts=efforts,
        notes=row.get('note') or '',
        declared=declared or None,
        entry_source='csv',
    )
    compare(test['analysis'], spec, row, fthr, notices)

    historical = {k: v for k, v in row.items() if k not in ('test_id', 'atleta_id')}
    # Same key used by aerobic imports: an interrupted signal never gives the reference maximum HR.
    historical['segnale_fc_interrotto'] = 'si' if any(d['hr_interrupted'] == 'si' for d in details) else ''
    test['historical_fields'] = historical
    return test


def compare(analysis, spec, row, fthr, notices):
    """Differences between the stated values and the protocol calculation, never hidden."""
    stated = field(row, 'soglia_w', 0, 3000)
    coefficient = field(row, 'coeff_soglia', 0, 2)
    calculation = main_calculation(spec, (row.get('soglia_origine') or '').strip())
    if stated is not None:
        computed = analysis.get(calculation['result']) if calculation else None
        if computed is None:
            notices.append(
                f'soglia_w {stated:g} W conservata come dichiarata ma non usata, il protocollo non calcola questo valore.'
            )
        elif abs(computed - stated) >= 0.5:
            notices.append(
                f'soglia_w {stated:g} W nel file, {computed:g} W dal calcolo del protocollo; vale il calcolo.'
            )
    if coefficient is not None and calculation and abs(coefficient - calculation['coefficient']) > 1e-9:
        notices.append(f'coeff_soglia {coefficient:g} nel file, {calculation["coefficient"]:g} nel protocollo.')
    by_protocol = next((r['value'] for r in analysis['references'] if r['result'] == 'fthr_bpm'), None)
    if fthr is not None and by_protocol is not None and abs(by_protocol - fthr) >= 0.5:
        notices.append(
            f'FTHR {fthr:g} bpm nel file, {by_protocol:g} dal calcolo del protocollo; resta quella dichiarata.'
        )


def group_efforts(rows, known, errors):
    groups = {}
    for i, r in enumerate(rows, 2):
        id = r['test_id'].strip()
        try:
            if not id:
                raise ValueError('test_id obbligatorio.')
            if id not in known:
                raise ValueError(f'{id} non è presente nel file dei test.')
            n = field(r, 'prova_n', 0, 20, required=True)
            if n != int(n):
                raise ValueError('prova_n deve essere un numero intero.')
            field(r, 'durata_s', 0, 86400, required=True)
            group = groups.setdefault(id, {})
            if int(n) in group:
                raise ValueError(f'Prova {int(n)} ripetuta per {id}.')
            group[int(n)] = r
        except ValueError as exc:
            errors.append({'row': i, 'file': 'prove', 'error': str(exc)})
    return groups


def correction(old, previous, protocol, row, details):
    """Changed columns and complete rows: columns missing from the file keep the stored value."""
    current, current_efforts = csv_rows(old, previous)
    stored = old.get('historical_fields') or {}
    current.update({k: stored[k] for k in DECLARED if k in stored})
    if not (row.get('protocollo_versione') or '').strip():
        row = {k: v for k, v in row.items() if k != 'protocollo_versione'}
        if protocol['id'] != previous['id']:
            row['protocollo_versione'] = protocol['version']
    changes = diff(current, row, ignore=('test_id', 'atleta_id'))
    by_number = {e['prova_n']: {k: v for k, v in e.items() if k != 'finestra_analisi_s'} for e in current_efforts}
    complete = []
    for n, d in enumerate(details, 1):
        before = by_number.get(n, {})
        changes += [
            {**c, 'column': f'prova {n} · {c["column"]}'}
            for c in diff(before, d, ignore=('test_id', 'prova_n', 'finestra_analisi_s'))
        ]
        complete.append({**as_text(before), **d})
    return changes, {**as_text(current), **row}, complete


def plan_efforts(store, org, raw, efforts_raw, mode='create'):
    rows, language, warnings = read_profile(PROFILE, raw, 'File dei test')
    effort_rows, effort_language, effort_warnings = read_profile(DETAIL, efforts_raw, 'File delle prove')
    digest = hashlib.sha256(hashlib.sha256(raw).digest() + hashlib.sha256(efforts_raw).digest()).hexdigest()
    records = [a for a in store.list('athlete') if a['organization_id'] == org]
    athletes = {a.get('external_id', a['id']): a for a in records} | {a['id']: a for a in records}
    protocols = [p for p in store.list('protocol') if p.get('organization_id') == org and p.get('status') != 'deleted']
    protocol_by_id = {p['id']: p for p in protocols}
    existing = {}
    for t in store.list('test'):
        # A deleted record of another family does not hold the ID of a test imported here.
        if t.get('organization_id') == org and (t.get('status') != 'deleted' or t.get('test_type') == 'efforts'):
            existing.update({key: t for key in (t['id'], t.get('external_id')) if key})
    errors, entries, updates, bases, skipped = [], [], [], {}, 0
    notices = [{'row': 1, 'file': 'test', 'message': w} for w in warnings]
    notices += [{'row': 1, 'file': 'prove', 'message': w} for w in effort_warnings]
    groups = group_efforts(effort_rows, {r['test_id'].strip() for r in rows}, errors)
    seen = set()
    for i, r in enumerate(rows, 2):
        try:
            source_id = r['test_id'].strip()
            if not source_id:
                raise ValueError('test_id obbligatorio.')
            if source_id in seen:
                raise ValueError('test_id ripetuto nel file.')
            seen.add(source_id)
            athlete = athletes.get(r['atleta_id'].strip())
            if not athlete or athlete.get('status') == 'deleted':
                raise ValueError('Atleta non riconciliato: importare prima le anagrafiche.')
            try:
                date.fromisoformat(r['data'].strip())
            except ValueError:
                raise ValueError('data non valida: usare AAAA-MM-GG.') from None
            code = r['protocollo_id'].strip()
            if not code:
                raise ValueError('Codice protocollo obbligatorio.')
            old = existing.get(source_id)
            if old and old.get('test_type') != 'efforts':
                raise ValueError(
                    'Lo stesso ID appartiene a un test non a prove: eliminarlo dal dettaglio del test prima di importare.'
                )
            if old and mode == 'create':
                skipped += 1
                continue
            if old:
                if old.get('status') == 'deleted':
                    raise ValueError('Test eliminato: ripristinarlo prima di aggiornarlo.')
                if old.get('trace_hash'):
                    raise ValueError('Il test esistente ha un tracciato: correggerlo dal dettaglio del test.')
                if old['athlete_id'] != athlete['id']:
                    raise ValueError(
                        'Atleta diverso da quello del test esistente: correggere l’attribuzione dal profilo.'
                    )
            group = groups.get(source_id, {})
            if not group:
                raise ValueError('Nessuna prova valida nel file delle prove.')
            if sorted(group) != list(range(1, len(group) + 1)):
                raise ValueError('Le prove devono essere numerate da 1 senza salti.')
            details = [group[n] for n in sorted(group)]
            previous = store.get(old['protocol_id']) if old else None
            protocol = choose_protocol(
                list(protocol_by_id.values()),
                code,
                (r.get('protocollo_versione') or '').strip(),
                [field(d, 'durata_s', 0, 86400) for d in details],
                previous,
            )
            if old:
                changes, r, details = correction(old, previous, protocol, r, details)
                if not changes:
                    skipped += 1
                    continue
            messages = []
            payload = build(store, athlete, protocol, r, details, messages, old['settings'] if old else None)
            notices += [{'row': i, 'file': 'test', 'message': f'{source_id}: {m}'} for m in messages]
            payload['import_hash'] = digest
            if not old:
                payload.update(
                    id=str(uuid5(NAMESPACE_URL, org + '|effort-test|' + source_id)), kind='test', external_id=source_id
                )
                entries.append(('test', payload))
                continue
            entries.append(
                (
                    'test',
                    {
                        **old,
                        **payload,
                        'group_ids': old.get('group_ids', []),
                        'reason': DEFAULT_REASON,
                    },
                )
            )
            bases[old['id']] = old['revision']
            updates.append(
                {
                    'row': i,
                    'id': old['id'],
                    'kind': 'test',
                    'label': source_id,
                    'athlete_external_id': athlete.get('external_id', athlete['id']),
                    'athlete_name': (athlete.get('surname', '') + ' ' + athlete.get('name', '')).strip(),
                    'date': payload['date'],
                    'changes': changes,
                }
            )
        except (ValueError, KeyError, TypeError) as exc:
            errors.append({'row': i, 'file': 'test', 'error': str(exc)})
    return {
        'entries': entries,
        'bases': bases,
        'updates': updates,
        'superseded_zones': superseded_zone_adoptions(store, org, {u['id'] for u in updates}),
        'notices': notices,
        'errors': errors,
        'skipped': skipped,
        'rows': len(rows),
        'hash': digest,
        'source_hash': digest,
        'language': 'en' if 'en' in (language, effort_language) else 'it',
        'mode': mode,
    }
