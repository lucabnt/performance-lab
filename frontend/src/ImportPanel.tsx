import React, {useEffect, useState} from 'react';
import {DataTable} from '@cycling-suite/ui';
import {tr, trBackend} from './i18n';
import {referenceLabels} from './AthleteReferences';

type Row = Record<string, any>;
const profiles: Record<string, string> = {
  appartenenze: 'Appartenenze storiche e future',
  atleti: 'Anagrafiche atleti',
  antropometria: 'Antropometria',
  test_aerobico: 'Test aerobici',
  test_anaerobico: 'Test anaerobici',
  test_prove: 'Test a prove (FTP, FTHR)',
  protocolli: 'Protocolli',
  riferimenti: 'Riferimenti dell’atleta (FC osservate, soglie)'
};
/** Profiles whose existing records can be corrected from an updated CSV (STORICO-CORR-01). */
const updatable = ['atleti', 'test_aerobico', 'test_anaerobico', 'test_prove', 'protocolli', 'riferimenti'];
/** Second file read together with the main one (IMPORT-PROVE-01). */
const detailProfile: Record<string, string> = {test_prove: 'test_prove_dettaglio'};
const fileNames: Record<string, string> = {test: 'Test', prove: 'Prove'};
const families: Record<string, string> = {sprint: 'Sprint breve', wingate15: 'Wingate 15 s', wingate30: 'Wingate 30 s'};
const cell = (key: string, label: string, render?: (row: Row) => any) => ({
  key,
  label: tr(label),
  ...(render ? {render} : {})
});

function columns(profile: string) {
  if (profile === 'riferimenti')
    return [
      cell('external_id', 'ID riferimento', r => r.external_id || '—'),
      cell('athlete_external_id', 'ID atleta'),
      cell('athlete_name', 'Atleta'),
      cell('date', 'Data'),
      cell('type', 'Riferimento', r => referenceLabels.type(r.type)),
      cell('value', 'Valore', r => `${r.value} ${r.unit}`),
      cell('method', 'Metodo e stato', r => [referenceLabels.method(r.method), tr(r.status)].join(' · ')),
      cell('context', 'Contesto', r =>
        [referenceLabels.context(r.context), r.signal_reliable === false ? tr('segnale non attendibile') : '']
          .filter(Boolean)
          .join(' · ')
      ),
      cell('notes', 'Note')
    ];
  if (profile === 'protocolli')
    return [
      cell('family', 'Codice protocollo'),
      cell('protocol_type', 'Tipo', r => tr(r.protocol_type || '—')),
      cell('ergometer', 'Ergometro'),
      cell('ramp', 'Rampa', r =>
        r.ramp
          ? [
              r.ramp.start_w != null ? `${r.ramp.start_w} W` : tr('partenza individuale'),
              `+${r.ramp.increment_w} W`,
              `${r.ramp.step_s} s`
            ].join(' · ')
          : '—'
      ),
      cell('description', 'Descrizione')
    ];
  if (profile === 'appartenenze')
    return [
      cell('athlete_external_id', 'ID esterno'),
      cell('athlete_name', 'Atleta'),
      cell('start', 'Data inizio'),
      cell('end', 'Data fine'),
      cell('group_name', 'Gruppo'),
      cell('subgroup', 'Sottogruppo / stagione'),
      cell('category_year', 'Anno di categoria'),
      cell('notes', 'Note')
    ];
  if (profile === 'atleti')
    return [
      cell('external_id', 'ID esterno'),
      cell('surname', 'Cognome'),
      cell('name', 'Nome'),
      cell('birth_year', 'Anno di nascita'),
      cell('birth_confirmed', 'Nascita confermata', r => tr(r.birth_confirmed ? 'Sì' : 'No')),
      cell('birth_source', 'Fonte'),
      cell('sex', 'Sesso'),
      cell('status', 'Stato', r => tr(r.status === 'active' ? 'Attivo' : 'Archiviato')),
      cell('notes', 'Note')
    ];
  const athlete = [cell('athlete_external_id', 'ID atleta'), cell('athlete_name', 'Atleta'), cell('date', 'Data')];
  if (profile === 'antropometria')
    return [
      ...athlete,
      cell('import_action', 'Operazione', r =>
        tr(r.import_action === 'integrate' ? 'Integra rilevazione' : 'Nuova rilevazione')
      ),
      cell('added_fields', 'Campi da integrare', r =>
        (r.added_fields || [])
          .map((k: string) =>
            tr(
              (
                {
                  weight_kg: 'Peso · kg',
                  height_cm: 'Statura · cm',
                  perineal_height_cm: 'Altezza perineale · cm'
                } as Record<string, string>
              )[k] || k
            )
          )
          .join(', ')
      ),
      cell('weight_kg', 'Peso · kg'),
      cell('height_cm', 'Statura · cm'),
      cell('perineal_height_cm', 'Altezza perineale · cm'),
      cell('source', 'Fonte del peso', r => tr(r.source)),
      cell('origin', 'Origine')
    ];
  const test = [cell('external_id', 'ID test'), ...athlete, cell('protocol_code', 'Protocollo')];
  if (profile === 'test_prove')
    return [
      ...test,
      cell('efforts', 'Prove · W', r => (r.analysis?.efforts || []).map((e: Row) => e.power_w ?? '—').join(' / ')),
      cell('ftp_w', 'FTP · W', r => r.analysis?.ftp_w ?? '—'),
      cell('threshold_w', 'Soglia · W', r => r.analysis?.threshold_w ?? '—'),
      cell('fthr_bpm', 'FTHR · bpm', r => r.analysis?.fthr_bpm ?? '—')
    ];
  if (profile === 'test_aerobico')
    return [
      ...test,
      cell('map_w', 'MAP operativa · W', r => r.analysis?.map_w ?? '—'),
      cell('threshold_w', 'Soglia · W', r => r.analysis?.threshold_w ?? '—'),
      cell('fc_max_test_bpm', 'FC massima · bpm', r => r.analysis?.fc_max_test_bpm ?? '—')
    ];
  return [
    ...test,
    cell('test_type', 'Tipo di test', r => tr(families[r.test_type] || r.test_type || 'Non documentato')),
    cell('duration_s', 'Durata · s', r => r.analysis?.duration_s ?? '—'),
    cell('peak_w', 'Picco · W', r => r.analysis?.peak_w ?? '—'),
    cell('mean_w', 'Media · W', r => r.analysis?.mean_w ?? '—')
  ];
}

export function ImportPanel({
  org,
  api,
  run,
  refresh,
  download,
  readOnly = false,
  allowedProfiles
}: {
  org: string;
  api: any;
  run: any;
  refresh: any;
  download: any;
  readOnly?: boolean;
  allowedProfiles?: readonly string[];
}) {
  const choices = Object.entries(profiles).filter(([key]) => !allowedProfiles || allowedProfiles.includes(key));
  const [profile, setProfile] = useState(() => allowedProfiles?.[0] ?? 'atleti');
  const [result, setResult] = useState<Row | null>(null),
    [schemas, setSchemas] = useState<Row>({}),
    [mode, setMode] = useState<'create' | 'update'>('create'),
    [reason, setReason] = useState(''),
    [files, setFiles] = useState<{main?: File; detail?: File}>({});
  const detail = detailProfile[profile];
  /** Two-file profiles are previewed only when both files have been chosen. */
  const choose = (next: {main?: File; detail?: File}) => {
    setFiles(next);
    setResult(null);
    if (!next.main || (detail && !next.detail)) return;
    run(async () => {
      const form = new FormData();
      form.append('file', next.main!);
      if (detail) form.append('efforts_file', next.detail!);
      form.append('organization_id', org);
      form.append('profile', profile);
      form.append('mode', mode);
      setResult(await api('import/preview', form));
    });
  };
  const fileColumn = detail ? [cell('file', 'File', r => tr(fileNames[r.file] || '—'))] : [];
  const canUpdate = updatable.includes(profile);
  const changes = (result?.updates || []).flatMap((u: Row) =>
    u.changes.map((ch: Row, index: number) => ({
      ...ch,
      id: u.id + ':' + index,
      row: u.row,
      label: u.label,
      athlete_name: u.athlete_name,
      date: u.date
    }))
  );
  useEffect(() => {
    run(async () => setSchemas(await api('import/schemas')));
  }, []);
  const ready = result?.ready_rows ?? result?.ready ?? 0;
  const rows = (result?.preview || []).map((r: Row) => ({
    ...r,
    ...(r.analysis
      ? Object.fromEntries(
          ['map_w', 'ftp_w', 'fthr_bpm', 'threshold_w', 'fc_max_test_bpm', 'duration_s', 'peak_w', 'mean_w'].map(k => [
            k,
            r.analysis[k]
          ])
        )
      : {})
  }));
  return (
    <section className="panel protocol">
      <h2>{tr('Importazione in blocco da CSV')}</h2>
      {choices.length > 1 ? (
        <label>
          {tr('Tipo di importazione')}
          <select
            value={profile}
            onChange={e => {
              setProfile(e.target.value);
              setMode('create');
              choose({});
            }}
          >
            {choices.map(([key, label]) => (
              <option key={key} value={key}>
                {tr(label)}
              </option>
            ))}
          </select>
        </label>
      ) : (
        <p>{tr(profiles[profile])}</p>
      )}
      <div className="actions">
        <button onClick={() => run(() => download('import/template/' + profile, profile + '-modello.csv'))}>
          {tr('Scarica modello CSV vuoto')}
        </button>
        <button
          onClick={() => run(() => download('import/template/' + profile + '?language=en', profile + '-template.csv'))}
        >
          {tr('Modello con intestazioni in inglese')}
        </button>
        {detail && (
          <>
            <button onClick={() => run(() => download('import/template/' + detail, detail + '-modello.csv'))}>
              {tr('Scarica modello CSV delle prove')}
            </button>
            <button
              onClick={() =>
                run(() => download('import/template/' + detail + '?language=en', detail + '-template.csv'))
              }
            >
              {tr('Modello delle prove in inglese')}
            </button>
          </>
        )}
        {profile === 'appartenenze' && (
          <button onClick={() => run(() => download('import/example/appartenenze', 'appartenenze-esempio.csv'))}>
            {tr('Scarica CSV di esempio')}
          </button>
        )}
      </div>
      {canUpdate && (
        <fieldset className="import-mode">
          <legend>{tr('Operazione')}</legend>
          <label>
            <input
              type="radio"
              name="import-mode"
              checked={mode === 'create'}
              onChange={() => {
                setMode('create');
                choose({});
              }}
            />
            {tr('Aggiungi solo i record nuovi')}
          </label>
          <label>
            <input
              type="radio"
              name="import-mode"
              checked={mode === 'update'}
              onChange={() => {
                setMode('update');
                choose({});
              }}
            />
            {tr('Correggi lo storico: aggiorna i record esistenti')}
          </label>
          {mode === 'update' && (
            <p className="hint">
              {tr(
                'Ogni record modificato riceve una nuova revisione; le revisioni precedenti restano consultabili. I record assenti dal file non vengono eliminati e le colonne assenti non cambiano; una cella vuota svuota il valore.'
              )}
            </p>
          )}
        </fieldset>
      )}
      {detail ? (
        <div className="form-grid" key={profile + mode}>
          <label>
            {tr('File dei test (una riga per test)')}
            <input
              disabled={readOnly}
              type="file"
              accept=".csv"
              onChange={e => choose({...files, main: e.target.files?.[0]})}
            />
          </label>
          <label>
            {tr('File delle prove (una riga per prova)')}
            <input
              disabled={readOnly}
              type="file"
              accept=".csv"
              onChange={e => choose({...files, detail: e.target.files?.[0]})}
            />
          </label>
        </div>
      ) : (
        <input
          key={profile + mode}
          aria-label={tr('CSV da importare')}
          disabled={readOnly}
          type="file"
          accept=".csv"
          onChange={e => choose({main: e.target.files?.[0]})}
        />
      )}
      {detail && !!files.main !== !!files.detail && (
        <p role="status">{tr('Scegli anche l’altro file: l’anteprima parte quando ci sono entrambi.')}</p>
      )}
      <details>
        <summary>{tr('Istruzioni e formato CSV')}</summary>
        <p>{tr('Importa prima le anagrafiche. Per associare i dati agli atleti usa atleta_id, non il nome.')}</p>
        <p>
          {tr(
            'Le intestazioni possono essere tutte in italiano oppure tutte in inglese; i valori codificati (per esempio si/no e la fonte del peso) restano quelli indicati nella guida. Le colonne map_w e map_alt_w dei file precedenti sono lette come pstep_w e pint_w, con un avviso.'
          )}
        </p>
        {profile === 'appartenenze' && (
          <p>
            {tr(
              'Una riga per appartenenza: lo stesso atleta può comparire in più stagioni. Sottogruppo identifica la stagione; i gruppi mancanti vengono proposti in anteprima. Gli esempi sono sintetici: sostituisci ID, nomi e date con i tuoi dati.'
            )}
          </p>
        )}
        {profile === 'riferimenti' && (
          <p>
            {tr(
              'Una riga per valore datato, per esempio la FC massima di una gara o la FTHR di un test di 30 minuti. I valori si aggiungono ai riferimenti del profilo; con riferimento_id una correzione successiva aggiorna lo stesso valore. Una FC con segnale_attendibile = no resta registrata ma non diventa la FC massima di riferimento.'
            )}
          </p>
        )}
        {profile === 'antropometria' && (
          <p>
            {tr(
              'L’import completa solo le misure mancanti. Fonte e origine aiutano a riconoscere le rilevazioni: se differiscono, i valori precedenti sono conservati con un avviso non bloccante. Misure discordanti o integrazioni ambigue richiedono una correzione dal profilo.'
            )}
          </p>
        )}
        {profile !== 'appartenenze' && (
          <p>
            {tr(
              'Il modello contiene soltanto le intestazioni. Compila una riga per atleta, rilevazione o test; lascia vuoti i valori non disponibili.'
            )}
          </p>
        )}
        <p className="hint">
          {tr('Colonne obbligatorie:')} {schemas[profile]?.required.join(', ')}. {tr(schemas[profile]?.rule || '')}
        </p>
        {detail && (
          <p className="hint">
            {tr('File delle prove, colonne obbligatorie:')} {schemas[detail]?.required.join(', ')}.{' '}
            {tr(schemas[detail]?.rule || '')}
          </p>
        )}
        {profile === 'test_anaerobico' && (
          <p>
            {tr(
              'Per nuovi protocolli compila tipo_test e durata_s: sprint (3–10 s), wingate15 (15 s), wingate30 (30 s). ANA-15-070 resta compatibile con i CSV storici. I risultati importati sono riepiloghi dichiarati, senza ricalcolo dai campioni.'
            )}
          </p>
        )}
        <details>
          <summary>{tr('Colonne facoltative')}</summary>
          <p>{schemas[profile]?.optional.join(', ')}</p>
          {detail && (
            <p>
              {tr('File delle prove:')} {schemas[detail]?.optional.join(', ')}
            </p>
          )}
        </details>
      </details>
      {result && (
        <>
          <p>
            {result.rows} {tr('righe ·')} {ready} {tr('record pronti ·')}{' '}
            {mode === 'update' && (
              <>
                {result.updated} {tr('da aggiornare ·')}{' '}
              </>
            )}
            {result.skipped} {tr(mode === 'update' ? 'invariati' : 'già presenti')}
            {result.language === 'en' && ' · ' + tr('intestazioni in inglese')}
          </p>
          {!!result.notices?.length && (
            <DataTable
              rows={result.notices}
              columns={[...fileColumn, cell('row', 'Riga'), cell('message', 'Avviso', r => trBackend(r.message))]}
            />
          )}
          {!!result.new_groups?.length && (
            <p>
              {tr('Nuove categorie e stagioni:')}{' '}
              {result.new_groups.map((g: Row) => [g.name, g.season].filter(Boolean).join(' / ')).join(', ')}
            </p>
          )}
          {!!result.new_protocols?.length && (
            <p>
              {tr('Nuovi protocolli di archivio:')} {result.new_protocols.map((p: Row) => p.code).join(', ')}
            </p>
          )}
          {result.errors.length > 0 ? (
            <DataTable rows={result.errors} columns={[...fileColumn, cell('row', 'Riga'), cell('error', 'Errore')]} />
          ) : (
            <p role="status">{tr('Nessun errore rilevato.')}</p>
          )}
          {!!result.warnings?.length && (
            <>
              <p role="status">{tr('Avvisi non bloccanti: conservati i dati descrittivi precedenti.')}</p>
              <DataTable
                rows={result.warnings}
                columns={[
                  cell('row', 'Riga'),
                  cell('athlete_external_id', 'ID atleta'),
                  cell('athlete_name', 'Atleta'),
                  cell('date', 'Data'),
                  cell('column', 'Campo', r => tr(r.column === 'peso_fonte' ? 'Fonte del peso' : 'Origine')),
                  cell('previous', 'Valore conservato', r => tr(r.previous || '—')),
                  cell('incoming', 'Valore nel CSV', r => tr(r.incoming || '—'))
                ]}
              />
            </>
          )}
          {!!changes.length && (
            <>
              <h3>{tr('Modifiche ai record esistenti')}</h3>
              <DataTable
                rows={changes}
                columns={[
                  cell('row', 'Riga'),
                  cell('label', 'Record'),
                  cell('athlete_name', 'Atleta'),
                  cell('date', 'Data'),
                  cell('column', 'Colonna'),
                  cell('previous', 'Valore attuale', r => r.previous || '—'),
                  cell('incoming', 'Valore nel CSV', r => r.incoming || '—')
                ]}
              />
            </>
          )}
          {!!result.superseded_zones?.length && (
            <>
              <p role="status">
                {tr(
                  'Questi profili usano zone adottate da un test che verrà corretto. Le zone adottate non cambiano: dopo l’aggiornamento riadottale dal profilo, se opportuno.'
                )}
              </p>
              <DataTable
                rows={result.superseded_zones.map((z: Row) => ({...z, id: z.athlete_id}))}
                columns={[cell('athlete_external_id', 'ID atleta'), cell('athlete_name', 'Atleta')]}
              />
            </>
          )}
          {(rows.length > 0 || mode === 'create') && (
            <>
              <DataTable rows={rows} columns={columns(profile)} />
              <p>
                {tr('Record mostrati nell’anteprima:')} {result.preview.length} / {ready}
              </p>
            </>
          )}
          {mode === 'update' && (
            <label>
              {tr('Motivo della correzione')}
              <input
                value={reason}
                maxLength={1000}
                placeholder={tr('Correzione da CSV aggiornato')}
                onChange={e => setReason(e.target.value)}
              />
            </label>
          )}
          <button
            disabled={readOnly || result.errors.length > 0 || !result.ready}
            onClick={() =>
              run(async () => {
                await api('import/commit', {
                  organization_id: org,
                  profile,
                  staged_hash: result.staged_hash,
                  staged_efforts_hash: result.staged_efforts_hash ?? null,
                  plan_hash: result.plan_hash,
                  mode,
                  reason
                });
                choose({});
                await refresh();
              })
            }
          >
            {tr(mode === 'update' ? 'Conferma aggiornamento atomico' : 'Conferma importazione atomica')}
          </button>
        </>
      )}
    </section>
  );
}
