import {useEffect, useState} from 'react';
import {FormActions} from '@cycling-suite/ui';
import {EmptyTable} from './EmptyTable';
import {Dialog} from './Dialog';
import {language} from './i18n';
import {describeCalculation} from './efforts';
import {metricLabel, numberText} from './metrics';
type Row = Record<string, any>;

const TYPES = ['fthr_bpm', 'hr_max_bpm', 'hr_lt1_bpm', 'hr_lt2_bpm', 'threshold_w', 'p1_w', 'p2_w', 'cp_w'] as const;
const HR = (type: string) => type.endsWith('_bpm');
const METHODS: Record<string, [string, string]> = {
  dichiarato: ['Dichiarato', 'Declared'],
  osservata: ['Osservata', 'Observed'],
  lattato: ['Profilo di lattato', 'Lactate profile'],
  ventilatorio: ['Soglie ventilatorie', 'Ventilatory thresholds'],
  test_30min: ['Test di 30 minuti', '30-minute test'],
  verifica_campo: ['Verifica sul campo', 'Field check'],
  cp_strada: ['Potenza critica su strada', 'Road critical power'],
  stima_pint: ['Stima: coefficiente × (Pint − 10 W)', 'Estimate: coefficient × (Pint − 10 W)'],
  stima_pstep: ['Stima: coefficiente × Pstep', 'Estimate: coefficient × Pstep'],
  stima_fcmax: ['Stima: frazione × FC massima', 'Estimate: fraction × maximum HR']
};
const CONTEXTS: Record<string, [string, string]> = {
  laboratorio: ['Centro test', 'Test centre'],
  test_interno: ['Test interno', 'Internal test'],
  gara: ['Gara', 'Race'],
  allenamento: ['Allenamento', 'Training'],
  altro: ['Altro', 'Other']
};
const pick = (pair?: [string, string]) => (pair ? pair[language === 'en' ? 1 : 0] : '—');
/** Method of a threshold power taken from a test. */
const testMethod = (c: Row) =>
  c.calculation
    ? ' · ' + describeCalculation(c.calculation)
    : c.threshold_source
      ? ' · ' + metricLabel(c.threshold_source)
      : '';
const typeLabel = (type: string) => metricLabel(type).replace(/ · (bpm|W)$/, '');
const unit = (type: string) => (HR(type) ? 'bpm' : 'W');
/** Labels shared with the CSV import preview. */
export const referenceLabels = {
  type: typeLabel,
  method: (method: string) => pick(METHODS[method]),
  context: (context?: string | null) => (context ? pick(CONTEXTS[context]) : '—')
};
const blank = (): Row => ({
  type: 'fthr_bpm',
  date: new Date().toLocaleDateString('en-CA'),
  value: '',
  method: 'dichiarato',
  status: 'misurato',
  context: '',
  signal_reliable: true,
  notes: ''
});

/** ZONE-04 points 4–5, SOGLIA-STIMA-01, FC-OSS-01: dated references outside tests. */
export function AthleteReferences({
  athlete,
  api,
  run,
  refresh,
  canEdit
}: {
  athlete: Row;
  api: any;
  run: any;
  refresh: any;
  canEdit: boolean;
}) {
  const en = language === 'en';
  const [data, setData] = useState<Row | null>(null),
    [draft, setDraft] = useState<Row | null>(null),
    [helper, setHelper] = useState(''),
    [estimate, setEstimate] = useState<Row | null>(null),
    [fit, setFit] = useState<Row | null>(null),
    [busy, setBusy] = useState(false),
    [showDeleted, setShowDeleted] = useState(false);
  useEffect(() => {
    let current = true;
    run(async () => {
      const r = await api(`athletes/${athlete.id}/references`);
      if (current) setData(r);
    });
    return () => {
      current = false;
    };
  }, [athlete.id, athlete.revision]);
  if (!data) return null;
  const change = (k: string, v: any) => setDraft(d => ({...d, [k]: v}));
  const save = (body: Row, path = `athletes/${athlete.id}/references`) =>
    run(async () => {
      setBusy(true);
      try {
        setData(await api(path, {base: data.athlete_revision, ...body}));
        setDraft(null);
        await refresh();
      } finally {
        setBusy(false);
      }
    });
  const open = (kind = '') => {
    setHelper(kind);
    setEstimate(null);
    setFit(null);
    const test = data.tests.find((t: Row) => t.pstep_w != null);
    setDraft({
      ...blank(),
      ...(kind === 'threshold'
        ? {
            type: 'threshold_w',
            status: 'provvisorio',
            test_id: test?.id || '',
            date: test?.date || blank().date,
            coefficient: String(test?.suggested?.coefficient ?? ''),
            base: test?.pint_w != null ? 'pint' : 'pstep'
          }
        : kind === 'fthr'
          ? {type: 'fthr_bpm', status: 'provvisorio', fraction: '0.91'}
          : kind === 'fit'
            ? {type: 'hr_max_bpm', method: 'osservata', context: 'allenamento'}
            : {})
    });
  };
  const estimateBody = (d: Row) =>
    helper === 'threshold'
      ? {kind: 'threshold', test_id: d.test_id, coefficient: Number(d.coefficient), base: d.base}
      : {kind: 'fthr', fraction: Number(d.fraction)};
  const preview = (d: Row) =>
    run(async () => setEstimate(await api(`athletes/${athlete.id}/references/estimate`, estimateBody(d))));
  const current = Object.entries(data.current || {}).filter(([k]) => k !== 'fc_max_test_bpm') as [string, Row][];
  const rows = (data.references as Row[])
    .filter(r => showDeleted || r.record_status !== 'deleted')
    .sort((a, b) => b.date.localeCompare(a.date));
  const testOf = (id: string) => data.tests.find((t: Row) => t.id === id);
  return (
    <section className="panel protocol">
      <div className="panel-head">
        <h2>{en ? 'References for zones' : 'Riferimenti per le zone'}</h2>
        <div className="actions">
          <button disabled={!canEdit} onClick={() => open()}>
            {en ? 'Add reference' : 'Aggiungi riferimento'}
          </button>
        </div>
      </div>
      <p className="muted">
        {en
          ? 'Values used by the automatic profile zones: the latest by date, from tests or entered here; the reference maximum HR is the highest observed with a reliable signal.'
          : 'Valori usati dalle zone automatiche del profilo: il più recente per data, dai test o inseriti qui; la FC massima di riferimento è la più alta osservata con segnale attendibile.'}
      </p>
      {current.length > 0 && (
        <div className="stats">
          {current.map(([key, c]) => (
            <div className="stat" key={key}>
              <small>{typeLabel(key)}</small>
              <strong>
                {numberText(c.value)} {key.endsWith('_bpm') ? 'bpm' : 'W'}
              </strong>
              <span>
                {c.origin === 'test' ? (en ? 'Test ' : 'Test ') : en ? 'Reference ' : 'Riferimento '}
                {c.date}
                {c.origin === 'test' ? testMethod(c) : c.method ? ' · ' + pick(METHODS[c.method]) : ''}
                {c.status === 'provvisorio' ? (en ? ' · provisional' : ' · provvisoria') : ''}
                {c.rule ? (en ? ' · highest observed' : ' · massima osservata') : ''}
              </span>
            </div>
          ))}
        </div>
      )}
      <div className="actions">
        <button
          disabled={!canEdit || !data.tests.some((t: Row) => t.pstep_w != null)}
          onClick={() => open('threshold')}
        >
          {en ? 'Estimate threshold from a test' : 'Stima la soglia da un test'}
        </button>
        <button disabled={!canEdit || !data.current?.fc_max_reference_bpm} onClick={() => open('fthr')}>
          {en ? 'Provisional FTHR from maximum HR' : 'FTHR provvisoria dalla FC massima'}
        </button>
        <button disabled={!canEdit} onClick={() => open('fit')}>
          {en ? 'Maximum HR from a FIT file' : 'FC massima da un file FIT'}
        </button>
      </div>
      <EmptyTable
        rows={rows}
        empty={en ? 'No references entered.' : 'Nessun riferimento inserito.'}
        columns={[
          {key: 'date', label: en ? 'Date' : 'Data'},
          {key: 'type', label: en ? 'Reference' : 'Riferimento', render: (r: Row) => typeLabel(r.type)},
          {key: 'value', label: en ? 'Value' : 'Valore', render: (r: Row) => `${numberText(r.value)} ${r.unit}`},
          {
            key: 'method',
            label: en ? 'Method and status' : 'Metodo e stato',
            render: (r: Row) =>
              `${pick(METHODS[r.method])} · ${r.status === 'provvisorio' ? (en ? 'provisional' : 'provvisorio') : en ? 'measured' : 'misurato'}` +
              (r.inputs?.coefficient ? ` · ${numberText(r.inputs.coefficient)}` : '') +
              (r.inputs?.fraction ? ` · ${numberText(r.inputs.fraction)}` : '')
          },
          {
            key: 'context',
            label: en ? 'Context' : 'Contesto',
            render: (r: Row) =>
              [
                r.context ? pick(CONTEXTS[r.context]) : '',
                r.source === 'fit' ? 'FIT' : r.source === 'csv' ? 'CSV' : '',
                r.signal_reliable === false ? (en ? 'unreliable signal' : 'segnale non attendibile') : ''
              ]
                .filter(Boolean)
                .join(' · ') || '—'
          },
          {key: 'notes', label: en ? 'Notes' : 'Note'},
          {
            key: 'actions',
            label: '',
            render: (r: Row) =>
              canEdit && (
                <button
                  disabled={busy}
                  onClick={() =>
                    save(
                      {status: r.record_status === 'deleted' ? 'active' : 'deleted'},
                      `athletes/${athlete.id}/references/${r.id}/status`
                    )
                  }
                >
                  {r.record_status === 'deleted' ? (en ? 'Restore' : 'Ripristina') : en ? 'Delete' : 'Elimina'}
                </button>
              )
          }
        ]}
      />
      {data.references.some((r: Row) => r.record_status === 'deleted') && (
        <label className="check">
          <input type="checkbox" checked={showDeleted} onChange={e => setShowDeleted(e.target.checked)} />
          {en ? 'Show deleted references' : 'Mostra i riferimenti eliminati'}
        </label>
      )}
      {draft && (
        <Dialog
          title={
            helper === 'threshold'
              ? en
                ? 'Estimated threshold'
                : 'Soglia stimata'
              : helper === 'fthr'
                ? en
                  ? 'Provisional FTHR'
                  : 'FTHR provvisoria'
                : helper === 'fit'
                  ? en
                    ? 'Maximum HR from FIT'
                    : 'FC massima da FIT'
                  : en
                    ? 'New reference'
                    : 'Nuovo riferimento'
          }
          editor
          busy={busy}
          onClose={() => setDraft(null)}
        >
          <fieldset className="stacked-form" disabled={busy} style={{border: 0, padding: 0, margin: 0, minWidth: 0}}>
            {helper === 'threshold' && (
              <>
                <p className="hint">
                  {en
                    ? 'Society convention (guide 6.5): coefficient × (Pint − 10 W), rounded down to 5 W; without the seconds of the incomplete stage, coefficient × Pstep. Esordienti 0.80, Allievi 0.75; 0.775 only in the first Allievi year when 0.75 would lower the threshold with a base that has not dropped. Valid for incremental tests ended by exhaustion.'
                    : 'Convenzione della società (guida 6.5): coefficiente × (Pint − 10 W), arrotondato ai 5 W inferiori; senza i secondi del gradino incompleto, coefficiente × Pstep. Esordienti 0,80, Allievi 0,75; 0,775 solo nel primo anno da Allievo se con 0,75 la soglia scenderebbe con una base non calata. Vale per incrementali chiusi per esaurimento.'}
                </p>
                <label>
                  {en ? 'Test' : 'Test'}
                  <select
                    value={draft.test_id}
                    onChange={e => {
                      const t = testOf(e.target.value);
                      setDraft(d => ({
                        ...d,
                        test_id: e.target.value,
                        date: t?.date || d!.date,
                        base: t?.pint_w != null ? 'pint' : 'pstep',
                        coefficient: String(t?.suggested?.coefficient ?? d!.coefficient)
                      }));
                      setEstimate(null);
                    }}
                  >
                    {data.tests
                      .filter((t: Row) => t.pstep_w != null)
                      .map((t: Row) => (
                        <option key={t.id} value={t.id}>
                          {t.date} · Pstep {numberText(t.pstep_w)} W
                          {t.pint_w != null ? ` · Pint ${numberText(t.pint_w)} W` : ''}
                        </option>
                      ))}
                  </select>
                  {testOf(draft.test_id)?.suggested && (
                    <small>
                      {en ? 'Category by age: ' : 'Categoria per età: '}
                      {testOf(draft.test_id).suggested.category} ·{' '}
                      {numberText(testOf(draft.test_id).suggested.coefficient)}
                    </small>
                  )}
                </label>
                <div className="form-grid">
                  <label>
                    {en ? 'Coefficient' : 'Coefficiente'}
                    <select
                      value={draft.coefficient}
                      onChange={e => {
                        change('coefficient', e.target.value);
                        setEstimate(null);
                      }}
                    >
                      <option value="">—</option>
                      {['0.8', '0.775', '0.75'].map(v => (
                        <option key={v} value={v}>
                          {numberText(Number(v))}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label>
                    {en ? 'Base' : 'Base'}
                    <select
                      value={draft.base}
                      onChange={e => {
                        change('base', e.target.value);
                        setEstimate(null);
                      }}
                    >
                      <option value="pint" disabled={testOf(draft.test_id)?.pint_w == null}>
                        Pint − 10 W
                      </option>
                      <option value="pstep">Pstep</option>
                    </select>
                  </label>
                </div>
              </>
            )}
            {helper === 'fthr' && (
              <>
                <p className="hint">
                  {en
                    ? 'Society convention (guide 6.6): FTHR = 0.91 × reference maximum HR (range 0.90–0.92), only if the maximum HR comes from a valid maximal effort. Replaced by the FTHR of the 30-minute test or by a lactate profile.'
                    : 'Convenzione della società (guida 6.6): FTHR = 0,91 × FC massima di riferimento (intervallo 0,90–0,92), solo se la FC massima viene da una prova massimale valida. La sostituiscono la FTHR del test di 30 minuti o un profilo di lattato.'}
                </p>
                <p>
                  {en ? 'Reference maximum HR: ' : 'FC massima di riferimento: '}
                  <strong>{numberText(data.current.fc_max_reference_bpm?.value)} bpm</strong> (
                  {data.current.fc_max_reference_bpm?.date})
                </p>
                <label>
                  {en ? 'Fraction' : 'Frazione'}
                  <select
                    value={draft.fraction}
                    onChange={e => {
                      change('fraction', e.target.value);
                      setEstimate(null);
                    }}
                  >
                    {['0.9', '0.91', '0.92'].map(v => (
                      <option key={v} value={v}>
                        {numberText(Number(v))}
                      </option>
                    ))}
                  </select>
                </label>
              </>
            )}
            {(helper === 'threshold' || helper === 'fthr') && (
              <>
                <button
                  disabled={helper === 'threshold' && (!draft.test_id || !draft.coefficient)}
                  onClick={() => preview(draft)}
                >
                  {en ? 'Calculate' : 'Calcola'}
                </button>
                {estimate && (
                  <p role="status">
                    <strong>
                      {numberText(estimate.value)} {unit(estimate.type)}
                    </strong>{' '}
                    {estimate.type === 'threshold_w'
                      ? `= ${numberText(estimate.inputs.coefficient)} × ${numberText(estimate.inputs.base_w)} W (${estimate.inputs.base === 'pint-10' ? 'Pint − 10' : 'Pstep'}) → ${en ? 'rounded down to 5 W' : 'arrotondata ai 5 W inferiori'}`
                      : `= ${numberText(estimate.inputs.fraction)} × ${numberText(estimate.inputs.hr_max_bpm)} bpm`}
                  </p>
                )}
              </>
            )}
            {helper === 'fit' && (
              <>
                <p className="hint">
                  {en
                    ? 'The file is read only to find the highest HR held for at least 5 s: isolated spikes and gaps are ignored. The file is not saved; only its fingerprint and the values are kept.'
                    : 'Il file serve solo a trovare la FC più alta mantenuta per almeno 5 s: picchi isolati e interruzioni sono ignorati. Il file non viene salvato; restano la sua impronta e i valori.'}
                </p>
                <input
                  type="file"
                  accept=".fit"
                  aria-label={en ? 'FIT file' : 'File FIT'}
                  onChange={e => {
                    const file = e.target.files?.[0];
                    if (!file) return;
                    run(async () => {
                      const form = new FormData();
                      form.append('file', file);
                      const r = await api(`athletes/${athlete.id}/references/fit-hr`, form);
                      setFit(r);
                      setDraft(d => ({...d, date: r.date, value: r.sustained_max_bpm ?? ''}));
                    });
                  }}
                />
                {fit && (
                  <p role="status">
                    {en ? 'Highest held for 5 s: ' : 'Massima mantenuta per 5 s: '}
                    <strong>{numberText(fit.sustained_max_bpm)} bpm</strong> ·{' '}
                    {en ? 'single highest sample: ' : 'campione più alto: '}
                    {numberText(fit.raw_max_bpm)} bpm
                  </p>
                )}
              </>
            )}
            <div className="form-grid">
              {!helper && (
                <label>
                  {en ? 'Reference' : 'Riferimento'}
                  <select value={draft.type} onChange={e => change('type', e.target.value)}>
                    {TYPES.map(t => (
                      <option key={t} value={t}>
                        {typeLabel(t)}
                      </option>
                    ))}
                  </select>
                </label>
              )}
              <label>
                {en ? 'Date' : 'Data'}
                <input type="date" value={draft.date} onChange={e => change('date', e.target.value)} />
              </label>
              {helper !== 'threshold' && helper !== 'fthr' && (
                <label>
                  {en ? 'Value' : 'Valore'} · {unit(draft.type)}
                  <input
                    type="number"
                    step="any"
                    min="1"
                    value={draft.value}
                    onChange={e => change('value', e.target.value)}
                  />
                </label>
              )}
              {!helper && (
                <>
                  <label>
                    {en ? 'Method' : 'Metodo'}
                    <select value={draft.method} onChange={e => change('method', e.target.value)}>
                      {Object.keys(METHODS)
                        .filter(m => !m.startsWith('stima'))
                        .map(m => (
                          <option key={m} value={m}>
                            {pick(METHODS[m])}
                          </option>
                        ))}
                    </select>
                  </label>
                  <label>
                    {en ? 'Status' : 'Stato'}
                    <select value={draft.status} onChange={e => change('status', e.target.value)}>
                      <option value="misurato">{en ? 'Measured' : 'Misurato'}</option>
                      <option value="provvisorio">{en ? 'Provisional' : 'Provvisorio'}</option>
                    </select>
                  </label>
                </>
              )}
              {helper !== 'threshold' && helper !== 'fthr' && (
                <label>
                  {en ? 'Context' : 'Contesto'}
                  <select value={draft.context} onChange={e => change('context', e.target.value)}>
                    <option value="">—</option>
                    {Object.keys(CONTEXTS).map(c => (
                      <option key={c} value={c}>
                        {pick(CONTEXTS[c])}
                      </option>
                    ))}
                  </select>
                </label>
              )}
            </div>
            {HR(draft.type) && helper !== 'fthr' && (
              <label className="check">
                <input
                  type="checkbox"
                  checked={draft.signal_reliable !== false}
                  onChange={e => change('signal_reliable', e.target.checked)}
                />
                {en ? 'Reliable HR signal' : 'Segnale FC attendibile'}
              </label>
            )}
            <label>
              {en ? 'Notes' : 'Note'}
              <input value={draft.notes} maxLength={2000} onChange={e => change('notes', e.target.value)} />
            </label>
            <FormActions>
              <button
                className="primary"
                disabled={
                  !canEdit ||
                  busy ||
                  ((helper === 'threshold' || helper === 'fthr') && !estimate) ||
                  (helper !== 'threshold' && helper !== 'fthr' && !Number(draft.value))
                }
                onClick={() =>
                  save({
                    type: draft.type,
                    date: draft.date,
                    value: helper === 'threshold' || helper === 'fthr' ? null : Number(draft.value),
                    method: helper === 'fit' ? 'osservata' : draft.method,
                    status: draft.status,
                    context: draft.context || null,
                    signal_reliable: HR(draft.type) && helper !== 'fthr' ? draft.signal_reliable !== false : null,
                    notes: draft.notes,
                    ...(helper === 'threshold' || helper === 'fthr' ? {estimate: estimateBody(draft)} : {}),
                    ...(helper === 'fit' && fit ? {fit} : {})
                  })
                }
              >
                {en ? 'Save reference' : 'Salva riferimento'}
              </button>
              <button disabled={busy} onClick={() => setDraft(null)}>
                {en ? 'Cancel' : 'Annulla'}
              </button>
            </FormActions>
          </fieldset>
        </Dialog>
      )}
    </section>
  );
}
