# Importazione in blocco da CSV

## Intestazioni in italiano o in inglese — 27 novembre 2026 (CSV-LINGUA-01)

Ogni tracciato accetta le intestazioni tutte in italiano oppure tutte in inglese: la lingua viene riconosciuta dal file e indicata nell'anteprima. Un file che mescola le due lingue viene rifiutato. Il pulsante **Modello con intestazioni in inglese** scarica lo stesso modello con i nomi inglesi (stesso ordine di colonne). I valori codificati non cambiano con la lingua: `si`/`no` (sono accettati anche `yes`, `true`, `1`, `false`, `0` per `attivo` e `anno_nascita_confermato`), fonti del peso, `soglia_origine`, `pstep_origine`, tipi di test. L'export resta in italiano.

**Test aerobici, formato allineato ad athletes-test v2.5:**

```csv
test_id,atleta_id,data,protocollo_id,durata_s,pstep_w,pstep_origine,pint_w,secondi_oltre_s,pmax_referto_w,pmax_referto_alt_w,lavoro_kj,verifica_protocollo,peso_kg,peso_fonte,soglia_w,coeff_soglia,soglia_origine,lattato_2mmol_w,lattato_4mmol_w,fc_max_test_bpm,fc_max_riferimento_bpm,fthr_bpm,fthr_pct_fcmax,lavoro_battito_j,lavoro_battito_max_j,cadenza_media_rpm,cadenza_max_rpm,rapporto_trasm_m,pedivella_m,segnale_fc_interrotto,referto_leggibile,tracciato_parziale,note
```

- `pstep_w`, potenza dell'ultimo step completo, è la **MAP** di Fuorigiri; `pint_w`, potenza interpolata, è la MAP interpolata e non può essere inferiore a `pstep_w`; `secondi_oltre_s` sono i secondi del gradino incompleto. `pstep_origine` dice come è stata ottenuta Pstep (`durata`, `scheda`, `referto`).
- `pmax_referto_w` e `pmax_referto_alt_w` (per esempio il «Maximum Power» del Cyclus 2) restano valori a referto separati e **non diventano mai MAP**. `lavoro_kj` e `verifica_protocollo` sono conservati come dichiarati.
- Le colonne precedenti `map_w` e `map_alt_w` sono ancora accettate e lette come `pstep_w` e `pint_w`, con un avviso: verificare che non contengano il massimo del software. Una colonna precedente insieme alla nuova è un errore.

Intestazioni inglesi dei test aerobici: `test_id, athlete_id, date, protocol_id, duration_s, pstep_w, pstep_source, pint_w, partial_step_s, report_peak_w, report_peak_alt_w, work_kj, protocol_check, weight_kg, weight_source, threshold_w, threshold_coefficient, threshold_source, lactate_2mmol_w, lactate_4mmol_w, hr_max_test_bpm, hr_max_reference_bpm, fthr_bpm, fthr_pct_hrmax, work_per_beat_j, work_per_beat_max_j, cadence_mean_rpm, cadence_max_rpm, gear_development_m, crank_length_m, hr_signal_interrupted, report_readable, partial_trace, notes`. Le corrispondenze degli altri tracciati sono in `backend/cycling_test/csv_headers.py` e nei modelli scaricabili.

**Protocolli (nuovo tracciato):**

```csv
protocollo_id,tipo,ergometro,partenza_w,incremento_w,gradino_s,descrizione,note
```

Un protocollo per riga, con il codice usato nei test; `tipo` è `aerobico` o `anaerobico`. Per una rampa `incremento_w` e `gradino_s` vanno indicati insieme, `partenza_w` solo se nota (vuota per una partenza individuale): la rampa è registrata come dichiarata, aperta, senza inventare una fine o generare step. I codici aerobici creano o aggiornano il protocollo d'archivio a cui sono collegati i test storici; importare i protocolli prima o dopo i test è indifferente. I codici anaerobici aggiornano solo descrizione, ergometro e note di un protocollo storico già creato dall'import dei test; gli altri si definiscono nella sezione Protocolli.

### Riferimenti dell'atleta — 28 novembre 2026 (FC-OSS-01)

```csv
riferimento_id,atleta_id,data,tipo,valore,metodo,stato,contesto,segnale_attendibile,note
```

Intestazioni inglesi: `reference_id,athlete_id,date,type,value,method,status,context,signal_reliable,notes`. Una riga per valore datato fuori dai test, per esempio la FC massima di una gara o la FTHR di un test di 30 minuti; i valori si aggiungono ai **Riferimenti dell'atleta** del profilo, con fonte CSV.

- `tipo`: `fc_max`, `fthr`, `fc_soglia1`, `fc_soglia2` (bpm, 40–250) oppure `soglia`, `p1`, `p2`, `cp`, `ftp` (W). Sono accettati anche i nomi interni (`hr_max_bpm`, `threshold_w`, …).
- `metodo` facoltativo: `osservata` per `fc_max`, altrimenti `dichiarato`; ammessi anche `lattato`, `ventilatorio`, `test_30min`, `verifica_campo`, `cp_strada`. Le **stime non si importano** (`stima_pint`, `stima_pstep`, `stima_fcmax` rifiutate): si calcolano nel profilo con i loro input. Un valore provvisorio ricevuto da altri si importa come `dichiarato` con `stato` `provvisorio`.
- `stato`: `misurato` (predefinito) o `provvisorio`; `contesto`: `laboratorio`, `test_interno`, `gara`, `allenamento`, `altro`.
- `segnale_attendibile` (`si`/`no`, solo per la FC): una FC con `no` resta registrata ma non diventa la FC massima di riferimento.
- Date nel formato AAAA-MM-GG, non future; atleta già presente e attivo.
- Con `riferimento_id` la riga è riconosciuta nei caricamenti successivi e, in **Correggi lo storico**, aggiorna lo stesso riferimento (differenze per colonna, nuova revisione dell'atleta). Senza ID una riga identica per tipo, data, valore e metodo viene saltata e non può essere corretta da CSV: modificarla dal profilo. I riferimenti eliminati dal profilo non vengono ripristinati dall'import.

## Correggere uno storico già importato — 27 novembre 2026 (STORICO-CORR-01)

Per applicare un CSV corretto (per esempio una nuova versione di athletes-test) scegliere in **Operazione** l'opzione **Correggi lo storico: aggiorna i record esistenti**. È disponibile per anagrafiche, test aerobici, test anaerobici, protocolli e riferimenti dell'atleta (solo righe con `riferimento_id`); l'antropometria usa già l'integrazione incrementale descritta sotto. Ordine consigliato: anagrafiche, protocolli, test aerobici, test anaerobici, poi l'antropometria in modalità normale.

- I record si riconoscono dall'ID esterno: `atleta_id`, `protocollo_id`, `test_id`. Le righe senza record corrispondente vengono create come in un import normale.
- L'anteprima elenca, per ogni record, solo le colonne che cambiano, con **Valore attuale** e **Valore nel CSV**. Le colonne assenti dal file non vengono toccate; una cella vuota in una colonna presente svuota il valore (compare come «—»). I record assenti dal file non vengono mai eliminati; i record già uguali risultano «invariati».
- Alla conferma ogni record cambiato riceve **una nuova revisione** con il motivo indicato (predefinito «Correzione da CSV aggiornato») e l'impronta del lotto; il file originale resta nello storico delle importazioni. Revisioni precedenti, firme, file e report salvati restano consultabili. Il salvataggio è atomico e legato all'anteprima: se i dati cambiano nel frattempo viene richiesta una nuova anteprima.
- Bloccano la riga: un test eliminato (ripristinarlo prima), un atleta diverso da quello del test esistente (correggere l'attribuzione dal profilo), un test con tracciato (si corregge dal dettaglio del test).
- Le zone di allenamento **adottate da un test** nel profilo sono uno snapshot e non cambiano: l'anteprima elenca gli atleti interessati, così da riadottarle se opportuno. Le zone in modalità «Ultime zone disponibili» seguono automaticamente la nuova revisione.
- Il protocollo d'archivio aggiornato riceve una nuova revisione con i parametri della rampa; i test restano collegati allo stesso protocollo.

Prima di applicarla ai dati reali conviene provare la correzione su una copia dell'archivio o su un archivio QA nuovo.

## Integrazione incrementale antropometrica — 8 novembre 2026

Reimportare il CSV può completare una rilevazione esistente, senza duplicarla. Esempio: una riga già acquisita con statura 168 cm riceve peso 56 kg e altezza perineale 80 cm; dopo conferma il profilo conserva una sola rilevazione, con rapporto 47,62%. È possibile indicare solo i campi da aggiungere, lasciando vuoti gli altri.

- La ricerca usa atleta e data. È aggiornata solo una rilevazione attiva compatibile e univoca: i valori già presenti devono coincidere con quelli compilati nel CSV. Se i valori compilati sono già acquisiti, la riga viene saltata anche in presenza di più rilevazioni compatibili. Per aggiungere misure mancanti, fonte e origine possono distinguere i candidati (corrispondenza completa, altrimenti fonte poi origine quando discriminanti); solo se la destinazione resta ambigua l’import segnala errore. Nessuna rilevazione nella data ⇒ nuova registrazione.
- Si completano solo peso, statura e altezza perineale mancanti. Un valore diverso da quello già registrato è una discordanza: correggere dal profilo. Non vengono fusi i duplicati storici già esistenti né ripristinati record eliminati.
- Fonte e origine esistenti sono preservate; se nel CSV sono diverse compare un avviso non bloccante con riga, atleta, data, valore conservato e valore CSV. Non occorre modificarle per procedere con l’importazione. Per una nuova rilevazione la fonte vuota resta dichiarato. Campi avanzati, qualità e note non sono sostituiti dai default CSV.
- Le righe complementari nel medesimo lotto confluiscono in un solo record; reimport identici o sottoinsiemi già acquisiti vengono saltati. I campi vuoti non cancellano valori.

L’anteprima mostra **Operazione** (Nuova rilevazione / Integra rilevazione), **Campi da integrare** e risultato complessivo. La conferma atomica conserva ID, nuova revisione, motivo e CSV originale del lotto; anche un solo errore blocca il salvataggio dell’intero lotto. Se i dati cambiano dopo l’anteprima viene richiesta una nuova anteprima. I client precedenti che non trasmettono il piano di conferma possono ancora creare record, ma non effettuare integrazioni senza un’anteprima aggiornata.

## Altezza perineale — standard dell’8 novembre 2026

```csv
atleta_id,data,peso_kg,statura_cm,altezza_perineale_cm,peso_fonte,origine
```

`altezza_perineale_cm` indica il cavallo in cm ed è facoltativa. Sono accettati anche i vecchi file senza la colonna. Ogni riga deve contenere almeno peso, statura o altezza perineale; valori mancanti restano vuoti. La misura perineale deve essere positiva, finita, ≤180 cm e inferiore alla statura se presente. Nel profilo il rapporto è `100 × altezza_perineale_cm / statura_cm`, disponibile solo se entrambi appartengono alla stessa rilevazione. Non vengono abbinate righe distinte, neppure della stessa data.

La rilevazione può essere corretta nell’editor, conservando revisioni e provenienza. Per l’integrazione tramite reimport vale la procedura incrementale seguente. Non confondere questa misura con gli arti inferiori o con statura meno statura seduta.

Aprire **Importa CSV** nella testata di **Atleti**, **Società e gruppi** o **Test e analisi**; per le rilevazioni usare lo stesso comando nel riquadro **Antropometria** del profilo. Ogni finestra propone solo i tracciati pertinenti (nei test, aerobico/anaerobico). Tutti i tracciati restano disponibili in **Archivio e scambio → Importa**. Premere **Scarica modello CSV vuoto**. Ogni modello contiene soltanto la riga delle intestazioni; non contiene persone o misure dimostrative. Compilare e salvare in CSV UTF-8, poi scegliere il file dalla stessa sezione. Importare prima le anagrafiche: le associazioni usano gli ID, non i nomi.

| Tipo | Campi sempre obbligatori | Contenuto |
|---|---|---|
| Anagrafiche atleti | atleta_id, cognome, nome | Nascita, conferma, fonte, sesso, stato e note facoltativi |
| Antropometria | atleta_id, data | Almeno peso_kg o statura_cm; peso_fonte e origine conservati |
| Test aerobici | test_id, atleta_id, data, protocollo_id | Risultati dichiarati (pstep_w = MAP), dati mancanti vuoti |
| Appartenenze storiche e future | atleta_id, nome, cognome, data_inizio, gruppo | Fine, sottogruppo/stagione, anno categoria e note facoltativi |
| Test anaerobici | test_id, atleta_id, data, protocollo_id | tipo_test e durata_s richiesti per codici diversi dallo storico ANA-15-070 |
| Protocolli | protocollo_id, tipo | Ergometro, rampa (partenza, incremento, gradino), descrizione e note |

Date nel formato `AAAA-MM-GG`. Sono accettati CSV con virgola o punto e virgola; un numero con virgola decimale deve essere correttamente racchiuso fra virgolette quando il separatore è la virgola. Il modello scaricato usa virgole e UTF-8 con BOM. Lasciare vuoti i risultati non rilevati: zero significa zero. Tutte le colonne opzionali sono elencate e presenti nel modello.

## Test anaerobici

Compilare `tipo_test` con `sprint`, `wingate15` o `wingate30`, e `durata_s` rispettivamente fra 3 e 10, 15 o 30 secondi. Dichiarare codice protocollo, dispositivo, partenza, posizione, coppia e finestre quando disponibili; usare codici diversi quando cambiano le condizioni. I risultati importati sono riepiloghi dichiarati e conservano il file originale; non viene ricostruito un tracciato o ricalcolato un test dai soli risultati.

Il codice storico `ANA-15-070` resta associato a 15 s e 0,70 N·m/kg anche nei CSV privi di tipo e durata. Se tali colonne vengono compilate, devono essere coerenti; un altro tipo o carico richiede un codice distinto. Non estendere quelle condizioni agli altri protocolli.

## Test a prove — 19 dicembre 2026 (IMPORT-PROVE-01)

Per i test fatti di prove di durata fissa (2 × 8, 20 o 30 minuti, 3-5-7 e altri). Prima si crea il protocollo in **Protocolli → Aerobico a prove**, con lo stesso codice usato nei file; poi in **Importa → Test a prove (FTP, FTHR)** si scelgono i due file. L'anteprima parte quando ci sono entrambi.

File dei test, una riga per test:

```csv
test_id,atleta_id,data,protocollo_id,protocollo_versione,peso_kg,peso_fonte,soglia_w,coeff_soglia,soglia_origine,fc_max_riferimento_bpm,fc_max_riferimento_fonte,fthr_bpm,fthr_pct_fcmax,note
```

File delle prove, una riga per prova:

```csv
test_id,prova_n,durata_s,finestra_analisi_s,media_w,fc_media_bpm,fc_max_test_bpm,cadenza_media_rpm,cadenza_max_rpm,segnale_fc_interrotto,note
```

Obbligatorie: `test_id`, `atleta_id`, `data`, `protocollo_id` nel primo file; `test_id`, `prova_n`, `durata_s` nel secondo. I file `test_ftp.csv` e `test_ftp_prove.csv` di athletes-test v2.6 si caricano senza modifiche.

- **Protocollo:** numero e durata delle prove devono coincidere con una versione attiva. Fra versioni successive vale l'ultima; `protocollo_versione` ne indica una precisa.
- **FTP e soglia** sono calcolate dal protocollo. Se `soglia_w` o `coeff_soglia` differiscono compare un avviso e vale il calcolo; il valore del file è conservato. `soglia_w` si riferisce alla FTP quando il protocollo la calcola, altrimenti alla soglia: le due non vengono mai scambiate.
- **FTHR:** `fthr_bpm` resta quella del file, con `fthr_pct_fcmax`, FC massima di riferimento e fonte riportate nel test. Una diversa FTHR calcolata dal protocollo viene segnalata.
- **FC massima di riferimento:** come nei test aerobici, entra fra i valori disponibili per il profilo dell'atleta con la data del test.
- **`finestra_analisi_s`:** parte finale della prova a cui si riferiscono le medie, per esempio 1200 per gli ultimi 20 minuti di una prova di 30. Deve coincidere con il protocollo; se manca, l'anteprima ricorda quale finestra è stata assunta.
- **`peso_fonte`:** oltre ai valori abituali è accettato `da_confermare`, registrato come «dichiarato» con avviso.
- **Correggi lo storico:** confronta con il contenuto attuale del test, comprese le correzioni fatte dall'editor; le colonne assenti non cambiano. I test con tracciato si correggono dal dettaglio.

Non caricare questi file come «Test aerobici»: vengono rifiutati. Un test FTP importato così in precedenza va eliminato dal suo dettaglio prima di importarlo qui. L'export dello storico produce `test_prove.csv` e `test_prove_dettaglio.csv` con le stesse colonne.

Nel tracciato dei protocolli le righe di tipo `ftp` o `prove` vengono saltate con un avviso: fasi e calcoli si definiscono solo in Protocolli.

## Testi protetti dalle formule — 14 novembre 2026

Negli export CSV di Fuorigiri i testi che iniziano con `=`, `+`, `-`, `@`, tabulazione o a capo sono preceduti da un apice (`'`), così un foglio di calcolo li mostra come testo invece di eseguirli come formule. I numeri restano invariati, anche quelli negativi. L'import rimuove l'apice: esportare e reimportare restituisce gli stessi testi. Un testo che inizia per apice seguito da uno di quei caratteri va quindi scritto con un apice in più.

## Anteprima e conferma

Le anteprime mostrano colonne adatte ai dati: per i test, ID, atleta riconciliato, data, protocollo e risultati principali; per antropometria, peso, statura, fonte e origine. La vista mostra fino a 20 record e ne dichiara il numero; il lotto conserva tutte le righe. I protocolli d’archivio da creare sono elencati separatamente e non aumentano il conteggio delle righe pronte mostrato all’operatore.

Correggere tutti gli errori prima di **Conferma importazione atomica**. I duplicati riconosciuti vengono saltati. Il caricamento per anteprima non salva atleti, misure o test; il file viene conservato nello staging locale. CSV e modelli non sostituiscono un backup completo dell’archivio.

Per antropometria sono conservate le fonti misurato, arrotondato, dichiarato, derivato e stimato. Fonte vuota significa dichiarato; fonte sconosciuta genera errore. La classificazione originale degli import già effettuati non viene riscritta automaticamente.

## Appartenenze storiche e future

Per assegnare atleti già presenti senza CSV: **Società e gruppi → Aggiungi atleti** nella stagione, oppure **Mostra gli atleti → Aggiungi atleti al gruppo** nell’elenco filtrato. Il comando resta disponibile anche per rose già popolate. Nel filtro di categoria occorre scegliere esplicitamente il gruppo/stagione; nel filtro di stagione la destinazione è già impostata. Selezionare gli atleti, verificare Dal/Al e premere **Conferma assegnazione**. Il dialogo comprende tutti gli atleti attivi della società e disabilita quelli già assegnati nel periodo; richiede Admin dati. La ricerca e il filtro dell’elenco restano conservati dopo il salvataggio.

In Archivio e scambio selezionare **Appartenenze storiche e future**. Sono disponibili **Scarica modello CSV vuoto** e **Scarica CSV di esempio**. Copie nei sorgenti: [modello](../examples/import-appartenenze/appartenenze-modello.csv) e [esempio sintetico](../examples/import-appartenenze/appartenenze-esempio.csv).

| Colonna | Significato |
|---|---|
| atleta_id | Obbligatorio: ID esterno gia usato per importare l'anagrafica; accettato anche l'ID interno esatto |
| nome, cognome | Obbligatori e corrispondenti all'ID; mai riconciliazione per solo nome |
| data_inizio | Obbligatoria, AAAA-MM-GG |
| data_fine | Facoltativa, AAAA-MM-GG; vuota significa appartenenza in corso |
| gruppo | Obbligatorio: nome della categoria, per esempio Allievi |
| sottogruppo | Stagione, per esempio 2024; vuoto per appartenenza diretta a categoria senza stagione incorporata |
| anno_categoria | Facoltativo: 1, 2, ecc.; non e l'anno della stagione |
| note | Facoltative, conservate sull'appartenenza |

Una riga per appartenenza: lo stesso atleta puo figurare in stagioni/categorie diverse, per anni passati o futuri. L'esempio usa persone e ID sintetici: sostituirli con quelli della propria anagrafica. Sono ammesse anagrafiche archiviate per caricare lo storico; quelle eliminate devono essere ripristinate. ID sconosciuti o di un'altra societa, nomi discordanti, date invertite e categorie/stagioni ambigue sono errori.

Le categorie e stagioni mancanti vengono proposte in anteprima, senza scritture prima della conferma; dopo la conferma sono salvate insieme alle appartenenze in un unico lotto atomico. Gli ID delle anagrafiche non vengono cambiati e nessun atleta viene creato, spostato di societa o eliminato. La stagione gia salvata sulla categoria viene riutilizzata quando coincide con sottogruppo; se il padre ha una stagione preesistente, compilare sottogruppo esplicitamente.

I duplicati con stesso atleta, gruppo, periodo e anno_categoria vengono saltati anche al reimport. Sovrapposizioni inclusive nello stesso gruppo con periodi o anni di categoria diversi sono errori da riconciliare: non riscrivere automaticamente i dati esistenti. Gruppi diversi possono avere periodi sovrapposti. Gruppi/stagioni eliminati non vengono ricreati o ripristinati implicitamente. Una data finale vuota puo sovrapporsi a periodi successivi: controllarla con attenzione. Le date non sono dedotte dal nome della stagione e cambiare la stagione non riscrive le date gia registrate.

Annullamento lotto: conserva gli originali e marca eliminati i soli record del lotto; bloccato se sono stati modificati o se altri record dipendono dai gruppi/atleti creati nel lotto. Test e report preesistenti non vengono riscritti dall'import.

## Organizzazione della suite — 1 novembre 2026

Comandi contestuali prima di elenchi/risultati, creazione come azione primaria e import come secondaria; modello/scelta file prima delle istruzioni estese espandibili. Le appartenenze collettive si gestiscono in Società e gruppi e quelle individuali dal profilo. A Ruota adotta lo stesso schema di disposizione per i suoi import anagrafici/appartenenze; Ammiraglia conserva gli import KSport di Persone/Eventi. Tracciati e responsabilità rimangono distinti. Le scorciatoie Fuorigiri riusano `ImportPanel`, API e conferma atomica esistenti; non sono parser nuovi o un filtro di sicurezza diverso. [Esiti](VERIFICA.md).
