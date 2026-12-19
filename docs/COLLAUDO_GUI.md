# Collaudo manuale dell'interfaccia

Prove da fare a mano nell'app, ordinate per sezione. Servono quando cambia l'interfaccia: compilazione e test automatici non dimostrano che le schermate funzionino davvero. Per preparare l'ambiente e avviare l'app vedi la [guida per chi sviluppa](TESTARE_IL_PROGETTO.md).

## Prima di iniziare

- Usa sempre un **archivio dimostrativo in una cartella nuova**, creato con `scripts/demo_suite.py` ([come si crea](TESTARE_IL_PROGETTO.md#dati-di-prova)). Mai dati veri.
- Il corpus contiene due società inventate, **Velodromo Aurora - SIMULAZIONE** e **Pedale del Lago - SIMULAZIONE**, con atleti, test, gruppi, casi di crescita, repliche e backup. La composizione completa è in [Dati sintetici](DATI_SINTETICI.md).
- I file da importare stanno in `<cartella-demo>/fixtures`. Il file `manifest-demo.json` indica per ciascuno protocollo, fine sforzo ed esito atteso. Alcuni file sono volutamente sbagliati e devono essere rifiutati.
- Per controllare i numeri usa i valori attesi calcolati in modo indipendente: `oracoli-numerici.json` e le fixture `oracolo-*` (MAP, potenza e lavoro Wingate, media e mediana).
- Annota l'esito come indicato in [Registrare l'esito](#registrare-lesito).

## Atleti, misure e gruppi

| Prova | Passaggi | Risultato atteso |
|---|---|---|
| Marchio | Apri l'elenco atleti e scorri in fondo. | Logo della società e testo fisso «Sviluppato da Luca Bontempi per Progetto Ciclismo - Rodengo Saiano A.S.D.», senza comandi per cambiarli. |
| Ordinamento | Clicca due volte l'intestazione ATLETA; prova anche DATA e le colonne numeriche. | Indicatore crescente/decrescente e ordine coerente; i valori mancanti restano in fondo. |
| Profilo | Apri un atleta → Modifica profilo; inserisci una data di nascita coerente con l'anno. | Modifica salvata e visibile dopo la riapertura. Data e anno incoerenti vengono rifiutati. |
| Misure | Aggiungi una rilevazione datata con **Nuova rilevazione**. | Tabella e grafico peso/statura aggiornati, con unità distinte. |
| Gruppi | Crea una categoria e una stagione figlia; assegna l'atleta con date e anno di categoria. | Un solo atleta con appartenenza storica; filtri e aggregati trovano la stagione. |
| Assegnazione multipla | Da **Società e gruppi → Aggiungi atleti** su una categoria o stagione: cerca, seleziona più atleti, conferma periodo e anno. | **Seleziona tutti** agisce sui risultati della ricerca; le scelte precedenti restano selezionate cambiando ricerca. Un atleta già nello stesso gruppo in un periodo sovrapposto non è selezionabile. Il visualizzatore vede i comandi disattivati. Se una riga non è valida, non viene salvata nessuna delle altre. |
| Archiviare ed eliminare | Archivia un atleta e controlla gli storici; poi eliminalo e ripristinalo dal filtro Eliminati. | L'archiviato resta negli storici; l'eliminato è escluso dai nuovi calcoli e si può ripristinare. |
| Eliminare una misura | **Correggi rilevazione → Elimina rilevazione**, poi **Rilevazioni eliminate → Ripristina** nel profilo. | La conferma è separata dal salvataggio della correzione. La misura sparisce da grafici, IMC e proposte, e torna identica dopo il ripristino. I test già salvati non cambiano. |

### Import CSV delle misure

Importa prima gli atleti, poi le misure. Nel CSV prova:

- peso senza statura;
- le diverse fonti (misurato, arrotondato, derivato, stimato);
- l'origine del dato;
- una fonte mancante, che vale come dichiarato.

- **Anteprima:** deve mostrare nome completo e ID dell'atleta, data, unità, fonte e origine, mai l'ID tecnico della rilevazione.
- **Dopo la conferma:** correggi una misura derivata (l'origine resta), esporta il CSV e controlla la provenienza.
- **Reimportazione:** importare lo stesso file salta i duplicati.
- **Fonte sconosciuta:** blocca l'intero lotto.

Formati in [Importazione CSV](IMPORT_CSV.md).

### Crescita e maturazione

Il corpus contiene profili «Crescita DEMO»: picco maschile, crescita femminile, dati insufficienti e adulto.

1. Nel profilo «Crescita DEMO peak» la velocità di crescita è circa `8,96 cm/anno` al `01/01/2024`. Seleziona l'analisi conservata, poi una data di anteprima diversa.
2. Nel profilo «female» è circa `7,96 cm/anno` al `01/01/2024`; le stime Moore/Mirwald compaiono solo nelle date ammesse.
3. Il caso «missing» spiega perché mancano i valori. «adult» non applica i modelli per adolescenti.
4. Le misure facoltative (statura seduta, indici avanzati) non diventano obbligatorie.
5. Su una copia, conserva una nuova analisi con motivo e correggi una rilevazione con motivo. L'anteprima può cambiare, l'analisi conservata deve restare identica.

Metodi e limiti: [Crescita e maturazione](MATURAZIONE.md). Le curve sintetiche non dimostrano accuratezza biologica.

## Protocolli e test

| Prova | Passaggi | Risultato atteso |
|---|---|---|
| Protocollo | **Protocolli → Crea protocollo manuale**; aggiungi fasi costanti o rampe e pubblica. | Carico visibile; export ERG e JSON disponibili. Le modifiche passano da **Nuova versione** senza alterare la precedente. |
| Protocollo senza fasi | Crea un protocollo «solo scheda d'archivio», senza step. | Salvato con nome e versione; export ERG disattivato, JSON disponibile; nessuna durata inventata. |
| Import di un test | **Nuovo test** → atleta e protocollo `AER-RULLO-ALL` → file `examples/synthetic/SIM-ALL-01.fit`. Fine sforzo 2145 s, peso 57,5 kg. | Tracciato visibile prima del salvataggio; MAP 280 W (valore atteso del manifest). L'interpolazione è indicata a parte. |
| Test solo manuale | **Nuovo test → Inserisci solo dati manuali**: data, MAP e peso; lascia vuote potenza di soglia e FC. | Risultato dichiarato; i campi vuoti restano vuoti, non diventano zero. |
| Dati manuali | Inserisci RPE, FTHR, potenza di soglia (dichiarata come Watt Soglia o FTP), FC a riposo, durata, recupero o lattato. | Campi conservati; il lattato non diventa automaticamente una soglia. |
| Ultima misura | **Proponi ultima antropometria**; poi una data precedente a tutte le misure. | Proposta con data esplicita; nessuna misura futura usata. |
| Zone | Nell'editor aggiungi zone, controlla ordine e limiti, calcola l'anteprima. | Funziona anche con sette zone; limiti duplicati o decrescenti rifiutati; FC e potenza possono avere un numero diverso di zone. |
| Correzione | Apri un test → **Correggi test** → cambia RPE o fine sforzo, indica il motivo, ricalcola e salva. | Nuova revisione con risultati ricalcolati; i report già salvati restano scaricabili. Due salvataggi dalla stessa revisione producono un conflitto, senza sovrascrittura. |
| Bozza non salvata | In un editor cambia un dato e chiudi. | L'app chiede se continuare o scartare; il test salvato non cambia. |
| Tempi | Nell'editor scrivi `23:45` come fine dal file, poi `23:60`. | Il primo diventa `1425` secondi; il secondo è segnalato e non salvato. |
| Eliminare un test | **Correggi test → Elimina test**, poi ripristina da **Test eliminati** (profilo o Test e analisi). | Escluso da elenchi e calcoli, revisioni e file conservati; dopo il ripristino valori identici. Con una revisione vecchia si ottiene un conflitto; il visualizzatore non può eliminare. |

### Grafico del singolo test

In **Test e analisi** imposta **Dati disponibili → Con tracciato FIT/CSV** e premi **Analizza**. Le righe senza tracciato sono riepiloghi e non devono mostrare curve.

Esempio: **Velodromo Aurora → Riva Giulia → 15 marzo 2026 → AER-RULLO-ALL laboratorio**.

- In cima compaiono potenza, FC e cadenza in un unico grafico, ciascuna con la sua scala.
- I prelievi di lattato sono punti sullo stesso asse del tempo, in mmol/L.
- **Canali sovrapposti** mostra o nasconde i segnali, comprese velocità, temperatura e quota se presenti.
- Un Wingate con tracciato mostra tutti i canali disponibili, non solo la potenza.
- Un test manuale spiega perché non ci sono campioni.
- Le interruzioni lunghe spezzano la linea; un dato mancante non diventa zero.
- **Apri profilo atleta** chiude il test e apre il profilo giusto, anche per un visualizzatore.

### Lattato a livelli fissi

In **Metodo e qualità → Livelli di lattato da stimare** scegli da 1 a 20 concentrazioni (predefinite 2, 3 e 4 mmol/L).

- La tabella **Lattato: potenza e FC ai livelli richiesti** mostra punti osservati, interpolazione e motivi di indisponibilità.
- Senza peso valido niente W/kg; nessuna estrapolazione oltre i prelievi.
- Caso di controllo: 3 mmol/L a 200 W e 150 bpm, 5 mmol/L a 240 W e 160 bpm → 4 mmol/L a 220 W e 155 bpm.
- I livelli calcolati compaiono in **Storici e confronti**, nei PDF/Markdown e in `extended/lattato_livelli.csv`.

Metodo: [Metodi dell'incrementale](METODI_INCREMENTALE.md).

### VO₂

- **Misure a mano:** nell'editor, **Consumo di ossigeno misurato · VO₂**, con tempi in mm:ss o secondi.
- **Da file:** colonne `vo2_l_min` (e facoltative `vco2_l_min`, `ve_l_min`, `peto2_mmhg`, `petco2_mmhg`) nel CSV temporale, oppure un CSV separato con offset.
- **Fonte unica:** se il CSV temporale contiene già VO₂, misure manuali e file separato non sono ammessi.
- **Risultati attesi:**
  - VO₂peak è la media più alta nella finestra del preset, con copertura sufficiente: due misure isolate non bastano;
  - VO₂max non viene dedotto dal solo picco;
  - l'export contiene `extended/vo2.csv` e `extended/vo2_osservazioni.csv`.

### Sprint e Wingate

- Apri un Wingate e controlla metriche, copertura, metodo e PDF.
- Registra una prova manuale o carica uno dei FIT `SIM-ANA-*` da `examples/synthetic`, con offset 60 s.
- Sprint, Wingate 15 s e 30 s restano separati ovunque.

Metodi: [Sprint e Wingate](TEST_ANAEROBICI.md).

## Storici e confronti

1. Società Aurora: scegli MAP, Vista Stagione e Mediana. All'apertura c'è **una sola serie**, quella con più valori.
2. **Scegli le serie da confrontare:** fino a quattro; la quinta è disattivata. Deselezionandole tutte compare un invito a sceglierne una. **Mostra solo la serie principale** ripristina la scelta iniziale.
3. Protocolli, versioni, metodi e origini restano serie distinte. Affiancando categorie diverse (ALL ed ESO) compare un avviso: il confronto è descrittivo, senza media comune.
4. Cambiando metrica la selezione torna alla serie più ricca. Un filtro senza risultati mostra una spiegazione, non un grafico vuoto.
5. Media e mediana cambiano solo se lo stesso atleta ha più test sullo stesso protocollo: aggiungine uno per verificarlo.
6. **Variazioni antropometriche** e **Confronto sugli stessi atleti** non inventano coppie quando manca una stagione.
7. Nel profilo: una serie iniziale, fino a quattro selezionabili. Il W/kg calcolato con un peso stimato non deve produrre miglioramenti apparenti.

## Report ed esportazioni

- Scarica PDF e Markdown di un test, di un atleta, di un gruppo, di una stagione e della società da **Archivio e scambio → Esporta e report**.
- Nei PDF ogni pagina ha logo e attribuzione nel piè di pagina, senza sovrapposizioni. Controlla il documento aperto, non solo l'esistenza del file.
- Metrica e statistica del report coincidono con la vista da cui è esportato.
- Nei CSV, zero e «No» restano distinti dai valori mancanti; i dati estesi sono in file separati.
- Il report dell'archivio filtrato copre tutti i filtri correnti, non solo le serie del grafico.

## Archivio, backup e condivisione

### Backup e ripristino

1. Crea un backup v3. Su desktop usa anche **Salva direttamente su disco**.
2. Ripristinalo come copia indipendente in un nuovo archivio e confronta revisioni e allegati.
3. Prova i casi di errore: password errata, file di un'altra società, ZIP corrotto, destinazione occupata. Devono fallire senza sovrascrivere nulla; annullando prima della conferma non deve nascere un archivio.
4. In un vecchio archivio sintetico con due società: **Separa una società da un archivio precedente → Analizza archivio aperto**. La copia contiene una sola società e l'originale resta intatto.

Guide: [Società, backup e accessi](SOCIETA_BACKUP_E_ACCESSI.md) · [Sync v2 e backup v3](SYNC_V2_E_BACKUP.md).

### Due dispositivi, ruoli e conflitti

Il corpus contiene già una replica admin e una visualizzatore: avviale come descritto in [Più istanze](TESTARE_IL_PROGETTO.md#più-istanze-ruoli-e-conflitti). In alternativa crea due archivi nuovi e usa una cartella locale vuota come cartella di scambio.

1. Il visualizzatore consulta ed esporta; ogni tentativo di modifica è rifiutato.
2. **Conflitto:**
   - modifica lo stesso campo dello stesso atleta su due admin, senza sincronizzare;
   - sincronizza entrambi;
   - in **Sincronizzazione e collaboratori** scegli **Mantieni locale** o **Accetta ricevuto**;
   - sincronizza di nuovo: i due archivi coincidono.
3. **Ruoli:** dal fondatore usa **Rinnova / cambia ruolo**, poi sul destinatario **Applica nuovo invito**. Stesso archivio, nuovo ruolo.
4. **Revoca:** dopo la revoca e uno scambio, le nuove scritture del dispositivo revocato sono rifiutate. Le copie già ricevute restano.
5. **Due sincronizzazioni senza modifiche:** la seconda salta i pacchetti già acquisiti; **Verifica completa del canale** li rilegge.
6. **Separazione tra società:** sincronizzare una società non porta dati dell'altra. Cambiare società e ricaricare conserva la selezione.
7. **Provider cloud non configurato:** selezionandolo, il comando non è avviabile e compare la spiegazione dei prerequisiti.

Con due account cloud reali la prova va ripetuta: questa simulazione locale non la sostituisce. Procedura WebDAV in [Primo scambio WebDAV](WEBDAV_ANDROID_PRIMO_SCAMBIO.md).

## Interfaccia generale

| Prova | Risultato atteso |
|---|---|
| Passa a English e torna a Italiano. | Navigazione e moduli cambiano lingua (la pagina si ricarica: salva prima le bozze). Dati e attribuzione restano identici. |
| Scollega Internet con l'app aperta; usa Tab/Invio e lo zoom del browser. | Archivio, grafici e report funzionano; il focus è visibile. |
| Dal piè di pagina apri «Licenza, limiti e backup». | Testo GPL, avvisi delle dipendenze, assenza di garanzia e limiti del backup. |
| Glossario e campi personalizzati in ogni pagina. | Presenti e tradotti nei componenti nuovi. |

## Android

Ricompila e reinstalla l'APK dopo ogni modifica ([guida Android](ANDROID.md)): aggiornare `frontend/dist` non cambia l'app già installata. Usa una società sintetica ripristinata come **Nuova copia indipendente**. Le schermate di riferimento sono nella [galleria](screenshots/README.md).

**Menu e Info**

1. La testata è compatta, con il menu a sinistra.
2. Il menu contiene società, **Gestisci società**, sezioni, Info e lingua. Indietro chiude il menu senza chiudere l'app.
3. Info, anche senza società, mostra versione, logo, attribuzione e licenza. Le altre pagine non hanno il piè di pagina.
4. Su desktop barra laterale e piè di pagina restano invariati.

**Elenchi, moduli e Indietro**

1. Atleti: filtri richiudibili, al massimo 20 schede per pagina.
2. In Test e analisi vai alla seconda pagina di un filtro, apri un test, poi il profilo. Indietro riporta allo stesso elenco e alla stessa pagina.
3. Apri **Aggiungi atleta**, modifica un campo e premi Indietro: l'app chiede **Continua a modificare** o **Scarta e chiudi**.
4. Nei moduli il pulsante Salva resta raggiungibile e i tempi accettano mm:ss o secondi.
5. Chiudi del tutto l'app (`adb shell am force-stop org.fuorigiri.performancelab`) e riaprila: si riapre la stessa società. Se la società ricordata non esiste più, l'app chiede di sceglierne una e non ne apre un'altra.

**Grafici**

1. In un test con tracciato, **Scorri pagina** è attivo all'apertura e il trascinamento scorre la pagina senza zoom involontario. I comandi stanno sotto il grafico.
2. **Esplora** e **Zoom** funzionano; Indietro torna prima a Scorri pagina, poi chiude.
3. **Valori e riepilogo del grafico** mostra una tabella paginata (30 righe per pagina), con zero e assenze distinti.
4. **Vista ampia:**
   - passa in orizzontale senza ricaricare il test, a schermo intero, con la sola X e **Comandi grafico**;
   - Indietro esce prima dal modo Esplora o Zoom, poi dal pannello, poi dalla vista;
   - all'uscita tornano le barre di sistema e l'orientamento precedente.
5. Nell'elenco senza grafici la libreria Plotly non viene caricata.

Restano da provare su un telefono reale: TalkBack, tastiera, gesti, contrasto, testo ingrandito e tablet. L'emulatore non li certifica.

## Registrare l'esito

Annota:

- versione dell'app e commit;
- sistema operativo, versioni di Python e Node;
- cartella dell'archivio di prova;
- prove eseguite e risultato.

Per un'anomalia scrivi i passaggi minimi, il risultato atteso e quello ottenuto, il messaggio d'errore. Usa solo schermate con dati sintetici. Le prove ufficiali si registrano in [VERIFICA.md](VERIFICA.md).

## Cosa queste prove non coprono

Account cloud reali, PC Windows pulito, telefoni reali, dispositivi di misura e validazione scientifica richiedono prove proprie. I criteri sono in [Collaudo del candidato pilot](COLLAUDO_PILOT.md).
