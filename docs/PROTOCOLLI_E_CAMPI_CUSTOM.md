# Protocolli, prove e campi facoltativi - 0.8

## Flusso della UI

**Protocolli** contiene la creazione di tutti i metodi: incrementale aerobico manuale o da ERG, Sprint breve, Wingate 30/15 s e Personalizzato. Il catalogo filtra per nome/codice, famiglia e stato. Una nuova versione parte dai dati della precedente, mantiene il collegamento e richiede una motivazione. Anche senza ERG si può descrivere una sequenza di step o conservare una scheda d’archivio senza carichi.

**Test e analisi → Nuovo test** sceglie un protocollo attivo e la modalità Manuale oppure FIT/CSV. La definizione del protocollo non è più contenuta nel modulo della prova. Un incrementale senza step accetta risultati manuali; per analizzarne il file serve una versione con carichi. I protocolli custom possono conservare tracciati osservati anche senza una sequenza di carichi o un motore fisiologico dedicato.

Per gli anaerobici: riepilogo di durata/carico/finestre, scelta della sessione FIT, trattamento esplicito dei duplicati, click sul grafico per impostare l’inizio, zoom sullo sforzo e intervalli esclusi con motivo. La durata deriva dal protocollo. Inserimenti manuali e calcoli da file restano distinti; revisione con motivo e controllo della concorrenza. La nuova prova richiede atleta/protocollo attivi; una correzione può conservare i riferimenti archiviati del record originale.

## Test aerobici a prove (TEST-PROVE-01)

Famiglia **Aerobico a prove** per test da campo o su rullo fatti di prove di durata fissa, per esempio 2 × 8 minuti, 20 o 30 minuti. In **Protocolli → Crea protocollo** si definiscono:

- **Fasi**, come gli step dell'incrementale: riscaldamento, prova, recupero, defaticamento, con durata in secondi. I watt sono facoltativi (vuoti per una prova massimale). Per una prova si può analizzare solo la parte finale, per esempio gli ultimi 1200 s di una prova di 30 minuti.
- **Calcolo dei riferimenti**, fino a due righe (potenza di soglia, FTHR). Per ognuna si scelgono le prove usate, come combinarle (media, valore più alto, una sola prova), il coefficiente (0,5–1,2) e l'arrotondamento (all'intero con 0,5 per eccesso, ai 5 inferiori, nessuno). La potenza di soglia usa la potenza media, la FTHR la FC media oppure la FC massima delle prove: le combinazioni incoerenti sono rifiutate. Ogni calcolo è facoltativo: un protocollo può calcolare solo la FTP. L'editor scrive la regola in una frase e la prova con valori d'esempio modificabili; un campo facoltativo indica la fonte del metodo.
- **Zone dei test**, scelte per canale (FC e watt): schema della società alla data del test oppure zone del protocollo, precompilate dagli schemi della società e modificabili. Le zone del protocollo valgono solo per i test di quel protocollo e non cambiano lo schema della società né le zone del profilo atleta.

Il codice non contiene metodi specifici: un 2 × 8 «0,90 × media delle due potenze» e la variante «0,90 × prova migliore» sono due configurazioni, quindi due versioni o protocolli distinti che storici e confronti non uniscono.

Nel test si inseriscono a mano potenza media, FC media ed eventualmente FC massima di ogni prova, oppure si carica un FIT/CSV. Con il tracciato la **durata delle finestre viene sempre dal protocollo**; Fuorigiri propone l'inizio di ogni prova (un inizio di lap con media entro 5 W dalla migliore, altrimenti la finestra con la potenza media più alta), scegliendo le prove insieme, nell'ordine e con almeno metà del recupero previsto fra una e l'altra, e l'operatore lo conferma o lo sposta sul grafico. Le medie sono calcolate da Fuorigiri, non riprese dal software del rullo; una prova con copertura sotto il 95 % su un canale resta fuori dal calcolo di quel canale. La FC massima è la più alta mantenuta per 5 s dentro le prove, mai la FC media; usata in un calcolo richiede la stessa copertura FC del 95 %. La cadenza massima è il valore più alto registrato nella prova, come nei test anaerobici, e non entra in nessun calcolo. Il tempo in zona conta solo le prove; riscaldamento, recupero e defaticamento, cioè ciò che precede, separa e segue le finestre confermate, sono in colonne separate e non entrano in medie, massimi o riferimenti.

**Prima di creare protocolli a prove, aggiornare tutti i dispositivi della società alla 0.12.0 o successiva.** Le versioni 0.10 e 0.11 alpha ricevono questi test e li mostrano senza errori, ma come incrementali con FTP e FTHR «dichiarate»; non riescono a correggerli, mentre da «Nuovo test» permettono di registrare sul protocollo a prove un test incrementale manuale con MAP, che non è un test a prove.

FTP, soglia e FTHR calcolate sono **stime provvisorie** del metodo del protocollo: nei riferimenti dell'atleta compaiono con stato «provvisorio». Non c'è MAP. Le zone salvate con il test usano lo schema del protocollo o della società; quelle del protocollo non vengono sostituite da un periodo della società applicato al passato.

Limiti della prima versione: tempo in zona sul totale delle prove, non per singola prova; l'importazione CSV riguarda solo valori dichiarati, senza tracciato ([guida](IMPORT_CSV.md#test-a-prove--19-dicembre-2026-import-prove-01)); la potenza critica da più prove non viene calcolata; i client 0.10 e 0.11 precedenti non conoscono questa famiglia.

## Codice del protocollo

Il campo **Codice** è visibile e modificabile per Incrementale aerobico (anche import ERG), Sprint breve, Wingate 15/30 s e Personalizzato. Alla creazione propone rispettivamente `incremental`, `sprint`, `wingate15`, `wingate30` o `custom`; sostituirlo con la sigla operativa, per esempio `ANA-15-070`. Nelle nuove versioni viene proposto il codice salvato. Per incrementali e personalizzati la revisione conserva lo stesso codice, come già richiesto dal contratto di versionamento.

Per gli anaerobici l'API accetta `code` facoltativo, distinto da `family` (tipo tecnico). Il record conserva il codice in `family`, mentre `test_type` e `anaerobic_spec.family` mantengono il metodo. I client precedenti che omettono `code` conservano il valore tecnico come codice. Nessuna migrazione o riscrittura degli storici; il codice non modifica carico, durata o formule. Codice vuoto e duplicati codice/versione nella stessa società sono rifiutati.

## Schema estensibile, non codice eseguibile

Ogni protocollo può definire fino a 50 campi facoltativi complessivi, con identificatore stabile, etichetta leggibile, tipo e unità. Tipi: numero finito, testo, sì/no, data ISO o scelta da elenco. Per i numeri si possono impostare minimo/massimo; per gli elenchi si dichiarano le scelte. Gli identificatori sono lettere minuscole, numeri e underscore e non coincidono con colonne fisiologiche del database.

Il campo appartiene a una delle due schede:

- **Protocollo:** parametro fissato nella versione, es. numero di ripetizioni, pendenza o lunghezza del percorso. Il valore viene copiato nello snapshot della prova.
- **Test:** misura/osservazione della singola esecuzione, es. tempo, picco dichiarato, temperatura o difficoltà percepita.

Durante una prova si possono aggiungere campi opzionali per quella sola esecuzione. La definizione resta nel record della prova; non modifica retroattivamente il protocollo. Per rendere un campo comune alle prove successive pubblicare una nuova versione del protocollo.

Tutti i campi sono facoltativi: null/assenza significa non rilevato, zero rimane zero e false rimane No. Booleani e numeri non vengono convertiti silenziosamente fra loro. Il backend verifica tipo, intervalli, scelte, date, duplicati di identificatore e coerenza della scheda, anche per chiamate che bypassano la UI.

Non vengono eseguite formule inserite dall’utente, Python, JavaScript o SQL. Un protocollo custom registra risultati dichiarati e osservazioni; caricare un FIT non lo trasforma automaticamente in un Wingate o incrementale. Aggiungere un campo chiamato “VO2max” non gli attribuisce un metodo di misura validato.

## Archiviazione, confronti ed esportazioni

L’estensione è additiva nei documenti JSON già archiviati in SQLite: nessuna riscrittura dei test precedenti e nessuna nuova colonna per ciascun campo. Il motore conserva schema, unità, valori e parametri di protocollo nello snapshot di analisi. Le revisioni e i pacchetti di sincronizzazione proteggono questi dati come il resto del record.

Le misure numeriche custom sono disponibili in Storici e confronti e nel grafico del profilo atleta. La chiave della metrica include protocollo e identità della definizione: cambiare unità/tipo non unisce le serie. Schema, versione, origine e condizioni rimangono separati. La scelta è conservativa e può separare versioni equivalenti: non è una dichiarazione di equivalenza scientifica tra metodi diversi.

I report PDF/Markdown del singolo e dell’archivio includono etichette e unità leggibili. L’export ZIP aggiunge `extended/campi_personalizzati.csv` con test/protocollo, scheda, identificatore, etichetta, tipo, unità e valore JSON, così false, numero e null restano distinguibili. `extended/archive.json` conserva i record completi. Questo CSV esteso non è un importatore generico di protocolli: per ripristino fedele usare il backup, per nuove prove usare la UI/API.

Identità e versioni appartengono al nucleo comune della suite: un’eventuale app allenamenti può riusare schemi, archivi/accessi e trasporti senza duplicare il motore di analisi o permettere modifiche al branding societario.
