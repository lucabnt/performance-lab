import {useState} from 'react';
import {FormActions} from '@cycling-suite/ui';
import {language, trEffort} from './i18n';
import {metricLabel, numberText} from './metrics';
import {ZoneEditor} from './features';
import {FieldSchemaEditor, FieldValues} from './customFields';
import {TraceImporter} from './analysis';
import {TestSignals} from './TestSignals';
import {TimeInput, validTimes} from './time';
import {EmptyTable} from './EmptyTable';
import {currentWarnings, isThreshold, thresholdKey} from './thresholdPowerModel';
type Row = Record<string, any>;

/** TEST-PROVE-01: aerobic tests made of fixed-duration efforts, with the calculation declared in the protocol. */
const L = (it: string, en: string) => (language === 'en' ? en : it);
const RESULTS: Record<string, {quantities: string[]; name: [string, string]}> = {
  ftp_w: {quantities: ['power'], name: ['FTP', 'FTP']},
  threshold_w: {quantities: ['power'], name: ['Soglia', 'Threshold']},
  fthr_bpm: {quantities: ['hr', 'hr_max'], name: ['FTHR', 'FTHR']}
};
/** FTP and threshold watts are one quantity (SOGLIA-UNICA-01); RESULTS names remain in the method description. */
const THRESHOLD: [string, string] = ['Potenza di soglia', 'Threshold power'];
const resultName = (k: string) => pick(isThreshold(k) ? THRESHOLD : RESULTS[k].name);
const QUANTITY: Record<string, [string, string]> = {
  power: ['potenza media', 'mean power'],
  hr: ['FC media', 'mean HR'],
  hr_max: ['FC massima', 'maximum HR']
};
const FIELD: Record<string, string> = {power: 'power_w', hr: 'hr_bpm', hr_max: 'hr_max_bpm'};
const UNIT: Record<string, string> = {power: 'W', hr: 'bpm', hr_max: 'bpm'};
const CHANNELS = ['hr', 'power'] as const;
const pick = (pair: [string, string]) => pair[language === 'en' ? 1 : 0];
const decimal = (v: number) => new Intl.NumberFormat(language, {maximumFractionDigits: 4}).format(v);

export const effortCount = (phases: Row[]) => phases.filter(p => p.phase === 'effort').length;

/** Same sentence as the backend, in the interface language. */
export function describeCalculation(c: Row) {
  const list =
    c.efforts.length > 1 ? c.efforts.slice(0, -1).join(', ') + L(' e ', ' and ') + c.efforts.at(-1) : c.efforts[0];
  const of = c.efforts.length > 1 ? L('delle prove ', 'of efforts ') + list : L('della prova ', 'of effort ') + list;
  const q = pick(QUANTITY[c.quantity]);
  const combine =
    c.combine === 'mean'
      ? L('media della ', 'mean of the ') + q + ' ' + of
      : c.combine === 'max'
        ? L('valore più alto della ', 'highest ') + q + ' ' + of
        : q + ' ' + of;
  const rounding =
    c.rounding === 'int'
      ? L(', arrotondata all’intero', ', rounded to the nearest unit')
      : c.rounding === 'floor5'
        ? L(', arrotondata ai 5 ', ', rounded down to 5 ') + UNIT[c.quantity] + L(' inferiori', '')
        : '';
  return `${pick(RESULTS[c.result].name)} = ${c.coefficient === 1 ? '' : decimal(c.coefficient) + ' × '}${combine}${rounding}`;
}

export function calculate(c: Row, efforts: Row[]) {
  const field = FIELD[c.quantity];
  const values = c.efforts.map((n: number) => efforts[n - 1]?.[field]);
  if (values.some((v: any) => v == null || v === '' || !Number.isFinite(Number(v)))) return null;
  const numbers = values.map(Number);
  const base =
    c.combine === 'max' ? Math.max(...numbers) : numbers.reduce((a: number, b: number) => a + b, 0) / numbers.length;
  const raw = c.coefficient * base;
  return c.rounding === 'int' ? Math.floor(raw + 0.5) : c.rounding === 'floor5' ? Math.floor(raw / 5 + 1e-9) * 5 : raw;
}

const blankCalculation = (count: number): Row => ({
  result: 'ftp_w',
  quantity: 'power',
  efforts: Array.from({length: count}, (_, i) => i + 1),
  combine: 'mean',
  coefficient: 1,
  rounding: 'int'
});

export function EffortProtocol({
  org,
  original,
  api,
  run,
  done
}: {
  org: string;
  original?: Row;
  api: any;
  run: any;
  done: any;
}) {
  const spec = original?.efforts_spec;
  const [draft, setDraft] = useState<Row>({
    name: original?.name || '',
    code: original?.family || '',
    version: '',
    reason: '',
    description: original?.description || '',
    method_source: spec?.method_source || '',
    custom_fields: original?.custom_fields || [],
    custom_values: original?.custom_values || {}
  });
  const [phases, setPhases] = useState<Row[]>(
    spec?.phases || [
      {phase: 'warmup', duration_s: 600, target_w: null, analysis_last_s: null},
      {phase: 'effort', duration_s: 480, target_w: null, analysis_last_s: null},
      {phase: 'recovery', duration_s: 600, target_w: null, analysis_last_s: null},
      {phase: 'effort', duration_s: 480, target_w: null, analysis_last_s: null},
      {phase: 'cooldown', duration_s: 600, target_w: null, analysis_last_s: null}
    ]
  );
  const count = effortCount(phases);
  const [calculations, setCalculations] = useState<Row[]>(spec?.calculations || [blankCalculation(2)]);
  const [zones, setZones] = useState<Row[]>(spec?.zone_schemes || []);
  const [zoneChoice, setZoneChoice] = useState<Record<string, string>>(
    Object.fromEntries(
      CHANNELS.map(c => [c, (spec?.zone_schemes || []).some((s: Row) => s.channel === c) ? 'protocol' : 'society'])
    )
  );
  const ownZones = zones.filter(z => zoneChoice[z.channel] === 'protocol');
  const [example, setExample] = useState<Row[]>([]);
  const edit = (k: string, v: any) => setDraft(d => ({...d, [k]: v}));
  const editPhase = (i: number, k: string, v: any) => setPhases(s => s.map((r, j) => (j === i ? {...r, [k]: v} : r)));
  const editCalc = (i: number, patch: Row) => setCalculations(s => s.map((r, j) => (j === i ? {...r, ...patch} : r)));
  const sample = Array.from({length: count}, (_, i) => ({power_w: 200, hr_bpm: 160, hr_max_bpm: 180, ...example[i]}));
  const incoherent = calculations.some(c => !c.efforts.length || c.efforts.some((n: number) => n > count));
  const free = !calculations.some(c => isThreshold(c.result))
    ? 'ftp_w'
    : !calculations.some(c => c.result === 'fthr_bpm')
      ? 'fthr_bpm'
      : null;
  const chooseZones = (channel: string, choice: string) => {
    setZoneChoice(z => ({...z, [channel]: choice}));
    if (choice === 'protocol' && !zones.some(z => z.channel === channel))
      run(async () => {
        const presets: Row[] = await api(`zones/presets?organization_id=${encodeURIComponent(org)}`);
        const preset = presets.find(s => s.channel === channel);
        if (!preset) return;
        setZones(z => [
          ...z.filter(x => x.channel !== channel),
          {
            ...preset,
            name: (draft.name || L('Protocollo', 'Protocol')) + ' · ' + (channel === 'hr' ? 'FC' : 'W'),
            reference:
              channel === 'hr' ? 'fthr_bpm' : calculations.some(c => c.result === 'ftp_w') ? 'ftp_w' : preset.reference
          }
        ]);
      });
  };
  return (
    <form
      onSubmit={e => {
        e.preventDefault();
        run(async () => {
          await api('efforts/protocols', {
            organization_id: org,
            name: draft.name,
            code: draft.code,
            version: draft.version,
            parent_id: original?.id || null,
            reason: draft.reason,
            description: draft.description,
            method_source: draft.method_source,
            phases: phases.map(p => ({
              phase: p.phase,
              duration_s: Number(p.duration_s),
              target_w: p.target_w === '' || p.target_w == null ? null : Number(p.target_w),
              analysis_last_s:
                p.phase !== 'effort' || p.analysis_last_s === '' || p.analysis_last_s == null
                  ? null
                  : Number(p.analysis_last_s)
            })),
            calculations: calculations.map(c => ({...c, coefficient: Number(c.coefficient)})),
            zone_schemes: ownZones,
            custom_fields: draft.custom_fields,
            custom_values: draft.custom_values
          });
          await done();
        });
      }}
    >
      <div className="form-grid">
        {[
          ['name', L('Nome del protocollo', 'Protocol name'), true],
          ['code', L('Codice', 'Code'), true],
          ['version', L('Nuova versione', 'New version'), true],
          ['reason', L('Motivo / descrizione modifica', 'Reason / change description'), !!original]
        ].map(([k, label, required]: any) => (
          <label key={k}>
            {label}
            <input required={required} value={draft[k]} onChange={e => edit(k, e.target.value)} />
          </label>
        ))}
      </div>
      <h3>{L('Fasi', 'Phases')}</h3>
      <p className="hint">
        {L(
          'Le prove sono numerate nell’ordine. I watt sono facoltativi: vuoti per una prova massimale. La durata delle finestre analizzate viene sempre da qui, mai dai lap del file.',
          'Efforts are numbered in order. Watts are optional: empty for a maximal effort. The duration of the analysed windows always comes from here, never from the file laps.'
        )}
      </p>
      <table>
        <thead>
          <tr>
            <th>{L('Fase', 'Phase')}</th>
            <th>{L('Durata s', 'Duration s')}</th>
            <th>{L('W (facoltativi)', 'W (optional)')}</th>
            <th>{L('Analizza gli ultimi s', 'Analyse last s')}</th>
            <th />
          </tr>
        </thead>
        <tbody>
          {phases.map((p, i) => (
            <tr key={i}>
              <td>
                <select
                  aria-label={L('Fase', 'Phase')}
                  value={p.phase}
                  onChange={e => editPhase(i, 'phase', e.target.value)}
                >
                  {['warmup', 'effort', 'recovery', 'cooldown'].map(k => (
                    <option key={k} value={k}>
                      {metricLabel(k)}
                    </option>
                  ))}
                </select>
                {p.phase === 'effort' && (
                  <small>
                    {' '}
                    {L('Prova', 'Effort')} {phases.slice(0, i + 1).filter(x => x.phase === 'effort').length}
                  </small>
                )}
              </td>
              <td>
                <input
                  aria-label={L('Durata s', 'Duration s')}
                  type="number"
                  min="1"
                  required
                  value={p.duration_s}
                  onChange={e => editPhase(i, 'duration_s', e.target.value)}
                />
              </td>
              <td>
                <input
                  aria-label="W"
                  type="number"
                  min="0"
                  value={p.target_w ?? ''}
                  onChange={e => editPhase(i, 'target_w', e.target.value)}
                />
              </td>
              <td>
                {p.phase === 'effort' && (
                  <input
                    aria-label={L('Analizza gli ultimi s', 'Analyse last s')}
                    type="number"
                    min="1"
                    placeholder={L('intera prova', 'whole effort')}
                    value={p.analysis_last_s ?? ''}
                    onChange={e => editPhase(i, 'analysis_last_s', e.target.value)}
                  />
                )}
              </td>
              <td>
                <button type="button" onClick={() => setPhases(s => s.filter((_, j) => j !== i))}>
                  {L('Rimuovi', 'Remove')}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <button
        type="button"
        onClick={() =>
          setPhases(s => [...s, {phase: 'effort', duration_s: 480, target_w: null, analysis_last_s: null}])
        }
      >
        {L('Aggiungi fase', 'Add phase')}
      </button>
      <h3>{L('Calcolo dei riferimenti', 'Reference calculation')}</h3>
      <p className="hint">
        {L(
          'Scegli come ricavare ogni riferimento dalle prove. Non sono formule libere: le scelte sono guidate e la regola viene descritta qui sotto e nei report.',
          'Choose how each reference is derived from the efforts. These are guided choices, not free formulas: the rule is described below and in the reports.'
        )}
      </p>
      {calculations.map((c, i) => (
        <fieldset key={i} className="stacked-form">
          <div className="form-grid">
            <label>
              {L('Risultato', 'Result')}
              <select
                value={c.result}
                onChange={e => editCalc(i, {result: e.target.value, quantity: RESULTS[e.target.value].quantities[0]})}
              >
                {[isThreshold(c.result) ? c.result : 'ftp_w', 'fthr_bpm'].map(k => (
                  <option
                    key={k}
                    value={k}
                    disabled={calculations.some(
                      (x, j) => j !== i && (x.result === k || (isThreshold(k) && isThreshold(x.result)))
                    )}
                  >
                    {resultName(k)}
                  </option>
                ))}
              </select>
            </label>
            <label>
              {L('Calcolata dalla', 'Calculated from')}
              <select
                value={c.quantity}
                disabled={RESULTS[c.result].quantities.length < 2}
                onChange={e => editCalc(i, {quantity: e.target.value})}
              >
                {RESULTS[c.result].quantities.map(q => (
                  <option key={q} value={q}>
                    {pick(QUANTITY[q])}
                  </option>
                ))}
              </select>
            </label>
            <label>
              {L('Come combinare le prove', 'How to combine efforts')}
              <select
                value={c.combine}
                onChange={e =>
                  editCalc(i, {
                    combine: e.target.value,
                    efforts: e.target.value === 'single' ? c.efforts.slice(0, 1) : c.efforts
                  })
                }
              >
                <option value="mean">{L('Media', 'Mean')}</option>
                <option value="max">{L('Valore più alto', 'Highest value')}</option>
                <option value="single">{L('Una sola prova', 'A single effort')}</option>
              </select>
            </label>
            <label>
              {L('Coefficiente', 'Coefficient')}
              <input
                type="number"
                step="any"
                min="0.5"
                max="1.2"
                required
                value={c.coefficient}
                onChange={e => editCalc(i, {coefficient: e.target.value === '' ? '' : Number(e.target.value)})}
              />
            </label>
            <label>
              {L('Arrotondamento', 'Rounding')}
              <select value={c.rounding} onChange={e => editCalc(i, {rounding: e.target.value})}>
                <option value="int">{L('All’intero', 'Nearest unit')}</option>
                <option value="floor5">{L('Ai 5 inferiori', 'Down to 5')}</option>
                <option value="none">{L('Nessuno', 'None')}</option>
              </select>
            </label>
          </div>
          <div className="choice-row" role="group" aria-label={L('Prove usate', 'Efforts used')}>
            {L('Prove usate:', 'Efforts used:')}{' '}
            {Array.from({length: count}, (_, k) => k + 1).map(n => (
              <label key={n} className="choice">
                <input
                  type={c.combine === 'single' ? 'radio' : 'checkbox'}
                  name={'efforts-' + i}
                  checked={c.efforts.includes(n)}
                  onChange={e =>
                    editCalc(i, {
                      efforts:
                        c.combine === 'single'
                          ? [n]
                          : e.target.checked
                            ? [...c.efforts, n].sort((a: number, b: number) => a - b)
                            : c.efforts.filter((x: number) => x !== n)
                    })
                  }
                />
                {n}
              </label>
            ))}
          </div>
          <p>
            <strong>{c.efforts.length && c.coefficient !== '' ? describeCalculation(c) : '—'}</strong>
          </p>
          <button type="button" onClick={() => setCalculations(s => s.filter((_, j) => j !== i))}>
            {L('Rimuovi calcolo', 'Remove calculation')}
          </button>
        </fieldset>
      ))}
      {free && (
        <button
          type="button"
          onClick={() => {
            setCalculations(s => [
              ...s,
              {...blankCalculation(count), result: free, quantity: RESULTS[free].quantities[0]}
            ]);
          }}
        >
          {L('Aggiungi calcolo', 'Add calculation')}
        </button>
      )}
      {!!calculations.length && !!count && (
        <section aria-label={L('Esempio calcolato', 'Worked example')}>
          <h3>{L('Prova la regola con valori d’esempio', 'Try the rule with example values')}</h3>
          <div className="form-grid">
            {sample.map((s, i) => (
              <div key={i} className="form-grid">
                {(['power_w', 'hr_bpm', 'hr_max_bpm'] as const).map(k => (
                  <label key={k}>
                    {L('Prova', 'Effort')} {i + 1} ·{' '}
                    {k === 'power_w' ? 'W' : k === 'hr_bpm' ? L('FC media', 'mean HR') : L('FC massima', 'maximum HR')}
                    <input
                      type="number"
                      step="any"
                      value={s[k] ?? ''}
                      onChange={e =>
                        setExample(x => {
                          const next = [...x];
                          next[i] = {...next[i], [k]: e.target.value === '' ? null : Number(e.target.value)};
                          return next;
                        })
                      }
                    />
                  </label>
                ))}
              </div>
            ))}
          </div>
          <ul>
            {calculations
              .filter(c => c.efforts.length && c.efforts.every((n: number) => n <= count) && c.coefficient !== '')
              .map(c => (
                <li key={c.result}>
                  {resultName(c.result)}: {numberText(calculate(c, sample))} {UNIT[c.quantity]}
                </li>
              ))}
          </ul>
        </section>
      )}
      <label>
        {L('Fonte del metodo (facoltativa)', 'Method source (optional)')}
        <input
          value={draft.method_source}
          maxLength={1000}
          placeholder={L('per esempio: foglio della società', 'for example: society sheet')}
          onChange={e => edit('method_source', e.target.value)}
        />
      </label>
      <label>
        {L('Istruzioni per chi esegue il test', 'Instructions for the operator')}
        <textarea value={draft.description} onChange={e => edit('description', e.target.value)} />
      </label>
      <h3>{L('Zone dei test', 'Test zones')}</h3>
      <p className="hint">
        {L(
          'Per ogni canale scegli quali zone calcolare nei test di questo protocollo. Le zone del protocollo valgono solo per questi test: non cambiano lo schema della società né le zone del profilo atleta.',
          'For each channel choose which zones the tests of this protocol calculate. Protocol zones apply only to these tests: they change neither the society scheme nor the athlete profile zones.'
        )}
      </p>
      <div className="form-grid">
        {CHANNELS.map(channel => (
          <label key={channel}>
            {channel === 'hr' ? L('Zone FC', 'HR zones') : L('Zone watt', 'Power zones')}
            <select value={zoneChoice[channel]} onChange={e => chooseZones(channel, e.target.value)}>
              <option value="society">{L('Schema della società', 'Society scheme')}</option>
              <option value="protocol">{L('Zone del protocollo', 'Protocol zones')}</option>
            </select>
          </label>
        ))}
      </div>
      {!!ownZones.length && (
        <ZoneEditor
          value={ownZones}
          onChange={(next: Row[]) => setZones(z => [...z.filter(x => zoneChoice[x.channel] !== 'protocol'), ...next])}
          title={L('Zone del protocollo', 'Protocol zones')}
        />
      )}
      <FieldSchemaEditor
        fields={draft.custom_fields}
        onChange={v => {
          edit('custom_fields', v);
          edit(
            'custom_values',
            Object.fromEntries(
              Object.entries(draft.custom_values).filter(([k]) => v.some(f => f.key === k && f.scope === 'protocol'))
            )
          );
        }}
      />
      <FieldValues
        fields={draft.custom_fields}
        values={draft.custom_values}
        onChange={v => edit('custom_values', v)}
        scope="protocol"
      />
      <p className="hint">
        {L(
          'Fasi, calcolo e zone fanno parte della versione: per cambiarli si crea una nuova versione, e i test già salvati non si ricalcolano.',
          'Phases, calculation and zones belong to the version: changing them creates a new version, and saved tests are not recalculated.'
        )}
      </p>
      <FormActions>
        <button className="primary" disabled={!count || incoherent}>
          {L('Pubblica versione immutabile', 'Publish immutable version')}
        </button>
      </FormActions>
    </form>
  );
}

/** Main result in the lists: the first calculated reference, otherwise the powers of the efforts. */
export function effortHeadline(a: Row) {
  const key = thresholdKey(a) ?? (a.fthr_bpm != null ? 'fthr_bpm' : null);
  if (key) return `${resultName(key)} ${numberText(a[key])} ${key === 'fthr_bpm' ? 'bpm' : 'W'}`;
  const powers = (a.efforts || []).map((e: Row) => e.power_w);
  return powers.some((p: any) => p != null) ? powers.map((p: any) => numberText(p)).join(' / ') + ' W' : '—';
}

export function EffortResults({analysis}: {analysis: Row}) {
  const a = analysis;
  const traced = a.source === 'computed';
  return (
    <section aria-label={L('Riepilogo del test a prove', 'Effort test summary')}>
      <h3>{L('Riferimenti stimati', 'Estimated references')}</h3>
      <div className="stats">
        {[
          ['threshold_w', pick(THRESHOLD), 'W'],
          ['threshold_wkg', L('Potenza di soglia relativa', 'Relative threshold power'), 'W/kg'],
          ['ftp_w', pick(THRESHOLD) + (a.threshold_w != null ? ' · FTP' : ''), 'W'],
          [
            'ftp_wkg',
            L('Potenza di soglia relativa', 'Relative threshold power') + (a.threshold_w != null ? ' · FTP' : ''),
            'W/kg'
          ],
          ['fthr_bpm', 'FTHR', 'bpm'],
          [
            'fc_max_test_bpm',
            traced ? L('FC massima mantenuta 5 s', 'Maximum HR held 5 s') : L('FC massima', 'Maximum HR'),
            'bpm'
          ]
        ]
          .filter(([k]) => a[k] != null || (a.references || []).some((r: Row) => r.result === k))
          .map(([k, name, unit]) => (
            <div className="stat" key={k}>
              <small>{name}</small>
              <strong>
                {numberText(a[k])} {unit}
              </strong>
              <span>
                {a.declared_references?.[k]
                  ? L('Dichiarata nel file', 'Stated in the file')
                  : (a.references || []).find((r: Row) => r.result === k)
                    ? L('Stima provvisoria', 'Provisional estimate')
                    : k.endsWith('_wkg')
                      ? L('Peso associato al test', 'Weight associated with this test')
                      : traced
                        ? L('Dalle finestre delle prove', 'From the effort windows')
                        : L('Risultato dichiarato', 'Stated result')}
              </span>
            </div>
          ))}
      </div>
      <ul>
        {(a.references || []).map((r: Row) => (
          <li key={r.result}>
            {describeCalculation(r.calculation)}: <strong>{numberText(r.value)}</strong>
            {r.unrounded != null && r.unrounded !== r.value && (
              <small>
                {' '}
                ({L('prima dell’arrotondamento', 'before rounding')} {numberText(r.unrounded)})
              </small>
            )}
          </li>
        ))}
      </ul>
      <h3>{L('Prove', 'Efforts')}</h3>
      <EmptyTable
        rows={(a.efforts || []).map((e: Row) => ({...e, id: String(e.number)}))}
        empty={L('Nessuna prova.', 'No efforts.')}
        columns={[
          {key: 'number', label: L('Prova', 'Effort')},
          {
            key: 'start_s',
            label: L('Finestra', 'Window'),
            render: (e: Row) => (e.start_s == null ? '—' : `${clock(e.start_s)}–${clock(e.end_s)}`)
          },
          {
            key: 'power_w',
            label: L('Potenza media · W', 'Mean power · W'),
            render: (e: Row) => numberText(e.power_w ?? e.observed_power_w)
          },
          {
            key: 'hr_bpm',
            label: L('FC media · bpm', 'Mean HR · bpm'),
            render: (e: Row) => numberText(e.hr_bpm ?? e.observed_hr_bpm)
          },
          {
            key: 'hr_max_bpm',
            label: traced ? L('FC max 5 s · bpm', 'Max HR 5 s · bpm') : L('FC max · bpm', 'Max HR · bpm'),
            render: (e: Row) => numberText(e.hr_max_bpm)
          },
          {
            key: 'cadence_rpm',
            label: L('Cadenza media · rpm', 'Mean cadence · rpm'),
            render: (e: Row) => numberText(e.cadence_rpm)
          },
          {
            key: 'cadence_max_rpm',
            label: L('Cadenza max · rpm', 'Max cadence · rpm'),
            render: (e: Row) => numberText(e.cadence_max_rpm)
          },
          {
            key: 'power_coverage',
            label: L('Copertura W / FC', 'Coverage W / HR'),
            render: (e: Row) =>
              e.power_coverage == null
                ? '—'
                : `${numberText(e.power_coverage * 100)} % / ${numberText(e.hr_coverage * 100)} %`
          }
        ]}
      />
      {currentWarnings(a).map((w: string) => (
        <p className="hint" key={w}>
          {trEffort(w)}
        </p>
      ))}
      {a.protocol_snapshot?.spec?.method_source && (
        <p className="muted">
          {L('Fonte del metodo: ', 'Method source: ')}
          {a.protocol_snapshot.spec.method_source}
        </p>
      )}
    </section>
  );
}

const clock = (s: number) => {
  const m = Math.floor(s / 60),
    r = Math.round(s - m * 60);
  return `${m}:${String(r).padStart(2, '0')}`;
};

export function EffortTestEditor({
  org,
  state,
  protocol,
  api,
  run,
  done,
  Plot,
  original,
  mode = 'manual',
  selected = ''
}: {
  org: string;
  state: Row;
  protocol: Row;
  api: any;
  run: any;
  done: any;
  Plot: any;
  original?: Row;
  mode?: string;
  selected?: string;
}) {
  const spec = protocol.efforts_spec;
  const efforts: Row[] = spec.efforts;
  const [draft, setDraft] = useState<Row>({
    athlete_id:
      original?.athlete_id ||
      selected ||
      state.athlete.find((a: Row) => a.organization_id === org && a.status !== 'archived' && a.status !== 'deleted')
        ?.id ||
      '',
    date: original?.date || new Date().toLocaleDateString('en-CA'),
    weight_kg: original?.settings.weight_kg ?? '',
    weight_source: original?.settings.weight_source || 'dichiarato',
    custom_values: original?.settings.custom_values || {},
    extra_fields: original?.settings.extra_fields || [],
    notes: original?.notes || '',
    reason: ''
  });
  const [manual, setManual] = useState<Row[]>(
    efforts.map((_, i) => {
      const e = original && !original.trace_hash ? original.analysis.efforts[i] : null;
      return {power_w: e?.power_w ?? '', hr_bpm: e?.hr_bpm ?? '', hr_max_bpm: e?.hr_max_bpm ?? ''};
    })
  );
  const [source, setSource] = useState(
    original ? (original.trace_hash ? 'trace' : 'manual') : mode === 'trace' ? 'trace' : 'manual'
  );
  const [trace, setTrace] = useState<Row | null>(
    original?.trace_hash ? {hash: original.trace_hash, samples: original.samples} : null
  );
  const [windows, setWindows] = useState<(number | null)[]>(original?.settings.windows || []);
  const [suggestion, setSuggestion] = useState<Row[]>([]);
  const [target, setTarget] = useState(0);
  const [preview, setPreview] = useState<Row | null>(null);
  const edit = (k: string, v: any) => {
    setDraft(d => ({...d, [k]: v}));
    setPreview(null);
  };
  const num = (v: any) => (v === '' || v == null ? null : Number(v));
  const payload = () => ({
    athlete_id: draft.athlete_id,
    protocol_id: protocol.id,
    date: draft.date,
    trace_hash: source === 'trace' ? trace?.hash || null : null,
    manual:
      source === 'trace'
        ? []
        : manual.map(r => ({power_w: num(r.power_w), hr_bpm: num(r.hr_bpm), hr_max_bpm: num(r.hr_max_bpm)})),
    settings: {
      weight_kg: num(draft.weight_kg),
      weight_source: draft.weight_source,
      windows: source === 'trace' ? windows : [],
      custom_values: draft.custom_values,
      extra_fields: draft.extra_fields
    },
    notes: draft.notes,
    reason: draft.reason,
    revision: original?.revision || null
  });
  const setWindow = (i: number, v: number | null) => {
    setWindows(w => efforts.map((_, j) => (j === i ? v : (w[j] ?? null))));
    setPreview(null);
  };
  const shown = efforts.flatMap((e, i) =>
    windows[i] == null ? [] : [{start_s: windows[i]!, end_s: windows[i]! + e.duration_s}]
  );
  return (
    <form
      onSubmit={e => {
        e.preventDefault();
        run(async () => setPreview(await api('efforts/preview', payload())));
      }}
    >
      <h2>
        {protocol.name} · {protocol.version}
      </h2>
      {protocol.description && <p className="hint">{protocol.description}</p>}
      <ul className="muted">
        {(spec.calculations || []).map((c: Row) => (
          <li key={c.result}>{describeCalculation(c)}</li>
        ))}
      </ul>
      <div className="form-grid">
        <label>
          {L('Atleta', 'Athlete')}
          <select disabled={!!original} value={draft.athlete_id} onChange={e => edit('athlete_id', e.target.value)}>
            {state.athlete
              .filter((a: Row) => a.organization_id === org && a.status !== 'deleted')
              .map((a: Row) => (
                <option key={a.id} value={a.id}>
                  {a.surname} {a.name}
                </option>
              ))}
          </select>
        </label>
        <label>
          {L('Data', 'Date')}
          <input type="date" required value={draft.date} onChange={e => edit('date', e.target.value)} />
        </label>
        <label>
          {L('Peso · kg', 'Weight · kg')}
          <input
            type="number"
            step="any"
            min="0"
            value={draft.weight_kg}
            onChange={e => edit('weight_kg', e.target.value)}
          />
        </label>
        <label>
          {L('Fonte del peso', 'Weight source')}
          <select value={draft.weight_source} onChange={e => edit('weight_source', e.target.value)}>
            {[
              ['misurato', 'Misurato', 'Measured'],
              ['arrotondato', 'Arrotondato', 'Rounded'],
              ['dichiarato', 'Dichiarato', 'Declared'],
              ['derivato', 'Derivato', 'Derived'],
              ['stimato', 'Stimato', 'Estimated']
            ].map(([k, it, en]) => (
              <option key={k} value={k}>
                {L(it, en)}
              </option>
            ))}
          </select>
        </label>
        <label>
          {L('Origine', 'Source')}
          <select
            disabled={!!original}
            value={source}
            onChange={e => {
              setSource(e.target.value);
              setPreview(null);
            }}
          >
            <option value="manual">{L('Medie inserite a mano', 'Averages entered by hand')}</option>
            <option value="trace">{L('Tracciato FIT / CSV', 'FIT / CSV trace')}</option>
          </select>
        </label>
      </div>
      {source === 'manual' ? (
        <table>
          <thead>
            <tr>
              <th>{L('Prova', 'Effort')}</th>
              <th>{L('Potenza media · W', 'Mean power · W')}</th>
              <th>{L('FC media · bpm', 'Mean HR · bpm')}</th>
              <th>{L('FC massima · bpm (facoltativa)', 'Maximum HR · bpm (optional)')}</th>
            </tr>
          </thead>
          <tbody>
            {efforts.map((e, i) => (
              <tr key={e.number}>
                <td>
                  {e.number} · {clock(e.duration_s)}
                </td>
                {(['power_w', 'hr_bpm', 'hr_max_bpm'] as const).map(k => (
                  <td key={k}>
                    <input
                      aria-label={`${L('Prova', 'Effort')} ${e.number} · ${
                        {
                          power_w: L('potenza media', 'mean power'),
                          hr_bpm: L('FC media', 'mean HR'),
                          hr_max_bpm: L('FC massima', 'maximum HR')
                        }[k]
                      }`}
                      type="number"
                      step="any"
                      min="0"
                      value={manual[i][k]}
                      onChange={ev => {
                        setManual(m => m.map((r, j) => (j === i ? {...r, [k]: ev.target.value} : r)));
                        setPreview(null);
                      }}
                    />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <>
          <TraceImporter
            {...{api, run}}
            disabled={!!original}
            done={(r: Row) => {
              setTrace(r);
              setPreview(null);
              run(async () => {
                const s = await api('efforts/suggest', {protocol_id: protocol.id, trace_hash: r.hash});
                setSuggestion(s.efforts);
                setWindows(s.efforts.map((e: Row) => e.start_s));
              });
            }}
          />
          {trace && (
            <>
              <p className="hint">
                {L(
                  'Fuorigiri propone l’inizio di ogni prova; la durata viene dal protocollo. Controlla le finestre colorate sul grafico, poi conferma o sposta ogni inizio.',
                  'Fuorigiri proposes the start of each effort; the duration comes from the protocol. Check the shaded windows on the chart, then confirm or move each start.'
                )}
              </p>
              <label>
                {L('Clic sul grafico', 'Click on the chart')}
                <select value={target} onChange={e => setTarget(Number(e.target.value))}>
                  <option value={-1}>{L('Solo navigazione', 'Navigation only')}</option>
                  {efforts.map((e, i) => (
                    <option key={e.number} value={i}>
                      {L('Imposta inizio prova ', 'Set start of effort ')}
                      {e.number}
                    </option>
                  ))}
                </select>
              </label>
              <TestSignals
                test={{samples: trace.samples, settings: {effort_windows: shown}}}
                Plot={Plot}
                onPick={t => {
                  if (target >= 0) setWindow(target, Number(t.toFixed(1)));
                }}
              />
              <div className="form-grid">
                {efforts.map((e, i) => (
                  <div key={e.number}>
                    <TimeInput
                      label={`${L('Inizio prova', 'Start of effort')} ${e.number} (${clock(e.duration_s)})`}
                      value={windows[i] ?? null}
                      onChange={v => setWindow(i, v)}
                    />
                    {suggestion[i] && (
                      <small>
                        {suggestion[i].start_s == null
                          ? L('Nessuna proposta: indicare l’inizio.', 'No proposal: set the start.')
                          : suggestion[i].source === 'lap'
                            ? L('Proposta: inizio di un lap', 'Proposed: start of a lap')
                            : L('Proposta: potenza media più alta', 'Proposed: highest mean power')}
                      </small>
                    )}
                  </div>
                ))}
              </div>
            </>
          )}
        </>
      )}
      <label>
        {L('Note e condizioni', 'Notes and conditions')}
        <textarea value={draft.notes} onChange={e => edit('notes', e.target.value)} />
      </label>
      {original && (
        <label>
          {L('Motivo correzione', 'Reason for correction')}
          <input required value={draft.reason} onChange={e => edit('reason', e.target.value)} />
        </label>
      )}
      <FieldValues
        fields={protocol.custom_fields || []}
        values={draft.custom_values}
        onChange={v => edit('custom_values', v)}
      />
      <details>
        <summary>
          {L('Aggiungi osservazioni facoltative a questa prova', 'Add optional observations to this test')}
        </summary>
        <FieldSchemaEditor testOnly fields={draft.extra_fields} onChange={v => edit('extra_fields', v)} />
        <FieldValues
          fields={draft.extra_fields}
          values={draft.custom_values}
          onChange={v => edit('custom_values', v)}
        />
      </details>
      <FormActions>
        {!preview && (
          <button
            disabled={
              !draft.athlete_id || (source === 'trace' && (!trace || efforts.some((_, i) => windows[i] == null)))
            }
          >
            {L('Verifica anteprima', 'Check preview')}
          </button>
        )}
      </FormActions>
      {preview && (
        <>
          <EffortResults analysis={preview} />
          <FormActions>
            <button
              type="button"
              className="primary"
              onClick={e => {
                if (!validTimes(e.currentTarget)) return;
                run(async () =>
                  done(
                    await api(
                      original ? 'efforts/tests/' + original.id : 'efforts/tests',
                      payload(),
                      original ? 'PUT' : 'POST'
                    )
                  )
                );
              }}
            >
              {L('Conferma e archivia', 'Confirm and archive')}
            </button>
          </FormActions>
        </>
      )}
    </form>
  );
}
