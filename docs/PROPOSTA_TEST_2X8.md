# Proposta: test aerobici a prove, primo caso il 2 × 8 minuti (TEST-PROVE-01, da TEST-2X8-01)

14 dicembre 2026. **Fase 1 implementata nei sorgenti il 14 dicembre 2026** (motore `efforts-1`, editor del protocollo, inserimento manuale e da FIT, calcolo e zone). Guida d'uso in [Protocolli](PROTOCOLLI_E_CAMPI_CUSTOM.md#test-aerobici-a-prove-test-prove-01); prove e limiti in [VERIFICA](VERIFICA.md). Il 15 dicembre 2026 aggiunte FTHR dalla FC massima e scelta delle zone per canale (decisioni 5 e 9). Lo stesso giorno verificati backup, sync e client 0.10/0.11 alpha: aggiornare tutti i dispositivi prima di creare protocolli a prove. Restano aperti: tempo in zona per prova, report del test sul dispositivo Android, schermate della galleria e le decisioni 3, 4, 6 e 8 qui sotto, che riguardano la configurazione del protocollo della società e non il codice.

## Problema

La società usa un test con due prove massimali di 8 minuti su rullo: per ogni prova si annotano potenza media e FC media, poi si ricavano FTP, W/kg e sei zone di potenza e FC. Esistono anche i file FIT delle sessioni.

Oggi Fuorigiri conosce tre famiglie con calcoli propri: incrementale, anaerobici (sprint e Wingate) e custom, che conserva valori e tracciato ma non calcola nulla. Un test a prove di durata fissa non è un incrementale: l'analisi dell'incrementale cerca gradini crescenti e la MAP, che qui non esistono.

Lo stesso schema vale per altri test da campo in uso o previsti dalla guida della società: test di 20 o 30 minuti per FTP o FTHR, verifica sul campo della soglia, in futuro prove per la potenza critica. Conviene quindi una **famiglia generale «test aerobico a prove»**, con il 2 × 8 come primo protocollo.

## Cosa si può fare già oggi

- **Senza FIT:** protocollo incrementale manuale senza step, campi facoltativi per le due prove, schemi di zone a 6 fasce, «Test con dati manuali». FTP e FTHR calcolate fuori dall'app.
- **Con FIT:** solo un protocollo custom, che conserva il tracciato come osservazione ma non calcola medie, riferimenti né zone.

## Cosa esiste già nel codice e si riusa

- Decodifica FIT, conservazione dell'originale e del tracciato normalizzato, scelta della sessione (`traces`).
- Medie su una finestra con copertura e lacune oltre 5 s escluse (`analysis.window`).
- Zone con tempo in zona su un tracciato (`zones.calculate`), schemi versionati e riferimenti `ftp_w`, `fthr_bpm`, `threshold_w`.
- FC massima mantenuta per almeno 5 s, senza picchi isolati (`athlete_references.sustained_max`).
- Campi facoltativi tipizzati, revisioni, eliminazione recuperabile, report del test.

Manca la definizione del protocollo a prove, il posizionamento delle finestre sul tracciato e il calcolo dichiarato dei riferimenti.

## Protocollo: definito in Fuorigiri

Decisione dell'utente: categoria generale, protocollo definito come si definiscono già gli step, calcolo della FTP automatico, e **metodo descritto direttamente in Fuorigiri quando si crea il protocollo**. Il codice contiene quindi un solo motore generico (`efforts/1`) e nessun metodo specifico: il 2 × 8 della società, la variante CTS o un test di 30 minuti sono configurazioni create dall'utente.

Nell'editor «Crea protocollo», accanto al tipo incrementale, si sceglie **Test aerobico a prove**. Lo stesso editor ha tre parti.

### 1. Fasi, come gli step di oggi

La tabella attuale (durata, W iniziali, W finali, fase, «Aggiungi fase») con una fase in più, **Prova**:

| Fase | Durata | W | Uso |
|---|---|---|---|
| Riscaldamento | 10:00 | 120 | solo descrizione ed export ERG |
| Prova 1 | 8:00 | vuoto = massimale | finestra analizzata |
| Recupero | 10:00 | 100 | escluso dal calcolo |
| Prova 2 | 8:00 | vuoto = massimale | finestra analizzata |
| Defaticamento | 10:00 | 100 | escluso |

- Le prove sono numerate da sole, nell'ordine.
- I watt di una prova sono facoltativi: vuoti per una prova massimale, compilati per una prova a potenza assegnata.
- Per ogni prova si può restringere la **finestra di analisi**, per esempio «ultimi 20:00» di una prova di 30 minuti. Per default è l'intera prova.
- Senza fasi resta possibile una scheda d'archivio, come oggi.

### 2. Calcolo dei riferimenti

Una riga per ogni valore da calcolare, composta da scelte guidate e non da formule libere (i campi facoltativi non eseguono formule, e così resta):

| Campo | Scelte |
|---|---|
| Risultato | FTP, soglia, FTHR (i riferimenti già usati dalle zone) |
| Grandezza | potenza media; per la FTHR FC media o FC massima delle prove |
| Prove | caselle Prova 1, Prova 2, … |
| Come combinarle | media, valore più alto, una sola prova |
| Coefficiente | numero, per esempio 0,90 |
| Arrotondamento | all'intero, ai 5 inferiori, nessuno |

Sotto le righe:

- una **frase generata** che descrive il metodo, per esempio «FTP = 0,90 × media della potenza media delle prove 1 e 2, arrotondata all'intero», salvata con il protocollo e mostrata nel test e nei report;
- un **esempio calcolato** con valori di prova modificabili, per controllare la regola prima di salvarla;
- un campo **fonte del metodo** (per esempio «foglio della società» o un riferimento bibliografico), facoltativo ma mostrato accanto ai risultati.

Una FTP richiede la potenza, una FTHR la FC media o la FC massima delle prove (dal 15 dicembre 2026): le combinazioni incoerenti vengono rifiutate. Con il tracciato la FC massima è la più alta mantenuta per 5 s nella prova e richiede la stessa copertura FC del 95 %. Il W/kg si calcola sempre dalla FTP e dalla massa del giorno.

### 3. Zone

Per ogni canale (FC e watt) si sceglie **schema della società** o **zone del protocollo**; le zone del protocollo partono dagli schemi della società e si modificano con l'editor delle zone già esistente. Valgono solo per i test di quel protocollo: non cambiano lo schema della società né le zone del profilo atleta (dal 15 dicembre 2026; prima la scelta era unica per entrambi i canali).

### Versioni

Fasi, calcolo e zone vengono copiati nel test al salvataggio. Cambiarli richiede una **nuova versione del protocollo**, con motivo, come per gli incrementali; i test salvati non si ricalcolano e i confronti non uniscono versioni con calcoli diversi.

## Inserimento del test

### Con FIT

1. Caricamento del file e scelta della sessione, come per l'incrementale.
2. La **durata** di ogni finestra viene sempre dal protocollo, mai dai lap del file. Fuorigiri **propone** solo l'inizio di ogni prova, nell'ordine e senza sovrapposizioni:
   - un inizio di lap, se la finestra che ne parte è entro pochi watt dalla migliore della stessa durata;
   - altrimenti l'inizio della finestra con la potenza media più alta.
3. L'operatore **vede le finestre sul grafico e le conferma o le sposta**; può anche indicare l'inizio della prima prova e lasciare che le altre seguano le durate del protocollo. Nessuna finestra viene accettata in silenzio.
4. Per ogni prova: potenza media, FC media, FC massima mantenuta 5 s, cadenza media, durata valida e copertura di potenza e FC, separate.
5. Una prova con copertura sotto il 95 % su un canale non entra nel calcolo di quel canale e lo segnala. Pause escluse, lacune mai riempite.
6. Anteprima di riferimenti e zone, con il tempo in zona sull'intera sessione e per prova, poi salvataggio.

### Senza FIT

Stessi risultati per prova inseriti a mano (potenza media e FC media; FC massima facoltativa), con fonte «manuale». Stesso metodo e stessa anteprima, senza tempi in zona.

### Per entrambi

- Massa corporea con la sua fonte, strumento di misura della potenza (per esempio il modello del rullo) e condizioni.
- Se manca una grandezza necessaria, quel riferimento non si calcola e le zone del canale non compaiono.
- Avviso non bloccante se le due potenze differiscono più del 5 % (soglia da confermare).
- La FC media non diventa mai FC massima. Solo la FC massima mantenuta da FIT o inserita esplicitamente alimenta la FC massima di riferimento.
- Nessuna MAP: il campo resta vuoto.

### Prova su un FIT reale, 14 dicembre 2026

File di una sessione 2 × 8 di un atleta della società, esportato da Intervals.icu, analizzato in locale con il decodificatore attuale e **non incluso nella repository**.

- Il file si decodifica senza errori: 1 Hz, nessuna lacuna nelle prove, sette lap.
- **I lap non coincidono con le prove.** La prima prova è divisa in quattro lap (14, 62, 79 e 340 s); la seconda ha un lap di 317 s e il resto finisce nel lap del defaticamento. Calcolare dai lap darebbe una seconda prova di 5 minuti.
- Gli inizi dei lap coincidono invece con l'inizio delle prove, e la finestra di 8 minuti con la potenza più alta parte entro 3 s da essi.
- Con le finestre di 480 s dagli inizi dei lap, le medie differiscono dal foglio compilato dalla società di 2 W sulla prima prova e meno di 1 W e 1 bpm sulla seconda: FTP 1 W più bassa. Il foglio riporta probabilmente le medie del software del rullo, su una finestra non nota.

## Esempio: il 2 × 8 della società configurato nell'editor

Non è precaricato nel codice: lo crea l'utente. Regola ricostruita dai fogli in uso:

| Risultato | Grandezza | Prove | Come | Coefficiente | Arrotondamento |
|---|---|---|---|---|---|
| FTP | potenza media | 1 e 2 | media | 0,90 | all'intero (0,5 per eccesso) |
| FTHR | FC media | 1 e 2 | media | 1,00 | nessuno |

Zone del protocollo, con limiti superiori inclusi delle zone 1–5 e zona 6 aperta:

| Canale | Riferimento | Z1–Z5 (%) |
|---|---|---|
| Potenza | FTP | 55 · 75 · 90 · 105 · 120 |
| FC | FTHR | 85 · 89 · 94 · 99 · 106 |

Le fasce sono continue: i salti di 1–2 bpm o W presenti in alcuni fogli non vengono riprodotti.

## Stato delle fonti

Il metodo della società **non coincide** con il [CTS Field Test](https://trainright.com/cts-field-test-instructions-training-intensity-calculations), il 2 × 8 più noto (pagina letta il 14 dicembre 2026):

| Aspetto | CTS | Fogli in uso |
|---|---|---|
| Aggregazione | prova migliore | media delle due |
| Potenza di soglia | × 0,90 | × 0,90 |
| FC di soglia | × 0,93 | × 1,00 |
| Recupero | 10 minuti | non indicato |
| Zone FC | 5 fasce (0–68, 69–83, 84–94, 95–105, ≥ 106 %) | 6 fasce |

Con il metodo configurabile anche la variante CTS è solo un'altra versione di protocollo.

CTS è materiale di chi propone il test, non una validazione indipendente. Una ricerca preliminare, letta solo come riassunti, indica prove limitate e campioni piccoli per le stime da 8 minuti, e non ha trovato studi sulla variante «90 % della media di due prove». Prima di dichiarare il metodo validato vanno letti i lavori originali, a partire da [PubMed 28368958](https://pubmed.ncbi.nlm.nih.gov/28368958/). Non è verificata la validità nei giovani.

L'app presenterà quindi i valori come **stime provvisorie secondo il metodo del protocollo**, mai come misure.

## Dati e compatibilità

- Nessun nuovo tipo di record: un protocollo e un test con `test_type` nuovo (per esempio `aerobic_efforts`), perché la sync dei client 0.10 rifiuta i tipi di record sconosciuti.
- Tracciato e originale conservati come negli altri test; finestre confermate, risultati per prova, metodo e versione del motore nell'analisi.
- `ftp_w`, `threshold_w` e `fthr_bpm` nei campi già usati dalle zone; schemi del protocollo in `settings.zone_schemes`. Il profilo può adottare le zone dal test senza cambiare lo schema predefinito della società.
- Stato «provvisorio» e metodo leggibili nel riferimento: oggi i valori presi da un test risultano «dichiarati», salvo le soglie stimate.
- Storici, confronti e report non uniscono riferimenti di protocolli, versioni o metodi diversi, né FTP dichiarate con FTP stimate.
- Le rotte dell'incrementale e dei test manuali rifiutano il nuovo tipo, e viceversa.
- **Da verificare prima del rilascio:** un client precedente tratta un `test_type` sconosciuto come aerobico generico. Vanno provati lettura, report, revisione e sync da 0.10 e 0.11, per evitare che una modifica fatta là perda le prove o le finestre.

## Fasi

1. Protocollo a prove, inserimento manuale e da FIT con finestre proposte e confermate, calcolo, zone e tempo in zona, riepilogo e report del test, traduzioni IT/EN, Android.
2. Importazione CSV di più atleti insieme, con anteprima.
3. Altri metodi che richiedono un modello, per esempio la potenza critica da più prove: proposta separata con fonti proprie.

## Criteri di accettazione (fase 1)

Vettori sintetici, calcolati a mano, con un protocollo configurato come nell'esempio del 2 × 8:

| Ingressi | Attesi |
|---|---|
| manuale: P 250/240 W, FC 172/176 | media 245 W, FTP 221 W (da 220,5), FTHR 174 |
| manuale: P 260/250 W, FC 180/178, 65,0 kg | FTP 230 W, FTHR 179, 3,54 W/kg |
| stesso caso, limiti potenza Z1–Z5 | 126,5 · 172,5 · 207,0 · 241,5 · 276,0 W |
| stesso caso, limiti FC Z1–Z5 | 152,15 · 159,31 · 168,26 · 177,21 · 189,74 bpm |
| manuale: seconda potenza mancante | nessuna FTP né zone di potenza; FTHR calcolata |
| FIT sintetico a 1 Hz: 250 W per 480 s, recupero, 240 W per 480 s | finestre proposte sulle due prove, medie 250 e 240 W, FTP 221 W |
| stesso FIT, 30 s senza potenza nella prova 2 | copertura 93,75 %: prova 2 esclusa dalla potenza, nessuna FTP, avviso |
| protocollo con calcolo «valore più alto», P 250/240 W | FTP 225 W; versione diversa dalla precedente e non unita nei confronti |
| editor: riga FTP con grandezza FC media | rifiutata con messaggio |
| editor: righe dell'esempio 2 × 8 | frase «FTP = 0,90 × media della potenza media delle prove 1 e 2, arrotondata all'intero» ed esempio calcolato |
| stesso FIT, finestra spostata dall'operatore di 60 s | medie ricalcolate sulla nuova finestra, posizione salvata |
| FIT sintetico con la prima prova divisa in più lap e la seconda chiusa da un lap a metà | finestre di 480 s dagli inizi dei lap delle prove; nessuna prova accorciata dai lap |

Inoltre: revisioni e permessi come gli altri test, nessun ricalcolo dei test salvati, backup e ripristino, prova dalla GUI desktop e Android, schermate della galleria.

## Decisioni richieste

1. ~~**Famiglia generale**~~ — *decisa il 14 dicembre 2026:* famiglia generale dei test aerobici a prove, con il 2 × 8 come primo protocollo.
2. ~~**Metodo**~~ — *deciso il 14 dicembre 2026:* fasi e calcolo si definiscono in Fuorigiri nell'editor del protocollo; nessun metodo specifico nel codice. Metodo, recupero e riscaldamento del 2 × 8 li sceglie la società creando il protocollo.
3. **Valori dell'esempio calcolato** nell'editor: quelli del 2 × 8 della società (proposta) oppure valori neutri.
4. **Chi fa il test:** per Esordienti e Allievi la guida della società prevede altre stime di soglia. Decidere se il 2 × 8 è riservato ad altre categorie o affiancato, e quale valore prevale nelle zone automatiche (oggi vale il più recente).
5. ~~**Zone**~~ — *decisa il 15 dicembre 2026:* zone scelte nel protocollo canale per canale; per il 2 × 8 la società userà quelle del protocollo, valide solo per questi test.
9. ~~**Coefficiente e FTHR**~~ — *decisi il 15 dicembre 2026:* coefficiente definito nel protocollo per ogni calcolo (per il 2 × 8 sarà 0,9); FTHR facoltativa, calcolabile anche dalla FC massima delle prove.
6. **Copertura minima** per prova: 95 % come nell'incrementale (proposta).
7. ~~**Medie di riferimento**~~ — *decisa il 14 dicembre 2026:* medie calcolate da Fuorigiri sulle finestre confermate, anche se differiscono di pochi watt dal software del rullo.
8. **Altri test** da descrivere subito come protocolli della famiglia (per esempio il test di 30 minuti per la FTHR), con il metodo della guida.
