"""Bilingual CSV headers (CSV-LINGUA-01).

Import profiles keep one canonical column set, written in Italian and compatible
with the athletes-test archive. An English header with the same meaning is
accepted for every column. A file is read in one language only; previous
column names are accepted as aliases with a warning and never silently.
"""

import csv
import io

# Canonical (Italian) column -> English column. Columns spelled the same in
# both languages map to themselves and do not decide the language of a file.
ENGLISH = {
    'atleti': {
        'atleta_id': 'athlete_id',
        'cognome': 'surname',
        'nome': 'name',
        'anno_nascita': 'birth_year',
        'anno_nascita_confermato': 'birth_year_confirmed',
        'origine_anno_nascita': 'birth_year_source',
        'sesso': 'sex',
        'attivo': 'active',
        'note': 'notes',
    },
    'antropometria': {
        'atleta_id': 'athlete_id',
        'data': 'date',
        'peso_kg': 'weight_kg',
        'statura_cm': 'height_cm',
        'altezza_perineale_cm': 'perineal_height_cm',
        'peso_fonte': 'weight_source',
        'origine': 'origin',
    },
    'test_aerobico': {
        'test_id': 'test_id',
        'atleta_id': 'athlete_id',
        'data': 'date',
        'protocollo_id': 'protocol_id',
        'durata_s': 'duration_s',
        'pstep_w': 'pstep_w',
        'pstep_origine': 'pstep_source',
        'pint_w': 'pint_w',
        'secondi_oltre_s': 'partial_step_s',
        'pmax_referto_w': 'report_peak_w',
        'pmax_referto_alt_w': 'report_peak_alt_w',
        'lavoro_kj': 'work_kj',
        'verifica_protocollo': 'protocol_check',
        'peso_kg': 'weight_kg',
        'peso_fonte': 'weight_source',
        'soglia_w': 'threshold_w',
        'coeff_soglia': 'threshold_coefficient',
        'soglia_origine': 'threshold_source',
        'lattato_2mmol_w': 'lactate_2mmol_w',
        'lattato_4mmol_w': 'lactate_4mmol_w',
        'fc_max_test_bpm': 'hr_max_test_bpm',
        'fc_max_riferimento_bpm': 'hr_max_reference_bpm',
        'fthr_bpm': 'fthr_bpm',
        'fthr_pct_fcmax': 'fthr_pct_hrmax',
        'lavoro_battito_j': 'work_per_beat_j',
        'lavoro_battito_max_j': 'work_per_beat_max_j',
        'cadenza_media_rpm': 'cadence_mean_rpm',
        'cadenza_max_rpm': 'cadence_max_rpm',
        'rapporto_trasm_m': 'gear_development_m',
        'pedivella_m': 'crank_length_m',
        'segnale_fc_interrotto': 'hr_signal_interrupted',
        'referto_leggibile': 'report_readable',
        'tracciato_parziale': 'partial_trace',
        'note': 'notes',
    },
    'test_anaerobico': {
        'test_id': 'test_id',
        'atleta_id': 'athlete_id',
        'data': 'date',
        'protocollo_id': 'protocol_id',
        'peso_kg': 'weight_kg',
        'peso_fonte': 'weight_source',
        'picco_w': 'peak_w',
        'tempo_picco_s': 'time_to_peak_s',
        'media_w': 'mean_w',
        'indice_fatica_ws': 'fatigue_index_ws',
        'end_power_w': 'end_power_w',
        'rpm_max': 'cadence_max_rpm',
        'rpm_medio': 'cadence_mean_rpm',
        'fc_max_test_bpm': 'hr_max_test_bpm',
        'lavoro_kj': 'work_kj',
        'segnale_fc_interrotto': 'hr_signal_interrupted',
        'referto_leggibile': 'report_readable',
        'note': 'notes',
        'tipo_test': 'test_type',
        'durata_s': 'duration_s',
        'coppia_nm_kg': 'torque_nm_kg',
        'dispositivo': 'device',
        'partenza': 'start',
        'posizione': 'position',
        'finestra_picco_s': 'peak_window_s',
        'finestra_finale_s': 'end_window_s',
        'best_1s_w': 'best_1s_w',
        'best_5s_w': 'best_5s_w',
        'fatigue_pct': 'fatigue_pct',
        'decline_ws': 'decline_ws',
        'origine_risultati': 'results_source',
        'metodo_originale': 'original_method',
    },
    'test_prove': {
        'test_id': 'test_id',
        'atleta_id': 'athlete_id',
        'data': 'date',
        'protocollo_id': 'protocol_id',
        'protocollo_versione': 'protocol_version',
        'peso_kg': 'weight_kg',
        'peso_fonte': 'weight_source',
        'soglia_w': 'threshold_w',
        'coeff_soglia': 'threshold_coefficient',
        'soglia_origine': 'threshold_source',
        'fc_max_riferimento_bpm': 'hr_max_reference_bpm',
        'fc_max_riferimento_fonte': 'hr_max_reference_source',
        'fthr_bpm': 'fthr_bpm',
        'fthr_pct_fcmax': 'fthr_pct_hrmax',
        'note': 'notes',
    },
    'test_prove_dettaglio': {
        'test_id': 'test_id',
        'prova_n': 'effort_number',
        'durata_s': 'duration_s',
        'finestra_analisi_s': 'analysis_window_s',
        'media_w': 'mean_w',
        'fc_media_bpm': 'hr_mean_bpm',
        'fc_max_test_bpm': 'hr_max_test_bpm',
        'cadenza_media_rpm': 'cadence_mean_rpm',
        'cadenza_max_rpm': 'cadence_max_rpm',
        'segnale_fc_interrotto': 'hr_signal_interrupted',
        'note': 'notes',
    },
    'appartenenze': {
        'atleta_id': 'athlete_id',
        'nome': 'name',
        'cognome': 'surname',
        'data_inizio': 'start_date',
        'data_fine': 'end_date',
        'gruppo': 'group',
        'sottogruppo': 'subgroup',
        'anno_categoria': 'category_year',
        'note': 'notes',
    },
    'riferimenti': {
        'riferimento_id': 'reference_id',
        'atleta_id': 'athlete_id',
        'data': 'date',
        'tipo': 'type',
        'valore': 'value',
        'metodo': 'method',
        'stato': 'status',
        'contesto': 'context',
        'segnale_attendibile': 'signal_reliable',
        'note': 'notes',
    },
    'protocolli': {
        'protocollo_id': 'protocol_id',
        'tipo': 'type',
        'ergometro': 'ergometer',
        'partenza_w': 'start_w',
        'incremento_w': 'increment_w',
        'gradino_s': 'step_s',
        'descrizione': 'description',
        'note': 'notes',
    },
}

# Previous column names (either language) -> canonical column, with the reason
# shown to the operator. The meaning is the one used by Fuorigiri exports.
LEGACY = {
    'test_aerobico': {
        'map_w': (
            'pstep_w',
            'Colonna precedente map_w letta come pstep_w (potenza dell’ultimo step completo): verificare che non contenga il campione massimo del software.',
        ),
        'map_alt_w': (
            'pint_w',
            'Colonna precedente map_alt_w letta come pint_w (potenza interpolata): verificare che non contenga il massimo alternativo a referto.',
        ),
    },
}


def delimiter_of(text):
    first = text.splitlines()[0] if text.splitlines() else ''
    return ';' if first.count(';') > first.count(',') else ','


def columns(profile, language='it'):
    from .csv_import import import_columns

    canonical = import_columns(profile)
    if language == 'it':
        return canonical
    if language != 'en':
        raise ValueError('Lingua del modello non supportata: usare it oppure en.')
    english = ENGLISH[profile]
    return [english.get(c, c) for c in canonical]


def normalize(profile, raw):
    """Return (canonical CSV bytes, language, warnings). Values are untouched."""
    if profile not in ENGLISH:
        raise ValueError('Profilo CSV non supportato.')
    try:
        text = raw.decode('utf-8-sig')
    except UnicodeDecodeError:
        raise ValueError('CSV non in UTF-8: salvare il file come CSV UTF-8.') from None
    if not text.strip():
        raise ValueError('CSV vuoto.')
    delimiter = delimiter_of(text)
    try:
        rows = list(csv.reader(io.StringIO(text), delimiter=delimiter, strict=True))
    except csv.Error:
        raise ValueError('CSV non valido: controllare virgolette e dimensione dei campi.') from None
    header = [h.strip() for h in rows[0]]
    italian = set(ENGLISH[profile])
    english = {en: it for it, en in ENGLISH[profile].items()}
    legacy = LEGACY.get(profile, {})
    only_it = {h for h in header if h in italian and h not in english}
    only_en = {h for h in header if h in english and h not in italian}
    if only_it and only_en:
        raise ValueError(
            'Intestazioni miste italiane e inglesi: usare una sola lingua ('
            + ', '.join(sorted(only_it)[:3])
            + ' / '
            + ', '.join(sorted(only_en)[:3])
            + ').'
        )
    language = 'en' if only_en else 'it'
    warnings = []
    renamed = []
    for h in header:
        if language == 'en' and h in english:
            renamed.append(english[h])
        elif h in legacy:
            target, reason = legacy[h]
            if target in header or ENGLISH[profile].get(target) in header:
                raise ValueError(f'Colonne {h} e {target} presenti insieme: lasciare solo {target}.')
            renamed.append(target)
            warnings.append(reason)
        else:
            renamed.append(h)
    if len(renamed) != len(set(renamed)):
        raise ValueError('Intestazioni CSV mancanti o duplicate.')
    if renamed == rows[0]:
        return raw, language, warnings
    out = io.StringIO(newline='')
    writer = csv.writer(out, delimiter=delimiter, lineterminator='\r\n')
    writer.writerow(renamed)
    writer.writerows(rows[1:])
    return out.getvalue().encode('utf-8'), language, warnings
