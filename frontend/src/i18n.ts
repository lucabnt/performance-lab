import {rememberedLanguage, type Preferences} from './devicePreferences';
export let language = localStorage.getItem('fuorigiri-language') === 'en' ? 'en' : 'it';
export async function initializeLanguage(load: () => Promise<Preferences>) {
  language = await rememberedLanguage(load, language);
  localStorage.setItem('fuorigiri-language', language);
  document.documentElement.lang = language;
}
document.documentElement.lang = language === 'en' ? 'en' : 'it';
const translations: Record<string, string> = {
  'Avvisi non bloccanti: conservati i dati descrittivi precedenti.':
    'Non-blocking warnings: previous descriptive data retained.',
  'Valore conservato': 'Retained value',
  'Valore nel CSV': 'CSV value',
  Operazione: 'Operation',
  'Integra rilevazione': 'Complete existing observation',
  'Nuova rilevazione': 'New observation',
  'Campi da integrare': 'Fields to add',
  'L’import completa solo le misure mancanti. Fonte e origine aiutano a riconoscere le rilevazioni: se differiscono, i valori precedenti sono conservati con un avviso non bloccante. Misure discordanti o integrazioni ambigue richiedono una correzione dal profilo.':
    'Only missing measurements are added. Source and origin help identify observations: differences retain the previous values and produce a non-blocking warning. Conflicting measurements or ambiguous additions require editing from the profile.',
  'Altezza perineale · cm': 'Perineal height · cm',
  'Perineale/statura · %': 'Perineal height/height · %',
  'Elimina rilevazione': 'Delete measurement',
  Dettagli: 'Details',
  Azioni: 'Actions',
  'Elimina test': 'Delete test',
  'Rilevazioni eliminate': 'Deleted measurements',
  'Test eliminati': 'Deleted tests',
  'Elemento eliminato. Puoi ripristinarlo dalla sezione degli elementi eliminati.':
    'Item deleted. You can restore it from the deleted items section.',
  'Elemento ripristinato.': 'Item restored.',
  'L’elemento sarà escluso dagli elenchi e dai calcoli correnti. Potrai ripristinarlo dalla sezione degli elementi eliminati. Le revisioni, i file originali e le analisi già conservate rimangono disponibili.':
    'The item will be excluded from current lists and calculations. You can restore it from the deleted items section. Revisions, original files and previously saved analyses remain available.',
  'Correggi rilevazione': 'Edit measurement',
  'Correggi test': 'Edit test',
  'Ultimo scambio riuscito': 'Last successful exchange',
  'Sincronizzazione automatica non avviata. Nuovo tentativo programmato.':
    'Automatic synchronization could not start. A retry is scheduled.',
  'Collegamenti a Intervals.icu': 'Intervals.icu links',
  'Abilita collegamenti a Intervals.icu': 'Enable Intervals.icu links',
  'ID atleta Intervals.icu': 'Intervals.icu athlete ID',
  'Facoltativo: i seguito dalle cifre del tuo ID.': 'Optional: i followed by the digits of your ID.',
  'Vedi su Intervals.icu': 'View on Intervals.icu',
  'Impostazione della società condivisa fra dispositivi. Gli ID restano conservati quando disattivi la funzione. Il collegamento apre il sito, senza importare attività o richiedere credenziali in Fuorigiri.':
    'Society setting shared across devices. IDs are preserved when disabled. The link opens the website without importing activities or requesting credentials in Fuorigiri.',
  'Sincronizza automaticamente su questo dispositivo per questa società':
    'Automatically sync this society on this device',
  'Con una connessione configurata: all’apertura della società, circa 10 secondi dopo le modifiche e ogni 5 minuti mentre Fuorigiri è aperto. Se lo scambio fallisce, riprova con attese crescenti. Il lavoro offline resta disponibile.':
    'With a configured connection: when opening the society, about 10 seconds after changes and every 5 minutes while Fuorigiri is open. Failed exchanges are retried with increasing delays. Offline work remains available.',

  'Aggiungi atleti al gruppo': 'Add athletes to group',
  'Seleziona gruppo o stagione': 'Select a group or season',
  'IMC (BMI) · kg/m²': 'BMI · kg/m²',
  'Storico IMC (BMI)': 'BMI history',
  'IMC = peso / statura² (kg/m²), calcolato solo da peso e statura della stessa rilevazione. La fonte resta quella dei dati originali. È un dato descrittivo: non misura la composizione corporea e non classifica salute o prestazione. Per i giovani l’interpretazione richiede riferimenti per età e sesso.':
    'BMI = weight / height² (kg/m²), calculated only from weight and height in the same measurement. The source remains that of the original data. It is descriptive: it does not measure body composition or classify health or performance. Interpretation for young people requires age- and sex-specific references.',
  'Importa CSV': 'Import CSV',
  'Importazioni CSV': 'CSV imports',
  'Istruzioni e formato CSV': 'CSV format and instructions',
  'Report completo dell’archivio': 'Complete archive report',
  'Società completa oppure una sua vista: gruppo, gruppo per anno/stagione, atleta con storico. Stessi criteri e sezioni; dati individuali riportati una sola volta.':
    'The entire club or a scoped view: group, group and season, or athlete history. The same criteria and sections apply; individual records appear once.',
  'Intera società': 'Entire club',
  'Anno / stagione': 'Year / season',
  'Anteprima contenuto': 'Preview contents',
  'Esporta PDF': 'Export PDF',
  'Esporta Markdown + grafici': 'Export Markdown and charts',
  'Preparazione anteprima…': 'Preparing preview…',
  'Generazione PDF…': 'Generating PDF…',
  'Generazione Markdown e grafici…': 'Generating Markdown and charts…',
  'Preparazione del contenuto in corso.': 'Preparing the report contents.',
  'Elaborazione in corso. Il download partirà al termine: non serve premere nuovamente.':
    'Processing. The download will start when ready; there is no need to click again.',
  misure: 'measurements',
  'viste aggregate. L’export include le schede individuali e il catalogo dei protocolli usati.':
    'aggregate views. The export includes individual profiles and the protocols used.',
  'ID, nome e cognome riconciliati. Date AAAA-MM-GG; fine vuota = in corso. Gruppo = categoria; sottogruppo = stagione (es. 2024). Anteprima dei gruppi da creare.':
    'Match athlete ID, first and last name. Dates YYYY-MM-DD; blank end means ongoing. Group is the category; subgroup is the season (e.g. 2024). New groups are shown in the preview.',
  'Appartenenze storiche e future': 'Historical and future memberships',
  'Data inizio': 'Start date',
  'Data fine': 'End date',
  'Sottogruppo / stagione': 'Subgroup / season',
  'Scarica CSV di esempio': 'Download example CSV',
  'Nuove categorie e stagioni:': 'New categories and seasons:',
  'Una riga per appartenenza: lo stesso atleta può comparire in più stagioni. Sottogruppo identifica la stagione; i gruppi mancanti vengono proposti in anteprima. Gli esempi sono sintetici: sostituisci ID, nomi e date con i tuoi dati.':
    'One row per membership: the same athlete can appear in several seasons. Subgroup identifies the season; missing groups are proposed in the preview. Examples are synthetic: replace IDs, names and dates with your own data.',

  'Gruppo o stagione eliminati': 'Deleted group or season',
  'Modifica categoria': 'Edit category',
  'Elimina categoria': 'Delete category',
  'Modifica stagione': 'Edit season',
  'Elimina stagione': 'Delete season',
  'Mostra gruppi e stagioni eliminati': 'Show deleted groups and seasons',
  'Gruppi e stagioni eliminati': 'Deleted groups and seasons',
  'Se la categoria è eliminata, ripristinala prima delle sue stagioni.':
    'If the category is deleted, restore it before its seasons.',
  'Modifica gruppo o stagione': 'Edit group or season',
  'Elimina gruppo o stagione': 'Delete group or season',
  'Verrà rimosso dalle scelte attive. Atleti, test e appartenenze storiche restano conservati. Potrai ripristinarlo.':
    'It will be removed from active choices. Athletes, tests and historical memberships are preserved. You can restore it.',
  'Sposta o elimina prima le stagioni attive della categoria.': 'Move or delete the category’s active seasons first.',
  'Conferma eliminazione': 'Confirm deletion',

  'Aggiungi stagione': 'Add season',
  'Aggiungi una stagione per preparare la rosa.': 'Add a season to prepare the roster.',
  'Mostra gli atleti attuali della categoria': 'Show current athletes in the category',
  'Senza stagione': 'Without a season',
  Futura: 'Future',
  'Atleti nella stagione:': 'Athletes in the season:',
  'Atleti attuali:': 'Current athletes:',
  'Appartenenze nel periodo:': 'Memberships during:',
  Attuali: 'Current',
  'Crea la categoria, poi aggiungi le sue stagioni.': 'Create the category, then add its seasons.',
  'Aggiungi a un gruppo': 'Add to a group',
  'Aggiungi atleti': 'Add athletes',
  'Atleta già assegnato al gruppo nel periodo indicato.':
    'Athlete already assigned to this group during the selected period.',
  'Gli atleti già assegnati nel periodo indicato non sono selezionabili.':
    'Athletes already assigned during the selected period cannot be selected.',
  'Seleziona tutti i risultati della ricerca': 'Select all search results',
  'Atleti selezionati:': 'Selected athletes:',
  Seleziona: 'Select',
  Appartenenza: 'Membership',
  'Già assegnato nel periodo': 'Already assigned during this period',
  Disponibile: 'Available',
  'Nessun atleta corrisponde alla ricerca.': 'No athletes match the search.',
  'Crea prima un gruppo nella sezione Società e gruppi.': 'Create a group in Club and groups first.',
  'Conferma assegnazione': 'Confirm assignment',
  'Appartenenze aggiunte:': 'Memberships added:',

  'Test aerobici': 'Aerobic tests',
  'Test anaerobici': 'Anaerobic tests',
  'ID atleta': 'Athlete ID',
  'ID test': 'Test ID',
  'MAP operativa · W': 'Operational MAP · W',
  'Soglia · W': 'Threshold · W',
  'FC massima · bpm': 'Maximum HR · bpm',
  'Tipo di test': 'Test type',
  'Non documentato': 'Not documented',
  'Durata · s': 'Duration · s',
  'Picco · W': 'Peak · W',
  'Media · W': 'Mean · W',
  'Tipo di importazione': 'Import type',
  'Scarica modello CSV vuoto': 'Download blank CSV template',
  'CSV da importare': 'CSV to import',
  'Nuovi protocolli di archivio:': 'New archive protocols:',
  'Importa prima le anagrafiche. Per associare i dati agli atleti usa atleta_id, non il nome.':
    'Import athletes first. Link data using atleta_id, not the name.',
  'Il modello contiene soltanto le intestazioni. Compila una riga per atleta, rilevazione o test; lascia vuoti i valori non disponibili.':
    'The template contains headers only. Enter one row per athlete, measurement or test; leave unavailable values blank.',
  'Per nuovi protocolli compila tipo_test e durata_s: sprint (3–10 s), wingate15 (15 s), wingate30 (30 s). ANA-15-070 resta compatibile con i CSV storici. I risultati importati sono riepiloghi dichiarati, senza ricalcolo dai campioni.':
    'For new protocols fill in tipo_test and durata_s: sprint (3–10 s), wingate15 (15 s), wingate30 (30 s). ANA-15-070 remains compatible with historical CSVs. Imported results are declared summaries, without recalculation from samples.',
  'Sprint breve, Wingate 15 s o 30 s: indicare tipo_test (sprint, wingate15, wingate30) e durata_s. Il solo codice storico ANA-15-070 conserva la compatibilità a 15 s e 0,70 N·m/kg.':
    'Short sprint, Wingate 15 s or 30 s: specify tipo_test (sprint, wingate15, wingate30) and durata_s. Only the historical code ANA-15-070 retains compatibility at 15 s and 0.70 N·m/kg.',

  Origine: 'Origin',
  'Record mostrati nell’anteprima:': 'Records shown in preview:',
  misurato: 'Measured',
  arrotondato: 'Rounded',
  dichiarato: 'Declared',
  derivato: 'Derived',
  stimato: 'Estimated',
  'Nessun errore rilevato.': 'No errors found.',
  'Anno di nascita': 'Birth year',
  Sì: 'Yes',
  Attivo: 'Active',
  Archiviato: 'Archived',
  'Comandi grafico': 'Chart controls',
  'Apertura società…': 'Opening club…',
  'Nessuna società aperta': 'No club open',
  'Apertura non riuscita': 'Unable to open archive',
  'Lettura dei dati locali. Non è necessaria una connessione Internet.':
    'Reading local data. An Internet connection is not required.',
  'I dati locali sono conservati. Riprova ad aprire l’archivio.':
    'Local data are preserved. Try opening the archive again.',
  Riprova: 'Try again',
  'Esplora grafico': 'Explore chart',
  'Grafico e valori': 'Chart and values',
  'Scorri pagina': 'Scroll page',
  Esplora: 'Explore',
  Zoom: 'Zoom',
  'Ripristina vista': 'Reset view',
  'Vista ampia': 'Expanded view',
  'Trascina per spostare o selezionare lo zoom; tocca un punto per i valori. Torna a Scorri pagina per scorrere sul grafico.':
    'Drag to pan or select a zoom area; tap a point for values. Choose Scroll page to scroll over the chart.',
  'Scorri liberamente la pagina. Attiva Esplora per leggere i punti o Zoom per ingrandire. I valori sono disponibili anche in tabella.':
    'Scroll the page freely. Enable Explore to read points or Zoom to magnify. Values are also available in the table.',
  'Grafico non disponibile': 'Chart unavailable',
  'Caricamento grafico…': 'Loading chart…',
  'I dati rimangono consultabili nella tabella. Puoi riprovare.':
    'Data remain available in the table. You can try again.',
  'Il grafico viene preparato sul dispositivo.': 'The chart is being prepared on this device.',
  'Valori e riepilogo del grafico': 'Chart values and summary',
  serie: 'series',
  'Valori originali disponibili, con unità nel nome della serie. I dati mancanti sono indicati con —; le righe non implicano tempi uguali tra serie diverse.':
    'Available original values, with units in the series name. Missing values are shown as —; rows from different series do not imply identical times.',
  'Riepilogo serie': 'Series summary',
  Serie: 'Series',
  Valori: 'Values',
  Minimo: 'Minimum',
  Massimo: 'Maximum',
  'Dati del grafico': 'Chart data',
  Ascissa: 'X coordinate',
  Valore: 'Value',
  Precedenti: 'Previous',
  Successivi: 'Next',
  'Grafici del test': 'Test charts',
  'Tracciato e misure registrate': 'Recorded trace and measurements',
  'Canali sovrapposti': 'Overlaid channels',
  'Riepilogo società': 'Club summary',
  'Guida ai test': 'Test guide',
  Indietro: 'Back',
  'Filtri atleti': 'Athlete filters',
  'Filtri test': 'Test filters',
  'Nascita da completare': 'Birth information missing',
  'Cerca atleta, protocollo o data': 'Search athlete, protocol or date',
  'Tutti i protocolli': 'All protocols',
  'Nessun test corrisponde ai filtri.': 'No tests match these filters.',
  'Risultato principale': 'Main result',
  'Altri risultati e riferimenti facoltativi': 'Other optional results and references',

  'Apri menu': 'Open menu',
  Menu: 'Menu',
  Sezioni: 'Sections',
  Info: 'About',
  SOCIETÀ: 'CLUB',
  'Gestisci società': 'Manage clubs',
  'Apri archivio locale precedente': 'Open previous local archive',
  'Anteprima di sviluppo': 'Development preview',
  'Solo scheda d’archivio, senza step': 'Archive record only, without stages',
  'Protocollo d’archivio senza step. Utilizzabile con risultati manuali.':
    'Archive protocol without stages. Available for manually entered results.',
  'Richiede un protocollo con step': 'Requires a protocol with stages',
  'Non hai un file?': 'No recording file?',
  'Inserisci solo dati manuali': 'Enter manual results only',
  'Test con dati manuali': 'Test with manual results',
  'Non richiede FIT né step del protocollo. I risultati rimangono dichiarati e non verificati sul tracciato. Lascia vuoti i valori non disponibili.':
    'No FIT file or protocol stages required. Results remain declared and are not verified against a recording. Leave unavailable values blank.',
  'Risultato dichiarato': 'Declared result',
  'Facoltativo per una stagione: usa il nome della categoria': 'Optional for a season: inherits the category name',
  Grafico: 'Chart',
  'Aggregazione selezionata': 'Selected grouping',
  'Copertura dati e valori mancanti': 'Data coverage and missing values',
  'Confronti individuali e variazioni antropometriche': 'Individual comparisons and anthropometric changes',
  'Importazione in blocco da CSV': 'Bulk CSV import',
  'Colonne obbligatorie:': 'Required columns:',
  'Colonne facoltative': 'Optional columns',
  'Anagrafiche atleti': 'Athlete profiles',
  'Condivisione e collaboratori': 'Sharing and collaborators',
  'Impostazioni avanzate': 'Advanced settings',
  'Scambio precedente con chiave condivisa': 'Previous exchange with shared key',
  'Nome operatore': 'Operator name',
  'Nome collaboratore': 'Collaborator name',
  'Società creata. Selezionala dal menu laterale.': 'Club created. Select it from the sidebar.',
  'Società associata. Selezionala e acquisisci i dati dalla cartella condivisa.':
    'Club linked. Select it and receive data from the shared folder.',
  'I report esportati saranno disponibili anche qui.': 'Exported reports will also be available here.',
  'Per gli inviti personali crea una società separata da Gestisci società. L’archivio precedente resta accessibile dal selettore.':
    'Create a separate club from Manage clubs to use personal invitations. The previous archive remains accessible in the selector.',

  'Correggi risultato storico': 'Correct historical result',
  'Salva nuova revisione': 'Save new revision',
  'Mostra gli atleti': 'Show athletes',
  'Suggerimenti in assenza di misure': 'Suggestions when measurements are unavailable',
  'Valori facoltativi con fonte e popolazione. Il test li userà soltanto dopo una scelta esplicita, come stime.':
    'Optional values with source and population. A test uses them only after an explicit choice, as estimates.',
  Popolazione: 'Population',
  'Salva suggerimenti': 'Save suggestions',
  'Variazioni antropometriche': 'Anthropometric changes',
  'Variazioni descrittive fra rilevazioni. La velocità annualizzata non è una previsione di crescita.':
    'Descriptive changes between measurements. Annualized rate is not a growth prediction.',
  Giorni: 'Days',
  'Per anno': 'Per year',
  'Confronto sugli stessi atleti': 'Comparison of the same athletes',
  'Prima stagione': 'First season',
  'Seconda stagione': 'Second season',
  Confronta: 'Compare',
  'coppie comparabili': 'comparable pairs',
  'risultati senza coppia': 'unpaired results',
  Atleti: 'Athletes',
  'Test e analisi': 'Tests and analysis',
  Protocolli: 'Protocols',
  'Società e gruppi': 'Clubs and groups',
  'Storici e confronti': 'History and comparisons',
  'Archivio e scambio': 'Archive and exchange',
  'Archivio precedente / locale': 'Previous / local archive',
  'ARCHIVIO ATTIVO': 'ACTIVE ARCHIVE',
  Società: 'Club',
  'Seleziona società': 'Select club',
  'Archivio locale': 'Local archive',
  'Disponibile anche senza Internet': 'Available offline',
  'v0.2 · Anteprima di sviluppo': 'v0.2 · Development preview',
  'Il tuo archivio': 'Your archive',
  'Chiudi errore': 'Dismiss error',
  'Chiudi messaggio': 'Dismiss message',
  'Un archivio, tutta la squadra.': 'One archive, the whole team.',
  'Crea la prima società per iniziare a organizzare atleti, protocolli e test.':
    'Create your first club to organize athletes, protocols and tests.',
  'Crea società': 'Create club',
  'PROFILO ATLETA': 'ATHLETE PROFILE',
  'MONITORAGGIO E PERFORMANCE': 'MONITORING AND PERFORMANCE',
  'Ogni atleta, nel tempo.': 'Every athlete, over time.',
  'Dai dati alle osservazioni.': 'From data to observations.',
  'Protocolli ripetibili.': 'Repeatable protocols.',
  'Una squadra, più percorsi.': 'One team, many paths.',
  'La squadra, nel tempo.': 'The team, over time.',
  'I tuoi dati, con te.': 'Your data, with you.',
  'Misure, test e progressione individuale.': 'Measurements, tests and individual progress.',
  'Un punto di riferimento per conoscere la tua squadra.': 'A reference point for understanding your team.',
  'Importa una prova, verifica il tracciato e conserva i risultati.':
    'Import a test, inspect the recording and keep the results.',
  'Definisci il metodo. Conserva ogni evoluzione.': 'Define the method. Preserve every revision.',
  'Categorie e appartenenze con una storia.': 'Categories and memberships with a history.',
  'Categorie, stagioni e coorti con metodi espliciti.': 'Categories, seasons and cohorts with explicit methods.',
  'Esporta, salva una copia e scambia le modifiche tra dispositivi.':
    'Export, back up and exchange changes between devices.',
  'Nuovo test': 'New test',
  'Aggiungi atleta': 'Add athlete',
  'Importa ERG': 'Import ERG',
  'Crea gruppo': 'Create group',
  'ATLETI IN ARCHIVIO': 'ATHLETES IN ARCHIVE',
  'Profili della società': 'Club profiles',
  'TEST REGISTRATI': 'RECORDED TESTS',
  'Risultati conservati localmente': 'Results stored locally',
  GRUPPI: 'GROUPS',
  'Categorie e squadre': 'Categories and teams',
  PROTOCOLLI: 'PROTOCOLS',
  'La squadra': 'The team',
  'Stato atleta': 'Athlete status',
  Attivi: 'Active',
  Archiviati: 'Archived',
  Eliminati: 'Deleted',
  Tutti: 'All',
  Tutte: 'All',
  'Cerca atleta': 'Find athlete',
  'Cerca un atleta…': 'Find an athlete…',
  'Filtra gruppo': 'Filter group',
  'Tutti i gruppi': 'All groups',
  'Nessun atleta trovato. Aggiungi un profilo per iniziare.': 'No athletes found. Add a profile to begin.',
  ATLETA: 'ATHLETE',
  'ANNO DI NASCITA': 'BIRTH YEAR',
  'ULTIMO TEST': 'LATEST TEST',
  'POTENZA DI SOGLIA': 'THRESHOLD POWER',
  'Apri profilo atleta': 'Open athlete profile',
  'Da confermare': 'Unconfirmed',
  'Nessun test': 'No tests',
  '← Tutti gli atleti': '← All athletes',
  'Modifica profilo': 'Edit profile',
  Archivia: 'Archive',
  'Escludere questo atleta dai nuovi storici? Potrai ripristinarlo.':
    'Exclude this athlete from new histories? You can restore them later.',
  Elimina: 'Delete',
  Ripristina: 'Restore',
  Confermato: 'Confirmed',
  'Nello storico individuale': 'In individual history',
  'Ultimo step completo': 'Last completed stage',
  Progressione: 'Progress',
  'Metrica storico': 'History metric',
  'Una serie per versione di protocollo': 'One series per protocol version',
  'La progressione apparirà dopo il primo test.': 'Progress will appear after the first test.',
  Antropometria: 'Anthropometry',
  Rilevazione: 'Measurement',
  DATA: 'DATE',
  PESO: 'WEIGHT',
  STATURA: 'HEIGHT',
  FONTE: 'SOURCE',
  Appartenenze: 'Memberships',
  'Assegna gruppo': 'Assign group',
  'in corso': 'ongoing',
  'La fine del file può includere recupero o defaticamento. Conferma sempre il termine dello sforzo prima di calcolare i risultati.':
    'The file may include recovery or cooldown. Confirm the end of effort before calculating results.',
  'Crea protocollo manuale': 'Create protocol manually',
  fasi: 'phases',
  'min previsti': 'planned minutes',
  'Prima definizione del protocollo': 'Initial protocol definition',
  'Versione immutabile ·': 'Immutable version ·',
  'Evoluzione di una versione precedente': 'Revision of a previous version',
  'Protocollo iniziale': 'Initial protocol',
  'Stato:': 'Status:',
  'Nuova versione': 'New version',
  'Importa un ERG per creare la prima versione di un protocollo.':
    'Import an ERG to create the first protocol version.',
  'Aggiungi società': 'Add club',
  Stagione: 'Season',
  'non specificata': 'unspecified',
  'atleti attuali': 'current athletes',
  'Assegna gli atleti dalla loro scheda personale.': 'Assign athletes from their profiles.',
  'Esporta lo storico': 'Export history',
  'Tre CSV con le colonne concordate e un manifest delle versioni di protocollo.':
    'Three CSV files with agreed columns and a protocol version manifest.',
  'Esporta CSV': 'Export CSV',
  'Copia dell’archivio': 'Archive backup',
  'Database consistente e file originali. Il backup scaricato non è cifrato.':
    'Consistent database and original files. The downloaded backup is not encrypted.',
  'Scarica backup': 'Download backup',
  SPERIMENTALE: 'EXPERIMENTAL',
  sperimentale: 'experimental',
  'Scambio tramite cartella': 'Folder exchange',
  'Seleziona un percorso già sincronizzato dal tuo client cloud, disponibile offline e separato dai dati locali dell’app.':
    'Select a folder already synchronized by your cloud client, available offline and separate from local application data.',
  'Percorso della cartella sincronizzata': 'Synchronized folder path',
  'Chiave di scambio': 'Exchange key',
  'Genera chiave': 'Generate key',
  'Scambia modifiche': 'Exchange changes',
  'Strumenti aperti a supporto del ciclismo giovanile': 'Open tools supporting youth cycling',
  'Modifica archivio': 'Edit archive',
  'Chiudi finestra': 'Close window',
  'Nuova società': 'New club',
  Nome: 'Name',
  'Categoria o stagione': 'Category or season',
  'Categoria padre': 'Parent category',
  'Categoria principale': 'Main category',
  'Nome categoria o gruppo': 'Category or group name',
  'Modifica atleta': 'Edit athlete',
  'Nuovo atleta': 'New athlete',
  Cognome: 'Surname',
  'Data di nascita (facoltativa)': 'Birth date (optional)',
  'Solo anno, se data ignota': 'Year only, if date unknown',
  Sesso: 'Sex',
  'Non indicato': 'Not specified',
  'Nascita confermata': 'Birth information confirmed',
  Fonte: 'Source',
  Note: 'Notes',
  'Assegna a un gruppo': 'Assign to group',
  'Anno di categoria (1, 2…)': 'Category year (1, 2…)',
  Gruppo: 'Group',
  Dal: 'From',
  'Al (facoltativo)': 'Until (optional)',
  'Rilevazione antropometrica': 'Anthropometric measurement',
  Data: 'Date',
  'Peso · kg': 'Weight · kg',
  'Statura · cm': 'Height · cm',
  'Versione del protocollo archiviata.': 'Protocol version saved.',
  'Protocollo da ERG': 'Protocol from ERG',
  'Il file definisce il carico. Completa l’identità e la fase di riscaldamento.':
    'The file defines workload. Complete its identity and warmup phase.',
  'File ERG': 'ERG file',
  'Incrementale Allievi': 'Junior incremental test',
  'Codice famiglia': 'Family code',
  Versione: 'Version',
  'Fine riscaldamento · secondi': 'End of warmup · seconds',
  'Versione precedente (per evoluzioni)': 'Previous version (for revisions)',
  'Nuovo protocollo': 'New protocol',
  'Motivo / descrizione': 'Reason / description',
  'NUOVO TEST': 'NEW TEST',
  'Dal tracciato al risultato.': 'From recording to results.',
  Atleta: 'Athlete',
  'Protocollo e versione': 'Protocol and version',
  'Tracciato FIT / CSV (t, power, hr, cadence)': 'FIT / CSV recording (t, power, hr, cadence)',
  'Conferma fine sforzo e offset: il valore iniziale di fine coincide con la fine del file, non necessariamente con l’esaurimento.':
    'Confirm effort end and offset: the initial end value is the file end, not necessarily exhaustion.',
  'Inizio protocollo · s': 'Protocol start · s',
  'Fine sforzo · s': 'Effort end · s',
  'FC a riposo · bpm': 'Resting HR · bpm',
  'Dopo quanto riposo · s': 'Rest duration · s',
  'Coefficiente MAP → soglia (se non dichiarata)': 'MAP → threshold coefficient (unless declared)',
  'FC massima riferimento · bpm': 'Reference maximum HR · bpm',
  'Note e condizioni': 'Notes and conditions',
  'Nessuna misura precedente: lascia vuoto o inserisci un dato con provenienza.':
    'No previous measurement: leave empty or enter a value with its source.',
  'Proponi ultima antropometria': 'Suggest latest anthropometry',
  'Fonte del peso': 'Weight source',
  'FC di recupero manuale': 'Manual recovery HR',
  'Dopo s': 'After seconds',
  'FC bpm': 'HR bpm',
  'Rimuovi misura': 'Remove measurement',
  'Aggiungi recupero': 'Add recovery',
  Lattato: 'Lactate',
  'Istante dal file · s': 'Time from file start · s',
  'Aggiungi prelievo': 'Add sample',
  'Motivo della revisione': 'Revision reason',
  'Calcola anteprima': 'Calculate preview',
  'Test archiviato con il protocollo e il metodo utilizzati.': 'Test saved with its protocol and method.',
  'Conferma e archivia': 'Confirm and save',
  'Dettaglio test': 'Test details',
  'Chiudi dettaglio': 'Close details',
  'TEST ARCHIVIATO ·': 'ARCHIVED TEST ·',
  'Correggi input e fine sforzo': 'Correct inputs and effort end',
  MEDIA: 'MEAN',
  ESITO: 'RESULT',
  Riscaldamento: 'Warmup',
  Incremento: 'Increment',
  Completo: 'Complete',
  Parziale: 'Partial',
  Recupero: 'Recovery',
  'Markdown + grafico': 'Markdown + chart',
  'Report PDF': 'PDF report',
  'POTENZA RELATIVA': 'RELATIVE POWER',
  'Peso associato al test': 'Weight associated with test',
  'FC MASSIMA OSSERVATA': 'MAXIMUM OBSERVED HR',
  'Nel tratto di sforzo': 'During effort',
  'Salvataggio…': 'Saving…',
  'Salva nell’archivio': 'Save to archive',
  'Storico test': 'Test history',
  'Nessun test archiviato.': 'No archived tests.',
  PROTOCOLLO: 'PROTOCOL',
  Analizza: 'Analyze',
  'Esportazione non riuscita': 'Export failed',
  'Risultato storico: tracciato non disponibile.': 'Historical result: recording unavailable.',
  Potenza: 'Power',
  FC: 'HR',
  Cadenza: 'Cadence',
  'Tempo trascorso · min': 'Elapsed time · min',
  'Potenza · W': 'Power · W',
  'FC · bpm': 'HR · bpm',
  'Salvato nell’archivio locale.': 'Saved to the local archive.',
  'Zone personalizzate': 'Custom zones',
  'Canale:': 'Channel:',
  'Nome schema': 'Scheme name',
  Riferimento: 'Reference',
  Zona: 'Zone',
  'Limite superiore %': 'Upper limit %',
  Incluso: 'Included',
  'Nome zona': 'Zone name',
  Aperto: 'Open',
  'Percentuale limite': 'Percentage boundary',
  'Include confine': 'Include boundary',
  Rimuovi: 'Remove',
  'Aggiungi zona': 'Add zone',
  'non disponibile': 'unavailable',
  Intervallo: 'Interval',
  Secondi: 'Seconds',
  'Tempo non classificato:': 'Unclassified time:',
  Vista: 'View',
  'Categoria storica': 'Historical category',
  'Categoria / stagione': 'Category / season',
  'Anno di categoria': 'Category year',
  'Anno categoria / stagione': 'Category year / season',
  'Coorte di nascita': 'Birth cohort',
  'Coorte / stagione': 'Cohort / season',
  Totale: 'Total',
  Selezione: 'Selection',
  'Ultimo test per atleta': 'Latest test per athlete',
  'Tutti i test': 'All tests',
  Categoria: 'Category',
  Metrica: 'Metric',
  'Ogni serie mantiene separati protocollo e origine della soglia. I valori assenti non valgono zero.':
    'Each series separates protocol and threshold source. Missing values are not zero.',
  Protocollo: 'Protocol',
  Soglia: 'Threshold',
  Mediana: 'Median',
  Validi: 'Valid',
  Mancanti: 'Missing',
  'Copertura dati': 'Data coverage',
  Campo: 'Field',
  Presenti: 'Available',
  'Importa storico CSV': 'Import history CSV',
  'Profili compatibili con i CSV di riferimento. Importa prima le anagrafiche: la riconciliazione usa gli ID, mai il nome.':
    'Profiles compatible with reference CSVs. Import athletes first: matching uses IDs, never names.',
  'CSV storico': 'History CSV',
  'righe ·': 'rows ·',
  'record pronti ·': 'records ready ·',
  'già presenti': 'already present',
  Riga: 'Row',
  Errore: 'Error',
  Tipo: 'Type',
  'ID esterno': 'External ID',
  'Conferma importazione atomica': 'Confirm atomic import',
  'Crea protocollo': 'Create protocol',
  Codice: 'Code',
  Motivo: 'Reason',
  'Durata s': 'Duration s',
  'W iniziali': 'Start W',
  'W finali': 'End W',
  Fase: 'Phase',
  'Aggiungi fase': 'Add phase',
  'L’export ERG conserva il carico. Esporta anche la definizione JSON per fasi semantiche e versionamento.':
    'ERG export preserves workload. Also export the JSON definition for semantic phases and version history.',
  'Pubblica versione': 'Publish version',
  'Workspace e collaboratori': 'Workspaces and collaborators',
  'Ogni società ha un archivio locale separato e una propria cartella di scambio. Il percorso locale non viene sincronizzato.':
    'Each club has a separate local archive and exchange folder. Local paths are not synchronized.',
  'Società / nome invito': 'Club / invitation name',
  'Operatore del nuovo workspace': 'New workspace operator',
  'Cartella dati locale (vuota, facoltativa)': 'Local data folder (empty, optional)',
  'Password invito (almeno 12 caratteri)': 'Invitation password (at least 12 characters)',
  'Workspace creato. Selezionalo dal menu laterale.': 'Workspace created. Select it in the sidebar.',
  'Crea società separata': 'Create separate club',
  'Associa invito': 'Join invitation',
  'Workspace associato. Selezionalo e acquisisci i dati dalla cartella condivisa.':
    'Workspace joined. Select it and receive data from the shared folder.',
  'Identità e accessi': 'Identity and access',
  Visualizzatore: 'Viewer',
  'Admin dati': 'Data admin',
  'Scarica invito cifrato': 'Download encrypted invitation',
  'Invia il file e la password su canali distinti. Il dispositivo fondatore gestisce inviti e revoche. Una revoca non cancella copie già scaricate né ruota automaticamente la chiave di lettura.':
    'Send the file and password through separate channels. The founding device manages invitations and revocations. Revocation does not erase existing copies or automatically rotate the reading key.',
  '· revocato': '· revoked',
  'Revoca scritture': 'Revoke writes',
  'Cartella sincronizzata': 'Synchronized folder',
  'Scambia pacchetti firmati': 'Exchange signed packets',
  'Report conservati': 'Saved reports',
  'Storico aggregato': 'Aggregate history',
  Scarica: 'Download',
  Conflitti: 'Conflicts',
  'Nessun conflitto.': 'No conflicts.',
  'Confronta dati ricevuti': 'Inspect received data',
  'Mantieni locale': 'Keep local',
  'Accetta ricevuto': 'Accept received'
};
Object.assign(translations, {
  'v0.4 · Anteprima di sviluppo': 'v0.4 · Development preview',
  'Crea nuova società': 'Create new club',
  'Collega tramite invito': 'Connect using invitation',
  'Ripristina da backup': 'Restore from backup',
  'Operazione società': 'Club operation',
  'Nome società': 'Club name',
  'Il tuo nome (fondatore)': 'Your name (founder)',
  'Il tuo nome (nuovo fondatore)': 'Your name (new founder)',
  'Crea e apri società': 'Create and open club',
  'Collega e apri società': 'Connect and open club',
  'Società aperta su questo dispositivo.': 'Club opened on this device.',
  'File invito JSON': 'Invitation JSON file',
  'Password dell’invito': 'Invitation password',
  'Backup dati (.zip, oppure .fgbak protetto da password)': 'Data backup (.zip, or password-protected .fgbak)',
  'Backup protetto da password: inserisci la password usata per crearlo.':
    'Password-protected backup: enter the password used to create it.',
  'Password del backup': 'Backup password',
  'Verifica backup': 'Check backup',
  'Come vuoi usare il ripristino?': 'How do you want to use the restored archive?',
  'Copia di consultazione — sola lettura': 'Read-only archive copy',
  'Nuova copia indipendente — nuovo fondatore': 'New independent copy — new founder',
  'Recupera la società originale e gli accessi': 'Recover original club and credentials',
  'File recupero accessi JSON': 'Credential recovery JSON file',
  'Password del recupero accessi': 'Credential recovery password',
  'Conferma ripristino e apri': 'Confirm restore and open',
  'Scegli cartella locale (facoltativo)': 'Choose local folder (optional)',
  'Cartella dati locale': 'Local data folder',
  Fondatore: 'Founder',
  'Copia di consultazione': 'Read-only archive copy',
  Consultazione: 'Read-only',
  'Consultazione ed esportazione disponibili': 'Viewing and export available',
  'Società collegata': 'Connected club',
  'Backup ripristinato': 'Restored backup',
  'Prima sincronizzazione — acquisisci i dati': 'First synchronization — receive data',
  'Acquisisci dati / Prima sincronizzazione': 'Receive data / First synchronization',
  Sincronizzazione: 'Synchronization',
  'Cartella condivisa disponibile offline': 'Shared folder available offline',
  'Scambia modifiche': 'Exchange changes',
  'Ultimo scambio locale': 'Last local exchange',
  Completato: 'Completed',
  'Da verificare': 'Needs checking',
  'Cosa possono fare i ruoli?': 'What can each role do?',
  'Operatori e dispositivi': 'Operators and devices',
  'Identità dispositivo': 'Device identity',
  'Questo dispositivo': 'This device',
  Revocato: 'Revoked',
  'Non revocato': 'Not revoked',
  'Invito emesso / identità associata': 'Invitation issued / associated identity',
  'Rinnova / cambia ruolo': 'Renew / change role',
  'Revoca accesso': 'Revoke access',
  'Sostituisci l’accesso selezionato': 'Replace selected access',
  'Invita un collaboratore o un altro tuo dispositivo': 'Invite a collaborator or another device',
  'Nome operatore / dispositivo': 'Operator / device name',
  'Ruolo dell’invito': 'Invitation role',
  'Password dell’invito (almeno 12 caratteri)': 'Invitation password (at least 12 characters)',
  'Annulla sostituzione': 'Cancel replacement',
  'Applica nuovo invito a questo dispositivo': 'Apply new invitation on this device',
  'Applica nuovo invito': 'Apply new invitation',
  'Nuovo invito JSON': 'New invitation JSON',
  'Password del nuovo invito': 'New invitation password',
  'Proteggi il recupero degli accessi del fondatore': 'Protect founder credential recovery',
  'Password di recupero (almeno 12 caratteri)': 'Recovery password (at least 12 characters)',
  'Scarica recupero accessi cifrato': 'Download encrypted credential recovery',
  'Accesso revocato — sola lettura': 'Access revoked — read-only',
  'Accesso in sola lettura: questa operazione richiede Admin dati.':
    'Read-only access: this operation requires data admin.',
  'Un nuovo archivio, con te come fondatore': 'A new archive, with you as founder',
  'Accedi alla stessa società di un altro computer': 'Connect to the same club as another computer',
  'Recupera un archivio da un backup dati ZIP': 'Recover an archive from a data backup ZIP',
  'Scegli come aggiungere la società su questo computer. I dati rimangono disponibili offline.':
    'Choose how to add the club on this computer. Data remains available offline.',
  'Usa questa scelta per iniziare una società nuova. Non serve una password d’invito.':
    'Use this option to start a new club. No invitation password is required.',
  'Invito associato. Acquisisci i dati dalla cartella condivisa per iniziare.':
    'Invitation linked. Receive data from the shared folder to start.',
  'Integrità del database e checksum verificati.': 'Database integrity and checksums verified.',
  ricevuti: 'received',
  pubblicati: 'published',
  conflitti: 'conflicts',
  'in attesa': 'pending',
  atleti: 'athletes',
  test: 'tests',
  allegati: 'attachments'
});
Object.assign(translations, {
  Salva: 'Save',
  Annulla: 'Cancel',
  Esporta: 'Export',
  TEST: 'TESTS',
  Media: 'Mean',
  Qualità: 'Quality',
  Eliminato: 'Deleted',
  Interrotto: 'Interrupted',
  Facoltativo: 'Optional',
  record: 'records',
  valori: 'values',
  'valori validi': 'valid values',
  motore: 'engine',
  durata: 'duration',
  fonte: 'source',
  'Fonte:': 'Source:',
  Picco: 'Peak',
  Livello: 'Level',
  Prelievo: 'Sample',
  'Fonte peso': 'Weight source',
  'Origine risultati': 'Results origin',
  Manuale: 'Manual',
  'Da file FIT / CSV': 'From FIT / CSV file',
  'Calcolato dal tracciato': 'Calculated from the trace',
  'Dichiarato manualmente': 'Entered manually',
  'Storico CSV dichiarato': 'Declared CSV history',
  'Storico CSV': 'CSV history',
  'Metodo storico': 'Historical method',
  'Storico dichiarato.': 'Declared history.',
  'Sprint breve': 'Short sprint',
  'Registra prova anaerobica': 'Record anaerobic test',
  'Copertura potenza:': 'Power coverage:',
  '· Origine:': '· Origin:',
  'Metodo e condizioni di confronto': 'Method and comparison conditions',
  'Tipo di prova': 'Test type',
  'Coppia frenante · N·m/kg': 'Braking torque · N·m/kg',
  Dispositivo: 'Device',
  Partenza: 'Start',
  Posizione: 'Position',
  'Finestra picco · s': 'Peak window · s',
  'Finestra finale · s': 'End window · s',
  'Descrizione del carico': 'Load description',
  'Intervallo massimo fra campioni · s': 'Maximum gap between samples · s',
  'Copertura minima': 'Minimum coverage',
  'Non documentata': 'Not documented',
  'Da fermo': 'Standing start',
  Lanciata: 'Flying start',
  Seduto: 'Seated',
  'In piedi': 'Standing',
  Mista: 'Mixed',
  's · coppia': 's · torque',
  'non documentata': 'not documented',
  'N·m/kg · picco': 'N·m/kg · peak',
  'finestra non documentata': 'window not documented',
  'dispositivo non documentato': 'device not documented',
  'I risultati rimangono separati dalle altre versioni e dai riepiloghi storici.':
    'Results remain separate from other versions and historical summaries.',
  'Indica l’inizio dello sforzo: la durata deriva dal protocollo. Puoi fare clic sul grafico o inserire i secondi.':
    'Mark the start of the effort: the duration comes from the protocol. Click the chart or enter the seconds.',
  'Inizio dello sforzo dal file': 'Effort start in file',
  'Ingrandisci lo sforzo selezionato': 'Zoom to the selected effort',
  'Tempo dal file · min': 'Time in file · min',
  'Esclusioni motivate': 'Justified exclusions',
  'Inizio dal file · s': 'Start in file · s',
  'Fine dal file · s': 'End in file · s',
  'Rimuovi esclusione': 'Remove exclusion',
  'Escludi intervallo': 'Exclude interval',
  'Condizioni / calibrazione': 'Conditions / calibration',
  'Motivo correzione': 'Correction reason',
  'Verifica e calcola anteprima': 'Check and calculate preview',
  'Tracciato FIT / CSV': 'FIT / CSV trace',
  'Sessione FIT': 'FIT session',
  'Timestamp duplicati': 'Duplicate timestamps',
  'Rifiuta e segnala': 'Reject and report',
  'Conserva l’ultimo record (correzione esplicita)': 'Keep the last record (explicit correction)',
  'Motivo della correzione': 'Correction reason',
  'Importa sessione selezionata': 'Import selected session',
  'Metodo e qualità': 'Method and quality',
  'Preset di analisi': 'Analysis preset',
  'Completezza e aderenza sono distinte. Il preset è salvato nel risultato; modificarlo crea una nuova versione, senza ricalcolare i test storici.':
    'Completeness and adherence are distinct. The preset is saved with the result; changing it creates a new version without recalculating historical tests.',
  'Crea una versione del preset': 'Create a preset version',
  'Massimo intervallo fra campioni · s': 'Maximum gap between samples · s',
  'Copertura potenza minima (0–1)': 'Minimum power coverage (0–1)',
  'Copertura FC minima (0–1)': 'Minimum HR coverage (0–1)',
  'Finestra FC fine step · s': 'End-of-stage HR window · s',
  'Finestra FC riferimento recupero · s': 'Recovery reference HR window · s',
  'Recupero: secondi prima del marker': 'Recovery: seconds before the marker',
  'Recupero: secondi dopo il marker': 'Recovery: seconds after the marker',
  'Media VO₂peak · s': 'VO₂peak averaging · s',
  'Copertura gas minima (0–1)': 'Minimum gas coverage (0–1)',
  'Banda aderenza ±W (facoltativa)': 'Adherence band ±W (optional)',
  'Fase per medie / zone': 'Phase for averages / zones',
  'Intero sforzo, incluso riscaldamento': 'Whole effort, including warm-up',
  'Dall’inizio degli incrementi': 'From the start of the increments',
  'Pubblica preset immutabile': 'Publish immutable preset',
  'Allineamento per fase ed esclusioni con motivo': 'Phase alignment and justified exclusions',
  'Un marker sposta lo step indicato e i successivi fino al marker seguente. Le esclusioni riducono la copertura, senza comprimere il tempo.':
    'A marker shifts the indicated stage and the following ones up to the next marker. Exclusions reduce coverage without compressing time.',
  'Inizio effettivo nel file · s': 'Actual start in file · s',
  'Rimuovi marker': 'Remove marker',
  'Aggiungi marker di fase': 'Add phase marker',
  'Da s': 'From s',
  'A s': 'To s',
  'Dispositivi, condizioni e provenienza': 'Devices, conditions and provenance',
  'Rullo / ergometro': 'Trainer / ergometer',
  'Misuratore di potenza': 'Power meter',
  'Calibrazione e data': 'Calibration and date',
  'Temperatura ambiente °C': 'Ambient temperature °C',
  'Cadenza prescritta': 'Prescribed cadence',
  'Condizioni pre-test': 'Pre-test conditions',
  'Motivo di arresto': 'Reason for stopping',
  'Recupero attivo/passivo': 'Active/passive recovery',
  'Postura recupero': 'Recovery posture',
  'Sessione di ripetibilità (se applicabile)': 'Repeatability session (if applicable)',
  'Scala RPE': 'RPE scale',
  'CR10 dichiarata': 'Declared CR10',
  'Origine calibrazione del coefficiente soglia': 'Source of threshold coefficient calibration',
  'Livelli di lattato da stimare · mmol/L': 'Lactate levels to estimate · mmol/L',
  'Interpolazione tra prelievi: W, W/kg e FC. La finestra FC di fine step è definita nel preset (default 30 s). Le nuove impostazioni richiedono una nuova analisi/revisione.':
    'Interpolation between samples: W, W/kg and HR. The end-of-stage HR window is defined in the preset (default 30 s). New settings require a new analysis/revision.',
  'Livello lattato': 'Lactate level',
  'Rimuovi livello': 'Remove level',
  'Aggiungi livello': 'Add level',
  'Lattato: associazione dei prelievi e carico esplicito': 'Lactate: sample association and explicit load',
  'Il prelievo può essere associato allo step o a un carico dichiarato. Il ritardo viene sottratto all’istante del prelievo. Senza associazione certa il risultato resta indisponibile.':
    'A sample can be associated with a stage or a declared load. The delay is subtracted from the sampling time. Without a certain association the result remains unavailable.',
  'Step (facoltativo)': 'Stage (optional)',
  'Carico esplicito W (facoltativo)': 'Explicit load W (optional)',
  'Ritardo di prelievo s': 'Sampling delay s',
  'VO₂: importazione gas e valutazione ventilatoria': 'VO₂: gas import and ventilatory assessment',
  'CSV: t, vo2_l_min; opzionali vco2_l_min, ve_l_min, peto2_mmhg, petco2_mmhg. Nessuna stima di VO₂ dai soli watt/FC.':
    'CSV: t, vo2_l_min; optional vco2_l_min, ve_l_min, peto2_mmhg, petco2_mmhg. VO₂ is never estimated from watts/HR alone.',
  'Importa gas CSV': 'Import gas CSV',
  'Gas archiviati ·': 'Stored gas data ·',
  'Rimuovi associazione': 'Remove association',
  'Offset gas rispetto al file FIT · s': 'Gas offset relative to the FIT file · s',
  'confermata dal valutatore': 'confirmed by the assessor',
  'Istante nel FIT · s': 'Time in FIT · s',
  'Evidenze / criterio': 'Evidence / criterion',
  'VO₂max verificato dal laboratorio': 'VO₂max verified by the laboratory',
  'Evidenze della verifica del massimo': 'Evidence for maximum verification',
  'Metodo, qualità e risultati specialistici': 'Method, quality and specialist results',
  'Metodo storico senza preset: provenienza legacy': 'Historical method without preset: legacy provenance',
  'Identità preset:': 'Preset identity:',
  Step: 'Stage',
  'Copertura W': 'W coverage',
  'Errore medio W': 'Mean error W',
  'Errore %': 'Error %',
  'In banda': 'In band',
  'Non valutata': 'Not assessed',
  'Rampa/discontinuo: target finale': 'Ramp/discontinuous: final target',
  'W; media finale misurata': 'W; measured final mean',
  'W. Nessuna conversione in MAP per step.': 'W. No per-stage MAP conversion.',
  'Massimo non verificato: disponibile solo VO₂peak': 'Maximum not verified: only VO₂peak available',
  'Copertura della finestra insufficiente': 'Insufficient window coverage',
  'Concentrazione non attraversata': 'Concentration not crossed',
  'Curva o attraversamento ambiguo': 'Ambiguous curve or crossing',
  'Servono cinque carichi distinti e una curva non decrescente':
    'Five distinct loads and a non-decreasing curve are required',
  'Nessun massimo interno valido': 'No valid internal maximum',
  'Ancora Dmax modificato non disponibile': 'Modified Dmax anchor unavailable',
  'Servono dieci intervalli validi da 30 s': 'Ten valid 30 s intervals are required',
  'Nessun cambio di pendenza valido': 'No valid slope change',
  'Da confermare con equivalenti e gas end-tidal': 'To be confirmed with equivalents and end-tidal gases',
  'Dmax cubico': 'Cubic Dmax',
  'Dmax modificato cubico': 'Modified cubic Dmax',
  'Potenza a 2 mmol/L': 'Power at 2 mmol/L',
  'Potenza a 4 mmol/L': 'Power at 4 mmol/L',
  'Scambi gassosi': 'Gas exchange',
  'mL/kg/min · media': 'mL/kg/min · mean over',
  'VO₂max verificato:': 'Verified VO₂max:',
  'Tempo FIT · min': 'FIT time · min',
  'Gas end-tidal · mmHg': 'End-tidal gases · mmHg',
  'Equivalenti ventilatori': 'Ventilatory equivalents',
  '· suggerimento esplorativo:': '· exploratory suggestion:',
  's · marker confermato:': 's · confirmed marker:',
  'Ripetibilità: prove ripetute in condizioni stabili': 'Repeatability: repeated tests under stable conditions',
  'Seleziona coppie dello stesso atleta, protocollo, metodo e condizioni. Le variazioni fra stagioni non sono automaticamente misure dell’errore del test.':
    'Select pairs with the same athlete, protocol, method and conditions. Changes between seasons are not automatically measures of test error.',
  'Prima prova': 'First test',
  Ripetizione: 'Repeat',
  'Aggiungi coppia': 'Add pair',
  'Motivo e condizioni di ripetizione': 'Reason and conditions for repetition',
  'Confermo prove ripetute in condizioni stabili': 'I confirm the tests were repeated under stable conditions',
  'Calcola errore tipico e MDC95': 'Calculate typical error and MDC95',
  'coppie · bias': 'pairs · bias',
  'W · errore tipico': 'W · typical error',
  'IC95 descrittivo TE:': 'Descriptive TE 95% CI:',
  'Lattato: potenza e FC ai livelli richiesti': 'Lactate: power and HR at the requested levels',
  'Relazione fra carico (asse orizzontale, W) e lattato (asse verticale, mmol/L). Seleziona un punto o un livello per leggere potenza e FC nella tabella; il tracciato temporale mostra invece quando è avvenuto il prelievo.':
    'Relationship between load (horizontal axis, W) and lactate (vertical axis, mmol/L). Select a point or level to read power and HR in the table; the time trace instead shows when the sample was taken.',
  'Livello evidenziato': 'Highlighted level',
  'Tutti i livelli': 'All levels',
  'Prelievi associati al carico': 'Samples associated with load',
  'Interpolazione lineare': 'Linear interpolation',
  'Valori stimati ai livelli richiesti': 'Estimated values at requested levels',
  'Fit cubico per Dmax': 'Cubic fit for Dmax',
  'Carico associato · W': 'Associated load · W',
  'Lattato · mmol/L': 'Lactate · mmol/L',
  'Livello · mmol/L': 'Level · mmol/L',
  'Potenza stimata · W': 'Estimated power · W',
  'W/kg stimati': 'Estimated W/kg',
  'FC stimata · bpm': 'Estimated HR · bpm',
  Disponibilità: 'Availability',
  'Livello non attraversato: nessuna estrapolazione': 'Level not crossed: no extrapolation',
  'FC di fine step non disponibile o non sufficientemente coperta':
    'End-of-stage HR unavailable or insufficiently covered',
  'Peso assente o solo stimato': 'Weight missing or only estimated',
  'Stime da interpolazione': 'Interpolated estimates',
  'Revisione precedente: FC e W/kg non calcolati': 'Earlier revision: HR and W/kg not calculated',
  'FC: media degli ultimi': 'HR: mean of the last',
  's degli step completi a carico costante, copertura minima': 's of complete constant-load stages, minimum coverage',
  '%. Il battito al momento del prelievo non viene usato come FC dello step. Potenza associata al target del protocollo o a un carico dichiarato.':
    '%. The heart rate at the moment of sampling is not used as stage HR. Power is associated with the protocol target or a declared load.',
  'Stime tra prelievi che racchiudono il livello, senza estrapolazione. Le concentrazioni fisse non identificano automaticamente LT1, LT2, FTP o MLSS.':
    'Estimates between samples that bracket the level, without extrapolation. Fixed concentrations do not automatically identify LT1, LT2, FTP or MLSS.',
  'MAP storiche': 'Historical MAP',
  'Cambio di metodo o protocollo': 'Change of method or protocol',
  'Il tratteggio collega test con metodi o protocolli diversi: la differenza può dipendere dal metodo e non solo dall’atleta.':
    'The dashed line links tests with different methods or protocols: the difference may depend on the method, not only on the athlete.',
  'Nessun valore disponibile per questa metrica. I risultati mancanti non valgono zero; W/kg con peso solo stimato sono esclusi.':
    'No values available for this metric. Missing results are not zero; W/kg with only estimated weight are excluded.',
  'Serie della progressione (': 'Progression series (',
  'Protocolli, metodi e origini della soglia restano distinti. Scegli fino a quattro serie da affiancare.':
    'Protocols, methods and threshold origins remain distinct. Choose up to four series to show side by side.',
  '· origine soglia:': '· threshold origin:',
  'Data della prova': 'Test date',
  'Seleziona almeno una serie.': 'Select at least one series.',
  'Anno di età': 'Age year',
  'Età / stagione': 'Age / season',
  'Tutti · scegli le serie sotto': 'All · choose the series below',
  'Statistica nel grafico': 'Statistic in chart',
  'Filtra atleti, categorie e stagioni': 'Filter athletes, categories and seasons',
  'filtri attivi': 'filters active',
  'Caricamento degli storici…': 'Loading history…',
  'Nessun valore per questa metrica': 'No values for this metric',
  'Prova un’altra metrica o modifica i filtri. I protocolli senza valori utilizzabili non generano serie vuote.':
    'Try another metric or change the filters. Protocols without usable values do not produce empty series.',
  'serie visualizzate. All’apertura viene scelta la serie con più valori validi.':
    'series shown. On opening, the series with the most valid values is selected.',
  'Scegli le serie da confrontare (': 'Choose series to compare (',
  'Ogni serie mantiene separati protocollo, versione, metodo, condizioni e origine della soglia. Seleziona fino a quattro serie per un confronto descrittivo; i risultati non vengono uniti.':
    'Each series keeps protocol, version, method, conditions and threshold origin separate. Select up to four series for a descriptive comparison; results are not merged.',
  'Serie del confronto': 'Comparison series',
  'Mostra solo la serie principale': 'Show only the main series',
  'Stai affiancando protocolli diversi: la stessa unità di misura non garantisce condizioni equivalenti. Medie e mediane restano separate per serie; verifica protocollo e metodo prima di interpretare le differenze.':
    'You are comparing different protocols: the same unit does not guarantee equivalent conditions. Means and medians stay separate per series; check protocol and method before interpreting differences.',
  'Dati delle serie visualizzate': 'Data for the displayed series',
  'Seleziona almeno una serie per visualizzare il confronto.': 'Select at least one series to show the comparison.',
  'Copertura dati ed esportazione dell’archivio filtrato': 'Data coverage and filtered archive export',
  'I report includono tutti i protocolli dei filtri sopra, anche quelli non selezionati nel grafico. La selezione delle quattro serie riguarda il confronto interattivo.':
    'Reports include all protocols matching the filters above, including those not selected in the chart. The four-series selection only applies to the interactive comparison.',
  'Esporta archivio filtrato ·': 'Export filtered archive ·',
  'Protocollo non disponibile': 'Protocol unavailable',
  'Accesso diretto alle API: non serve il client del cloud. La cartella deve esistere ed essere condivisa con ciascun collaboratore. Token e segreti rimangono nel portachiavi del dispositivo.':
    'Direct API access: the cloud client is not needed. The folder must exist and be shared with each collaborator. Tokens and secrets stay in the device keychain.',
  'URL servizio HTTPS': 'HTTPS service URL',
  'Client ID / App key OAuth': 'OAuth client ID / app key',
  'ID cartella condivisa': 'Shared folder ID',
  'ID drive (facoltativo, per raccolta condivisa)': 'Drive ID (optional, for a shared drive)',
  'Percorso cartella Dropbox': 'Dropbox folder path',
  'Autorizzazione Google Drive': 'Google Drive authorization',
  'File autorizzati all’app (drive.file)': 'Files authorized for the app (drive.file)',
  'Drive completo (richiede consenso esteso)': 'Full Drive (requires extended consent)',
  'Token del servizio': 'Service token',
  'Client secret della registrazione desktop Google': 'Client secret of the Google desktop registration',
  'drive.file non dà accesso automatico a una cartella condivisa già esistente. Per quella cartella può servire il consenso Drive completo. Google Android richiede la registrazione nativa dedicata.':
    'drive.file does not automatically grant access to an existing shared folder. That folder may require full Drive consent. Google on Android requires the dedicated native registration.',
  'Per collaborare usare una registrazione Full Dropbox e una cartella condivisa accessibile all’account, non App Folder.':
    'To collaborate, use a Full Dropbox registration and a shared folder accessible to the account, not App Folder.',
  'Collega account': 'Connect account',
  'Scollega account': 'Disconnect account',
  'Account scollegato': 'Account disconnected',
  'Browser non aperto? Apri la pagina di autorizzazione': 'Browser did not open? Open the authorization page',
  'In attesa del consenso nel browser…': 'Waiting for consent in the browser…',
  'Account collegato': 'Account connected',
  'Account da collegare': 'Account not connected',
  'Portachiavi non disponibile': 'Keychain unavailable',
  'Collegamento fallito': 'Connection failed',
  'Sessione scaduta': 'Session expired',
  'Sessione non disponibile': 'Session unavailable',
  'Predisposizione: richiede un server che implementi il contratto Fuorigiri v1. Non viene fornito un servizio ospitato.':
    'Preparatory feature: requires a server implementing the Fuorigiri v1 contract. No hosted service is provided.',
  'Campi aggiuntivi facoltativi': 'Optional additional fields',
  'Dichiara significato, tipo e unità. I campi vuoti rimangono non rilevati; non vengono introdotte formule automatiche.':
    'Declare meaning, type and unit. Empty fields remain unrecorded; no automatic formulas are introduced.',
  Identificatore: 'Identifier',
  'Nome leggibile': 'Display name',
  Numero: 'Number',
  Testo: 'Text',
  'Sì / no': 'Yes / no',
  'Scelta da elenco': 'Choice from list',
  Compilazione: 'Filled in',
  'In ogni prova': 'In each test',
  'Nella definizione del protocollo': 'In the protocol definition',
  'Unità (facoltativa)': 'Unit (optional)',
  'Scelte (separate da ;)': 'Choices (separated by ;)',
  'Rimuovi campo': 'Remove field',
  'Aggiungi campo facoltativo': 'Add optional field',
  'Nome del campo': 'Field name',
  'Non rilevato': 'Not recorded',
  'Campi facoltativi e osservazioni aggiuntive': 'Optional fields and additional observations',
  'Campi personalizzati': 'Custom fields',
  'Apertura dei dati locali troppo lenta. Riprova; i dati sono conservati.':
    'Opening local data is taking too long. Try again; your data is preserved.',
  'L’archivio ricordato non è più disponibile. Seleziona una società: nessun dato è stato eliminato.':
    'The remembered archive is no longer available. Select a club: no data has been deleted.',
  'Caricamento società…': 'Loading clubs…',
  'Definisci un protocollo manualmente, anche senza step o ERG, oppure importa il programma di carico. Ogni versione conserva metodo e campi facoltativi.':
    'Define a protocol manually, even without stages or ERG, or import the load programme. Each version keeps its method and optional fields.',
  'Cerca protocollo': 'Search protocols',
  'Nome, codice o versione': 'Name, code or version',
  Famiglia: 'Family',
  'Incrementale aerobico': 'Aerobic incremental',
  Incrementale: 'Incremental',
  Personalizzato: 'Custom',
  'Stato protocollo': 'Protocol status',
  'Protocollo personalizzato: campi dichiarati, nessuna formula automatica.':
    'Custom protocol: declared fields, no automatic formulas.',
  'Prova all-out di': 'All-out test of',
  'Carico e finestre nella definizione.': 'Load and windows in the definition.',
  's · durata dello sforzo': 's · effort duration',
  'Durata libera · osservazioni personalizzate': 'Free duration · custom observations',
  'Solo scheda · durata non definita': 'Record sheet only · duration not defined',
  'CSV di anagrafiche, antropometria, incrementali, anaerobici e test a prove, dati estesi e manifest delle versioni.':
    'CSV files of athlete records, anthropometry, incremental, anaerobic and effort tests, extended data and version manifest.',
  'Lo scambio comprende tutto questo archivio: è bloccato se contiene più società. Scambio precedente senza identità firmate. Preferire una società separata con inviti personali; conservare la chiave separatamente.':
    'The exchange covers this whole archive and is blocked if it contains more than one club. Legacy exchange without signed identities. Prefer a separate club with personal invitations; keep the key separately.',
  'Chiave creata. Copiala dal campo con un gestore di password e conservala prima di chiudere.':
    'Key created. Copy it from the field with a password manager and store it before closing.',
  'Selezione sul grafico': 'Chart selection',
  'Solo navigazione': 'Navigation only',
  'Imposta inizio protocollo': 'Set protocol start',
  'Imposta fine sforzo': 'Set effort end',
  'Inizio protocollo dal file': 'Protocol start in file',
  'Fine sforzo dal file': 'Effort end in file',
  'Rilevazione proposta del': 'Proposed measurement from',
  'Verifica prima di confermare.': 'Check before confirming.',
  'Valori stimati proposti:': 'Proposed estimated values:',
  'Non sono misure dell’atleta.': 'They are not measurements of the athlete.',
  'Recupero dalla fine sforzo': 'Recovery from effort end',
  Ergometro: 'Ergometer',
  Calibrazione: 'Calibration',
  'Temperatura °C': 'Temperature °C',
  'Condizioni prima del test': 'Pre-test conditions',
  'Modalità di recupero': 'Recovery mode',
  Postura: 'Posture',
  'Sessione di ripetibilità': 'Repeatability session',
  Osservazioni: 'Observations',
  'Dati disponibili': 'Available data',
  'Con tracciato FIT/CSV': 'With FIT/CSV trace',
  'Solo riepiloghi manuali': 'Manual summaries only',
  'Osservazioni personalizzate': 'Custom observations',
  'Con tracciato': 'With trace',
  'Solo riepilogo': 'Summary only',
  'cm/anno': 'cm/year',
  'HV · cm/anno': 'HV · cm/year',
  'Moore: statura/età,': 'Moore: height/age,',
  'M 10–16 / F 9–14. Mirwald: statura, massa e statura seduta, M 12–16 / F 9–14.':
    'M 10–16 / F 9–14. Mirwald: height, body mass and sitting height, M 12–16 / F 9–14.',
  'Lettura del file non riuscita.': 'Could not read the file.',
  'Il limite per un file su Android è 80 MB.': 'The file limit on Android is 80 MB.',
  'Export oltre il limite mobile di 80 MB.': 'Export exceeds the 80 MB mobile limit.',
  'Interfaccia non caricata. I dati locali sono conservati. Codice AVVIO-02.':
    'Interface not loaded. Local data is preserved. Code AVVIO-02.',
  'Nuova versione di protocollo': 'New protocol version',
  'Famiglia di test': 'Test family',
  'Personalizzato · senza calcoli fisiologici automatici': 'Custom · no automatic physiological calculations',
  'Nome del protocollo': 'Protocol name',
  'Motivo / descrizione modifica': 'Reason / description of change',
  'Metodo e istruzioni': 'Method and instructions',
  'Coppia frenante · N·m/kg (facoltativa)': 'Braking torque · N·m/kg (optional)',
  'Intervallo massimo campioni · s': 'Maximum sample gap · s',
  'Modalità di applicazione del carico': 'Load application mode',
  'Le finestre e le condizioni fanno parte della versione. Cambiarle crea un metodo distinto nei confronti.':
    'Windows and conditions are part of the version. Changing them creates a distinct method for comparisons.',
  'Pubblica versione immutabile': 'Publish immutable version',
  'Registra una prova': 'Record a test',
  'Scegli un protocollo già definito. Per creare o modificare un protocollo usa la pagina Protocolli.':
    'Choose an existing protocol. To create or edit a protocol use the Protocols page.',
  'Nessun protocollo attivo: definiscine uno, anche manualmente e senza ERG.':
    'No active protocol: define one, even manually and without ERG.',
  'osservazioni e campi definiti dall’operatore, senza formule automatiche.':
    'observations and fields defined by the operator, without automatic formulas.',
  'solo scheda, inserimento manuale.': 'record sheet only, manual entry.',
  'Inserisci risultati manuali': 'Enter results manually',
  'Importa FIT / CSV': 'Import FIT / CSV',
  'Vai ai protocolli': 'Go to protocols',
  'Protocollo personalizzato. Nessun risultato fisiologico viene dedotto automaticamente dal tracciato.':
    'Custom protocol. No physiological result is derived automatically from the trace.',
  'Seleziona l’inizio o la fine nel grafico, poi verifica i secondi prima di confermare.':
    'Select the start or end in the chart, then check the seconds before confirming.',
  'Imposta inizio': 'Set start',
  'Imposta fine': 'Set end',
  'Inizio dal file': 'Start in file',
  'Fine dal file': 'End in file',
  'Aggiungi osservazioni facoltative a questa prova': 'Add optional observations to this test',
  'Verifica anteprima': 'Check preview',
  'Sincronizzazione fra dispositivi': 'Synchronization between devices',
  'I dati vengono salvati prima su questo dispositivo. Per condividere la stessa società servono un invito personale e l’accesso alla destinazione condivisa.':
    'Data is saved on this device first. Sharing the same club requires a personal invitation and access to the shared destination.',
  'Questa connessione sincronizza soltanto la società dell’archivio aperto. Per società con collaboratori diversi usa inviti e cartelle cloud condivise separati.':
    'This connection only synchronizes the club in the open archive. For clubs with different collaborators use separate invitations and shared cloud folders.',
  'Come vuoi sincronizzare?': 'How do you want to synchronize?',
  'Cartella locale del client cloud': 'Local cloud client folder',
  'Servizio dedicato · avanzato': 'Dedicated service · advanced',
  'WebDAV · Nextcloud / server compatibile': 'WebDAV · Nextcloud / compatible server',
  'Crea una cartella sul server e condividila con i collaboratori. Usa il suo URL WebDAV finale e preferibilmente una password applicazione. La password è conservata nel portachiavi di questo dispositivo.':
    'Create a folder on the server and share it with collaborators. Use its full WebDAV URL and preferably an app password. The password is stored in this device’s keychain.',
  'URL WebDAV HTTPS': 'HTTPS WebDAV URL',
  'https://cloud.example/remote.php/dav/files/utente/Fuorigiri/':
    'https://cloud.example/remote.php/dav/files/user/Fuorigiri/',
  'Nome utente cloud': 'Cloud username',
  'Password applicazione (vuota per conservare quella salvata)': 'App password (leave empty to keep the saved one)',
  'Salva connessione e sincronizza': 'Save connection and synchronize',
  'Sincronizza ora': 'Synchronize now',
  'Verifica completa del canale': 'Full channel verification',
  'Salva la connessione prima di usare Sincronizza ora.': 'Save the connection before using Synchronize now.',
  'Europe/Rome · Italia': 'Europe/Rome · Italy',
  'Ultimo tentativo': 'Last attempt',
  'Da riprovare': 'To retry',
  'Nessuna sincronizzazione ancora eseguita.': 'No synchronization run yet.',
  'pacchetti letti ·': 'packets read ·',
  'già presenti, non riscaricati.': 'already present, not downloaded again.',
  'Verifica completa richiesta.': 'Full verification requested.',
  'I pacchetti immutabili già acquisiti restano nel database locale; usa Verifica completa per rileggere anche quelli.':
    'Immutable packets already received stay in the local database; use Full verification to read them again too.',
  'Le API remote verificano i file pubblicati; non garantiscono che gli altri dispositivi li abbiano già ricevuti.':
    'Remote APIs verify the published files; they do not guarantee that other devices have already received them.',
  'Lo scambio in cartella non può verificare l’upload del client Google Drive/Dropbox.':
    'Folder exchange cannot verify the upload by the Google Drive/Dropbox client.',
  'Tenta la sincronizzazione anche in background quando rete e batteria lo consentono. Android decide quando eseguire il lavoro; Sincronizza ora resta disponibile.':
    'Also try to synchronize in the background when network and battery allow. Android decides when to run the work; Synchronize now remains available.',
  'Registro degli scambi': 'Exchange log',
  'Carica ultime operazioni': 'Load recent operations',
  'Ruota la chiave del canale': 'Rotate the channel key',
  'Prima aggiorna tutti i dispositivi e sincronizza tutte le modifiche. La procedura chiude il vecchio canale, genera una nuova chiave e richiede nuovi inviti ai dispositivi autorizzati. Le copie già scaricate restano leggibili. Dopo la rotazione scarica un nuovo recupero accessi.':
    'First update all devices and synchronize all changes. The procedure closes the old channel, generates a new key and requires new invitations for authorized devices. Copies already downloaded remain readable. After rotation download a new credential recovery file.',
  'Chiudere il vecchio canale e richiedere nuovi inviti a tutti i collaboratori? Le modifiche non ancora inviate dagli altri dispositivi dovranno essere recuperate.':
    'Close the old channel and require new invitations for all collaborators? Changes not yet sent by other devices will need to be recovered.',
  'Ruota chiave e chiudi vecchio canale': 'Rotate key and close old channel',
  'campioni. Linee sovrapposte con scale indipendenti e unità indicate sugli assi; le altezze di canali diversi non rappresentano valori equivalenti. Le bande evidenziano lo sforzo e le esclusioni motivate.':
    'samples. Overlaid lines with independent scales and units shown on the axes; heights of different channels do not represent equivalent values. Bands highlight the effort and justified exclusions.',
  'Il file è associato al test ma i campioni non sono disponibili: verificare l’importazione e l’archivio.':
    'The file is linked to the test but the samples are unavailable: check the import and the archive.',
  'Questo test contiene solo risultati riepilogativi manuali: non ci sono campioni temporali FIT/CSV da rappresentare. Potenza, FC e cadenza medie o massime non permettono di ricostruire una curva.':
    'This test contains only manual summary results: there are no FIT/CSV time samples to plot. Mean or maximum power, HR and cadence cannot reconstruct a curve.',
  'Seleziona un canale disponibile per visualizzare il tracciato.': 'Select an available channel to show the trace.',
  'Lattato: punti misurati all’istante del prelievo, senza interpolazione temporale. L’associazione al carico e i metodi di soglia sono riportati separatamente.':
    'Lactate: points measured at the sampling time, without time interpolation. Load association and threshold methods are reported separately.',
  Velocità: 'Speed',
  Temperatura: 'Temperature',
  Quota: 'Altitude',
  'Target del protocollo · W': 'Protocol target · W',
  'dal file': 'in file',
  'Società disponibile nel selettore laterale.': 'Club available in the sidebar selector.',
  'Chiedi al fondatore un invito JSON personale e la relativa password. Il backup ZIP non è un invito. Dopo il collegamento configura WebDAV o la cartella condivisa per acquisire i dati.':
    'Ask the founder for a personal JSON invitation and its password. The ZIP backup is not an invitation. After connecting, configure WebDAV or the shared folder to receive the data.',
  'Il backup dati contiene test e allegati, ma non le credenziali del fondatore. Nessun archivio esistente verrà sovrascritto.':
    'The data backup contains tests and attachments, but not the founder’s credentials. No existing archive will be overwritten.',
  'Backup precedente: database e allegati verificati; manifest senza checksum del database.':
    'Older backup: database and attachments verified; manifest without database checksum.',
  'Potrai consultare ed esportare i dati. Nessun accesso alla sincronizzazione o ai privilegi della società originale.':
    'You will be able to view and export the data. No access to synchronization or to the original club’s privileges.',
  'Crea un archivio modificabile con nuove credenziali e un nuovo canale. Non si collegherà alla società originale e non erediterà i suoi collaboratori. Lo storico dei dati è conservato con provenienza del ripristino.':
    'Creates an editable archive with new credentials and a new channel. It will not connect to the original club or inherit its collaborators. The data history is preserved with restore provenance.',
  'Serve il file cifrato Recupero accessi esportato dal fondatore e la sua password. È un recupero del dispositivo del fondatore, non un invito per collaboratori. Se il vecchio PC è ancora attivo, evita di usare contemporaneamente la stessa identità.':
    'Requires the encrypted credential recovery file exported by the founder and its password. It recovers the founder’s device and is not an invitation for collaborators. If the old PC is still active, avoid using the same identity on both at the same time.',
  'Lascia vuoto per usare la cartella dell’app. Una cartella scelta deve essere vuota; non usare quella sincronizzata dal cloud.':
    'Leave empty to use the app folder. A chosen folder must be empty; do not use one synchronized by the cloud.',
  'Copia di consultazione: per modificare i dati crea una copia indipendente dal backup, oppure recupera la società originale con il file di recupero accessi.':
    'View-only copy: to edit the data create an independent copy from the backup, or recover the original club with the credential recovery file.',
  'Per condividere un archivio precedente crea una copia indipendente da backup in Gestisci società. La copia avrà un fondatore e un canale propri.':
    'To share a legacy archive create an independent copy from backup in Manage clubs. The copy will have its own founder and channel.',
  'Questo accesso è associato all’operatore su questo dispositivo; non è un login online.':
    'This access is tied to the operator on this device; it is not an online login.',
  'Accesso revocato: puoi consultare i dati già ricevuti. Per modificare richiedi e applica un nuovo invito.':
    'Access revoked: you can view data already received. To edit, request and apply a new invitation.',
  'Fondatore: modifica dati, crea inviti, rinnova e revoca accessi, esporta il recupero delle credenziali.':
    'Founder: edits data, creates invitations, renews and revokes access, exports credential recovery.',
  'Admin dati: consulta, esporta e modifica i dati; non gestisce gli accessi.':
    'Data admin: views, exports and edits data; does not manage access.',
  'Visualizzatore: consulta ed esporta; non modifica i dati.': 'Viewer: views and exports; does not edit data.',
  'Gli inviti emessi non confermano che il destinatario li abbia già utilizzati. Genera un invito distinto per ciascun dispositivo.':
    'Issued invitations do not confirm that the recipient has used them. Generate a separate invitation for each device.',
  'Revoca registrata. Esegui uno scambio per propagarla agli altri PC.':
    'Revocation recorded. Run an exchange to propagate it to the other PCs.',
  'Invito scaricato. Pubblica le modifiche degli accessi con uno scambio.':
    'Invitation downloaded. Publish the access changes with an exchange.',
  'Scaricando il nuovo invito revochi il vecchio accesso. Sul dispositivo destinatario usa Applica nuovo invito, senza creare un altro archivio.':
    'Downloading the new invitation revokes the old access. On the recipient device use Apply new invitation, without creating another archive.',
  'La password protegge soltanto il file d’invito. Comunica file e password su canali distinti.':
    'The password only protects the invitation file. Share the file and password through separate channels.',
  'Usa questa funzione per rinnovare l’accesso o cambiare ruolo nella stessa società, conservando i dati locali. Per un’altra società usa Gestisci società.':
    'Use this to renew access or change role in the same club, keeping local data. For another club use Manage clubs.',
  'Identità aggiornata. Esegui uno scambio per ricevere lo stato degli accessi.':
    'Identity updated. Run an exchange to receive the access status.',
  'La revoca si propaga al prossimo scambio. I dati già ricevuti restano consultabili; le scritture sconosciute al fondatore al momento della revoca vengono respinte. La chiave di lettura non viene ruotata automaticamente.':
    'Revocation propagates at the next exchange. Data already received remains viewable; writes unknown to the founder at the time of revocation are rejected. The read key is not rotated automatically.',
  'Scarica separatamente dal backup dati un file cifrato con identità, chiavi e gestione degli accessi. Conservalo in un luogo protetto e custodisci la password separatamente. Chi possiede file e password può recuperare i privilegi del fondatore. Aggiornalo dopo modifiche agli accessi.':
    'Download, separately from the data backup, an encrypted file with identity, keys and access management. Store it somewhere safe and keep the password separately. Anyone with the file and password can recover the founder’s privileges. Update it after access changes.',
  'Recupero accessi cifrato scaricato. Conserva anche un backup dati aggiornato.':
    'Encrypted credential recovery downloaded. Also keep an up-to-date data backup.',
  'Picco dichiarato / finestra protocollo (W)': 'Declared peak / protocol window (W)',
  'Picco / peso (W/kg)': 'Peak / weight (W/kg)',
  'Migliori 1 s (W)': 'Best 1 s (W)',
  'Migliori 5 s (W)': 'Best 5 s (W)',
  'Tempo al picco (s)': 'Time to peak (s)',
  'Potenza media (W)': 'Mean power (W)',
  'Potenza media / peso (W/kg)': 'Mean power / weight (W/kg)',
  'Lavoro meccanico osservato (kJ)': 'Observed mechanical work (kJ)',
  'Potenza finale (W)': 'End power (W)',
  'Calo picco-finale (%)': 'Peak-to-end decline (%)',
  'Pendenza picco-finale (W/s)': 'Peak-to-end slope (W/s)',
  'Indice di fatica storico, formula non verificata (W/s)': 'Historical fatigue index, unverified formula (W/s)',
  'Cadenza massima (rpm)': 'Maximum cadence (rpm)',
  'Cadenza media (rpm)': 'Mean cadence (rpm)',
  Stato: 'Status',
  Locale: 'Local',
  'RPE (scala indicata)': 'RPE (stated scale)',
  'Copertura / MAE / RMSE': 'Coverage / MAE / RMSE',
  'Protocollo / revisione': 'Protocol / revision',
  'Picco / indice di fatica': 'Peak / fatigue index',
  'Categoria / stagione / coorte': 'Category / season / cohort',
  'Media / mediana / mancanti': 'Mean / median / missing',
  'Potenza di soglia (Watt Soglia, FTP)': 'Threshold power (threshold watts, FTP)',
  'Zone di allenamento': 'Training zones',
  'Prima e seconda soglia (P1/P2, LT1/LT2)': 'First and second thresholds (P1/P2, LT1/LT2)',
  'Sprint breve, Wingate 15 s o 30 s: indicare tipo_test (sprint, wingate15, wingate30) e durata_s. Il solo codice storico ANA-15-070 conserva la compatibilità a 15 s e 0,70 N·m/kg.':
    'Short sprint, Wingate 15 s or 30 s: enter tipo_test (sprint, wingate15, wingate30) and durata_s. Only the historical code ANA-15-070 keeps the implicit 15 s and 0.70 N·m/kg compatibility.',
  'Nome e cognome obbligatori; gli altri campi sono facoltativi.':
    'First and last name are required; other fields are optional.',
  'Almeno peso_kg, statura_cm oppure altezza_perineale_cm; peso_fonte facoltativo (dichiarato).':
    'At least peso_kg, statura_cm or altezza_perineale_cm; peso_fonte is optional (declared).',
  'Risultati facoltativi: i valori assenti restano vuoti, mai zero.':
    'Results are optional: missing values stay blank, never zero.',
  'Pubblicazioni Servizio remoto rilette e verificate.': 'Remote service publications read back and verified.',
  'Scambio locale eseguito. Upload cloud non verificabile dall’app.':
    'Local exchange completed. Cloud upload cannot be verified by the app.',
  "Scambio locale eseguito. Upload cloud non verificabile dall'app.":
    'Local exchange completed. Cloud upload cannot be verified by the app.'
});
export function tr(text: string) {
  return language === 'en' ? translations[text] || text : text;
}
/** Texts produced by the backend engines (warnings, methods, errors): exact keys plus a few composed forms. */
export function trBackend(text: string) {
  if (language !== 'en' || !text) return text;
  if (translations[text]) return translations[text];
  const step = /^Step (\d+): copertura potenza insufficiente\.$/.exec(text);
  if (step) return `Stage ${step[1]}: insufficient power coverage.`;
  const suffix = '; completezza per durata/copertura, aderenza separata.';
  if (text.endsWith(suffix))
    return text.slice(0, -suffix.length) + '; completeness by duration/coverage, adherence assessed separately.';
  return text;
}
Object.assign(translations, {
  'Il file di questo report è conservato solo sul dispositivo che lo ha creato. Rigenera il report da questo dispositivo.':
    'This report file is kept only on the device that created it. Generate the report again from this device.'
});
Object.assign(translations, {
  'Analisi dello spazio non completata. Controllare connessione e autorizzazioni; nessun dato è stato modificato.':
    'Space analysis not completed. Check connection and permissions; no data has been changed.',
  'Analisi interrotta dalla chiusura del processo. Riprovare: nessun dato è stato modificato.':
    'Analysis interrupted when the process closed. Try again: no data has been changed.'
});
Object.assign(translations, {
  'Timestamp duplicati, non validi o non ordinati: correggere il tracciato.':
    'Duplicate, invalid or unordered timestamps: correct the trace.',
  'Marker step duplicati o non validi.': 'Duplicate or invalid stage markers.',
  'Protocollo a rampa/discontinuo o carichi non crescenti: metodo ultimo step costante non applicabile.':
    'Ramp/discontinuous protocol or non-increasing loads: the last constant stage method does not apply.',
  'Nessuno step incrementale completo e valido: MAP non disponibile.':
    'No complete and valid incremental stage: MAP unavailable.',
  'Canale FC assente durante lo sforzo.': 'Heart-rate channel missing during the effort.',
  'Pause timer presenti: tempo trascorso; verificare allineamento e qualità.':
    'Timer pauses present: elapsed time used; check alignment and quality.',
  'Intervalli esclusi con motivo: copertura calcolata sull’intera durata richiesta.':
    'Justified excluded intervals: coverage is calculated over the whole required duration.',
  'MAP operativa = target dell’ultimo step completo; verificare separatamente la potenza realmente erogata e l’aderenza.':
    'Operational MAP = target of the last complete stage; check actual delivered power and adherence separately.',
  'Esclusione fuori dal tracciato o priva di motivo.': 'Exclusion outside the trace or without a reason.',
  'Finestre temporali a potenza costante sul campione sinistro; nessuna estrapolazione. Calo picco-finale distinto dall’indice storico.':
    'Time windows with power held constant from the left sample; no extrapolation. Peak-to-end decline is distinct from the historical index.',
  'Servono campioni con tempi strettamente crescenti.': 'Samples with strictly increasing times are required.',
  'Copertura incompleta: media sull’intera prova non calcolata; lavoro limitato agli intervalli osservati. Picco e calo possono sottostimare il valore reale.':
    'Incomplete coverage: whole-test mean not calculated; work limited to observed intervals. Peak and decline may underestimate the true value.',
  'Campionamento più lento della finestra del picco: risultato dipendente dal mantenimento del campione, non misura ad alta risoluzione.':
    'Sampling slower than the peak window: the result depends on holding the sample value and is not a high-resolution measurement.',
  'Valori dichiarati: finestre e formule originali non ricostruibili dal solo riepilogo.':
    'Declared values: original windows and formulas cannot be reconstructed from the summary alone.',
  'Comparabilità non verificata: dispositivo o tipo di partenza non documentati.':
    'Comparability not verified: device or start type not documented.',
  'Potenza media superiore al picco: verificare dati e finestre.': 'Mean power above peak: check data and windows.',
  'Lavoro e media non coincidono con la durata nominale: valori originali conservati.':
    'Work and mean do not match the nominal duration: original values retained.',
  'Metodi distinti; nessuna equivalenza automatica con FTP, MLSS o VT.':
    'Distinct methods; no automatic equivalence with FTP, MLSS or VT.',
  'Coppie esplicitamente ripetute in condizioni stabili; stima incerta con pochi soggetti, nessuna diagnosi.':
    'Pairs explicitly repeated under stable conditions; uncertain estimate with few subjects, no diagnosis.',
  'Breakpoint automatici esplorativi: confermare con equivalenti ventilatori, gas end-tidal e valutazione esperta; non equivalgono a VT validate.':
    'Exploratory automatic breakpoints: confirm with ventilatory equivalents, end-tidal gases and expert assessment; they are not validated VTs.',
  'Prelievi senza carico associato: selezionare step o carico esplicito.':
    'Samples without an associated load: select a stage or explicit load.',
  'Servono carichi distinti; ripetizioni allo stesso carico richiedono revisione.':
    'Distinct loads are required; repeated samples at the same load need review.',
  'Protocollo custom: risultati dichiarati, nessuna formula fisiologica automatica. Il tracciato è conservato come osservazione.':
    'Custom protocol: declared results, no automatic physiological formula. The trace is kept as an observation.',
  'Protocollo custom: la validità e l’interpretazione dei campi sono responsabilità del metodo dichiarato.':
    'Custom protocol: validity and interpretation of the fields depend on the declared method.',
  'Risultati dichiarati manualmente, senza verifica del tracciato.':
    'Results declared manually, without trace verification.',
  'Campioni assenti: MAP, FC e durata sono dichiarati; nessuna verifica automatica degli step.':
    'No samples: MAP, HR and duration are declared; no automatic stage verification.',
  'Massimo non verificato: riportato solo VO2peak': 'Maximum not verified: only VO2peak reported'
});
export async function setLanguage(value: string, save: (language: string) => Promise<unknown>) {
  if (value !== 'it' && value !== 'en') return;
  await save(value);
  localStorage.setItem('fuorigiri-language', value);
  location.reload();
}
Object.assign(translations, {
  // CSV-LINGUA-01 and STORICO-CORR-01
  'Riferimenti dell’atleta (FC osservate, soglie)': 'Athlete references (observed HR, thresholds)',
  'ID riferimento': 'Reference ID',
  Contesto: 'Context',
  'Metodo e stato': 'Method and status',
  provvisorio: 'provisional',
  'segnale non attendibile': 'unreliable signal',
  'Una riga per valore datato, per esempio la FC massima di una gara o la FTHR di un test di 30 minuti. I valori si aggiungono ai riferimenti del profilo; con riferimento_id una correzione successiva aggiorna lo stesso valore. Una FC con segnale_attendibile = no resta registrata ma non diventa la FC massima di riferimento.':
    'One row per dated value, for example the maximum HR of a race or the FTHR of a 30-minute test. Values are added to the profile references; with riferimento_id a later correction updates the same value. An HR with segnale_attendibile = no is kept but never becomes the reference maximum HR.',
  'Un riferimento per riga: tipo fc_max, fthr, fc_soglia1, fc_soglia2, soglia, p1, p2, cp oppure ftp; valore in bpm o W. Metodo facoltativo (osservata per fc_max, altrimenti dichiarato), stato misurato o provvisorio, contesto laboratorio, test_interno, gara, allenamento o altro. Le stime non si importano: si calcolano nel profilo.':
    'One reference per row: type fc_max, fthr, fc_soglia1, fc_soglia2, soglia, p1, p2, cp or ftp; value in bpm or W. Optional method (osservata for fc_max, otherwise dichiarato), status misurato or provvisorio, context laboratorio, test_interno, gara, allenamento or altro. Estimates are not imported: they are computed in the profile.',
  'Le stime si calcolano nel profilo con i loro input; per un valore provvisorio usare metodo dichiarato e stato provvisorio.':
    'Estimates are computed in the profile with their inputs; for a provisional value use method dichiarato and status provvisorio.',
  'Data futura.': 'Future date.',
  'Riferimento ripetuto nel file.': 'Reference repeated in the file.',
  'partenza individuale': 'individual start',
  'Modello con intestazioni in inglese': 'Template with English headers',
  'Aggiungi solo i record nuovi': 'Add new records only',
  'Correggi lo storico: aggiorna i record esistenti': 'Correct the history: update existing records',
  'Ogni record modificato riceve una nuova revisione; le revisioni precedenti restano consultabili. I record assenti dal file non vengono eliminati e le colonne assenti non cambiano; una cella vuota svuota il valore.':
    'Each changed record receives a new revision; previous revisions remain available. Records missing from the file are not deleted and missing columns do not change; an empty cell clears the value.',
  'Le intestazioni possono essere tutte in italiano oppure tutte in inglese; i valori codificati (per esempio si/no e la fonte del peso) restano quelli indicati nella guida. Le colonne map_w e map_alt_w dei file precedenti sono lette come pstep_w e pint_w, con un avviso.':
    'Headers can be all in Italian or all in English; coded values (for example si/no and the weight source) stay as described in the guide. The map_w and map_alt_w columns of previous files are read as pstep_w and pint_w, with a warning.',
  'da aggiornare ·': 'to update ·',
  invariati: 'unchanged',
  'intestazioni in inglese': 'English headers',
  'Modifiche ai record esistenti': 'Changes to existing records',
  'Questi profili usano zone adottate da un test che verrà corretto. Le zone adottate non cambiano: dopo l’aggiornamento riadottale dal profilo, se opportuno.':
    'These profiles use zones adopted from a test that will be corrected. Adopted zones do not change: after the update, adopt them again from the profile if appropriate.',
  'Correzione da CSV aggiornato': 'Correction from updated CSV',
  Rampa: 'Ramp',
  'Codice protocollo': 'Protocol code',
  Colonna: 'Column',
  'Valore attuale': 'Current value',
  Record: 'Record',
  Avviso: 'Notice',
  'Conferma aggiornamento atomico': 'Confirm atomic update',
  Descrizione: 'Description',
  aerobico: 'aerobic',
  anaerobico: 'anaerobic',
  'Risultati facoltativi: i valori assenti restano vuoti, mai zero. pstep_w è la potenza dell’ultimo step completo (MAP di Fuorigiri), pint_w la potenza interpolata; pmax_referto_w resta il massimo a referto e non diventa MAP.':
    'Results are optional: missing values stay blank, never zero. pstep_w is the power of the last completed stage (Fuorigiri MAP), pint_w the interpolated power; pmax_referto_w stays the reported maximum and never becomes MAP.',
  'Un protocollo per riga, con il codice usato nei test. Rampa facoltativa: incremento_w e gradino_s insieme, partenza_w se nota. I protocolli anaerobici aggiornano solo descrizione e note di un protocollo storico già presente.':
    'One protocol per row, with the code used in the tests. Optional ramp: incremento_w and gradino_s together, partenza_w if known. Anaerobic protocols only update the description and notes of an existing historical protocol.',
  'Colonna precedente map_w letta come pstep_w (potenza dell’ultimo step completo): verificare che non contenga il campione massimo del software.':
    'Previous map_w column read as pstep_w (power of the last completed stage): check that it does not contain the software maximum sample.',
  'Colonna precedente map_alt_w letta come pint_w (potenza interpolata): verificare che non contenga il massimo alternativo a referto.':
    'Previous map_alt_w column read as pint_w (interpolated power): check that it does not contain the alternative reported maximum.',
  'Aggiornamento non disponibile per questo profilo: le rilevazioni integrano già i campi mancanti.':
    'Update not available for this profile: measurements already add missing fields.',
  'Modalità di importazione non valida.': 'Invalid import mode.',
  'Lo stesso ID appartiene a un test non aerobico.': 'The same ID belongs to a non-aerobic test.',
  'Il test esistente ha un tracciato: correggerlo dal dettaglio del test.':
    'The existing test has a trace: correct it from the test detail.',
  'Test eliminato: ripristinarlo prima di aggiornarlo.': 'Deleted test: restore it before updating it.',
  'Atleta diverso da quello del test esistente: correggere l’attribuzione dal profilo.':
    'Athlete differs from the existing test: correct the attribution from the profile.',
  'Atleta eliminato: ripristinarlo prima di aggiornarlo.': 'Deleted athlete: restore it before updating it.',
  'pint_w inferiore a pstep_w: la potenza interpolata non può essere più bassa.':
    'pint_w lower than pstep_w: the interpolated power cannot be lower.',
  'Lo stesso ID appartiene a un test non anaerobico o con tracciato.':
    'The same ID belongs to a non-anaerobic test or one with a trace.',
  'CSV non in UTF-8: salvare il file come CSV UTF-8.': 'CSV not in UTF-8: save the file as CSV UTF-8.',
  'Lingua del modello non supportata: usare it oppure en.': 'Unsupported template language: use it or en.',
  'protocollo_id obbligatorio.': 'protocollo_id is required.',
  'Codice protocollo ripetuto nel file.': 'Protocol code repeated in the file.',
  'tipo deve essere aerobico oppure anaerobico.': 'tipo must be aerobico or anaerobico.',
  'Un protocollo anaerobico non ha parametri di rampa.': 'An anaerobic protocol has no ramp parameters.',
  'partenza_w richiede anche incremento_w e gradino_s.': 'partenza_w also requires incremento_w and gradino_s.',
  'incremento_w e gradino_s vanno indicati insieme.': 'incremento_w and gradino_s must be given together.',
  'Parametri della rampa fuori intervallo.': 'Ramp parameters out of range.'
});
Object.assign(translations, {
  // FIT-COMPAT-01
  'Avvisi sul file importato': 'Warnings about the imported file',
  'Confermare manualmente fine sforzo e offset. Il termine del file può includere recupero o defaticamento.':
    'Confirm the end of effort and offset manually. The end of the file may include recovery or cool-down.'
});
Object.assign(translations, {
  // UI-ARCHIVIO-01
  'È disponibile una nuova versione di Fuorigiri:': 'A new version of Fuorigiri is available:',
  'Fai un backup prima di aggiornare.': 'Make a backup before updating.',
  'Apri la pagina di download': 'Open the download page',
  'Sezioni di Archivio e scambio': 'Archive and exchange sections',
  Importa: 'Import',
  'Esporta e report': 'Export and reports',
  'Backup e ripristino': 'Backup and restore',
  'Sincronizzazione e collaboratori': 'Synchronisation and collaborators',
  'Impostazioni società': 'Club settings',
  Avanzate: 'Advanced',
  'Anagrafiche, misure, test e protocolli da CSV; correzione dello storico già importato.':
    'Athletes, measurements, tests and protocols from CSV; correction of history already imported.',
  'Esportazione CSV dello storico, report dell’archivio e report salvati.':
    'CSV export of the history, archive reports and saved reports.',
  'Copia completa dell’archivio, anche protetta da password, e ripristino.':
    'Full copy of the archive, optionally password protected, and restore.',
  'Scambio fra dispositivi, inviti, ruoli e conflitti.': 'Exchange between devices, invitations, roles and conflicts.',
  'Schemi delle zone, collegamento a Intervals.icu e valori suggeriti.':
    'Zone schemes, Intervals.icu link and suggested values.',
  'Funzioni precedenti mantenute per compatibilità.': 'Previous functions kept for compatibility.',
  'Nessuna impostazione avanzata per questa società: lo scambio con chiave condivisa riguarda solo gli archivi precedenti senza identità firmate.':
    'No advanced settings for this club: exchange with a shared key only concerns previous archives without signed identities.'
});
// TEST-PROVE-01: messages of the effort test engine.
Object.assign(translations, {
  'Riferimenti stimati con il calcolo dichiarato nel protocollo: sono stime provvisorie, non misure.':
    'References estimated with the calculation declared in the protocol: they are provisional estimates, not measurements.',
  'Le potenze medie delle prove differiscono di oltre il 5 %: verificare esecuzione e finestre.':
    'Mean powers of the efforts differ by more than 5 %: check execution and windows.',
  'Valori dichiarati: medie inserite manualmente, finestre non verificabili sul tracciato.':
    'Declared values: averages entered by hand, windows cannot be checked on a trace.',
  'Con un tracciato le medie sono calcolate da Fuorigiri: non inserirle a mano.':
    'With a trace, averages are calculated by Fuorigiri: do not enter them by hand.',
  'Caricare un tracciato oppure inserire i risultati delle prove.': 'Load a trace or enter the effort results.',
  'Inserire almeno un risultato.': 'Enter at least one result.',
  'Tracciato senza campioni sufficienti.': 'Trace without enough samples.',
  'Il protocollo deve contenere almeno una prova.': 'The protocol must contain at least one effort.',
  'Un risultato può essere calcolato una sola volta.': 'A result can be calculated only once.',
  'Prove ripetute nel calcolo.': 'Efforts repeated in the calculation.',
  '«Una sola prova» richiede esattamente una prova.': '“A single effort” requires exactly one effort.',
  'Selezionare un protocollo aerobico a prove.': 'Select an aerobic effort protocol.',
  'Non cambiare atleta o protocollo durante una revisione.': 'Do not change athlete or protocol in a revision.'
});
const effortMessages: [RegExp, (m: RegExpExecArray) => string][] = [
  [
    /^Prova (\d+): copertura potenza ([\d.]+) % sotto il 95 %, esclusa dal calcolo\.$/,
    m => `Effort ${m[1]}: power coverage ${m[2]} % below 95 %, excluded from the calculation.`
  ],
  [
    /^Prova (\d+): copertura FC ([\d.]+) % sotto il 95 %, esclusa dal calcolo\.$/,
    m => `Effort ${m[1]}: HR coverage ${m[2]} % below 95 %, excluded from the calculation.`
  ],
  [
    /^(FTP|Soglia|FTHR) non calcolata: mancano valori validi per le prove ([\d, ]+)\.$/,
    m => `${m[1] === 'Soglia' ? 'Threshold' : m[1]} not calculated: no valid values for efforts ${m[2]}.`
  ],
  [
    /^Zone (FC|watt) non calcolate: lo schema (del protocollo|della società) usa il riferimento (FTP|Watt Soglia|FTHR|.+), che questo protocollo non calcola\.$/,
    m =>
      `${m[1] === 'FC' ? 'HR' : 'Power'} zones not calculated: the ${m[2] === 'del protocollo' ? 'protocol' : 'society'} scheme uses ${['Watt Soglia', 'Potenza di soglia'].includes(m[3]) ? 'threshold power' : m[3]}, which this protocol does not calculate.`
  ]
];
export function trEffort(text: string) {
  if (language !== 'en') return text;
  for (const [re, f] of effortMessages) {
    const m = re.exec(text);
    if (m) return f(m);
  }
  const declared =
    /^FTHR dichiarata nel file: ([\d,]+) bpm(?:, ([\d,]+) × FC massima di riferimento ([\d,]+) bpm)?(?: \((.+)\))?\.$/.exec(
      text
    );
  if (declared) {
    const n = (v: string) => v.replace(',', '.');
    return (
      `FTHR stated in the file: ${n(declared[1])} bpm` +
      (declared[2] ? `, ${n(declared[2])} × reference maximum HR ${n(declared[3])} bpm` : '') +
      (declared[4] ? ` (${declared[4]})` : '') +
      '.'
    );
  }
  return trBackend(text);
}
Object.assign(translations, {
  'Test a prove (FTP, FTHR)': 'Effort tests (FTP, FTHR)',
  'Prove · W': 'Efforts · W',
  'Potenza di soglia · W': 'Threshold power · W',
  'serie visualizzate. Ogni metodo della potenza di soglia è una serie distinta.':
    'series shown. Each threshold power method is a separate series.',
  'FTHR · bpm': 'FTHR · bpm',
  'Scarica modello CSV delle prove': 'Download efforts CSV template',
  'Modello delle prove in inglese': 'Efforts template with English headers',
  'File dei test (una riga per test)': 'Tests file (one row per test)',
  'File delle prove (una riga per prova)': 'Efforts file (one row per effort)',
  'Scegli anche l’altro file: l’anteprima parte quando ci sono entrambi.':
    'Choose the other file too: the preview starts when both are present.',
  'File delle prove, colonne obbligatorie:': 'Efforts file, required columns:',
  'File delle prove:': 'Efforts file:',
  'Una riga per test, da caricare insieme al file delle prove. Il protocollo a prove con lo stesso codice deve già esistere in Protocolli: FTP e soglia sono calcolate dal protocollo e confrontate con soglia_w; fthr_bpm resta quella dichiarata.':
    'One row per test, loaded together with the efforts file. The effort protocol with the same code must already exist in Protocols: FTP and threshold are computed by the protocol and compared with soglia_w; fthr_bpm stays as stated.',
  'Una riga per prova, collegata al test da test_id e numerata da 1. La durata deve coincidere con quella del protocollo.':
    'One row per effort, linked to the test by test_id and numbered from 1. The duration must match the protocol.'
});
