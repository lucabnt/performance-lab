import {language, tr} from './i18n';
const terms: Record<string, [string, string, string]> = {
  VO2: [
    'VO₂peak / VO₂max / VT',
    'VO₂peak è il massimo consumo di ossigeno nella finestra analizzata; VO₂max richiede verifica. VT1/VT2 sono riferimenti ventilatori distinti dalle soglie del lattato.',
    'VO₂peak is peak oxygen uptake in the analysis window; VO₂max needs verification. VT1/VT2 are ventilatory references distinct from lactate thresholds.'
  ],
  quality: [
    'Copertura / MAE / RMSE',
    'Copertura: tempo con dati utilizzabili. MAE e RMSE descrivono l’errore assoluto medio e quadratico rispetto al target; non misurano la completezza dello step.',
    'Coverage is usable observation time. MAE and RMSE describe absolute and root-mean-square target error, separately from stage completeness.'
  ],
  Dmax: [
    'Dmax',
    'Metodo geometrico sulla curva lattato-carico; fit e variante sono espliciti. Non equivale automaticamente a MLSS (massimo stato stazionario del lattato).',
    'A geometric method on the lactate-load curve with an explicit fit and variant; not automatically equivalent to maximal lactate steady state (MLSS).'
  ],
  files: [
    'ERG / FIT / CSV',
    'ERG descrive il carico programmato, FIT registra l’attività, CSV è una tabella di dati. Un protocollo non è una prova eseguita.',
    'ERG describes planned load, FIT records an activity and CSV is tabular data. A protocol is not an executed test.'
  ],
  repeatability: [
    'TE / MDC95 / IC95',
    'TE è l’errore tipico; MDC95 è il cambiamento minimo rilevabile al 95% secondo il metodo. IC95 è un intervallo di confidenza, non una certezza individuale.',
    'TE is typical error; MDC95 is minimum detectable change at 95% using the stated method. CI95 is a confidence interval, not individual certainty.'
  ],
  MAP: [
    'MAP',
    'Potenza operativa dell’ultimo step completo; non è una misura diretta del VO₂max.',
    'Operational power of the last complete stage; not a direct VO₂max measurement.'
  ],
  FTHR: [
    'FTHR',
    'Frequenza cardiaca di soglia usata come riferimento per le zone FC. Fonte e metodo restano espliciti.',
    'Threshold heart rate used for HR zones; source and method are stated separately.'
  ],
  FTP: [
    'Potenza di soglia (Watt Soglia, FTP)',
    'Un’unica grandezza stimata con metodi diversi: valore dichiarato, coefficiente × MAP o prove da campo (FTP). Metodi diversi possono dare watt diversi: il metodo resta indicato e le serie non si uniscono. Non viene dedotta da una concentrazione di lattato.',
    'One quantity estimated by different methods: a stated value, coefficient × MAP or field efforts (FTP). Methods can give different watts, so the method is always shown and series are not merged. It is not inferred from a lactate concentration.'
  ],
  FC: ['FC · bpm', 'Frequenza cardiaca, in battiti al minuto.', 'Heart rate, in beats per minute.'],
  RPE: [
    'RPE',
    'Percezione dello sforzo: interpretare il numero con la scala dichiarata.',
    'Rating of perceived exertion; interpret using the stated scale.'
  ],
  mmol: [
    'mmol/L',
    'Concentrazione di lattato. I punti sono misure; i livelli tra prelievi sono stime, non soglie fisiologiche automatiche.',
    'Lactate concentration; samples are measured and intermediate levels estimated, not automatic physiological thresholds.'
  ],
  HRR: [
    'HRR',
    'Calo della FC rispetto al riferimento di fine sforzo, dopo il tempo di recupero indicato.',
    'Heart-rate decrease from the end-of-effort reference after the stated recovery time.'
  ],
  Wkg: [
    'W/kg',
    'Potenza divisa per massa corporea; verificare data e fonte del peso.',
    'Power divided by body mass; check the weight date and source.'
  ],
  HV: [
    'HV',
    'Velocità media di crescita della statura nell’intervallo, espressa in cm/anno; non una previsione.',
    'Average height velocity over an interval in cm/year; not a prediction.'
  ],
  PHV: [
    'PHV / APHV',
    'Picco di velocità di crescita / età al picco. Ricostruzioni longitudinali e stime antropometriche sono distinte.',
    'Peak height velocity / age at peak; longitudinal reconstructions and anthropometric estimates are distinct.'
  ],
  offset: [
    'Maturity offset',
    'Anni stimati prima (negativo) o dopo (positivo) il PHV, secondo un modello antropometrico con limiti individuali.',
    'Estimated years before (negative) or after (positive) PHV using an anthropometric model with individual limitations.'
  ],
  PAH: [
    '%PAH',
    'Percentuale della statura adulta prevista già raggiunta; dipende dalla fonte della previsione e dalla sua incertezza.',
    'Percentage of predicted adult height attained; depends on prediction source and uncertainty.'
  ],
  sync: [
    'Sync / backup',
    'La sincronizzazione scambia revisioni e può propagare errori. Un backup è una copia indipendente di cui provare il ripristino.',
    'Sync exchanges revisions and may propagate errors. A backup is an independent copy whose restoration should be tested.'
  ],
  OAuth: [
    'OAuth',
    'Autorizzazione dell’account cloud. Collegare l’account non garantisce accesso alla cartella né sincronizzazione riuscita.',
    'Cloud account authorization; connecting an account does not guarantee folder access or successful synchronization.'
  ],
  protocol: [
    'Protocollo / revisione',
    'Il protocollo definisce il test; la revisione conserva un cambiamento di dati o analisi. Versioni e metodi diversi non sono equivalenti automaticamente.',
    'A protocol defines the test; a revision preserves a data or analysis change. Different versions and methods are not automatically equivalent.'
  ],
  anaerobic: [
    'Picco / indice di fatica',
    'Picco e calo dipendono da finestra, durata e protocollo. Sprint e Wingate 15/30 s non vanno aggregati come equivalenti.',
    'Peak and decline depend on window, duration and protocol. Sprint and 15/30 s Wingate are not interchangeable.'
  ],
  group: [
    'Categoria / stagione / coorte',
    'Categoria è un gruppo, stagione è il periodo di appartenenza, coorte è l’anno di nascita; non sono la stessa aggregazione.',
    'Category is a group, season the membership period and cohort the birth year; these are different groupings.'
  ],
  stats: [
    'Media / mediana / IQR / mancanti',
    'La media usa tutti i valori validi; la mediana è il valore centrale; IQR è la distanza tra primo e terzo quartile. Le assenze non sono zero.',
    'Mean uses valid values; median is the middle value; IQR is the first-to-third quartile range. Missing values are not zero.'
  ]
};
export function Glossary({keys}: {keys: string[]}) {
  const rows = [...new Set(keys)].filter(k => terms[k]);
  if (!rows.length) return null;
  return (
    <aside className="glossary" aria-label={language === 'en' ? 'Terms on this page' : 'Termini di questa pagina'}>
      <h3>{language === 'en' ? 'Terms on this page' : 'Termini di questa pagina'}</h3>
      <dl>
        {rows.map(k => (
          <div key={k}>
            <dt>{tr(terms[k][0])}</dt>
            <dd>{terms[k][language === 'en' ? 2 : 1]}</dd>
          </div>
        ))}
      </dl>
    </aside>
  );
}
export const pageTerms: Record<string, string[]> = {
  athletes: ['MAP', 'Wkg', 'HV', 'PHV', 'offset', 'PAH'],
  tests: ['MAP', 'FTHR', 'FC', 'RPE', 'mmol', 'anaerobic', 'files'],
  protocols: ['protocol', 'MAP', 'anaerobic', 'files'],
  groups: ['group'],
  history: ['stats', 'group', 'MAP', 'Wkg', 'repeatability'],
  archive: ['sync', 'OAuth', 'protocol', 'files']
};
