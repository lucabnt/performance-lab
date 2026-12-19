import {numberText, metricLabel} from './metrics';
import {language} from './i18n';
import {thresholdCoefficient} from './thresholdReference';
import {thresholdKey, thresholdSource} from './thresholdPowerModel';
export function ReferenceSummary({test}: {test: Record<string, any>}) {
  const raw = test.analysis,
    ftp = thresholdKey(raw) === 'ftp_w',
    // Threshold power once, whatever the method; a second stated estimate is listed below.
    a = ftp ? {...raw, threshold_w: raw.ftp_w, threshold_wkg: raw.ftp_wkg} : raw,
    s = test.settings || {},
    en = language === 'en',
    coefficient = thresholdCoefficient(test),
    source = thresholdSource(raw) || s.threshold_source,
    estimated = ['stimata_da_map', 'stimata_da_pstep'].includes(source);
  return (
    <section aria-label={en ? 'Test summary' : 'Riepilogo del test'}>
      <h3>{en ? 'Test summary' : 'Riepilogo del test'}</h3>
      <div className="stats">
        {[
          ['map_w', en ? 'Operational MAP' : 'MAP operativa', 'W'],
          ['map_wkg', en ? 'Relative MAP' : 'MAP relativa', 'W/kg'],
          ['threshold_w', en ? 'Threshold power' : 'Potenza di soglia', 'W'],
          ['threshold_wkg', en ? 'Relative threshold power' : 'Potenza di soglia relativa', 'W/kg'],
          ['fthr_bpm', 'FTHR', 'bpm'],
          ['fc_max_test_bpm', en ? 'Observed maximum heart rate' : 'FC massima osservata', 'bpm']
        ].map(([k, name, unit]) => (
          <div className="stat" key={k}>
            <small>{name}</small>
            <strong>
              {numberText(a[k])} {unit}
            </strong>
            <span>
              {k === 'map_w'
                ? !!a.steps?.length
                  ? en
                    ? 'Last complete stage'
                    : 'Ultimo step completo'
                  : a.pstep_source
                    ? (en ? 'Final step power (Pstep) · origin: ' : 'Potenza finale a step (Pstep) · origine: ') +
                      a.pstep_source
                    : (en ? 'Source: ' : 'Fonte: ') + (a.source || 'legacy')
                : k === 'map_wkg' || k === 'threshold_wkg'
                  ? en
                    ? 'Weight associated with this test'
                    : 'Peso associato al test'
                  : k === 'threshold_w'
                    ? metricLabel(source || 'n.d.')
                    : k === 'fc_max_test_bpm'
                      ? ['manual-1', 'historical-1'].includes(a.engine)
                        ? en
                          ? 'Stated result'
                          : 'Risultato dichiarato'
                        : en
                          ? 'During effort'
                          : 'Nel tratto di sforzo'
                      : en
                        ? 'Stated reference; not derived from MAP'
                        : 'Riferimento dichiarato; non derivato dalla MAP'}
            </span>
            {k === 'threshold_w' && coefficient != null && (
              <p>
                {en ? 'MAP → threshold coefficient: ' : 'Coefficiente MAP → soglia: '}
                {new Intl.NumberFormat(language, {maximumFractionDigits: 10}).format(coefficient)} (
                {new Intl.NumberFormat(language, {style: 'percent', maximumFractionDigits: 8}).format(coefficient)})
              </p>
            )}
            {k === 'threshold_w' && estimated && coefficient == null && (
              <p>
                {en ? 'Coefficient unavailable in the saved data.' : 'Coefficiente non disponibile nei dati salvati.'}
              </p>
            )}
            {k === 'threshold_w' && estimated && coefficient != null && a.map_w != null && a.threshold_w != null && (
              <p>
                {numberText(a.map_w)} W ×{' '}
                {new Intl.NumberFormat(language, {maximumFractionDigits: 10}).format(coefficient)}
                {Math.abs(a.map_w * coefficient - a.threshold_w) < 1e-8 ? ' = ' : ' ≈ '}
                {numberText(a.threshold_w)} W
              </p>
            )}
            {k === 'threshold_w' && coefficient != null && !estimated && (
              <small>{en ? 'Stored coefficient not applied' : 'Coefficiente conservato ma non applicato'}</small>
            )}
            {a.preset && k === 'threshold_w' && (
              <small>
                {a.preset.name} · {a.preset.version}
              </small>
            )}
          </div>
        ))}
      </div>
      {[ftp ? null : a.ftp_w, a.map_alt_w, a.partial_step_s, a.report_peak_w, a.report_peak_alt_w].some(
        v => v != null
      ) && (
        <dl className="details-grid">
          {(
            [
              ['ftp_w', en ? 'Other estimate: stated FTP' : 'Altra stima: FTP dichiarata', 'W'],
              ['map_alt_w', en ? 'Interpolated power (Pint)' : 'Potenza interpolata (Pint)', 'W'],
              ['partial_step_s', en ? 'Seconds in the incomplete stage' : 'Secondi nel gradino incompleto', 's'],
              ['report_peak_w', en ? 'Reported maximum (not MAP)' : 'Massimo a referto (non è la MAP)', 'W'],
              ['report_peak_alt_w', en ? 'Alternative reported maximum' : 'Massimo alternativo a referto', 'W']
            ] as const
          )
            .filter(([k]) => a[k] != null && !(k === 'ftp_w' && ftp))
            .map(([k, name, unit]) => (
              <div key={k}>
                <dt>{name}</dt>
                <dd>
                  {numberText(a[k])} {unit}
                </dd>
              </div>
            ))}
        </dl>
      )}
      <p className="muted">
        {en
          ? 'Zone boundaries use the reference saved with this test. Fixed lactate concentrations are not automatic LT1/LT2/FTP values.'
          : 'Le zone usano il riferimento salvato in questo test. I livelli fissi di lattato non equivalgono automaticamente a LT1/LT2/FTP.'}
      </p>
    </section>
  );
}
