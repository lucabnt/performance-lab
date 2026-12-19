import {language, tr} from './i18n';
/** Title, Italian and English definition. A term listed for a page must be something that page shows. */
const terms = {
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
    'Media / mediana / mancanti',
    'La media usa tutti i valori validi; la mediana è il valore centrale. Le assenze non sono zero.',
    'Mean uses valid values; median is the middle value. Missing values are not zero.'
  ],
  zones: [
    'Zone di allenamento',
    'Fasce percentuali di un riferimento, per esempio FTHR per la FC o potenza di soglia per i watt. Dipendono dallo schema e dal riferimento indicati.',
    'Percentage bands of a reference, such as FTHR for HR or threshold power for watts. They depend on the stated scheme and reference.'
  ],
  P1P2: [
    'Prima e seconda soglia (P1/P2, LT1/LT2)',
    'Potenza o FC alla prima e alla seconda soglia, da profilo di lattato o test ventilatorio. Non coincidono automaticamente con potenza di soglia e FTHR.',
    'Power or HR at the first and second thresholds, from a lactate profile or ventilatory test. They do not automatically match threshold power and FTHR.'
  ],
  CP: [
    'CP',
    'Potenza critica, ricavata da più prove massimali di durata diversa. È un riferimento distinto dalla potenza di soglia.',
    'Critical power, derived from several maximal efforts of different duration. It is a separate reference from threshold power.'
  ],
  BMI: [
    'IMC (BMI)',
    'Peso in kg diviso per il quadrato della statura in metri, dalla stessa rilevazione. È descrittivo, senza classificazione automatica.',
    'Weight in kg divided by height in metres squared, from the same measurement. Descriptive, with no automatic classification.'
  ],
  WebDAV: [
    'WebDAV',
    'Accesso a una cartella su un server, per esempio Nextcloud, usata per scambiare i dati fra dispositivi e collaboratori.',
    'Access to a folder on a server, such as Nextcloud, used to exchange data between devices and collaborators.'
  ]
} satisfies Record<string, [string, string, string]>;
export type Term = keyof typeof terms;
export function Glossary({keys}: {keys: Term[]}) {
  const rows = [...new Set(keys)];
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
export const pageTerms: Record<string, Term[]> = {
  athletes: ['FTP'],
  athlete: ['FTP', 'MAP', 'Wkg', 'zones', 'FTHR', 'FC', 'P1P2', 'CP', 'BMI', 'HV', 'PHV', 'offset', 'PAH'],
  tests: ['FTP', 'FTHR', 'MAP', 'anaerobic', 'files'],
  protocols: ['protocol', 'FTP', 'FTHR', 'MAP', 'anaerobic', 'files'],
  groups: ['group'],
  history: ['stats', 'group', 'FTP', 'MAP', 'Wkg', 'FTHR', 'FC', 'mmol', 'VO2', 'anaerobic', 'repeatability'],
  'archive-import': ['files', 'protocol', 'FTP', 'MAP', 'FTHR'],
  'archive-export': ['files', 'protocol'],
  'archive-backup': ['sync'],
  'archive-sync': ['sync', 'WebDAV', 'OAuth'],
  'archive-society': ['zones', 'FTP', 'FTHR', 'P1P2', 'CP']
};
const incremental: Term[] = ['MAP', 'FTP', 'FTHR', 'FC', 'RPE'];
export const modalTerms: Record<string, Term[]> = {
  test: [...incremental, 'mmol', 'HRR'],
  'manual-test': incremental,
  'historical-test': incremental,
  'efforts-test': ['FTP', 'FTHR', 'FC', 'protocol'],
  'anaerobic-test': ['anaerobic', 'protocol'],
  'custom-test': ['protocol'],
  'test-choice': ['protocol'],
  protocol: ['protocol', 'files'],
  'protocol-editor': ['protocol', 'FTP', 'FTHR'],
  measurement: ['HV', 'PHV', 'PAH'],
  group: ['group'],
  'group-membership': ['group'],
  membership: ['group']
};
