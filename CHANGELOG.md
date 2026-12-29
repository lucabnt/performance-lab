# Changelog

## 29 dicembre 2026 — pypdf 7.4.2 (sorgenti)

- pypdf aggiornato da 6.21.4 a 7.4.2 in lockfile, hash e minimo `dev` per CVE-2026-150312 (memoria eccessiva con PDF costruiti ad arte, corretta dalla 7.2.0). È una dipendenza dei soli test: l'app non la usa e la 0.12.0-alpha.1 pubblicata non richiede una sostituzione. [Prove](docs/VERIFICA.md).

## 20 dicembre 2026 — pubblicata la 0.12.0-alpha.1

- Il titolare ha pubblicato su GitHub la pre-release [`v0.12.0-alpha.1`](https://github.com/lucabnt/performance-lab/releases/tag/v0.12.0-alpha.1), da `rc-20261220-01` (commit `dfd225a`), con cinque allegati e `SHA256SUMS.txt`. Sostituisce la 0.11.0-alpha.1 come ultima versione. [Prove](docs/VERIFICA.md).
- README, SECURITY e prossimi passi allineati alla versione pubblicata.

## 20 dicembre 2026 — APK 0.12.0 firmato e cartella di release da rc-20261220-01

- APK release firmato dal titolare con la chiave delle alpha precedenti e cartella di release `dist/release/Fuorigiri-0.12.0-rc-20261220-01/` con cinque allegati, checksum e note. Sostituisce quella da `rc-20261219-06`, conservata. Non pubblicata. [Prove](docs/VERIFICA.md).

## 20 dicembre 2026 — candidato locale rc-20261220-01 (0.12.0)

- Sostituisce `rc-20261219-06` e il suo APK firmato; aggiunge avviso di nuova versione, un colore per protocollo e app Android in orizzontale. Build Windows e Android nuove, verificate e confezionate; APK release da firmare.
- Tag `v0.12.0-alpha.1` spostato da `693a587` a `dfd225a`. Nessuna release pubblicata. [Prove](docs/VERIFICA.md).

## 20 dicembre 2026 — app Android in orizzontale (sorgenti)

- **Grafici in Scorri pagina:** con il telefono in orizzontale il grafico sta intero sullo schermo, con i comandi in colonna a destra invece che sotto. Margini e caratteri ridotti per lasciare più spazio al tracciato.
- **Pagine e finestre:** testata su una riga, titolo e comandi allineati, elenchi su due colonne, finestre più larghe e con barre più basse, menu su due colonne. Con la tastiera aperta le barre scorrono con il contenuto.
- Vista ampia, orientamento verticale e desktop invariati. Non inclusa in `rc-20261219-06`.

## 20 dicembre 2026 — testata Android in orizzontale (sorgenti)

- Con il telefono in orizzontale società, atleta e operatore non si sovrappongono più al contenuto della pagina. Da 600 px di larghezza stanno fra il menu e il logo, così la testata fissa è più bassa. In verticale nulla cambia.
- Non inclusa in `rc-20261219-06`.

## 20 dicembre 2026 — avviso di nuova versione (AGGIORNAMENTI-01, sorgenti)

- **Archivio e scambio:** se su GitHub c'è una versione più recente compare un avviso con il link alla pagina di download. Nessun download o installazione automatica; senza rete non compare nulla.
- Chi usa una versione stabile è avvisato solo delle stabili; chi usa un'alpha, di entrambe.
- Non inclusa in `rc-20261219-06`.

## 20 dicembre 2026 — un colore per protocollo (sorgenti)

- **Progressione e Storici e confronti:** ogni versione di protocollo ha lo stesso colore per tutti gli atleti della società, con qualsiasi filtro o metrica. Metodi diversi dello stesso protocollo condividono il colore e si distinguono dalla forma dei punti.
- Non inclusa in `rc-20261219-06`.

## 20 dicembre 2026 — APK 0.12.0 firmato e cartella di release da rc-20261219-06

- APK release firmato dal titolare con la chiave delle alpha precedenti e cartella di release `dist/release/Fuorigiri-0.12.0-rc-20261219-06/` con cinque allegati, checksum e note. Sostituisce quella da `rc-20261219-04`, conservata. Non pubblicata, nessun tag. [Prove](docs/VERIFICA.md).

## 19 dicembre 2026 — candidato locale rc-20261219-06 (0.12.0)

- Sostituisce `rc-20261219-05` e aggiunge la correzione delle caselle a discesa su schermo stretto. Build Windows e Android nuove, verificate e confezionate; APK release da firmare. Nessuna pubblicazione né tag. [Prove](docs/VERIFICA.md).

## 19 dicembre 2026 — caselle a discesa su schermo stretto (sorgenti)

- In Storici e confronti, nella Progressione e negli altri moduli le caselle a discesa restano dentro il riquadro anche sul telefono, con la freccia visibile. Prima si allargavano quanto la voce più lunga e venivano tagliate a destra. Aspetto su desktop invariato.
- Non inclusa in `rc-20261219-05`.

## 19 dicembre 2026 — candidato locale rc-20261219-05 (0.12.0)

- Sostituisce `rc-20261219-04` e il suo APK firmato; aggiunge la potenza di soglia nel profilo e negli storici, i termini rivisti e lo spazio nei riferimenti per le zone. Build Windows e Android nuove, verificate e confezionate; APK release da firmare. Nessuna pubblicazione né tag. [Prove](docs/VERIFICA.md).

## 19 dicembre 2026 — soglia nel profilo e negli storici, termini delle pagine (sorgenti)

- **Profilo dell'atleta:** la scheda in alto «Ultima MAP» diventa «Potenza di soglia», la stessa dell'elenco atleti, con metodo e data. Senza soglia la scheda non compare.
- **Storici e confronti:** si apre sulla potenza di soglia relativa (W/kg), anche nel confronto fra stagioni sugli stessi atleti. Se i dati mostrati non ne hanno, usa soglia in watt, poi MAP. I PDF dell'archivio non cambiano.
- **Termini di questa pagina:** rivisti per ogni pagina, scheda dell'Archivio e finestra, così da spiegare ciò che vi compare. La potenza di soglia è definita nel profilo, in Test e analisi, Protocolli, Storici e inserimento dei test; nuove voci per zone, P1/P2, CP, IMC e WebDAV. Tolto IQR, non mostrato nell'interfaccia.
- **Riferimenti per le zone:** aggiunto lo spazio mancante fra i tasti e la tabella.
- Non inclusa in `rc-20261219-04`.

## 19 dicembre 2026 — APK 0.12.0 firmato e cartella di release da rc-20261219-04

- APK release firmato dal titolare con la chiave delle alpha precedenti e cartella di release `dist/release/Fuorigiri-0.12.0-rc-20261219-04/` con cinque allegati, checksum e note. Sostituisce quella da `rc-20261219-03`, conservata. Non pubblicata, nessun tag. [Prove](docs/VERIFICA.md).

## 19 dicembre 2026 — candidato locale rc-20261219-04 (0.12.0)

- Sostituisce `rc-20261219-03` e il suo APK firmato; aggiunge la progressione sulla potenza di soglia con il tratteggio fra metodi. Build Windows e Android nuove, verificate e confezionate; APK release da firmare. Nessuna pubblicazione né tag. [Prove](docs/VERIFICA.md).

## 19 dicembre 2026 — progressione sulla potenza di soglia (sorgenti)

- **Progressione dell'atleta:** si apre sulla potenza di soglia, sulla MAP solo se nessun test ha una soglia. Un tratteggio grigio collega i test quando cambia metodo o protocollo; serie, colori e valori restano distinti.
- Non inclusa in `rc-20261219-03`.

## 19 dicembre 2026 — APK 0.12.0 firmato e cartella di release da rc-20261219-03

- APK release firmato dal titolare con la chiave delle alpha precedenti e cartella di release `dist/release/Fuorigiri-0.12.0-rc-20261219-03/` con cinque allegati, checksum e note. Sostituisce quella da `rc-20261219-02`, conservata. Non pubblicata, nessun tag. [Prove](docs/VERIFICA.md).

## 19 dicembre 2026 — candidato locale rc-20261219-03 (0.12.0)

- Sostituisce `rc-20261219-02` e aggiunge la potenza di soglia unica (SOGLIA-UNICA-01), la cadenza massima e il tempo in zona per fase nei test a prove. Build Windows e Android dal commit `94b83b6` più le modifiche non ancora registrate in un commit, incluse nello ZIP dei sorgenti. Consegna in `dist/candidates/Fuorigiri-0.12.0-rc-20261219-03/`, non firmata e non pubblicata. [Prove](docs/VERIFICA.md).

## 19 dicembre 2026 — potenza di soglia unica per FTP e Watt Soglia (SOGLIA-UNICA-01, sorgenti)

- FTP e Watt Soglia compaiono come un'unica grandezza, **Potenza di soglia**, con il metodo accanto: dichiarata, dichiarata come FTP, coefficiente × MAP o calcolo del protocollo a prove. Vale per dettaglio del test, elenchi, profilo, storici, importazione e report.
- **Storici:** una sola metrica; ogni metodo e protocollo resta una serie distinta, con fino a quattro serie affiancate all'apertura. Nessuna media fra metodi.
- **Zone watt:** usano la potenza di soglia del test, qualunque sia il metodo. Un 2 × 8 che calcola la FTP ha quindi le zone anche con lo schema della società. Nei test già salvati senza zone watt gli intervalli si completano in lettura, senza tempi e senza riscrivere il test.
- **Zone automatiche del profilo:** vale la potenza di soglia più recente con qualsiasi metodo. Se l'ultima FTP è più recente dell'ultimo Watt Soglia, le zone watt dell'atleta cambiano.
- **Inserimento:** un solo campo con «Dichiarata come» Watt Soglia o FTP; se un test ha entrambi i valori restano modificabili entrambi. Nei protocolli a prove si definisce un solo calcolo della potenza di soglia; quelli esistenti con due restano validi.
- **Elenco atleti:** la colonna «MAP operativa» diventa «Potenza di soglia», l'ultima disponibile da un test o dai riferimenti del profilo, con metodo e data. La MAP non è comune a tutti i protocolli e resta nel profilo e nei test.
- A parità di data l'elenco atleti sceglie la stessa soglia delle zone automatiche: riferimento del profilo, poi Watt Soglia, poi FTP.
- Dati salvati, colonne CSV e sincronizzazione invariati; in `zones.csv` la colonna `reference` indica il valore usato (`ftp_w` se le zone vengono dalla FTP). I report già esportati si rigenerano con le nuove etichette. Non inclusa in `rc-20261219-02`.

## 19 dicembre 2026 — test a prove: cadenza massima e tempo in zona per fase (sorgenti)

- Con un FIT/CSV Fuorigiri calcola anche la **cadenza massima di ogni prova** (valore più alto registrato); prima c'era solo per i test importati da CSV di riepilogo. Cadenza media e massima compaiono nel dettaglio del test e nei report PDF e Markdown, la massima anche nell'export CSV.
- Il **tempo in zona conta solo le prove**; riscaldamento, recupero e defaticamento sono in colonne separate nel dettaglio, nei report e in `zones.csv` (nuove colonne in fondo). Prima il totale comprendeva tutta la sessione.
- FTP, FTHR, limiti delle zone e confronti non cambiano. I test già salvati da tracciato non si ricalcolano e nei report indicano «Secondi sessione»: per aggiornarli, correggere il test e confermarlo.
- Non inclusa in `rc-20261219-02`.

## 19 dicembre 2026 — APK 0.12.0 firmato e cartella di release da rc-20261219-02

- APK release firmato dal titolare con la chiave delle alpha precedenti e cartella di release `dist/release/Fuorigiri-0.12.0-rc-20261219-02/` con cinque allegati, checksum e note. Non pubblicata, nessun tag. [Prove](docs/VERIFICA.md).

## 19 dicembre 2026 — candidato locale rc-20261219-02 (0.12.0)

- Sostituisce `rc-20261219-01`: build Windows e Android dal commit `94b83b6`, con percorsi completi obbligatori per le cartelle delle società e Vite 6.4.6 nella build. Consegna in `dist/candidates/Fuorigiri-0.12.0-rc-20261219-02/`, non firmata e non pubblicata. [Prove](docs/VERIFICA.md).

## 19 dicembre 2026 — candidato locale rc-20261219-01 (0.12.0)

- Build Windows e Android 0.12.0 dal commit `06b1059`, con i test aerobici a prove e la loro importazione CSV. Consegna in `dist/candidates/Fuorigiri-0.12.0-rc-20261219-01/`, non firmata e non pubblicata. [Prove](docs/VERIFICA.md).

## 19 dicembre 2026 — avvisi Dependabot e code scanning (sorgenti)

- **Vite 6.4.6** (prima 6.4.5): corregge l'esecuzione di codice tramite il server di sviluppo esposto in rete. La configurazione del progetto lo tiene su `127.0.0.1` e Vite non fa parte dei pacchetti distribuiti; l'interfaccia compilata è identica.
- **Cartella locale della società:** creazione, ingresso con invito e ripristino accettano solo percorsi completi. Prima un percorso relativo finiva nella cartella da cui era stata avviata l'app.
- Raccolta degli avvisi Qt: rimossi anche script e stili con tag di chiusura insoliti. [Esame dei 25 avvisi CodeQL](docs/VERIFICA.md).

## 19 dicembre 2026 — test a prove: revisione prima del candidato (sorgenti)

- **Finestre proposte dal tracciato:** gli inizi delle prove sono scelti insieme, rispettando ordine e recuperi. Prima, se l'ultima prova era più forte della prima, la sua finestra veniva proposta per la prova 1 e la prova 2 restava vuota o finiva nel defaticamento. Con un tracciato incompleto resta vuota solo la prova che non ci sta. L'operatore conferma o sposta sempre le finestre.
- **Correzione dello storico da CSV:** campi facoltativi e condizioni già salvati nel test restano anche nell'analisi e nei report della nuova revisione; prima sparivano dall'analisi.
- **Etichetta FTP** negli storici, nelle zone e nei report: «FTP» invece di «FTP dichiarata», perché il valore può essere dichiarato o stimato dal protocollo. Nel referto dell'incrementale resta «FTP dichiarata».
- **Elenco dei test:** se il protocollo non calcola la FTP compare la soglia, la FTHR o le potenze delle prove, invece di «FTP —».
- Editor del protocollo: i valori d'esempio accettano decimali. README inglese allineato alla 0.12.0.

## 19 dicembre 2026 — importazione CSV dei test a prove (IMPORT-PROVE-01, sorgenti)

- Nuovo import **Test a prove (FTP, FTHR)** in Archivio e scambio → Importa e in Test e analisi: due file caricati insieme (una riga per test, una per prova), un'unica anteprima e conferma, anche in modalità «Correggi lo storico». Prove, durate e calcoli vengono dal protocollo a prove già definito, quindi vale per 2 × 8, 20 o 30 minuti, 3-5-7 e altri.
- FTP e soglia sono calcolate dal protocollo e confrontate con `soglia_w`; la FTHR del file resta quella dichiarata, con la sua origine. Cadenza, segnale FC interrotto e note di ogni prova sono conservati, anche dopo una correzione dall'editor.
- L'export dello storico comprende `test_prove.csv` e `test_prove_dettaglio.csv`, reimportabili.
- Correzioni: una riga di tipo `ftp` (o `prove`) non blocca più l'import dei protocolli; i test FTP sono rifiutati nel tracciato aerobico, dove la FTP diventava Watt Soglia; un codice presente solo come protocollo storico aerobico non impedisce di creare il protocollo a prove.

## 19 dicembre 2026 — versione 0.12.0 (sorgenti)

- Versione prodotto **0.12.0** (Android `versionCode` 1200), con i test aerobici a prove descritti sotto. Il numero cambia perché la 0.11.0-alpha.1, già pubblicata, non gestisce questi test: così si riconosce quali dispositivi vanno aggiornati.

## 15 dicembre 2026 — test a prove: FTHR da FC massima e zone per canale (sorgenti)

- Nel calcolo dei riferimenti la FTHR si può ricavare anche dalla **FC massima delle prove** (mantenuta 5 s con il tracciato, dichiarata a mano), con coefficiente, combinazione e arrotondamento come gli altri calcoli.
- Nel protocollo le zone si scelgono **per canale**: schema della società o zone del protocollo, valide solo per i test di quel protocollo. Il test registra la scelta (`zone_sources`); dettaglio, report e avvisi indicano lo schema usato per ogni canale.
- Prove di backup/ripristino (anche protetto da password) e sync nei due sensi per i test a prove; verificato il comportamento dei client 0.10/0.11 alpha che li ricevono. La guida chiede di aggiornare tutti i dispositivi prima di creare protocolli a prove.

## 14 dicembre 2026 — test aerobici a prove (TEST-PROVE-01, sorgenti)

- Nuova famiglia **Aerobico a prove** ([proposta](docs/PROPOSTA_TEST_2X8.md), [guida](docs/PROTOCOLLI_E_CAMPI_CUSTOM.md#test-aerobici-a-prove-test-prove-01)): fasi di durata fissa come gli step, calcolo di FTP, soglia e FTHR composto nell'editor del protocollo (prove, media o valore più alto, coefficiente, arrotondamento) con frase descrittiva ed esempio calcolato, zone facoltative del protocollo. Primo caso il 2 × 8 minuti (TEST-2X8-01).
- Test da medie inserite a mano o da FIT/CSV: Fuorigiri propone l'inizio delle prove (lap o potenza migliore), la durata viene dal protocollo, l'operatore conferma o sposta le finestre sul grafico. Copertura minima 95 % per prova e canale. Risultati salvati come stime provvisorie con snapshot del protocollo; zone e tempo in zona, storici, report del test (Markdown e PDF) e riepilogo nel report d'archivio.
- Nessun tipo di record nuovo; i client precedenti non conoscono la famiglia. Non ancora inclusi: import CSV dei test a prove, export CSV aerobico, tempo in zona per prova, prova su Android.

## 6 dicembre 2026 — APK 0.11.0 firmato e cartella di release

- APK release firmato dal titolare con la chiave della 0.10.0-alpha.1 e cartella di release `dist/release/Fuorigiri-0.11.0-rc-20261205-01/` con cinque allegati, checksum e note. Non pubblicata, nessun tag. [Prove](docs/VERIFICA.md).

## 5 dicembre 2026 — candidato locale rc-20261205-01 (0.11.0)

- Nuove build Windows e Android 0.11.0 dal commit `73efdce`: stesso codice di `rc-20261129-01`, più documentazione riorganizzata e componenti comuni UI 0.2.10/core 0.2.1. Consegna in `dist/candidates/Fuorigiri-0.11.0-rc-20261205-01/`, non firmata e non pubblicata. [Prove](docs/VERIFICA.md).

## 5 dicembre 2026 — componenti comuni UI 0.2.10 e core 0.2.1

- Adottate `@cycling-suite/ui` 0.2.10 e `cycling-suite-core` 0.2.1. Cambiano solo README e NOTICE inclusi nei pacchetti (il NOTICE del core conteneva il testo della UI): nessuna modifica di codice o di comportamento.

## 5 dicembre 2026 — documentazione riorganizzata per chi legge (solo documentazione)

- README riscritto: cos'è, stato reale (sorgenti 0.11.0, ultima pre-release 0.10.0-alpha.1), da dove partire; corretto il candidato della pre-release e ridotta la galleria.
- Nuova [guida all'uso](docs/USARE_FUORIGIRI.md): installazione, cartella dati, primi passi, backup, collaborazione, problemi comuni.
- [Guida per chi sviluppa](docs/TESTARE_IL_PROGETTO.md) riscritta: ambiente, avvio, dati di prova, verifiche, pacchetto Windows, problemi comuni. Le prove manuali sono passate nel nuovo [collaudo dell'interfaccia](docs/COLLAUDO_GUI.md), ordinato per sezione, con i file d'esempio realmente presenti.
- Indice della documentazione organizzato per lettore; mappa «dove modificare cosa» in CONTRIBUTING; stato della chiave in [Firma Android](docs/FIRMA_ANDROID.md).
- Spostati in archivio la revisione prima alpha, l'analisi delle alternative, l'installazione di test sul Pixel 9 e le sezioni 0.3–0.7 della guida di test; collegamenti aggiornati.
- Nessuna modifica al codice.

## 29 novembre 2026 — galleria 0.11, prove Android e build di controllo

- Galleria: rinnovate le schermate di Archivio e scambio, import CSV, Intervals.icu ed esportazione report; nuove schermate per schemi delle zone, riferimenti nel profilo, import dei riferimenti e correzione dello storico. [Provenienza](docs/screenshots/README.md).
- Import dei test anaerobici: un `atleta_id` sconosciuto o di un atleta eliminato produce ora un messaggio comprensibile invece dell'identificativo nudo.
- Build di controllo Windows e Android in cartelle locali nuove, non distribuite. [Prove](docs/VERIFICA.md).

## 28 novembre 2026 — import CSV dei riferimenti dell'atleta e viste di gruppo senza dati (FC-OSS-01, UI-VUOTI-01)

- Nuovo tracciato CSV **Riferimenti dell'atleta** (italiano o inglese): FC massima osservata, FTHR, FC alle soglie, soglia, P1, P2, CP e FTP con data, metodo, stato, contesto e segnale attendibile, aggiunti ai riferimenti del profilo. Le stime non si importano; con `riferimento_id` la correzione aggiorna lo stesso valore con una nuova revisione. [IMPORT_CSV.md](docs/IMPORT_CSV.md).
- Elementi vuoti: grafico del confronto sugli stessi atleti e grafici dei gas senza canale nascosti, tabelle di crescita, coppie e copertura con messaggio «Nessun dato». PDF invariati. Nessun binario prodotto. [Prove](docs/VERIFICA.md).

## 27 novembre 2026 — schemi delle zone della società, riferimenti dell'atleta, Archivio riordinato e versione 0.11.0 (ZONE-04, SOGLIA-STIMA-01, FC-OSS-01, UI-ARCHIVIO-01, UI-VUOTI-01, FIT-COMPAT-01, REL-011-01)

- **Zone:** schema `PCRS-SOGLIA-5Z` v2 allineato alla guida 2.4.0 (fasce FC 81/90/94/102 %, potenza fino a 120 % più Sprint), predefinito per i test dal 25 novembre 2026; v1 invariato per i precedenti. Nuova sezione **Impostazioni società → Schemi delle zone**: schema in vigore, storico, schemi disponibili, nuovi schemi e cambio del predefinito con scelta «dal giorno» o «anche ai test passati senza tracciato». Le zone salvate nei test non vengono riscritte. Nuovi riferimenti negli schemi: FC massima di riferimento, FC alla prima/seconda soglia, P1, P2, CP.
- **Riferimenti dell'atleta** nel profilo: valori datati con metodo, stato e contesto (FTHR anche da test di 30 minuti, FC massima osservata, soglie, CP, FTP); stime provvisorie su richiesta (soglia = coefficiente × (Pint − 10 W) arrotondata ai 5 W; FTHR = 0,91 × FC massima); FC massima da file FIT mantenuta per almeno 5 s. Le zone automatiche del profilo usano lo schema in vigore con l'ultimo riferimento; la FC massima di riferimento è la più alta attendibile.
- **Archivio e scambio** diviso in sei schede (Importa, Esporta e report, Backup e ripristino, Sincronizzazione e collaboratori, Impostazioni società, Avanzate).
- **Elementi vuoti** nascosti nella UI (grafici antropometrico, crescita, lattato, progressione, ultima MAP, schede dei riferimenti); tabelle vuote con messaggio. PDF invariati.
- **FIT:** avvisi del decodificatore mostrati nell'editor; struttura del corpus di file reali e test di regressione, in attesa dei file.
- Versione prodotto **0.11.0** nei sorgenti. I report dei test si rigenerano quando cambia lo schema delle zone in vigore per la loro data. Nessun binario prodotto. [Prove](docs/VERIFICA.md).

## 27 novembre 2026 — CSV in italiano e inglese, formato v2.5 e correzione dello storico (CSV-LINGUA-01, STORICO-CORR-01)

- Import CSV: intestazioni tutte italiane o tutte inglesi per ogni tracciato, riconosciute dal file (file misti rifiutati); modelli scaricabili anche con intestazioni inglesi. Test aerobici allineati ad athletes-test v2.5: `pstep_w` è la MAP, `pint_w` la MAP interpolata; massimo a referto, secondi del gradino incompleto, lavoro e origine di Pstep conservati in campi distinti e mostrati nel riepilogo del test; `map_w`/`map_alt_w` ancora accettati con avviso. Nuovo tracciato **Protocolli** con rampa dichiarata. Export CSV aerobico con le nuove colonne.
- Nuova operazione **Correggi lo storico** (anagrafiche, test aerobici e anaerobici, protocolli): anteprima delle differenze per colonna, nuova revisione per ogni record cambiato con motivo, nessuna eliminazione, elenco dei profili con zone adottate da test corretti, conferma atomica legata all'anteprima. Riferimento: [IMPORT_CSV.md](docs/IMPORT_CSV.md). Nessun binario ricompilato. [Prove](docs/VERIFICA.md).

## 27 novembre 2026 — requisiti della versione 0.11 (documentazione)

- Registrati in [REQUISITI_E_TODO.md](docs/REQUISITI_E_TODO.md) i requisiti del prossimo candidato 0.11.0: REL-011-01, UI-VUOTI-01, UI-ARCHIVIO-01, FIT-COMPAT-01, ZONE-04, SOGLIA-STIMA-01, FC-OSS-01, CSV-LINGUA-01 e STORICO-CORR-01, (ZONE-04 comprende anche il cambio del tipo di riferimento e l'inserimento di riferimenti fuori dai test), con testo originale della richiesta, analisi dello stato attuale, criteri di accettazione e decisioni aperte. Riferimenti: guida PCRS 2.4.0 e athletes-test v2.5. Solo documentazione: nessuna modifica al codice o ai binari.

## 24 novembre 2026 — opentelemetry-api 1.45.2 (avviso Dependabot 1)

- Lockfile Windows e hash aggiornati da `opentelemetry-api` 1.45.1 a 1.45.2, dipendenza indiretta di FastAPI, per la correzione ReDoS nell'analisi di `traceparent`. Fuorigiri non configura un tracer OpenTelemetry, quindi FastAPI non esegue il codice vulnerabile; le intestazioni HTTP non possono comunque contenere a capo. Nessun binario ricompilato: i candidati e la release `v0.10.0-alpha.1` contengono ancora 1.45.1. Android non fissa la versione, che viene risolta alla build successiva. Test Python superati nel venv aggiornato.

## 21 novembre 2026 — candidato rc-20261121-04 (Windows + Android)

- Build locali dal commit `fc63893` (working tree pulito) in `dist/candidates/Fuorigiri-0.10.0-rc-20261121-04/`: `rc-20261121-03` con REPORT-ZIP-01 compatibile con Python 3.12. Su richiesta dell’utente diventa la base della release `v0.10.0-alpha.1` al posto di `rc-20261121-03`; APK release firmato dal titolare con la stessa chiave e identico al candidato salvo le intestazioni `.pyc`; cartella `dist/release/Fuorigiri-0.10.0-alpha.1-rc-20261121-04/` con `SHA256SUMS.txt`; tag `v0.10.0-alpha.1` su `fc63893`. Resta da creare la release su GitHub. [Prove](docs/VERIFICA.md).

## 21 novembre 2026 — REPORT-ZIP-01 compatibile con Python 3.12

- `report_zip.py` non assegna più `ZipInfo.compress_level`, che esiste solo da Python 3.13: su 3.12 i report Markdown e gli export CSV fallivano (rilevato dal controllo CI delle versioni Android). Byte invariati su 3.13 e 3.14, quindi nessun effetto sui binari di `rc-20261121-03`; lo ZIP dei sorgenti di quel candidato contiene ancora il codice precedente. [Prove](docs/VERIFICA.md).

## 21 novembre 2026 — candidato rc-20261121-03 (Windows + Android)

- Build locali dal commit `0a6c4be` (working tree pulito) in `dist/candidates/Fuorigiri-0.10.0-rc-20261121-03/`: `rc-20261121-02` più REPORT-ZIP-01. Su richiesta dell’utente diventa la base della release `v0.10.0-alpha.1` al posto di `rc-20261121-02`; APK release firmato dal titolare con la stessa chiave e identico al candidato salvo le intestazioni `.pyc`; cartella `dist/release/Fuorigiri-0.10.0-alpha.1-rc-20261121-03/` con `SHA256SUMS.txt`; tag `v0.10.0-alpha.1` su `0a6c4be`. Resta da creare la release su GitHub. [Prove](docs/VERIFICA.md).

## 21 novembre 2026 — ZIP dei report deterministici (REPORT-ZIP-01)

- Gli ZIP dei report (test incrementale, anaerobico, personalizzato, storico, archivio, ripetibilità ed export CSV) si scrivono con il nuovo `report_zip.py`: data fissa 1980-01-01, permessi e sistema di origine espliciti, compressione dell'archivio, logo letto come byte invece che con data e permessi del file. A parità di contenuto i byte non dipendono più dall'ora di generazione: un report rigenerato dopo REPORT-LOCALE-01 coincide con quello salvato. Nomi, ordine e contenuti dei membri invariati; report già salvati e loro `file_sha256` non ricalcolati. Corregge il test instabile `test_revision_manual_report_and_lifecycle`. PDF, backup e pacchetti di recupero esclusi. Non incluso nei binari di `rc-20261121-02`; nessun binario ricompilato. [Prove](docs/VERIFICA.md).

## 21 novembre 2026 — candidato rc-20261121-02 (Windows + Android)

- Ricostruito dal commit `0e3f900` (working tree pulito) in `dist/candidates/Fuorigiri-0.10.0-rc-20261121-02/` dopo la riscrittura della storia che toglie dai documenti le segnalazioni inviate a Microsoft. Stesso codice di `rc-20261121-01`, che sostituisce: i suoi allegati Windows e lo ZIP dei sorgenti includevano ancora quei documenti. Release `v0.10.0-alpha.1` eliminata dall’utente. APK release firmato dal titolare con la stessa chiave e identico al candidato salvo le intestazioni `.pyc`; nuova cartella `dist/release/Fuorigiri-0.10.0-alpha.1-rc-20261121-02/` con allegati e `SHA256SUMS.txt`; tag `v0.10.0-alpha.1` spostato su `0e3f900`. Resta da creare la release su GitHub. [Prove](docs/VERIFICA.md).

## 21 novembre 2026 — release v0.10.0-alpha.1 spostata su rc-20261121-01 (preparazione)

- APK release rigenerato e firmato dal titolare con la stessa chiave; differisce dal candidato solo per `certifi` 2026.11.20 (dipendenza secondaria non fissata), accettato. Nuova cartella `dist/release/Fuorigiri-0.10.0-alpha.1-rc-20261121-01/` con allegati, checksum e note aggiornate; tag `v0.10.0-alpha.1` spostato sul commit `ccc50ce`. La sostituzione degli allegati nella release su GitHub resta all’utente. [Prove](docs/VERIFICA.md).

## 21 novembre 2026 — candidato rc-20261121-01 (Windows + Android)

- Build locali dal commit `ccc50ce` (working tree pulito) in `dist/candidates/Fuorigiri-0.10.0-rc-20261121-01/`: installer e portabile Windows, APK debug di test, release non firmato, APK strumentale, wheel native e sorgenti. Aggiunge a `rc-20261120-02` REPORT-LOCALE-01 e FIT-SESSIONE-01. Destinato a diventare la base della release `v0.10.0-alpha.1`; nessuna firma o pubblicazione. [Prove](docs/VERIFICA.md).

## 20 novembre 2026 — FIT di MyWhoosh con fine sessione mancante (FIT-SESSIONE-01)

- I FIT in cui la fine della sessione coincide con l'inizio (per esempio quelli esportati da MyWhoosh) si importano: la fine si ricostruisce dalla durata totale dichiarata nella stessa sessione, con avviso e correzione registrata nel tracciato normalizzato (`session_bounds`). Senza durata l'import resta bloccato. FIT con limiti validi invariati. Non incluso nei binari di `v0.10.0-alpha.1`. [Prove](docs/VERIFICA.md).

## 20 novembre 2026 — file per la repository pubblica

- Nuovi [SECURITY.md](SECURITY.md) (segnalazione privata delle vulnerabilità tramite GitHub, versioni coperte, ambito, dati da non inviare) e [CONTRIBUTING.md](CONTRIBUTING.md) (ambiente, verifiche, regole principali, licenza dei contributi).
- Moduli per le issue (problema, proposta di funzione; issue libere disattivate, collegamenti a sicurezza e documentazione) e modello per le pull request in `.github/`, con promemoria sui dati personali. Solo documentazione e configurazione GitHub; nessuna modifica all'app.

## 20 novembre 2026 — report esportati: solo metadati nello scambio (REPORT-LOCALE-01)

- La diagnosi dell'archivio reale ha mostrato che quasi tutto lo spazio remoto (circa 64 MB su 66,9) era occupato da 10 report PDF, salvati sia in v1 sia in v2.
- I report salvati da ora registrano solo metadati e impronta del file (`file_sha256`, `file_bytes`): il file resta sul dispositivo che l'ha creato e nei suoi backup, senza cambi di protocollo. «Report conservati» indica dove si trova il file; il download altrove dà un messaggio chiaro (anche in inglese), il report di un test si rigenera, la separazione delle società copia i file locali. Report precedenti invariati. Non incluso nei binari di `v0.10.0-alpha.1`. [Prove](docs/VERIFICA.md).

## 20 novembre 2026 — candidato rc-20261120-02 e release v0.10.0-alpha.1 in preparazione

- Build Windows e Android dal commit `8e9de2d` (SYNC-SPAZIO-01 fasi 0–1 sopra `rc-20261120-01`) confezionate in `dist/candidates/Fuorigiri-0.10.0-rc-20261120-02/`; smoke, Defender, firme di test, allineamento, scansione percorsi, test strumentale su emulatore e 25 checksum verificati.
- La preparazione di release da `rc-20261120-01` non viene pubblicata: la prima pre-release pubblica è `v0.10.0-alpha.1`, da questo candidato. Cartella locale `dist/release/Fuorigiri-0.10.0-alpha.1/` completa: APK firmato dal titolare (stesso certificato della preparazione precedente, contenuto identico al release del candidato, aggiornamento dall’APK firmato della preparazione precedente verificato su emulatore), note di rilascio e `SHA256SUMS.txt`. Nessuna pubblicazione. [Prove](docs/VERIFICA.md).

## 20 novembre 2026 — spazio dello scambio: diagnosi e pagine delta (SYNC-SPAZIO-01)

- Nuovo [SYNC_SPAZIO_REMOTO.md](docs/SYNC_SPAZIO_REMOTO.md): cause della crescita dello spazio remoto in v1 e v2, misure su archivi sintetici e piano in quattro fasi.
- Fase 0: pannello «Spazio occupato dallo scambio» in Archivio e scambio → Condivisione e collaboratori, con job in sola lettura (`sync_space.py`, rotte `sync/space/start` e `sync/space/job`) che analizza la destinazione senza modificarla.
- Fase 1: la sync v2 riceve prima di pubblicare e pubblica solo gli eventi che nessuna pagina valida contiene già (indice `sync-v2/coverage-<canale>.json`). Le pagine pubblicate non vengono più riscritte, un secondo admin non ripubblica lo storico, i cataloghi crescono in modo geometrico, i blocchi mancanti sotto le proprie pagine vengono ripristinati. Formato invariato (v2), nessuna cancellazione. Nelle simulazioni, una sync dopo ogni modifica passa da 5,1 MB a 0,39 MB per 320 eventi. Nessun EXE/APK ricompilato. [Prove](docs/VERIFICA.md).

## 20 novembre 2026 — APK release firmato e preparazione di release da rc-20261120-01 (non pubblicata)

- Chiave release Android del titolare creata; APK release firmato in Android Studio dal commit `46959ed` (certificato SHA-256 `a04c6d2d…406d`), verificato ed equivalente al release del candidato `rc-20261120-01`; prima installazione e creazione di una società su emulatore riuscite.
- Preparata in locale la cartella `dist/release/Fuorigiri-0.10.0-rc-20261120-01-non-pubblicata/` (inizialmente chiamata alpha.1, poi superata da `rc-20261120-02`) con i cinque allegati previsti da DISTRIBUZIONE.md, `SHA256SUMS.txt` e bozza delle note di rilascio. Nessuna pubblicazione. [Prove](docs/VERIFICA.md).

## 20 novembre 2026 — candidato rc-20261120-01 (Windows + Android)

- Build locali dal commit `46959ed` (working tree pulito) in `dist/candidates/Fuorigiri-0.10.0-rc-20261120-01/`: installer e portabile Windows, APK debug di test, release non firmato e APK strumentale, wheel native e sorgenti. Include I18N-01 e tutti gli interventi del 15–20 novembre. Versione prodotto 0.10.0 invariata, nessuna firma o pubblicazione. [Prove](docs/VERIFICA.md).

## 20 novembre 2026 — traduzioni inglesi mancanti nell'interfaccia (I18N-01)

- Con la lingua inglese diverse voci restavano in italiano: etichette scritte direttamente nei componenti (editor anaerobico, analisi e preset, lattato/VO₂, campi personalizzati, protocolli, storici e progressione, cloud e sincronizzazione), chiamate `tr()` senza voce nel dizionario (anche «Salva» e «Annulla»), metriche anaerobiche con etichetta inglese uguale a quella italiana, opzioni con valore interno mostrato (fonte del peso, tipo anaerobico) e nomi delle serie/assi nei grafici.
- Ora i testi passano da `tr()` con circa 460 nuove traduzioni; i valori salvati (fonte del peso, codici) restano invariati. `buildSignalChart` accetta un traduttore facoltativo, le etichette delle metriche predefinite nello storico usano quelle localizzate del frontend, i motivi di qualità della crescita passano da `maturityText`.
- Nuovo `trBackend()` per i testi noti prodotti dal backend (avvisi e metodo delle analisi, regole CSV, esito dello scambio, errori API già presenti nel dizionario); i testi del backend non presenti restano in italiano.
- Non modificati: dati e nomi inseriti dagli utenti, footer della UI comune («Strumenti aperti a supporto del ciclismo giovanile», nella repository `cycling-suite-common`), report PDF già localizzati dal backend. [Prove](docs/VERIFICA.md).

## 20 novembre 2026 — prova ARM64 con traduzione dell’emulatore (solo verifica)

- Tentativo di eseguire le librerie ARM64 sull’emulatore x86_64 con traduzione ARM: l’app termina al caricamento del runtime Chaquopy, anche con l’APK precedente. Runtime ARM64 ancora da provare su dispositivo reale. Nessuna modifica a codice o binari. [Prove](docs/VERIFICA.md).

## 20 novembre 2026 — candidato Android android-neutre-20261120-01 e confezionamento per piattaforma

- Candidato locale solo Android in `dist/candidates/Fuorigiri-0.10.0-android-neutre-20261120-01/`: APK debug di test, release non firmato con scansione dei percorsi pulita e APK strumentale compilati con le wheel neutre, verificati su emulatore x86_64. abi3audit strict senza violazioni sulle cryptography. Nessuna firma o pubblicazione.
- `scripts/package_candidate.py` confeziona candidati Windows, Android o entrambi.
- `DISTRIBUZIONE.md`: comando ISCC valido anche con Inno Setup installato per il solo utente.

## 19 novembre 2026 — wheel Android ricostruite da radice neutra

- Sostituite in `android/wheels` sei wheel (pydantic-core 2.41.4, cryptography 50.0.2, Pillow 13.0.0, entrambe le ABI) ricostruite sulla Toolbox Fedora in `/build/fuorigiri-20261119-01`; CFFI invariate. Nuovi `SHA256.json`, `ABI3_REPAIR.json` e `PILLOW_BUILD.json`; wheel precedenti conservate fuori dal repository.
- OpenSSL ora si compila senza `-ffile-prefix-map`: OpenSSL incorpora i flag nella stringa `compiler:`, che riportava la home in cryptography. Guida aggiornata.
- APK debug e release non firmato compilati in `.local/candidate-android-20261119-01`: la scansione dei percorsi del release passa (prima falliva); audit 16 KB da 6 a 4 moduli non conformi (pydantic-core corretto). Su emulatore API 35 x86_64 i due test strumentali passano e l’app si avvia; ARM64/telefono, firma e confezionamento restano aperti. [Prove](docs/VERIFICA.md).

## 19 novembre 2026 — ricetta wheel Android neutre: prefisso fuori da /home

- `android_neutral_env.sh` e `build_android_pillow.py` mappavano la home del builder su `/home/builder`, che `scan_build_paths.py --strict` segnala come qualsiasi home: le wheel ricostruite non avrebbero superato il gate. Ora la mappatura è `/build/tools`, applicata sia a `$HOME` sia al percorso reale `/var/home/<utente>` di Kinoite. Nuovo kit `tmp/android-neutral-kit-20261119-02` con gli stessi sorgenti. Nessuna wheel ancora ricostruita.

## 19 novembre 2026 — candidato core020-20261119-01 (solo Windows)

- Nuove build locali Windows (installer e portabile, launcher con bootloader locale e risorsa di versione) dal commit `9239cb8`, in `dist/candidates/Fuorigiri-0.10.0-core020-20261119-01/`. Include PERIMETRO-01, core comune 0.2.0 e la correzione del backup protetto. Nessun APK; versione prodotto 0.10.0 invariata; nessuna pubblicazione. Da installare con Defender attivo per verificare WIN-AV-01/02. [Prove](docs/VERIFICA.md).
- Documentazione riallineata: candidato corrente in COLLAUDO_PILOT e PROSSIMI_PASSI, schermata `crescita-maturazione.jpg` con la card «HV massima osservata».

## 19 novembre 2026 — backup protetto: nessuna cancellazione di file preesistenti

- `backup_crypto.encrypt_file` apriva l'origine prima della destinazione: con origine mancante la pulizia dell'errore cancellava un file di destinazione già esistente (segnalato dalla revisione della suite del 16 novembre). Ora la pulizia rimuove solo il file creato dalla chiamata stessa. Il salvataggio desktop usa una cartella temporanea nuova, quindi il caso riguardava la chiamata diretta alla funzione.
- Nuova regressione per origine mancante con destinazione preesistente ed errore dopo la creazione. Formato `.fgbak` invariato, nessun nuovo EXE/APK.

## 19 novembre 2026 — core comune 0.2.0 (primitive, utilità, job e invarianti di scambio)

- `cycling-suite-core` 0.2.0 sostituisce 0.1.2. Firme Ed25519, involucro degli inviti/recupero (scrypt + Fernet, lettura dei file storici n=2¹⁴), scrittura atomica dei JSON, neutralizzazione CSV, attribuzione fissa, job di sync e regole di scambio arrivano dal core; `workspaces.py`, `csv_safety.py`, `branding.py`, `sync_jobs.py`, `sync.py` e `sync_v2.py` restano adattatori con nomi, messaggi e formati di Fuorigiri.
- Formati invariati byte per byte: vettori generati da questo codice prima dell'estrazione e verificati nel common.
- Comportamenti cambiati: l'export CSV antepone l'apice anche ai testi con spazi o a capo prima di = + - @ (import reversibile); le scritture JSON locali passano per fsync; una pubblicazione concorrente dello stesso evento (due amministratori) non fa più fallire lo scambio v1.
- Versione prodotto 0.10.0 invariata, nessun nuovo EXE/APK. [Dettagli](docs/CORE_CONDIVISO.md), [prove](docs/VERIFICA.md).

## 19 novembre 2026 — provider cloud etichettati come sperimentali (PERIMETRO-01)

- Archivio e scambio → sincronizzazione: nel menu del trasporto Google Drive, Dropbox e OneDrive riportano «· sperimentale» (EN «experimental»); il loro pannello mostra l'etichetta SPERIMENTALE e un avviso che indica WebDAV per l'uso quotidiano. WebDAV, cartella e servizio dedicato invariati.
- Solo interfaccia: nessuna modifica a connessioni salvate, OAuth, backend o formati. Versione prodotto 0.10.0 invariata, nessun nuovo EXE/APK. [Prove](docs/VERIFICA.md).

## 18 novembre 2026 — analisi delle alternative e perimetro (PERIMETRO-01, solo documentazione)

- Nuova [analisi delle alternative](docs/archivio/analisi-alternative-2026-11-18.md): confronto con GoldenCheetah, Intervals.icu, TrainingPeaks/WKO5, INSCYD, OpenAthlete, Teamworks AMS e altri; verdetto «continuare riducendo il perimetro generico».
- Decisioni dell'utente registrate in requisiti, architettura, piano, guide e AGENTS.md: WebDAV e cartella trasporti supportati, Google Drive/Dropbox/OneDrive sperimentali e fuori dai gate alpha; app allenamenti sospesa (resta il pulsante Intervals.icu); server opzionale solo futuro; Android confermato come app completa.
- Nessuna modifica al codice o all'interfaccia: i tre provider non hanno ancora un'etichetta «sperimentale» nella UI. Nessun nuovo EXE/APK.

## 15 novembre 2026 — candidato win-av02-20261115-02

- Nuove build locali Windows (installer e portabile, launcher con bootloader PyInstaller locale e risorsa di versione) e Android (debug di test, release non firmato, supporto strumentale) dal commit `d66d337`, in `dist/candidates/Fuorigiri-0.10.0-win-av02-20261115-02/`. Include MAT-PHV-01. Versione prodotto 0.10.0 invariata; nessuna pubblicazione. Da installare con Defender attivo per verificare WIN-AV-02. [Prove](docs/VERIFICA.md).

## 15 novembre 2026 — launcher Windows: bootloader locale e risorsa di versione (WIN-AV-02)

- Defender ha bloccato anche `revisione-tecnica-20261115-01` (`Bearfoos.A!ml`, definizioni 1.463.310.0): quarto candidato di fila. [Diagnosi](docs/WINDOWS_DEFENDER.md).
- Nuovo `scripts/build_pyinstaller_bootloader.py`: compila il bootloader PyInstaller con MSVC dallo sdist verificato con PyPI, costruisce e installa la wheel locale e registra i digest in `packaging/windows/bootloader/PROVENIENZA.json`. `scripts/build.py` rifiuta i bootloader della wheel pubblica; il workflow `desktop-build` compila il proprio bootloader sul runner (`--bootloader-record`, non ancora eseguito).
- Il launcher ha ora una risorsa di versione (prodotto, versione, autore, descrizione).
- Nessun nuovo candidato, firma Authenticode o prova di installazione: l'efficacia contro il rilevamento non è dimostrata.

## 15 novembre 2026 — PHV longitudinale raggiungibile (MAT-PHV-01)

- Motore crescita `growth-maturity/3` con `phv-local-quadratic/2`: stature non misurate o a meno di 90 giorni dalla precedente vengono saltate ed elencate invece di bloccare tutto; buchi oltre 400 giorni dividono la serie; calo o velocità anomala bloccano solo vicino al picco. Soglia: 6 stature nel tratto del massimo e 2 intervalli per lato (prima 7 stature e 2 anni sull'intera serie). Nessuna interpolazione.
- Stato e avanzamento del PHV nella pagina atleta (stature del tratto, intervalli prima/dopo il massimo, cadenza consigliata) ed elenco delle stature non usate con il motivo.
- Nuovo indicatore «HV massima osservata» (`hv-max-observed/1`), etichettato come non-PHV, anche nel report e in `extended/maturazione.csv`.
- Snapshot conservati con le versioni precedenti invariati. Versione prodotto 0.10.0 invariata, nessun nuovo EXE/APK.

## 15 novembre 2026 — candidato revisione-tecnica-20261115-01

- Nuove build locali Windows (installer e portabile) e Android (debug di test, release non firmato, supporto strumentale) dal commit `c9c829a`, in `dist/candidates/Fuorigiri-0.10.0-revisione-tecnica-20261115-01/`. Versione prodotto 0.10.0 invariata; nessuna pubblicazione. Prove in [VERIFICA.md](docs/VERIFICA.md).

## 15 novembre 2026 — correzioni del primo run CI

- `scripts/verify.py` compila il frontend prima di pytest: lo smoke test desktop richiede `frontend/dist`, assente su un runner appena clonato.
- `test_presets_new_version_and_legacy_migration` crea l'app senza frontend e attende 404 sulla PUT di un preset: il 405 atteso finora arrivava dal mount statico del frontend, non da una rotta API, quindi il test passava solo con `frontend/dist` presente. Nessun cambio dell'app.

## 15 novembre 2026 — rotte API per area (RT-05)

- `create_app` (`api.py`, da 901 a 423 righe) mantiene middleware, gestori di errore, `/health`, `/api/v1/state` e `/api/v1/legal`; le altre rotte sono in `registry_api.py`, `incremental_api.py`, `backup_api.py` ed `exchange_api.py`, registrate con `install(...)` come i moduli già esistenti. Nessun cambio di API o comportamento: codice spostato identico, elenco delle rotte (percorso, metodi, funzione, `viewer_allowed`, ordine) e schema OpenAPI confrontati prima e dopo. `Measurement` resta importabile da `cycling_test.api`.

## 15 novembre 2026 — CI attiva su push

- Il workflow `verify.yml` (job `verify` e `android-versions`) parte a ogni push su `main`, sulle pull request e ad avvio manuale; prima era solo manuale (RT-06, decisione dell'utente del 15 novembre). `desktop-build` e `android-build` restano ad avvio manuale. Esito su GitHub non ancora osservato: serve il primo push.

## 15 novembre 2026 — revisione tecnica, blocco 5 voce 12 (indurimenti)

- Inviti e file di recupero accessi: scrypt con n = 2^17 e parametri scritti nell'involucro (RT-12). I file creati prima (n = 2^14, senza parametri) restano leggibili; i nuovi richiedono un'app aggiornata. Parametri fuori dai limiti rifiutati con l'invito ad aggiornare Fuorigiri.
- Content-Security-Policy sulle pagine servite dal backend desktop (RT-18): solo script dell'app, nessun `eval`, stili in linea consentiti per React e Plotly, nessun incorporamento in altre pagine. Grafici Plotly verificati sotto la policy.
- Le rotte di scrittura consentite a visualizzatori e operatori revocati sono dichiarate sulla rotta con `@viewer_allowed` invece che in un elenco di percorsi nel middleware (RT-20). Unico cambio di comportamento: scollegare e ricollegare una società è consentito anche con una società in sola lettura selezionata.
- Azioni GitHub dei workflow fissate per SHA del commit, con la versione in commento (RT-19).
- Nuovo `requirements-lock-windows.hashes`, generato da `scripts/lock_hashes.py --write`, con gli SHA-256 dei pacchetti PyPI del lockfile; workflow Windows con `pip install --require-hashes` e wheel comune installata a parte (già verificata da `verify_core.py`). Nuovo passo `lock-hashes` in `verify.py` (RT-19). Lo script è consegnato da `cycling-suite-common` con `sync-core.py`, come `verify_core.py`; i due file consegnati sono esclusi da `ruff format`.
- Nuovo `scripts/test_android_versions.py` e job manuale `android-versions` in `verify.yml`: test Python con le versioni delle librerie Android su Python 3.12 (RT-16). Eseguito in locale: stessi esiti del set desktop.
- Versione prodotto 0.10.0 invariata, nessun nuovo EXE/APK.

## 15 novembre 2026 — revisione tecnica, blocco 5 voce 11 (prestazioni)

- `/state` toglie i campioni dei test già nella query SQL invece di leggerli e scartarli (RT-01): su un archivio sintetico con 300 test da 30 minuti a 1 Hz (database di 49 MB), da 513 a 93 ms con risposta identica. I record firmati non cambiano.
- Sync: identità e revoche vengono lette una volta per scambio e ogni certificato si verifica una volta sola; la firma di ogni evento resta verificata. Gli eventi locali già presenti nella cartella non vengono riverificati prima dell'invio (RT-09). Con 1.500 record la seconda sync scende da 2,15 a 0,19 s (v1) e da 2,23 a 0,91 s (v2).
- Lo store di una società viene riusato tra le richieste finché il file del database non cambia (RT-10): da 5,2 a 0,4 ms per richiesta. Il registro delle società si rilegge sempre, quindi lo scollegamento ha effetto subito.
- Lo storico di un record usa un indice sulla tabella delle revisioni invece di leggerla tutta (RT-02). L'indice si aggiunge all'apertura senza cambiare la versione dello schema; backup e ripristino lo accettano già.
- Nessuna modifica ad API, formati o interfaccia. Versione prodotto 0.10.0 invariata, nessun nuovo EXE/APK.

## 15 novembre 2026 — revisione tecnica, blocco 4 (backup protetto da password)

- Nuova opzione «Proteggi con password» in Archivio e scambio (RT-11). Il backup v3 viene scaricato o salvato come file `.fgbak` cifrato con AES-256-GCM a blocchi e chiave scrypt; la password richiede almeno 12 caratteri e va inserita due volte, con avviso che senza password il backup non è recuperabile.
- Il ripristino accetta `.zip` e `.fgbak`: per i file protetti chiede la password, poi riusa anteprima, controlli e modalità del v3. Una password errata o un file alterato o troncato viene segnalato senza lasciare file parziali.
- Il backup v3 in chiaro resta predefinito, producibile e leggibile. Nessuna nuova dipendenza. Specifica in `docs/BACKUP_CIFRATO.md`; nota sulla cifratura del dispositivo aggiornata.
- Verifiche: `scripts/verify.py` completo riuscito (`pytest` 350 superati, 1 saltato).

## 15 novembre 2026 — revisione tecnica, blocco 3 voce 9 (formattazione)

- Formattazione automatica dei sorgenti (RT-05): Python con `ruff format` (righe da 120, apici conservati), frontend con `prettier` 3.6.2 (dipendenza di sviluppo, configurazione in `frontend/.prettierrc.json`; esclusi `index.html`, `public/`, `vendor/`). Un'istruzione per riga al posto delle righe fino a 3221 caratteri.
- Nessuna modifica semantica: AST Python identico per tutti i file; bundle frontend identico salvo testi JSX adiacenti divisi e uno spazio multiplo ridotto, con resa invariata.
- `scripts/verify.py` controlla anche il formato (`format-py`, `format-js`); `npm run format` e `ruff format .` per riformattare.
- Commit di formattazione elencati in `.git-blame-ignore-revs` (`git config blame.ignoreRevsFile .git-blame-ignore-revs`).

## 14 novembre 2026 — revisione tecnica, blocco 3 voce 8 (strumenti)

- Nuovo `scripts/verify.py`: versioni, UI comune, common Python, linter, `pytest`, `test:signals`, build frontend con `tsc` e `git diff --check` con un solo comando (RT-06).
- Linter `ruff` 0.17.5 come dipendenza di sviluppo (`pyproject.toml`, `requirements-lock-windows.txt`), limitato agli errori; rimossi import e variabili inutilizzati in backend, script e test senza cambi di comportamento.
- Workflow GitHub `verify.yml` (Windows) predisposto ad avvio manuale; l’attivazione su push resta da decidere.
- Nessuna modifica al prodotto, versione 0.10.0 invariata.

## 14 novembre 2026 — revisione tecnica, blocco 2 (sorgenti)

- CSV esportati: i testi che iniziano con `=`, `+`, `-`, `@`, tabulazione o a capo sono preceduti da un apice per non essere eseguiti come formule; i numeri restano invariati e l’import di Fuorigiri rimuove l’apice (RT-15). Cambia l’output visibile dei CSV.
- Nota IT/EN sulla cifratura del dispositivo e sulla custodia dei backup nella finestra «Licenza, limiti e backup» e nella guida società/backup (RT-11).
- Versione prodotto 0.10.0 invariata, nessun nuovo EXE/APK.

## 14 novembre 2026 — revisione tecnica, blocco 1 (sorgenti)

- Report: un solo record salvato per report con gli stessi input (singolo test, storico, archivio); ai download successivi non si aggiungono record né oggetti al canale di sync. Un admin revocato scarica i report senza tentare il salvataggio, invece di ricevere un errore (RT-03, RT-04). I duplicati esistenti non vengono toccati.
- Sync v2: un indice `.ctindex` danneggiato o estraneo non blocca più lo scambio; l’errore è elencato e si usa l’inventario completo (RT-08).
- Archivio: le scritture prendono il lock prima del controllo di revisione, così un salvataggio concorrente alla sync produce un conflitto invece di sovrascrivere (RT-07).
- Allegato mancante segnalato con un messaggio (422) invece di un errore 500 (RT-14); rimosso codice irraggiungibile nella sync legacy (RT-17).
- Anteprime di ripristino abbandonate da oltre 24 ore rimosse all’avvio (RT-13).
- Nessuna modifica ad API, schema o interfaccia. Versione prodotto 0.10.0 invariata, nessun nuovo EXE/APK.

## 13 novembre 2026 — preparazione binari alpha.1

- Bundle Windows: avvisi Qt/PySide6/Qt WebEngine in `licenses/qt` (LGPL v3/v2.1, sorgenti corrispondenti e avvisi Chromium di 126 componenti generati da `scripts/collect_qtwebengine_notices.py`). La build si interrompe se il runtime Qt non corrisponde agli avvisi.
- Android: `direct_url.json` della wheel comune rimosso dall’output pip di Chaquopy; installazione sempre dal file locale verificato. Nuovo `scripts/scan_build_paths.py`; `build_android.py --release` rifiuta wheel o APK con percorsi del builder o del checkout.
- Ricostruzione delle wheel Android da radice neutra: `scripts/android_neutral_env.sh`, builder Pillow che rifiuta output nella home, procedura in ANDROID_WHEEL_FEDORA.md. Le wheel non sono ancora ricostruite.
- Registrata la prova WebDAV Windows–Android con due operatori riferita dall’utente (S-02).

## 10 novembre 2026 — preparazione pre-release 0.10.0-alpha.1

README riordinato con percorsi Windows, Android e sorgenti. Rimossi riferimenti privati di assistenza. Snapshot sorgenti, documenti ed esempi desktop selezionati dall’indice Git. Guida agli allegati, alla firma Android e agli obblighi delle dipendenze aggiornata.

## 10 novembre 2026 — esempi Intervals.icu anonimizzati

- Rimosso l’ID fornito come esempio da editor IT/EN, guida, citazione dei requisiti e fixture; segnaposto UI `i…`, ID di test sintetico locale. Rinnovata la schermata dell’editor senza ID salvato. L’ID non era un valore predefinito dei nuovi atleti. Nessun nuovo EXE/APK; pacchetti e archivi preesistenti invariati.

## 10 novembre 2026 — blocco Windows sul candidato ordine-maturazione

- Registrata la quarantena del launcher sul PC destinatario con le definizioni Defender 1.463.222.0. La riapertura resta da verificare. [Diagnosi](docs/WINDOWS_DEFENDER.md).

## 9 novembre 2026 — candidato locale ordine-maturazione-20261109-01

Prodotte nuove build Windows e Android 0.10.0 con UI-ORDINE-02 e MAT-AVVISI-01/growth-maturity/2, UI comune 0.2.9 e aggiornamenti precedenti. Installer/portabile, debug di test, release non firmato, supporto strumentale, sorgenti/wheel e 25 checksum verificati. Avvio e scansioni Windows riusciti; nessuna pubblicazione, installazione su dati operativi o qualifica runtime Android/16 KB implicita. La consegna congelata precede questa annotazione finale.

## 9 novembre 2026 — ordinamento e avvisi maturativi (sorgenti)

- UI-ORDINE-02: Atleti per cognome/nome; ordinamento senza iniziali avatar. Storico test e antropometria dal più recente con pagine indipendenti da 15. Stime maturative e indici facoltativi dal più recente.
- MAT-AVVISI-01: growth-maturity/2 calcola gli indici antropometrici con avvisi per fonte non misurata/qualità incerta, conservando blocchi sugli input necessari, esclusione e dominio. HV/PHV invariati; snapshot storici non ricalcolati. Versione prodotto 0.10.0 invariata, nessun nuovo EXE/APK.

## 8 novembre 2026 — candidato import-avvisi-20261108-01

- Nuove build Windows/Android 0.10.0 con correzione dei duplicati CSV, avvisi descrittivi non bloccanti e scorrimento dei dialoghi ripristinato dalla UI comune 0.2.9. Consegna locale separata con installer/portabile, APK debug/release non firmato, supporto strumentale, sorgenti/wheel e 25 checksum verificati.
- Smoke e scansioni Windows correnti riusciti; contenuti e firme/allineamento APK verificati. Nessuna pubblicazione o nuova firma release; gate runtime Android/16 KB e accettazione esterna ancora distinti. [Registro](docs/VERIFICA.md).

## 8 novembre 2026 — duplicati CSV e avvisi descrittivi

- Corretta l’ambiguità al reimport di misure già acquisite con uguali data/valori e fonte diversa. Fonte e origine aiutano a distinguere le rilevazioni da integrare.
- Le differenze di fonte/origine sono avvisi non bloccanti: si mostrano valori precedenti e CSV, conservando quelli salvati. Misure discordanti e integrazioni realmente ambigue restano errori. GUI sintetica e regressioni verificate; nessun nuovo EXE/APK.

## 8 novembre 2026 — ripristino dello scorrimento dopo eliminazione

- Adottata UI comune 0.2.9: corretta la chiusura simultanea di editor e conferma che poteva lasciare la pagina bloccata. Nessun cambiamento ai dati o al flusso di eliminazione/ripristino.
- Verificati annullamento, eliminazione e scorrimento su/giù anche dopo cambio pagina. Frontend ricompilato; nessun nuovo EXE/APK.

## 8 novembre 2026 — candidato antro-incrementale-20261108-01

- Nuove build Windows e Android 0.10.0 con import antropometrico incrementale, altezza perineale e rapporto nel profilo, oltre a eliminazione/ripristino e aggiornamenti precedenti. Installer/portabile, APK debug, release non firmato, supporto strumentale, sorgenti/wheel e 25 checksum verificati in nuova consegna locale.
- Smoke e scansioni Windows correnti riusciti; firma debug, allineamento e contenuti APK verificati. Nessuna pubblicazione, firma release o prova runtime Android; i gate di accettazione e i problemi nativi 16 KB restano aperti. [Registro](docs/VERIFICA.md).

## 8 novembre 2026 — import antropometrico incrementale

- Reimport CSV completa i campi mancanti di una rilevazione univocamente compatibile per atleta/data, conservando ID, provenienza e nuova revisione. Ripetizioni già acquisite saltate; discordanza o ambiguità bloccano il lotto senza sovrascritture.
- Anteprima con operazione e campi da integrare; conferma legata al piano visualizzato e alle revisioni. Creazioni e aggiornamenti sono atomici e usano firme/sync esistenti. Test e prova GUI sintetica riusciti; nessuna nuova build nativa.

## 8 novembre 2026 — altezza perineale e rapporto nel profilo

- Standard CSV antropometrico esteso con `altezza_perineale_cm`, presente anche in modello, anteprima ed export; compatibilità con file precedenti. Misura modificabile nell’editor e distinta dalla lunghezza arti.
- Colonne altezza perineale e rapporto percentuale sulla statura nel profilo, calcolato esclusivamente nella stessa rilevazione. Nessun aggiornamento automatico delle rilevazioni precedenti durante l’import. Verifiche automatiche e GUI su dati sintetici; EXE/APK esistenti invariati.

## 8 novembre 2026 — candidato record-lifecycle-20261108-01

- Nuove build Windows e Android 0.10.0 con eliminazione/ripristino di rilevazioni e test, oltre agli aggiornamenti precedenti. Consegna locale separata: installer, portabile, debug firmato per test, release non firmato, supporto strumentale, sorgenti, wheel e checksum verificati.
- Smoke Windows e scansioni correnti riusciti; nessuna pubblicazione o firma release implicita. Restano accettazione Windows pulito, WIN-AV-01 del vecchio candidato, runtime Android della nuova build e gate nativo 16 KB. [Prove](docs/VERIFICA.md).

## 8 novembre 2026 — eliminazione recuperabile di rilevazioni e test

- Comandi Elimina nelle rispettive finestre di correzione, con conferma separata e recupero da Rilevazioni eliminate / Test eliminati. Funziona anche senza compilare una correzione; permessi Admin dati e controllo della revisione preservati.
- Esteso il ciclo di vita alle misure antropometriche senza eliminazione fisica di revisioni o file. Esclusione da dati correnti, defaults e anteprima maturazione; analisi e report già conservati invariati. Catture QA e documentazione aggiornate; nessun nuovo pacchetto nativo.

## 8 novembre 2026 — nuovi candidati Windows e Android

- Confezionato `sync-intervals-20261107-01` (prodotto 0.10.0), con sincronizzazione automatica, Intervals.icu e modifiche locali correnti: installer, portabile completo, debug Android con firma di test invariata, release non firmato, sorgenti e wheel native. Build del 7, consegna verificata l’8; nessuna pubblicazione.
- Scansioni correnti Defender e smoke Windows riusciti; il precedente rilevamento resta aperto e Windows pulito non collaudato. Firma/debug/allineamento e contenuti APK verificati, nessun nuovo runtime su emulatore/telefono; sei moduli nativi ancora non qualificati 16 KB. Manifest e 24 checksum inclusi. [Riscontri e limiti](docs/VERIFICA.md).

## 7 novembre 2026 — sincronizzazione automatica e Intervals.icu

- SYNC-AUTO-01: avvio automatico dello scambio configurato all’apertura della società, circa 10 secondi dopo le modifiche e ogni 5 minuti mentre l’interfaccia è aperta. Preferenza locale per dispositivo/archivio (predefinita attiva), tentativi da 30 secondi fino a 30 minuti, nessuna sovrapposizione con i lavori manuali. Ultimo scambio riuscito distinto dall’ultimo tentativo; le bozze della connessione non sono sostituite dal completamento automatico.
- INT-ICU-01: ID facoltativo Intervals.icu nel profilo, sempre modificabile; interruttore condiviso della società in Archivio e scambio, predefinito disattivato. Nasconde soltanto il collegamento esterno. ID e opzione seguono revisioni, sincronizzazione e backup; client precedenti che omettono il campo lo preservano. Nessuna API o credenziale Intervals.icu.
- Modifiche ai sorgenti e frontend compilato; nessun nuovo EXE/APK o pubblicazione.

## 7 novembre 2026 — diagnosi blocco antivirus Windows

- WIN-AV-01: confermata rimozione dell'EXE da Microsoft Defender sul PC destinatario; candidato `windows-alpha-review-20261102-01` bloccato in attesa di revisione. Documentati rilevamento e criteri per risolverlo in `docs/WINDOWS_DEFENDER.md`. Nessuna modifica al binario, esclusione antivirus o nuova consegna.

## 7 novembre 2026 — aggiunta collettiva dal filtro e IMC

- Aggiungi atleti al gruppo anche nell’elenco filtrato per categoria, oltre alla stagione; scelta esplicita della destinazione nella categoria, rosa già popolata supportata e flusso atomico/permessi invariati.
- IMC (BMI) descrittivo nella tabella antropometrica e grafico storico espandibile da due valori: solo peso e statura nella stessa rilevazione, fonte conservata, nessuna classificazione automatica. Aggiornate guide e catture QA; frontend compilato, nessun nuovo EXE/APK o rilascio.

## 7 novembre 2026 — collegamenti dell’andamento antropometrico

- Nel profilo atleta peso e statura collegano le rispettive misure disponibili anche quando una rilevazione intermedia contiene soltanto l’altra grandezza. Nessun valore mancante viene sostituito o salvato come interpolazione; modifica al frontend, senza nuova build EXE/APK.

## 2 novembre 2026 — seguito native 16 KB e candidato Windows

- Nuovo auditor ELF legge anche la stdlib nelle `.imy` Chaquopy: 222 oggetti nel candidato Pillow e sei problemi confermati. Contratto dei simboli richiesti da Matplotlib/NumPy, verifica wheel native e test degli strumenti.
- Kit sorgenti e ricette Fedora per pydantic-core 2.41.4 ricompilato, FreeType 2.15.0, libpng 1.6.59 e OpenBLAS 0.3.34 con LAPACK/LP64; controllo runtime numerico predisposto. Nessuna nuova wheel di questa fase adottata, nessun pin o formula cambiato. [Procedura](docs/ANDROID_NATIVE_16KB.md).
- Ricompilazione Windows isolata dopo regressione completa; [prove e limiti](docs/VERIFICA.md). Nessuna pubblicazione, firma implicita o build Linux desktop.

## 2 novembre 2026 — integrazione Pillow Android 13

- Candidato Android separato `android-pillow-20261102-01`: debug con firma abituale, release non firmato e test; emulatore API35 x86_64, **2 test passati**, immagini/logo/font, PDF scritto e renderizzato da Android. Telefono, export tramite UI e firma ancora aperti. Audit di 106 ELF/APK: sei moduli ulteriori non qualificati LOAD 16 KB; Pillow supera il controllo. Nessuna pubblicazione o nuova build Windows.

- Ricevute e verificate localmente le due wheel Fedora cp313/API26: SHA-256, ZIP/RECORD e dieci moduli ELF con dipendenza Python e LOAD a 16 KB. Pin Pillow 13.0.0 e gate aggiornato a otto wheel; provenienza in android/wheels/PILLOW_BUILD.json, inclusa nella confezione native.
- Avvisi originali Pillow/libjpeg-turbo/FreeType nel documento legale canonico; aggiunto test strumentale da script unico per PNG/JPEG, font, Matplotlib Agg e PDF ReportLab. [Esiti effettivi build/runtime e limiti](docs/VERIFICA.md); altre dipendenze native Matplotlib/Chaquopy rimangono da qualificare.

## 2 novembre 2026 — preparazione Pillow Android

- Primo risultato Fedora comunicato dall'utente: wheel Pillow 13.0.0 cp313/API26 x86_64 prodotta; digest e CRC confermati sul builder, cinque moduli ELF con libpython3.13.so e LOAD a 16 KB. Trasferimento, ARM64, runtime e APK restano aperti; manifest dell'app invariato.

- Corretto il primo errore riscontrato su Fedora con cibuildwheel 4.3.1: `--only` determina la piattaforma e non può essere combinato con `--platform`. Compilazione Pillow e qualifica ancora aperte; log del primo tentativo conservato.

- Verificata disponibilità: nessuna wheel Android PyPI, Chaquopy cp313 fermo a 11.0.0. Kit sorgenti con Pillow 13.0.0, libjpeg-turbo 3.2.0 e FreeType 2.14.3, provenienza/digest e builder Fedora sperimentale per ABI separate.
- Preparato controllo runtime Android immagini/font/Matplotlib/ReportLab; quattro regressioni sugli strumenti di build. Ricetta ancora da eseguire dall'utente su Fedora, nessuna nuova wheel/APK, firma o modifica ai dati e ai pin dell'app. [Procedura](docs/ANDROID_PILLOW.md).

## 2 novembre 2026 — revisione pre-alpha ALPHA-REVIEW-01

- Ripristino: ZIP cifrati o con compressione non supportata rifiutati prima della lettura; regressioni legacy/v3/API, senza archivi parziali.
- Aggiornati Vite, certifi, Pillow Windows, pypdf e setuptools per gli avvisi di sicurezza; lock e minimi allineati. Android: python-multipart 0.0.32 nei requisiti, Pillow nativo ancora da aggiornare e qualificare.
- [Revisione e limiti](docs/archivio/REVISIONE_ALPHA.md): nessun nuovo EXE/APK o rilascio. Il candidato precedente richiede un successore; versione prodotto invariata.

## 2 novembre 2026 — allineamento pacchetti per la prima alpha

- Verificato l'installer Windows `pilot-20261101-01`: codice corrente, 19 asset frontend ricompilati identici e nuovo smoke EXE riuscito. Riutilizzato senza ricompilazione, conservando provenienza e consegna originale.
- Ricompilati APK debug e release con i sorgenti correnti, inclusi gli import contestuali UI-SUITE-001. Firma debug esistente confermata; release intenzionalmente non firmato, senza generazione di chiavi.
- Preparazione locale `alpha-prep-20261102-01`, versione prodotto 0.10.0 invariata: manifest, sorgenti, wheel native e checksum. Non è una release pubblicata; firma release, Windows pulito, telefono e flussi operativi restano gate distinti. Guida firma aggiornata con alternativa Android Studio.

## 1 novembre 2026 — trasferimento del checkout locale

- Checkout operativo in `performance-lab`: trasferiti dalla precedente cartella `test-analysis` i file locali mancanti, inclusi dati, ambiente di sviluppo e consegne già prodotte, senza sostituire i file presenti. Nessuna modifica alla versione prodotto o nuova build di distribuzione.
- Aggiornati i percorsi nelle guide operative; ripristinati nell'ambiente locale i riferimenti Python e i collegamenti dello staging comune. Residui originali e metadati Git conservati sotto `.local/repo-migration-2026-11-01/`, esclusi dal versionamento.

## 31 ottobre 2026 — pacchetti con supporto VO₂

- Nuovo installer Windows `pilot-20261031-01` e APK debug `pixel9-test-20261031-01`, versione prodotto 0.10.0: includono VO2-01 e tutte le correzioni precedenti. Build in directory nuove; consegne precedenti conservate.
- Bundle Windows con dipendenze e smoke EXE riuscito; installer Inno Setup non firmato Authenticode. APK con la stessa firma debug dei test precedenti, senza generare una chiave release.
- Sorgenti del working tree, licenze, guide, manifest e SHA-256 accompagnano entrambe le consegne. Nessuna installazione automatica, pubblicazione, prova su Windows pulito o telefono fisico.

## 31 ottobre 2026 — supporto VO₂ integrato

- VO2-01: misure VO₂ temporizzate nell’editor incrementale (L/min, istante e fonte/nota), CSV temporale con VO₂ e gas opzionali accanto a potenza/FC/lattato; conservato l’import gas separato con offset esplicito.
- Una sola fonte gas per analisi, validazione di valori/tempi, grafico temporale con asse VO₂ indipendente e lacune visibili. Misure manuali visualizzate come punti. VO₂peak usa il motore e le finestre già esistenti; VO₂max richiede conferma/evidenze del laboratorio.
- VO₂peak assoluto/relativo nel selettore del profilo; fonti manuali e importate separate nei confronti. CSV estesi `vo2.csv` e `vo2_osservazioni.csv`, report con provenienza e numerosità, revisioni conservate. Nessun ricalcolo degli storici; nuova versione del renderer individuale per la cache dei report.
- Modifiche ai sorgenti e frontend compilato; nessun nuovo EXE/APK prodotto o pubblicato.

## 27 ottobre 2026 — pacchetti con soglia relativa ripristinata

- Nuovi candidato Windows `pilot-20261027-02` e APK debug `pixel9-test-20261027-02`, versione prodotto 0.10.0: includono il KPI Soglia relativa (W/kg) nel dettaglio aerobico e nell’anteprima, insieme a tutte le correzioni precedenti. Firma Android debug invariata; pacchetti precedenti conservati.

## 27 ottobre 2026 — soglia relativa nel riepilogo test

- Ripristinato il KPI Soglia relativa (W/kg) accanto alla potenza di soglia in watt, nel dettaglio aerobico e nell’anteprima. Usa il risultato salvato, con peso associato al test; nessun ricalcolo dello storico o modifica all’ordine del grafico.
- Correzione successiva ai pacchetti `20261027-01`, che non la includono.

## 27 ottobre 2026 — pacchetti con pagine e KPI riordinati

- Nuovi candidato Windows `pilot-20261027-01` e APK debug `pixel9-test-20261027-01`, versione prodotto 0.10.0: includono UI-ORDER-01, grafico del test in alto quando disponibile, KPI unificati e tutte le correzioni precedenti. Firma debug Android esistente, aggiornamento senza disinstallazione; pacchetti precedenti conservati.
- Verifiche dei pacchetti in VERIFICA.md; nessuna installazione o pubblicazione automatica, prova sul Pixel fisico ancora da eseguire.

## 26 ottobre 2026 — ordine delle pagine e riepilogo test

- UI-ORDER-01: KPI aerobici riuniti in un solo riepilogo, MAP senza duplicati e fonti/coefficiente conservati. Grafico in apertura quando ci sono osservazioni rappresentabili, poi KPI/zone e approfondimenti; senza grafico, riepilogo in alto. Stessa sintesi KPI nell’anteprima.
- Anaerobici con indicatori principali in apertura e Altri risultati richiudibile, senza ripetere i KPI nella tabella.
- Profilo con elenco test dopo zone/MAP, misure e grafico antropometrico adiacenti. Elenco prove prima della guida richiudibile; storico principale prima della ripetibilità; report conservati vicini alla generazione.
- Modifiche ai sorgenti/frontend compilato; installer e APK `20261026-01` precedenti non contengono questo riordino.

## 26 ottobre 2026 — editor zone, stato sync e avvio Android

- Compilati installer Windows `pilot-20261026-01` e APK debug `pixel9-test-20261026-01`, con smoke Windows, asset correnti, firma e allineamento Android verificati. Stessa versione 0.10.0 e firma debug precedente; collaudo sul telefono ancora da eseguire.

- ZONE-03: Scegli zone apre un Dialog visibile, con indicazioni per modificare percentuali e riferimenti; tabelle con percentuali esplicite. Riepilogo zone compatto e MAP storiche subito dopo, con metrica iniziale MAP indipendente dagli altri storici.
- SYNC-UX-02: avvio/polling di job locali, deduplicazione degli avvii, progressi da operazioni reali, stato persistente al cambio scheda e riepilogo esito/incrementale vs verifica completa. I job interrotti dalla chiusura del processo non vengono mostrati riusciti.
- AND-START-01: attese di rete fuori dal lock di avvio/interfaccia, anche per WorkManager; preferenze con deadline, caricamento dati con retry, bootstrap con messaggio di errore e watchdog nativo con codice AVVIO. Asset WebView letti dall'APK senza cache HTML obsoleta. Nessun reset degli archivi o delle credenziali.

## 25 ottobre 2026 — zone aerobiche e scelta sul profilo

- Compilati candidato Windows `pilot-20261025-06` e APK debug personale `pixel9-test-20261025-03`, mantenendo versione prodotto 0.10.0 e firma debug precedente; smoke Windows, asset correnti, firma/allineamento Android verificati. Pacchetti precedenti preservati, nessuna installazione automatica.

- ZONE-02: zone FC/watt anche per i vecchi CSV senza FIT, derivate in lettura solo da riferimenti disponibili; nuovi import conservano lo snapshot. Schemi e tempi già archiviati preservati, nessun tempo inventato senza campioni. Canali privi di riferimento esplicitamente non disponibili.
- Profilo atleta con ultime zone disponibili per canale, adozione con anteprima di un preciso test/revisione oppure schemi e riferimenti custom. Scelta versionata nel record atleta, sincronizzata, modificabile da Admin dati e conservata nelle modifiche anagrafiche.
- Report individuale renderer `0.10-training-zones-1` con intervalli compatibili per gli import precedenti, senza riscrivere i test o cancellare i report già conservati.

## 25 ottobre 2026 — sincronizzazione, preferenze e società locali

- SYNC-UX-01: spinner e stato accessibile per l'intera sincronizzazione, protezione invii concorrenti e blocco configurazione; orari con fuso esplicito, selezione Fuso del dispositivo/Europe-Rome/UTC e conversione coerente anche nel registro.
- DEVICE-PREF-01: lingua e fuso persistono nella radice dati del dispositivo, indipendenti da porta HTTP e società; lingua caricata prima dell'interfaccia, preferenze fuori dai dati sincronizzati.
- SOCIETY-LOCAL-01: Gestisci società permette scollegamento recuperabile locale e ripristino, senza cancellare file, accessi o dati remoti; esclusione da inventario attivo e background, protezione percorsi delle copie scollegate.
- Guida WebDAV Windows/Android con invito personale e password applicazione Koofr. Nessuna connessione ad account reali eseguita dall'agente.

## 25 ottobre 2026 — report richiudibili e prova Pixel 9

- REPORT-SAVED-02: Report conservati richiudibile con details/summary, inizialmente chiuso come Condivisione e collaboratori; ricerca, filtro e pagina conservati durante chiusura/riapertura. Verificato nel browser.
- APK debug aggiornato per test personale su Pixel 9, firma debug esistente e allineamento verificati. Nessuna chiave release creata né installazione fisica eseguita. Il candidato Windows 04 precedente non include la sezione richiudibile.
- Guida installazione Android e distinzione fra trasferimento APK via Drive, cartella cloud desktop e sincronizzazione tramite API/WebDAV; con solo Drive e senza GCP lo scambio Windows/Android non è configurabile con la cartella desktop.

## 25 ottobre 2026 — coefficiente della soglia aerobica

- Candidato Windows `pilot-20261025-04`: bundle aggiornato con coefficiente e tutte le modifiche precedenti, inclusa paginazione a 5 report; smoke EXE riuscito. Versione prodotto 0.10.0 invariata; nessun APK aggiornato in questa consegna.

- Correggi test precompila anche il coefficiente dei vecchi import; per ricalcolare la soglia occorre svuotare il valore dichiarato, che ha precedenza. Verificata revisione esplicita da 0,8 a 0,75 con MAP 250 W e soglia 187,5 W.

- AEROBIC-REF-01: il dettaglio mostra esplicitamente coefficiente MAP → soglia e percentuale; per import CSV precedenti legge il valore originale `coeff_soglia` quando manca nelle impostazioni. Assenza esplicita se non disponibile, nessuna deduzione dal rapporto tra watt arrotondati. Un coefficiente conservato su soglia dichiarata è indicato come non applicato.
- Nuovi import aerobici conservano il coefficiente nelle impostazioni con validazione coerente con l'inserimento manuale; potenza di soglia storica invariata. Nessuna migrazione o riscrittura dei test esistenti. Installer precedente invariato.

## 25 ottobre 2026 — organizzazione report conservati

- REPORT-SAVED-01: elenco con 5 report per pagina tramite RecordCards della UI comune, ricerca e filtro per formato; cambio filtri riporta alla prima pagina. Ordine dal più recente, data di creazione, società/gruppo/stagione/atleta quando disponibili e riferimento breve per distinguere le copie.
- Metadati di presentazione ricavati dai record e dalle revisioni esistenti, senza riscritture degli originali firmati. Download JSON conservati come JSON. Modifica nei sorgenti; installer candidato 03 precedente invariato.

## 25 ottobre 2026 — report archivio e accesso alle rose storiche

- REPORT-ARCHIVE-01: feedback immediato con rotellina e testo durante anteprima, PDF e Markdown; comandi e filtri disabilitati fino al termine per evitare doppi invii.
- Renderer archivio `archive-5`: indice cliccabile con pagine e segnalibri, capitoli distinti, nuova pagina per atleta, font incorporati e tabelle entro i margini. Metriche aggregate nella stessa tabella per protocollo/metodo; grafici individuali solo con almeno due osservazioni. Dati e criteri scientifici invariati.
- GRUPPI-04: Mostra gli atleti imposta Tutti e azzera la ricerca precedente, conservando il gruppo/stagione selezionato.
- DOC-DRIVE-01: guida al primo collegamento Google Drive, scope, OAuth Desktop/Android e collaudo con due dispositivi. Nessun account reale collegato.

## 25 ottobre 2026 — gestione gruppi e import appartenenze

- Compilato candidato locale `pilot-20261025-02` con installer Windows, portabile, APK non firmato e sorgenti; smoke EXE e integrita pacchetti verificati. Include tutte le modifiche funzionali sotto; candidato 01 preservato.

- GRUPPI-03: modifica categoria/stagione e genitore della stagione; eliminazione recuperabile e ripristino senza cancellare atleti, test o appartenenze storiche. Protezione delle categorie con figli attivi e gestione distinta della stagione legacy sul padre. Permessi Admin dati e revisioni preservati.
- IMPORT-04: quinto profilo CSV per appartenenze passate, attuali e future; modello vuoto ed esempio scaricabili. Riconciliazione ID/nome/cognome, date esplicite, anteprima gruppi mancanti e salvataggio atomico, duplicati esatti saltati e altre sovrapposizioni bloccate. Annullamento protetto dalle dipendenze successive.

## 25 ottobre 2026 — compilazione candidato per aggiornamento locale

- Prodotto il candidato `Fuorigiri-0.10.0-pilot-20261025-01` con correzioni GRUPPI-02: bundle EXE, installer Windows, portabile e APK release non firmato, sorgenti e checksum. Smoke dell'EXE e integrita dei pacchetti verificati; firma Android del titolare e collaudo del dispositivo restano separati. Precedenti consegne conservate, nessuna pubblicazione o installazione automatica.

## 25 ottobre 2026 — categorie e stagioni future

- GRUPPI-02: categorie con stagioni allo stesso livello, anche quando il 2026 era salvato direttamente sulla categoria. Compatibilita di sola presentazione: nessuna migrazione o riscrittura delle appartenenze.
- Rosa annuale e conteggi basati sulla sovrapposizione inclusiva al periodo 1 gennaio / 31 dicembre, compresi gli inserimenti futuri. La vista attuale della categoria resta distinta. Date proposte per l'assegnazione coerenti con la stagione e modificabili; nuove categorie senza stagione incorporata, comando Aggiungi stagione dedicato. Traduzioni IT/EN.
- Verifiche locali e limiti in docs/VERIFICA.md; nessun installer o APK aggiornato.


## 22 ottobre 2026 — assegnazione atleti ai gruppi

- GRUPPI-01: comando visibile nel profilo atleta e Aggiungi atleti su gruppi, stagioni ed elenco filtrato. Ricerca e selezione multipla, periodo e anno di categoria, esclusione di appartenenze sovrapposte già presenti; salvataggio atomico e permessi Admin dati. Nessuna modifica retroattiva alle appartenenze esistenti.

## 22 ottobre 2026 — importazioni test e modelli CSV

- IMPORT-03: anteprime specifiche di test aerobici e anaerobici con atleta, codice protocollo e risultati; protocolli nuovi separati dal conteggio delle righe. Modelli CSV vuoti scaricabili per tutti e quattro i profili dalla sezione import. Import anaerobico generale per Sprint e Wingate 15/30 s con tipo/durata espliciti; compatibilità ANA-15-070 e rifiuto di metadati in conflitto. Include IMPORT-02 antropometria. Candidato finale successivo alle build già consegnate.

## 22 ottobre 2026 — importazione antropometria

- IMPORT-02: anteprima specifica con ID atleta, nome completo, data, peso, statura, fonte e origine, senza identificativi tecnici della rilevazione. Fonti derivato/stimato conservate in import, editor ed export; origine preservata. Valori fonte sconosciuti segnalati, assenze mantenute vuote. Nessuna riscrittura degli archivi già importati.

## 22 ottobre 2026 — aggiornamento candidato Windows e Android

- Preparazione candidato `pilot-20261022-02` dai sorgenti correnti: riapertura desktop, codice protocolli e anteprima anagrafica CSV. Installer e portabile Windows, APK release non firmato e debug per collaudo separati dalle consegne precedenti; versione prodotto 0.10.0 invariata. Nessuna pubblicazione o installazione automatica.

## 22 ottobre 2026 — anteprima importazione anagrafica

- Anteprima CSV atleti con cognome, nome, anno di nascita, conferma, fonte, sesso, stato e note. Eliminata la colonna Data non pertinente e sostituita la tabella errori vuota con un messaggio esplicito. Correzione nei sorgenti, non negli installer esistenti.

## 22 ottobre 2026 — codice dei protocolli

- PROTOCOLLI-01: Codice visibile, precompilato e modificabile per tutte le famiglie e per import ERG; nuove versioni inizializzate dal codice salvato. Negli anaerobici codice operativo separato dal tipo di test, con compatibilità delle chiamate precedenti e controllo duplicati codice/versione. Nessuna modifica agli storici o ai metodi scientifici; modifica ai sorgenti, non agli installer già consegnati.

## 22 ottobre 2026 — riapertura desktop

- DESKTOP-01: Windows/Linux ricordano l’ultima società nelle preferenze locali del backend, indipendentemente dalla porta HTTP e dalla sessione WebEngine. Ripristino verificato contro inventario, nessun cambio automatico verso un altro archivio se quello ricordato manca; preferenza di soli ID, anche per visualizzatori. Modifica ai sorgenti; preparazione di una nuova consegna Windows `windows-20261022-01` per collaudare l’aggiornamento. Il candidato e gli installer precedenti restano invariati.

- 21 ottobre, revisione conservativa dei sorgenti: token HTTP non ASCII rifiutati senza errore interno; export antropometrico coerente con l'eliminazione delle misure; CSV malformati e campi oltre limite producono errori gestiti, mantenendo i CSV multilinea validi. Nessun cambiamento UI, schema o metodo scientifico; correzioni non ancora incluse nei candidati compilati. Prove in `docs/VERIFICA.md`.

## 0.10.0 — 20–21 ottobre 2026 (sorgenti; distribuzione non pubblicata)

- 21 ottobre, PILOT-01: preparazione candidato locale Windows/Android 0.10.0 con ID separato, build Windows isolate e output Inno configurabile, packager con sorgenti/wheel/checksum; checklist di collaudo e istruzioni firma Android del titolare. Nessuna chiave generata o pubblicazione; APK release non firmato per scelta dell’utente.

- 21 ottobre, correzione TD-106: nella testata Android logo alla destra della scritta, testo e marchio allineati a destra; hamburger invariato a sinistra. UI comune 0.2.8, senza modificare i bootstrap centrati o la sidebar desktop.

- 21 ottobre, TD-106–107: logo applicativo a sinistra del nome anche all’avvio; grafico orizzontale immersivo senza intestazione o cornice, barre Android nascoste temporaneamente, X e comandi flottanti. Ripristino barre/orientamento e Back verificati su emulatore; UI comune 0.2.7 consegnata solo a Fuorigiri.

- 21 ottobre, TD-105: Vista ampia Android apre il grafico in orizzontale e ripristina l’orientamento precedente alla chiusura, conservando il dettaglio test; dimensioni adattive alla rotazione, Back da Esplora separato dalla chiusura. APK aggiornato e prova reale su emulatore, screenshot orizzontale nella galleria.

- 21 ottobre, TD-102–104: hamburger a sinistra e Back di sistema; spaziature Android compatte, contesto persistente, grafici con comandi sotto la figura e Scorri pagina predefinito. Un Back esce dall’esplorazione; cancel dei dialoghi annidati corretto nel common 0.2.6. Plotly differito, avvio con fasi/riprova, valori tabellari accessibili e paginati; API e risultati scientifici invariati.

- 21 ottobre, completamento Android TD-99–101: ritorno tra sezioni/profili/elenchi con pagina e filtri conservati, ultima società persistente dopo chiusura, schede paginate e filtri richiudibili, moduli con azioni sticky e campi facoltativi raggruppati. Componenti comuni consegnati come UI 0.2.4, guida delle best practice per le app future nella repository comune; nessun aggiornamento implicito di Ammiraglia o pubblicazione.

- Android: società, sezioni e lingua nel menu hamburger; nuova vista Info per versione, stato offline, logo/attribuzione fissi e licenza. Indietro chiude prima i dialoghi. APK debug aggiornato e verificato visivamente su emulatore, galleria con screenshot reali; navigazione desktop conservata.

- Corretto il primo avvio Android: wheel cryptography ABI3 con dipendenza libpython esplicita, strumento di repair con originali/hash tracciati e RECORD valido; Gradle rileva cambi delle wheel locali. Insets WebView e messaggio di errore corretti. APK installato/avviato su emulatore x86_64 e test nativo import, cifratura/firma, API e Keystore passato; telefono e collaudo completo ancora aperti.

- Primo APK debug locale Android prodotto su Windows: dipendenze risolte per entrambe le ABI, sei wheel trasferite e digest verificati. Pacchetto di circa 96 MiB con frontend incluso; installazione e avvio su dispositivo ancora da collaudare, nessuna release pubblicata.

- Guida consolidata per ricostruire le sei wheel Android su Fedora Kinoite/Toolbox: toolchain, ambiente di sessione, OpenSSL/libffi, hook riusciti, checksum e trasferimento Windows. Guide Android e indice riallineati; cronologia dei tentativi mantenuta nel registro verifiche. Nessuna nuova build eseguita da questa documentazione.

- Aggiornamento Android: sei wheel native costruite sul builder utente; digest attesi registrati, gate esteso a CFFI e dipendenza Android fissata a 2.0.0. Trasferimento e integrità locale ancora da verificare, nessun APK collaudato.

- Primo risultato del builder Android Fedora Kinoite/Toolbox: dal log dell’utente, pydantic_core 2.41.4 cp313 Android x86_64 compilato e riparato con auditwheel. Procedura documentata; wheel ancora da trasferire e provare nell’app, ARM64/cryptography aperti, nessun APK prodotto.
- Ripresa richiesta della preparazione Android Studio: documentati flusso Windows/telefono, SDK/Gradle e blocco reale delle wheel native; quattro test del bridge passati su Windows. Nessun APK compilato o dispositivo collaudato.
- README con sette screenshot reali dell’interfaccia: atleti, protocolli, incrementale, Wingate, storici, crescita/maturazione e report. Solo dati sintetici; immagini versionate e procedura di manutenzione legata alle modifiche UI, senza nuovi artefatti applicativi.
- Riallineate le versioni Python, API, frontend/lockfile, Android (`versionCode` 1000), installer Windows e metadati Linux. Versione UI e nomi APK derivati dai metadati, con controllo di coerenza prima delle build.
- Le modifiche successive alla 0.8 sono raccolte qui; i titoli dei commit V0.9/V0.10 non avevano aggiornato la versione del programma. Nessuna release 0.9.0 dichiarata retroattivamente, nessun tag o installer creato da questo riallineamento.

### Sync v2, backup e migrazione, 19 ottobre 2026

- Formato di scambio v2: blocchi cifrati riutilizzabili, campioni separati nelle pubblicazioni, pagine leggere e ricevute/checkpoint; firme originali ricostruite e verificate. Attivazione esplicita, avviso firmato e lettura v1 conservata, senza cancellazione della storia.
- Backup ZIP64 v3 scritto/verificato/ripristinato progressivamente su disco, hash e inventario JSONL; download e salvataggio diretto desktop, compatibilità con i backup legacy. Prova reale su 101 MB sintetici non comprimibili.
- Separazione assistita per società con anteprima, impronta, dipendenze e revisioni complete, conflitti, oggetti propri e nuove identità/chiavi; originale conservato e blocco dei casi ambigui.
- Ripristino indipendente conserva i conflitti; firma durante import/migrazione usa la transazione corrente, evitando blocchi SQLite sui lotti grandi. CLI di manutenzione e prova di scala riproducibile. Nessun installer ricompilato né provider reale qualificato.

### Documentazione — riordino e presentazione, 19 ottobre 2026

- README riscritto con presentazione in inglese, funzioni attuali, limiti reali, avvio del corpus completo e link alle guide pertinenti.
- Indice `docs/README.md`; analisi, revisioni e piani superati conservati in `docs/archivio/` con collegamenti aggiornati. Guide cloud, distribuzione e dati sintetici rinominate senza numero di release.
- Roadmap corrente riscritta con priorità, dipendenze e accettazione; nessuna funzione o build aggiunta da questo riordino.

### profilo da test e corpus maturazione, 19 ottobre 2026

- Collegamento «Apri profilo atleta» nel dettaglio di qualsiasi test, disponibile anche in sola lettura.
- Demo standard completa/ridotta include quattro casi maturativi per società, con profilo femminile, antropometria avanzata e snapshot. Inclusione prima della creazione delle repliche e dei backup; alias `demo_maturation.py` conservato. Archivi esistenti non modificati automaticamente.

### attuazione TD-83–97, 19 ottobre 2026

- Editor test dedicati, testata/chiusura persistenti, focus/Esc e conferma dell'uscita con modifiche non salvate. Campi custom in coda; glossario contestuale e avvisi di licenza/garanzia/conservazione dati.
- Riferimenti MAP/potenza di soglia/FTHR con pari evidenza e zone adiacenti; coefficiente effettivo leggibile. Tempi sincronizzati secondi/mm:ss e hover esatti, selezione inizio/fine anche per custom; vista lattato-carico spiegata e collegata alla tabella.
- Stati cloud distinguono configurazione, account e verifica della destinazione; evidenza dell'ultimo scambio vincolata alla connessione. Non creati registrazioni OAuth né collegati account reali.
- Rilevazioni antropometriche estese e correggibili; motore crescita/maturazione versionato con HV, Moore/Mirwald, PHV longitudinale esplorativo, proporzioni e indici facoltativi. %PAH/residuo da previsione esterna esplicita, senza Khamis–Roche automatico non verificato.
- Snapshot maturativi immutati dopo correzioni, permessi per società, CSV estesi, report PDF/MD gerarchici e backup/sync. Corpus aggiuntivo `demo_maturation.py`, oracoli numerici e test di replica/ripristino. [Metodi e limiti](docs/MATURAZIONE.md).
- Nessun installer ricompilato; validazione scientifica esterna e collaudi reali restano necessari. Specifiche e AGENTS.md aggiornati.

### Documentazione — istruzioni della repository, 19 ottobre 2026

- Aggiunto `AGENTS.md` nella radice: vincoli del prodotto, fonti dei requisiti, lavoro sicuro sugli archivi, metodi scientifici, suite comune, verifiche e limiti della distribuzione.
- Definito l'obbligo di mantenerlo aggiornato quando cambiano regole, struttura, comandi o stato dei vincoli citati; risultati e backlog dettagliati restano nei documenti dedicati.

### Documentazione — acquisizione to-do manuali, 19 ottobre 2026

- Conservate integralmente le 11 osservazioni in `docs/archivio/COMMENTI_ORIGINALI_2026-10-19.md`; normalizzate in 15 requisiti TD-83–97 con stato, priorità e criteri di accettazione.
- Analizzati flusso correzione/chiusura test, ordine sezioni/campi custom, glossario, tempi del grafico, evidenza soglie/zone e provenienza dei coefficienti; spiegata l'utilità della vista lattato-carico già presente.
- Distinta implementazione OAuth da operatività della distribuzione/account reali; registrati messaggi e collaudi mancanti. Avvisi GPL/garanzia/perdita dati richiesti senza modificare la licenza o promettere esenzioni assolute.
- Definita la nuova area crescita/maturazione: HV prima delle stime, metodi e risultati osservati/stimati distinti, fasce d'età orientative, dati aggiuntivi opzionali non prioritari, storico/export e validazione. Fonti e decisioni residue nell'analisi dedicata.
- Aggiornati disegno architetturale e prossimi passi. Solo documenti: nessuna modifica al programma, ai dati o ai pacchetti distribuiti.

### revisione e isolamento società, 19 ottobre 2026

- Corretti spazi e metadati dei protocolli, etichette di stato e navigazione; selezione della società conservata e protetta da risposte asincrone obsolete.
- Profilo atleta con selezione di serie confrontabili; corretti confronti con origine soglia mancante, W/kg con peso stimato e metriche lattato dinamiche.
- Sync e inviti bloccati per archivi multi-società; identità e record vincolati alla società. Connessioni e canali restano separati per archivio; cartelle cloud con permessi distinti necessarie per collaboratori diversi.
- Sync gestita ordinaria evita i pacchetti già acquisiti; nuova verifica completa esplicita. Nessuna deduplicazione remota o migrazione del formato v1 ancora introdotta.
- Backup esportati soltanto entro i limiti accettati dal ripristino; misura dimensioni in sola lettura e piano per sync/backup scalabili documentati.
- 156 test backend passati, uno saltato; 18 test frontend passati e build riuscita. [Revisione e prossimi passi](docs/archivio/REVISIONE_GENERALE_2026-10-19.md). Nessun installer ricompilato.

### livelli di lattato e FC interpolata

- Livelli configurabili per prova, default 2/3/4 mmol/L, con W/W/kg/bpm stimati tramite interpolazione lineare locale; FC dalla finestra finale degli step completi e coperti, secondo preset. Nessuna estrapolazione o ricostruzione di FC mancanti.
- Metodo lattato v2 e prelievi di supporto tracciabili, metriche dinamiche negli storici, UI e grafici, PDF/MD e CSV lungo `extended/lattato_livelli.csv`. Conservati schema CSV storico e revisioni precedenti; aggiornato il renderer/cache dei report.
- Documentata l'architettura Android effettiva: Kotlin già presente con WebView/Chaquopy, API in-process e WorkManager. Chiariti costi e prerequisiti; nessuna build APK o modifica dei pin Android in questo intervento.

### grafico unico e confronti leggibili

- Linee potenza/FC/cadenza sovrapposte nel dettaglio con scale/unità indipendenti; lattato misurato sullo stesso grafico, canali aggiuntivi attivabili tramite selettore.
- Storici: una curva per protocollo/metodo anziché per singolo aggregato; eliminazione delle serie vuote per la metrica, scelta iniziale della più numerosa, confronto esplicito fino a quattro serie con legenda breve e tabella coerente.
- Protocolli diversi affiancabili senza unire medie/mediane; chiavi del backend preservate e avviso sulla diversa comparabilità. Metrica/protocollo prioritari, filtri secondari espandibili, ambito delle esportazioni esplicito.
- Ordine globale delle categorie e colori delle serie stabili; modelli grafici verificati da 12 test Node, guida e decisioni architetturali aggiornate.

### tracciati nel dettaglio test

- Grafici in evidenza e uniformi per incrementali, Sprint/Wingate e protocolli custom: potenza, FC e cadenza visibili con scale separate, più velocità/temperatura/quota se disponibili. Lattato misurato nel tempo distinto dall'analisi rispetto al carico; interruzioni senza valori inventati.
- Filtro e indicazione della disponibilità del tracciato nello storico; spiegazione esplicita per i soli riepiloghi manuali.
- Import CSV temporale con canali aggiuntivi e unità esplicite; decoder FIT conserva velocità, temperatura e quota. Recupero campioni dagli oggetti tracciato nel dettaglio, senza modificare revisioni o analisi archiviate.
- Guida per individuare i test dimostrativi con grafici e verifiche automatiche/UI; installer da ricompilare separatamente.

### rigenerazione dati dimostrativi

- `--reset` per demo minima e corpus completo: conservazione della vecchia directory in `.local/demo-backups`, controlli di percorso/link e archivi aperti, nessuna cancellazione definitiva o accesso ai riferimenti esterni.
- Il server di sviluppo usa il blocco istanza come il desktop; ZIP portabile del corpus generabile con `--export`.
- Guida di test riordinata con distinzione demo minima/completa, comandi sullo stesso percorso, uso GUI, repliche, ripristino ed esiti attesi.

### estrazione UI della suite

- Prima libreria condivisa nella repository autonoma cycling-suite-common, UI 0.1.0. Fuorigiri usa tema/campi/tabelle/footer comuni tramite tarball locale versionato, senza dipendenza da una repository sorella durante la build.
- Sorgenti/licenza inclusi nel pacchetto; provenienza, checksum, lockfile e logo originale verificati prima del packaging. Nuovo catalogo e guida per Ammiraglia nella repository comune.
- Repository applicative e archivi separati; backend scientifico invariato. Nessun nuovo installer o pubblicazione remota in questo passaggio.

## 0.8.0 - 18 ottobre 2026

- Catalogo Protocolli unificato: creazione manuale o ERG, incrementali anche senza step, Sprint/Wingate e protocolli custom, versionamento da scheda e filtri.
- Nuovo test sceglie protocollo/versione e modalità manuale o file; rimossa la definizione dei protocolli dal modulo anaerobico.
- Campi facoltativi tipizzati per protocollo/prova e per singola esecuzione; snapshot, validazione, revisioni, export e report. Metriche numeriche custom aggregate senza unire definizioni/unità diverse; nessuna formula fisiologica implicita.
- Anaerobici: scelta sessione FIT, gestione duplicati, inizio su grafico, zoom e esclusioni motivate; correzioni con riferimenti archiviati mantenuti.
- Corpus sintetico ampliato a due società e tre stagioni, con scenari realistici, errori controllati, repliche/ruoli/conflitto, backup e oracoli indipendenti. Guida di test aggiornata.
- Ripristino dei backup successivi alla sincronizzazione: ammesso il registro locale con schema verificato; nuovo registro sul dispositivo ripristinato. MAP in elenco atleti ricavata dall’ultima prova incrementale con risultato disponibile.
- Versione dello smoke test ricavata dal modulo del prodotto, anziché testo fisso. Motori fisiologici e schema SQLite invariati; build Android/Linux ancora rimandate.

## 0.7.0 - 18 ottobre 2026

- Adapter diretti Google Drive, Dropbox e OneDrive oltre a WebDAV/cartella; OAuth PKCE desktop, token nel portachiavi, rinnovo e stato account, caricamenti immutabili con rilettura e gestione di eventi cifrati concorrenti equivalenti. Test dei contratti simulati; account reali non collegati.
- Predisposizione client e contratto v1 per futuro servizio dedicato, senza server ospitato.
- Sorgenti Android con callback Dropbox/OneDrive, autorizzazione nativa Google e background condiviso; build Linux/Android restano rimandate.
- Sprint breve, Wingate 30 s e Wingate 15 s: protocolli versionati, FIT/CSV temporale o risultati manuali, finestre e formule esplicite, copertura, provenienza e comparabilità conservativa.
- Importazione storico Wingate 15 s ANA-15-070 (coppia frenante 0,70 N·m/kg confermata dall’utente), campi mancanti/fonti originali e indice W/s non convertiti; CSV base/esteso, report PDF/MD e storici/aggregazioni anaerobiche.
- Esempi FIT sintetici, nuovi test e documentazione operativa/scientifica. Nessun dato personale del CSV allegato distribuito; motore incrementale e schema SQLite invariati.

## 0.6.0 — 18 ottobre 2026

- Trasporto WebDAV HTTPS e cartella dietro il medesimo contratto, credenziali protette, retry/pubblicazione condizionale/rilettura e nuovo pannello connessione/stato/audit.
- Controlli accessi/revoche firmati in versioni immutabili, lettura prima della pubblicazione, blocco delle versioni divergenti, rotazione recuperabile del canale e lock di doppia apertura desktop.
- Icona minimale Fuorigiri mantenuta in SVG, PNG/ICO e vettore Android; integrazione in exe, finestra, installer, web e launcher. Logo societario/credito fissi preservati.
- Installer Windows per utente; manifest/build Flatpak, checksum/sorgenti e pipeline manuali. Nessuna dipendenza Python/Node/Qt da installare sul PC utente; runtime Flatpak acquisito all’installazione o incluso sul supporto offline.
- Android: shell Kotlin/WebView, adapter React/native, backend ASGI in-process, SAF per file/report, Keystore e WorkManager; layout compatto. Test del contratto su PC. **APK non disponibile:** gate wheel native aggiornate, toolchain POSIX e test dispositivo ancora aperti.
- Formule scientifiche, engine 0.5.0, schema 3 e revisioni storiche invariati. [Stato e limiti](docs/DISTRIBUZIONE.md).

## 0.5.0 — 17 ottobre 2026 / architettura 1.3

- Schema 3 con copia del database pre-migrazione, preset immutabili e identità dell’analisi salvata, risultati legacy invariati e separati nei confronti.
- Motore incrementale versionato: coperture senza arrotondamento, aderenza separata, finestre FC/recupero, marker/esclusioni, rampe/discontinui descrittivi, condizioni e RPE per scala.
- Import FIT con scelta sessione, correzioni esplicite e timer; import gas CSV; lattato a 2/4 mmol, Dmax cubico/modificato, VO2peak, grafici e suggerimenti ventilatori da revisione, ripetibilità con incertezza descrittiva ed export.
- Report società/gruppo/stagione/atleta da modello comune, PDF e Markdown con grafici, copertura, aggregati, schede e provenienza; qualità e analisi specialistiche anche nel singolo test.
- Fixture sintetiche e verifiche aggiunte; fonti scientifiche e limiti documentati. Nessuna importazione dei dati personali del PDF, validazione clinica o certificazione generale degli esportatori dichiarata.


## Architettura 1.2 — 17 ottobre 2026 / software invariato 0.4.1

- WebDAV confermato per Windows/Fedora e Android: TD-59/CLOUD-02, non più candidato.
- Aggiornati ordine degli adapter, criteri desktop/mobile e piano dei prossimi passi; nessuna integrazione o credenziale attivata.


## Architettura 1.1 — 17 ottobre 2026 / software invariato 0.4.1

- Verificate API ufficiali Drive, Dropbox, OneDrive e Nextcloud/WebDAV; documentati consenso OAuth, limiti dell’accesso per cartella, collaborazione con account distinti e sincronizzazione offline.
- Aggiunti CLOUD-01/UI-19 e TD-58: adapter comuni, spike Drive con permessi minimi e due account, migrazione/scambio, test di accettazione; Dropbox condiviso distinto da App Folder.
- Aggiornato il disegno Android: API cloud come obiettivo ordinario, SAF/import-export come alternative. Nessuna integrazione attivata, account collegato o prova autenticata eseguita.

## 0.4.1 — 17 ottobre 2026 / architettura 1.0

- Formalizzati metodi incrementali, convenzioni confermate, formule, finestre, provenienza/versioni, casi di accettazione e scostamenti dal motore corrente. Nessun cambio di algoritmo o ricalcolo dei test in questo step.
- Nome Fuorigiri esteso a pacchetto, comandi, header, variabili, nomi scaricati e bundle/eseguibile; riconoscimento di archivi e canali precedenti senza modificare identità o chiavi. Superata la precedente scelta UI-16.
- Aggiunto sviluppo Android TD-57/AND-01–05, dopo consolidamento incrementale desktop e prima di Sprint breve/Wingate; proposta architetturale, limiti del cloud su Android, UI-18 e criteri di collaudo.
- Aggiornati requisiti, decisioni, architettura e guida di prova. I nuovi metodi specialistici e l’app Android non sono ancora implementati.


## Software 0.4.0 / architettura 0.9 — 17 ottobre 2026

- TD-45/UI-17: tre percorsi distinti Crea nuova società, Collega tramite invito, Ripristina da backup; selezione automatica e crediti societari fissi conservati.
- TD-46/47/REC-01: backup dati schema 2 con checksum, lettura schema 1, anteprima e ripristino validato/atomico in destinazione nuova. Consultazione senza privilegi, copia indipendente con nuove credenziali e provenienza, oppure recupero originale con file del fondatore cifrato separatamente. Verifica delle firme, password e società; nessun segreto nel normale ZIP dati.
- TD-48: corretta la prima sincronizzazione della società associata ancora vuota; cartella, errori e ultimo scambio visibili.
- TD-49: ruolo/dispositivo correnti visibili, controlli di scrittura in UI/API, elenco pubblico firmato, rinnovo/cambio ruolo con nuovo invito applicabile alla stessa copia; un visualizzatore può gestire l’aggiunta di archivi indipendenti senza ottenere diritti sulla società selezionata.
- TD-50 parziale: revoca conservativa con hash esatti degli eventi già acquisiti; restano da sviluppare audit completo, portachiavi e rotazione del canale in INC-11.
- Ripristini e creazioni pubblicati solo a operazione completa; percorsi occupati/sovrapposti rifiutati. Ridotto il nome temporaneo degli allegati per evitare MAX_PATH su Windows.
- Aggiunte 13 prove automatiche (45 totali) e guida SOCIETA_BACKUP_E_ACCESSI.md; collaudo GUI su fixture sintetiche. Nessun nuovo motore di analisi dell’incrementale o dei test successivi.


## Architettura 0.8 / requisiti — 17 ottobre 2026

**Tipo: aggiornamento documentale; software invariato alla 0.3.0.** Recepita la richiesta di registrare le osservazioni sugli accessi e confermare il perimetro dei prossimi sviluppi.

- TD-45–50: distinti creazione società, collegamento con invito e ripristino ZIP; registrati ripristino dati mancante, recupero identità del fondatore separato, difetto della prima sincronizzazione con archivio vuoto, gestione comprensibile di operatori/dispositivi/ruoli e limiti della revoca offline. Scelte UI-17 e REC-01.
- TD-51 / INC-01–11: tutte le lacune per la copertura completa dell'incrementale diventano requisiti confermati da implementare, comprese priorità P2, scambi gassosi nell'incrementale e tutti i punti di consolidamento operativo/distributivo. Aggiunti ID stabili e checklist di accettazione; nessuna voce dichiarata completata.
- TD-52–54: fase successiva riservata a Sprint breve / potenza neuromuscolare, Wingate 30 s e Wingate 15 s. Registrato l'uso storico del 15 s nella società, con necessità di ricostruire il protocollo e mantenere separate durate, versioni e confronti; nessuna equivalenza fisiologica o conversione presunta.
- Allineati registro principale, roadmap, decisioni e architettura. Gli altri test rimangono candidati, senza implementazione autorizzata da questa pianificazione documentale.

## Software 0.3.0 / architettura 0.7 — 17 ottobre 2026

- Nome Fuorigiri Performance Lab in UI, finestra e report; dati e identificatori tecnici compatibili.
- Selettore Società unico, gestione società globale e pagine archivio/storici riordinate; dialoghi opachi con blocco dello scorrimento sottostante.
- Nomi delle metriche leggibili, unità e aggregati con media/mediana; report storico sulla metrica/statistica selezionata.
- Protocollo d'archivio senza step, test manuale senza FIT, nome figlio ereditato dalla categoria.
- Contratto CSV con campi richiesti/facoltativi e controlli su intestazioni, righe e valori mancanti; import a lotti con anteprima e commit atomico.
- PDF uniformati con blu societario, tabelle compatte, logo e attribuzione fissa nel footer di tutte le pagine; nuova versione della cache report.
- Quattro FIT simulati riproducibili dagli ERG originali, CSV sintetici e demo costruita dai medesimi file; sei nuovi casi automatici.
- Registro TD-30–44, scelte UI-11–16, lacune del motore incrementale e roadmap di sprint/CP/FTP/lattato/VO2 con fonti primarie.


Le versioni dell'architettura sono distinte da quelle del programma. Ogni voce deve indicare data, natura della modifica, motivo e identificatori di requisiti/decisioni. Una modifica documentale non certifica l'implementazione della funzione.

## Software 0.2.0 / Architettura 0.6 — 2026-10-17

**Tipo: implementazione e collaudo locale**, dopo approvazione delle scelte e ripresa del lavoro interrotto.

- Logo originale aggiunto in `frontend/public/branding/`, incluso nel bundle Vite/PyInstaller e nei report. Branding reso fisso su richiesta successiva: «Sviluppato da Luca Bontempi per Progetto Ciclismo - Rodengo Saiano A.S.D.» (TD-02/03/26; UI-02/03). Le società non possono personalizzarlo.
- Implementati modifica profilo, nascita completa facoltativa, categorie/stagioni e anno di categoria, ciclo di vita reversibile di atleti/protocolli e filtri storici (TD-09/10/13/14/24).
- Aggiunti editor protocolli con fasi e versioni, export ERG/JSON e tabelle ordinabili (TD-08/11/12). Confronto grafico delle differenze ancora futuro.
- Import FIT/CSV temporale, lattato/RPE/recupero manuale, coefficienti e riferimenti, proposta ultima antropometria e preset stimati con fonte; revisioni successive di test con campioni e risultati storici (TD-15/21/22/23/29).
- Zone a numero variabile per FC/potenza, confini concordati senza arrotondamento preventivo, tempi validi in zona, report dinamici ed export lungo separato (TD-28; ZONE-01).
- Import CSV dei tre profili con anteprima, riconciliazione ID, errori per riga, commit atomico e riconoscimento duplicati (TD-07). Adapter di colonne arbitrarie ancora futuro.
- Storici per atleta/categoria/anno/stagione/coorte, statistiche per metrica, modalità ultimo test per atleta o tutti i test, variazioni antropometriche e confronto appaiato (TD-04/05/17/18).
- Report MD/PDF di storico con manifest, branding e revisioni; conservazione degli artefatti e download delle versioni precedenti; CSV compatibili più formato esteso (TD-16).
- Workspace separati, inviti cifrati per operatore/dispositivo, ruoli admin/visualizzatore, firma delle operazioni e risoluzione conflitti. Revoca delle scritture propagata allo scambio; limiti di lettura e credenziali locali documentati (TD-19/20).
- Aggiunta infrastruttura IT/EN, selettore GUI e titoli dei report; localizzazione completa delle diagnostiche ancora parziale (TD-06).
- Aggiunta [guida per testare anche la GUI](docs/TESTARE_IL_PROGETTO.md), script server locale, fixture sintetiche FIT/ERG/CSV e istruzioni Vite. Aggiornati README, registro requisiti, decisioni e verifiche.
- Nessuna formula scientifica non concordata introdotta. Nome suite, modelli avanzati di maturazione, modulo anaerobico, portachiavi/recupero, rilascio Fedora e verifiche cloud reali restano esplicitamente aperti.
- Nel collaudo del bundle Windows individuata una DLL ICU di Poppler raccolta dal PATH, incompatibile con Qt. Isolato il PATH del sottoprocesso di build; il PATH del sistema non viene modificato. La verifica del bundle comprende caricamento Qt WebEngine, presenza del logo e avvio/health del backend HTTP. Logging desktop reso indipendente dalla console, con errore di avvio esplicito e test senza stdout/stderr.

## Architettura 0.5 — 2026-10-17

**Tipo: conferme, valutazione allegati e specifica; nessuna modifica funzionale al software.**

- Registrata accettazione delle convenzioni per categorie/stagioni, ciclo di vita, revisioni, aggregazioni per atleta, ruoli e confini della suite.
- Esaminato archivio_test.pdf e aggiunta [specifica storico, zone e branding](docs/archivio/STORICO_ZONE_E_BRANDING.md): nove viste HIST-01–09, fattibilità e prerequisiti, modalità tutti i test distinta dal default per atleta, anno di categoria distinto da stagione/coorte, copertura per metrica e confrontabilità.
- Documentati limiti: soglie storiche stimate da distinguere da misure; nessuna statura disponibile per crescita in altezza; risultati anaerobici importabili come estensione candidata ANA-01, senza assumere approvato un nuovo motore di calcolo. Non copiati dati personali nei documenti di progetto.
- Acquisito il logo fornito dall'utente come riferimento UI-02/03, con colori rilevati nel file e regole d'uso; nessuna modifica all'asset o alla UI.
- Registrate le tabelle originali delle zone e la normalizzazione dei confini confermata dall'utente, incluso il 55% di potenza in Z1 (TD-28/D26). Esempi numerici sintetici e controlli attesi.
- Aggiunto ZONE-01: numero di zone configurabile oltre cinque, indipendente per FC/potenza; schema a lista, editor, rendering ed export esteso dinamici. Cinque zone restano il preset iniziale, non il limite del programma.
- Aggiornati architettura, decisioni e backlog. Verificati collegamenti locali e calcoli degli esempi ai confini; nessun test applicativo necessario per questa modifica documentale.

## Architettura 0.4 — 2026-10-17

**Tipo: documentazione e disegno; nessuna modifica funzionale al software.** Revisione richiesta dopo i commenti dell'utente nella sezione To-Do.

- Trasferiti tutti i 29 commenti in [Requisiti e to-do](docs/REQUISITI_E_TODO.md), riscritti con ID TD-01–29, stato e criteri verificabili; conservata la [trascrizione originale](docs/archivio/COMMENTI_ORIGINALI_2026-10-17.md). Aggiunto SUITE-01 per l'app gemella.
- Registrate le parti già presenti: flusso ERG con codice/step/riscaldamento iniziale e inserimento manuale antropometrico; distinte dalle richieste composte ancora incomplete (TD-01/08/14).
- Esteso il modello con categorie/stagioni, nascita completa facoltativa, ciclo di vita di atleti/protocolli e revisioni manuali dei test (TD-09/10/13/24/29; D20–22).
- Promosso l'import CSV da estensione futura a requisito, distinguendo risultati storici e serie temporali; dettagliato editor/export ERG (TD-07/11/15; D19).
- Integrati lattato, coefficienti, FC pre-test/recupero, RPE e proposte da storico/preset, con provenienza e separazione fra stime e misure; introdotto il contratto delle zone (TD-15/21/22/23/28; D26). Preset numerici e metodi avanzati restano da validare.
- Definiti aggregati, confronti, crescita descrittiva e report di atleta/categoria/stagione con popolazione e revisioni congelate (TD-04/05/16/17/18; D23).
- Aggiornata la collaborazione: archivi e cartelle per società, ruoli admin/visualizzatore e verifica delle scritture ricevute. Esplicitati limiti della revoca offline e differenza fra cifratura e autorizzazione (TD-19/20; D07).
- Aggiunto nell'architettura il registro UI-01–10: branding blu/giallo proposto, logo e crediti, nuovo motto, IT/EN, grafici, tabelle ordinabili, accessibilità e componenti comuni (TD-02/03/05/06/12/25/26; D24).
- Disegnati confini della suite, librerie e contratti condivisi con DB separati; proposti nomi coordinati senza rinominare la preview (SUITE-01; D25).
- Aggiunta [ricognizione dei prodotti](docs/archivio/CONFRONTO_PRODOTTI.md) con fonti ufficiali e candidati separati dai requisiti approvati (TD-27).
- Aggiornati piano e verifiche attese. Verificata la copertura dei 29 commenti, i collegamenti locali dei documenti e la coerenza del registro. Non rieseguiti test applicativi: intervento solo documentale.

## Stato precedente

Il documento di partenza era Architettura 0.3 del 16 ottobre 2026, con preview locale 0.1. Questo changelog viene istituito il 17 ottobre: non ricostruisce retroattivamente un elenco completo di modifiche o rilasci precedenti. Lo stato tecnico precedente resta descritto in [README](README.md), [decisioni](docs/archivio/DECISIONI.md) e [verifiche](docs/VERIFICA.md).


## 20 ottobre 2026 — riallineamento UI della suite

Implementato il consumo di `@cycling-suite/ui` 0.2.2, derivato dall'interfaccia corrente di Fuorigiri 0.10.0: shell/controlli responsive, liste/tabelle/riepiloghi, finestre con testata fissa, focus/Esc e protezione delle modifiche, tempi in secondi/mm:ss. Common è la fonte delle parti condivise; i moduli locali delegano alla libreria. Menu, contenuti e layout specifici, archivi e motori rimangono separati. Aggiornamento locale di sorgenti e dipendenza, senza nuovi installer o pubblicazioni.

## Sorgenti del 1 novembre 2026 — organizzazione delle schede

- Import CSV nelle testate Atleti, Società e gruppi, Test e analisi e nel riquadro Antropometria: solo tracciati pertinenti, con componente/anteprima/conferma esistenti.
- Punto completo Importazioni CSV espandibile in Archivio e scambio; modello/file prima delle istruzioni estese. Allineamento con A Ruota e con i comandi contestuali già presenti in Ammiraglia.
- Testi aggiunti anche in inglese; nessuna modifica a dati, motori, permessi o versioni. Nuovi installer/APK non prodotti.
