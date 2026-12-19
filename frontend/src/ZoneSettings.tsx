import {useEffect, useState} from 'react';
import {DataTable, FormActions} from '@cycling-suite/ui';
import {ZoneEditor} from './features';
import {Dialog} from './Dialog';
import {language} from './i18n';
import {metricLabel, numberText} from './metrics';
type Row = Record<string, any>;

/** Percent bands of a scheme, e.g. "Z1 < 81 % · Z2 < 90 % · … · Z5 oltre". */
export function schemeBands(scheme: Row) {
  const en = language === 'en';
  return scheme.zones
    .map((z: Row) =>
      z.upper == null
        ? `${z.name} ${en ? 'above' : 'oltre'}`
        : `${z.name} ${z.inclusive ? '≤' : '<'} ${numberText(z.upper)} %`
    )
    .join(' · ');
}

const today = () => new Date().toLocaleDateString('en-CA');

/** ZONE-04: society default schemes, their history and the scheme library. */
export function ZoneSettings({
  organization,
  api,
  run,
  canEdit
}: {
  organization: Row;
  api: any;
  run: any;
  canEdit: boolean;
}) {
  const en = language === 'en';
  const [data, setData] = useState<Row | null>(null),
    [choosing, setChoosing] = useState(false),
    [creating, setCreating] = useState(false),
    [hr, setHr] = useState(''),
    [power, setPower] = useState(''),
    [past, setPast] = useState(false),
    [from, setFrom] = useState(today()),
    [notes, setNotes] = useState(''),
    [draft, setDraft] = useState<Row[]>([]),
    [busy, setBusy] = useState(false);
  const load = () => run(async () => setData(await api(`organizations/${organization.id}/zone-policy`)));
  useEffect(() => {
    load();
  }, [organization.id, organization.revision]);
  if (!data) return <p role="status">{en ? 'Loading zones…' : 'Caricamento zone…'}</p>;
  const byId: Row = Object.fromEntries(data.library.map((s: Row) => [s.id, s]));
  const label = (s: Row) => `${s.name} · v${s.version} · ${metricLabel(s.reference)}`;
  const submit = (path: string, body: Row, done: () => void) =>
    run(async () => {
      setBusy(true);
      try {
        setData(await api(`organizations/${organization.id}/${path}`, {base: data.organization_revision, ...body}));
        done();
      } finally {
        setBusy(false);
      }
    });
  return (
    <section className="panel protocol">
      <div className="panel-head">
        <h2>{en ? 'Training zone schemes' : 'Schemi delle zone di allenamento'}</h2>
        <button
          disabled={!canEdit}
          onClick={() => {
            setHr(data.current.period.hr);
            setPower(data.current.period.power);
            setPast(false);
            setFrom(today());
            setNotes('');
            setChoosing(true);
          }}
        >
          {en ? 'Change default scheme' : 'Cambia schema predefinito'}
        </button>
      </div>
      <details>
        <summary>{en ? 'How zones and references work' : 'Come funzionano zone e riferimenti'}</summary>
        <p>
          {en
            ? 'A zone is a percentage band of a reference value: for example Z4 = 94–102 % of the threshold heart rate (FTHR). The scheme defines the bands and which reference they use; the reference value comes from the athlete.'
            : 'Una zona è una fascia percentuale di un valore di riferimento: per esempio Z4 = 94–102 % della FC di soglia (FTHR). Lo schema stabilisce le fasce e quale riferimento usano; il valore viene dall’atleta.'}
        </p>
        <ul>
          <li>
            {en
              ? 'Society scheme (this section): default bands for new tests and for the automatic zones of every profile. Each change is kept in the history below; you choose whether it also applies to past tests.'
              : 'Schema della società (questa sezione): fasce predefinite per i nuovi test e per le zone automatiche di ogni profilo. Ogni cambio resta nello storico qui sotto; scegli tu se vale anche per i test passati.'}
          </li>
          <li>
            {en
              ? 'Athlete references (profile → References for zones): FTHR, maximum HR, threshold power, first and second thresholds or CP, from tests or entered with date, method and status. Provisional estimates (threshold from Pint − 10 W, FTHR = 0.91 × maximum HR) are calculated only on request.'
              : 'Riferimenti dell’atleta (profilo → Riferimenti per le zone): FTHR, FC massima, potenza di soglia, prima e seconda soglia o CP, dai test o inseriti con data, metodo e stato. Le stime provvisorie (soglia da Pint − 10 W, FTHR = 0,91 × FC massima) si calcolano solo su richiesta.'}
          </li>
          <li>
            {en
              ? 'Profile choice (profile → Choose zones): automatic (society scheme × latest reference), adopted from a test, or custom for that athlete only.'
              : 'Scelta del profilo (profilo → Scegli zone): automatica (schema della società × ultimo riferimento), adottata da un test oppure personalizzata per quel solo atleta.'}
          </li>
        </ul>
        <p className="muted">
          {en
            ? 'Saved test snapshots are never rewritten. Applying a scheme to the past changes how tests without a trace are read; tests with a trace keep the zones and times of their analysis.'
            : 'Le zone salvate nei test non vengono mai riscritte. Applicare uno schema al passato cambia la lettura dei test senza tracciato; i test con tracciato conservano zone e tempi della loro analisi.'}
        </p>
      </details>
      <div className="stats">
        {(['hr', 'power'] as const).map(channel => {
          const s = data.current.schemes[channel];
          return (
            <div className="stat" key={channel}>
              <small>{channel === 'hr' ? (en ? 'Heart rate' : 'Frequenza cardiaca') : en ? 'Power' : 'Potenza'}</small>
              <strong>
                {s.name} · v{s.version}
              </strong>
              <span>{metricLabel(s.reference)}</span>
              <p className="muted">{schemeBands(s)}</p>
            </div>
          );
        })}
      </div>
      <h3>{en ? 'History of default schemes' : 'Storico degli schemi predefiniti'}</h3>
      <DataTable
        rows={[...data.periods].reverse().map((p: Row) => ({...p, id: p.id}))}
        columns={[
          {
            key: 'from_date',
            label: en ? 'Applies to' : 'Si applica a',
            render: (p: Row) =>
              p.from_date
                ? (en ? 'tests from ' : 'test dal ') + p.from_date
                : en
                  ? 'all dates, also past'
                  : 'tutte le date, anche passate'
          },
          {key: 'hr', label: en ? 'HR' : 'FC', render: (p: Row) => (byId[p.hr] ? label(byId[p.hr]) : p.hr)},
          {
            key: 'power',
            label: en ? 'Power' : 'Potenza',
            render: (p: Row) => (byId[p.power] ? label(byId[p.power]) : p.power)
          },
          {
            key: 'saved_at',
            label: en ? 'Origin' : 'Origine',
            render: (p: Row) =>
              p.builtin
                ? en
                  ? 'Fuorigiri default'
                  : 'Predefinito di Fuorigiri'
                : (p.saved_at || '').slice(0, 10) + (p.notes ? ' · ' + p.notes : '')
          }
        ]}
      />
      <details>
        <summary>
          {en ? 'Available schemes' : 'Schemi disponibili'} ({data.library.length})
        </summary>
        <DataTable
          rows={data.library}
          columns={[
            {key: 'name', label: en ? 'Scheme' : 'Schema', render: (s: Row) => `${s.name} · v${s.version}`},
            {key: 'channel', label: en ? 'Channel' : 'Canale', render: (s: Row) => (s.channel === 'hr' ? 'FC' : 'W')},
            {key: 'reference', label: en ? 'Reference' : 'Riferimento', render: (s: Row) => metricLabel(s.reference)},
            {key: 'zones', label: en ? 'Bands' : 'Fasce', render: (s: Row) => schemeBands(s)},
            {key: 'origin', label: en ? 'Source' : 'Fonte'}
          ]}
        />
        <button
          disabled={!canEdit}
          onClick={() => {
            setDraft([
              {
                name: '',
                channel: 'hr',
                reference: 'fc_max_reference_bpm',
                zones: [
                  {name: 'Z1', upper: 70, inclusive: false},
                  {name: 'Z2', upper: null, inclusive: false}
                ]
              }
            ]);
            setCreating(true);
          }}
        >
          {en ? 'New scheme' : 'Nuovo schema'}
        </button>
      </details>
      {choosing && (
        <Dialog
          title={en ? 'Change default scheme' : 'Cambia schema predefinito'}
          editor
          busy={busy}
          onClose={() => setChoosing(false)}
        >
          <fieldset className="stacked-form" disabled={busy} style={{border: 0, padding: 0, margin: 0, minWidth: 0}}>
            <div className="form-grid">
              {(
                [
                  ['hr', hr, setHr, en ? 'Heart-rate scheme' : 'Schema FC'],
                  ['power', power, setPower, en ? 'Power scheme' : 'Schema potenza']
                ] as const
              ).map(([channel, value, set, title]) => (
                <label key={channel}>
                  {title}
                  <select value={value} onChange={e => set(e.target.value)}>
                    {data.library
                      .filter((s: Row) => s.channel === channel)
                      .map((s: Row) => (
                        <option key={s.id} value={s.id}>
                          {label(s)}
                        </option>
                      ))}
                  </select>
                  {byId[value] && <small>{schemeBands(byId[value])}</small>}
                </label>
              ))}
            </div>
            <fieldset className="import-mode">
              <legend>{en ? 'Which tests' : 'Quali test'}</legend>
              <label>
                <input type="radio" name="zone-past" checked={!past} onChange={() => setPast(false)} />
                {en ? 'Tests from this date' : 'Test con data dal'}
                <input
                  type="date"
                  value={from}
                  disabled={past}
                  onChange={e => setFrom(e.target.value)}
                  style={{width: 'auto'}}
                />
              </label>
              <label>
                <input type="radio" name="zone-past" checked={past} onChange={() => setPast(true)} />
                {en ? 'Also past tests (without a trace)' : 'Anche i test passati (senza tracciato)'}
              </label>
            </fieldset>
            <p className="hint">
              {en
                ? 'Profile zones in automatic mode always use the scheme in force today. Earlier choices remain in the history; saved test zones are not rewritten.'
                : 'Le zone automatiche dei profili usano sempre lo schema in vigore oggi. Le scelte precedenti restano nello storico; le zone salvate nei test non vengono riscritte.'}
            </p>
            <div className="form-grid">
              <label>
                {en ? 'Notes' : 'Note'}
                <input value={notes} maxLength={1000} onChange={e => setNotes(e.target.value)} />
              </label>
            </div>
            <FormActions>
              <button
                className="primary"
                disabled={!canEdit || busy || (!past && !from)}
                onClick={() =>
                  submit('zone-policy', {hr, power, apply_to_past: past, from_date: past ? null : from, notes}, () =>
                    setChoosing(false)
                  )
                }
              >
                {en ? 'Save default scheme' : 'Salva schema predefinito'}
              </button>
              <button disabled={busy} onClick={() => setChoosing(false)}>
                {en ? 'Cancel' : 'Annulla'}
              </button>
            </FormActions>
          </fieldset>
        </Dialog>
      )}
      {creating && (
        <Dialog
          title={en ? 'New zone scheme' : 'Nuovo schema di zone'}
          editor
          busy={busy}
          onClose={() => setCreating(false)}
        >
          <fieldset className="stacked-form" disabled={busy} style={{border: 0, padding: 0, margin: 0, minWidth: 0}}>
            <label>
              {en ? 'Channel' : 'Canale'}
              <select
                value={draft[0].channel}
                onChange={e =>
                  setDraft([
                    {
                      ...draft[0],
                      channel: e.target.value,
                      reference: e.target.value === 'hr' ? 'fc_max_reference_bpm' : 'threshold_w'
                    }
                  ])
                }
              >
                <option value="hr">{en ? 'Heart rate' : 'Frequenza cardiaca'}</option>
                <option value="power">{en ? 'Power' : 'Potenza'}</option>
              </select>
            </label>
            <ZoneEditor
              key={draft[0].channel}
              value={draft}
              onChange={setDraft}
              title={en ? 'Name, reference and upper limits' : 'Nome, riferimento e limiti superiori'}
            />
            <FormActions>
              <button
                className="primary"
                disabled={!canEdit || busy || !draft[0].name?.trim()}
                onClick={() => submit('zone-schemes', draft[0], () => setCreating(false))}
              >
                {en ? 'Add scheme' : 'Aggiungi schema'}
              </button>
              <button disabled={busy} onClick={() => setCreating(false)}>
                {en ? 'Cancel' : 'Annulla'}
              </button>
            </FormActions>
          </fieldset>
        </Dialog>
      )}
    </section>
  );
}
