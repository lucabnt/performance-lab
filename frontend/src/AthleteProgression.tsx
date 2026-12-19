import {tr} from './i18n';
import {useEffect, useState} from 'react';
import {progressionSeries, seriesConnector} from './athleteProgressionModel';
import {seriesStyles} from './seriesStyleModel';
import {metricLabel as baseLabel} from './metrics';
type Row = Record<string, any>;
export function AthleteProgression({
  tests,
  protocols,
  colors,
  metric,
  setMetric,
  metrics,
  label,
  Plot
}: {
  tests: Row[];
  protocols: Row[];
  colors: Map<string, string>;
  metric: string;
  setMetric: (m: string) => void;
  metrics: string[];
  label: (m: string) => string;
  Plot: any;
}) {
  const [selection, setSelection] = useState<string[] | null>(null);
  useEffect(() => setSelection(null), [metric]);
  const series = progressionSeries(tests, protocols, metric);
  const selected = selection ?? series.slice(0, metric.startsWith('threshold_power_') ? 4 : 1).map(s => s.id),
    shown = series.filter(s => selected.includes(s.id));
  // From all the series, so that hiding one does not change the others.
  const styles = seriesStyles(series, colors);
  const connector = metric.startsWith('threshold_power_') ? seriesConnector(shown, metric) : null;
  // UI-VUOTI-01: without any test the progression has nothing to show.
  if (!tests.length) return null;
  return (
    <section className="panel protocol">
      <div className="panel-head">
        <h2>{tr(metric === 'map_w' ? 'MAP storiche' : 'Progressione')}</h2>
        <label>
          {tr('Metrica storico')}
          <select value={metric} onChange={e => setMetric(e.target.value)}>
            {[...new Set(metrics)].map(m => (
              <option key={m} value={m}>
                {label(m)}
              </option>
            ))}
          </select>
        </label>
      </div>
      {!series.length ? (
        <p className="hint">
          {tr(
            'Nessun valore disponibile per questa metrica. I risultati mancanti non valgono zero; W/kg con peso solo stimato sono esclusi.'
          )}
        </p>
      ) : (
        <>
          <details>
            <summary>
              {tr('Serie della progressione (')}
              {shown.length}/4)
            </summary>
            <p>
              {tr(
                'Protocolli, metodi e origini della soglia restano distinti. Scegli fino a quattro serie da affiancare.'
              )}
            </p>
            <div className="history-series">
              {series.map(s => (
                <label className="history-series-option" key={s.id}>
                  <input
                    type="checkbox"
                    checked={selected.includes(s.id)}
                    disabled={selected.length >= 4 && !selected.includes(s.id)}
                    onChange={e =>
                      setSelection(e.target.checked ? [...selected, s.id] : selected.filter(id => id !== s.id))
                    }
                  />
                  <span>
                    <strong>
                      {s.code} · {s.title}
                    </strong>
                    <small>
                      {tr(s.method)} {tr('· origine soglia:')} {baseLabel(s.source)} · {s.valid} {tr('valori validi')}
                    </small>
                  </span>
                </label>
              ))}
            </div>
          </details>
          {shown.length ? (
            <Plot
              data={[
                ...shown.map(s => ({
                  x: s.tests.map((t: Row) => t.date),
                  y: s.tests.map((t: Row) => t.analysis[metric]),
                  text: s.tests.map((t: Row) => t.id),
                  name: s.code + ' · ' + s.title,
                  type: 'scatter',
                  mode: 'lines+markers',
                  marker: {size: 8, ...styles.get(s.id)},
                  line: {color: styles.get(s.id)!.color},
                  connectgaps: false
                })),
                ...(connector
                  ? [
                      {
                        ...connector,
                        name: tr('Cambio di metodo o protocollo'),
                        type: 'scatter',
                        mode: 'lines',
                        line: {color: '#8593a5', width: 1.5, dash: 'dash'},
                        hoverinfo: 'skip',
                        connectgaps: false,
                        meta: {connector: true}
                      }
                    ]
                  : [])
              ]}
              layout={{
                height: 360,
                yaxis: {title: {text: label(metric)}},
                xaxis: {title: {text: tr('Data della prova')}, type: 'date'},
                legend: {orientation: 'h', y: -0.25},
                margin: {l: 65, r: 20, t: 25, b: 100}
              }}
            />
          ) : (
            <p>{tr('Seleziona almeno una serie.')}</p>
          )}
          {connector && (
            <p className="muted">
              {tr(
                'Il tratteggio collega test con metodi o protocolli diversi: la differenza può dipendere dal metodo e non solo dall’atleta.'
              )}
            </p>
          )}
          <div className="history-series-key">
            {shown.map(s => (
              <p key={s.id}>
                <strong>
                  {s.code} · {s.title}
                </strong>
                <small>
                  {tr(s.method)} {tr('· origine soglia:')} {baseLabel(s.source)}
                </small>
              </p>
            ))}
          </div>
        </>
      )}
    </section>
  );
}
