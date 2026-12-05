# Guida di test delle versioni 0.3–0.7

Sezioni storiche tolte dalla [guida per chi sviluppa](../TESTARE_IL_PROGETTO.md) il 5 dicembre 2026. Descrivono procedure e fixture delle versioni 0.3–0.7: comandi e percorsi possono non valere più. Per il lavoro attuale usare la guida corrente e il [collaudo dell’interfaccia](../COLLAUDO_GUI.md).

## Novità 0.7: test anaerobici e cloud diretti

- Preparare il frontend come descritto sotto, poi `python scripts/generate_anaerobic_examples.py` e `python scripts/qa_anaerobic.py`. Avviare `python scripts/serve.py --data .local/qa-07 --port 8769` e usare l’URL completo con token stampato dal comando. Il primo comando genera solo esempi sintetici; il secondo si ferma se l’archivio ha già test.
- Test e analisi: aprire un Wingate e verificare metriche, copertura, metodo e PDF; aprire Nuova prova / protocollo per registrare una prova manuale o caricare uno dei tre FIT, con offset 60 s. Protocolli storici e nuove prove restano distinti. Per le correzioni compilare il motivo; due salvataggi dalla stessa revisione devono produrre un conflitto, senza sovrascrittura.
- Archivio e scambio: importare prima atleti_anaerobico.csv, poi test_anaerobico.csv con il nuovo profilo; ripetere l’importazione deve saltare i test già presenti. Il CSV esteso nello ZIP esportato permette l’importazione dei nuovi protocolli con durata esplicita. Backup e CSV hanno scopi diversi.
- Storici e confronti: scegliere picco, media, lavoro o calo; ogni insieme conserva famiglia, durata, finestre e provenienza. Un campo non applicabile a una famiglia non viene contato come misura mancante di quella prova.
- I quattro connettori sono disponibili per una società con accesso personale in Condivisione e collaboratori. Usare un archivio dimostrativo e cartella remota dedicata per il collaudo. Non usare dati personali per lo spike. [Configurazione OAuth e checklist inter-account](../CONFIGURARE_LA_SINCRONIZZAZIONE.md).
- Test software: `python -m pytest -q`; test mirati in tests/test_anaerobic.py e tests/test_cloud.py. Nuovi sorgenti Kotlin non compilati: non interpretare i test Python/ASGI su PC come test Android.


## Verifica 0.6: WebDAV, distribuzione e Android

Eseguire prima `python -m pytest -q`, quindi `npm run build` in frontend. I test WebDAV avviano un server di fixture locale con rete loopback; la configurazione di produzione ammette solo HTTPS. Il test di Credential Manager reale richiede la sessione utente Windows; la sandbox di sviluppo può non avere un logon utilizzabile. La suite non legge password reali.

Per la GUI: `python scripts/serve.py --data .local/qa-06 --port 8768`, aprire l’URL completo con token stampato dal comando. Creare una società sintetica, poi Archivio e scambio → Condivisione e collaboratori. Provare cartella separata e scambio ripetuto; URL WebDAV invalido, password mancante/portachiavi bloccato, server HTTPS di prova, invito visualizzatore, due modifiche concorrenti, risoluzione esplicita. Mai usare dati operativi per questi casi.

Prova WebDAV reale: due account sulla stessa cartella Nextcloud, due archivi/identità, admin e viewer (anche sola lettura sul server), allegati FIT e PDF, perdita rete prima/dopo PUT, doppio invio, credenziale revocata, pacchetto alterato e ripresa. La rotazione richiede prima tutte le modifiche ricevute: provare chiusura del vecchio canale, nuovi inviti, arresto dopo avviso remoto, riavvio e completamento, quindi nuovo recupero accessi. L’esito server fixture non certifica Nextcloud.

Windows: `python scripts/build.py`, compilare `packaging/windows/Fuorigiri.iss`, installare su un PC/VM senza strumenti di sviluppo, avviare offline, creare test e produrre PDF, aggiornare, riaprire l’archivio e disinstallare verificando che il backup/dati restino. Il bundle completo deve avviarsi anche con PATH privo di Python/Node; `Fuorigiri.exe --smoke-test --data <cartella-di-prova>` verifica import, logo, icona, portachiavi importabile e backend. Provare due avvii sullo stesso archivio: il secondo deve essere respinto.

Fedora: seguire [la build Flatpak](../DISTRIBUZIONE.md), installare su Fedora pulita, provare Wayland e fallback X11, Secret Service, picker, report, WebDAV e cartella client cloud. Testare anche installazione offline con runtime disponibili sul supporto; la sola `.flatpak` non basta.

Android: `python scripts/build_android.py --check` elenca i gate reali; non scarica librerie né produce un APK fittizio. Dopo compilazione su builder adatto: `gradle -p android connectedDebugAndroidTest`, modalità aereo dopo installazione, riavvio/processo terminato, import ERG/FIT/CSV e report PDF/MD/CSV, invito viewer/admin, Keystore e scambio WebDAV con desktop. Controllare tutte le wheel native, ABI/16 KB, memoria su file grandi, tastiera/grafici/touch, WorkManager con rete/batteria e recupero da errori. I quattro test `test_mobile_runtime.py` verificano il contratto sul PC, non sostituiscono questi casi.

## Versione 0.5 — preset, metodi e report completi

`.venv/Scripts/python.exe scripts/verify_versions.py
.venv/Scripts/python.exe -m pytest -q` verifica il nucleo e le API. Compilare TypeScript/Vite con i comandi sotto. Schema 3: alla prima apertura di un database precedente viene salvata `migrations/before-v3.sqlite`; la storia delle analisi resta invariata. Dettagli e limiti in [IMPLEMENTAZIONE_INCREMENTALE_05.md](IMPLEMENTAZIONE_INCREMENTALE_05.md).

Per una prova isolata completa: `.venv/Scripts/python.exe scripts/qa_incremental.py --data .local/qa-incrementale-05-nuova`, poi `.venv/Scripts/python.exe scripts/serve.py --data .local/qa-incrementale-05-nuova --port 8766`; aprire l’URL con token stampato. Solo quattro atleti/otto test sintetici, due stagioni. Non usare un archivio reale per questi comandi; lo script rifiuta destinazioni già popolate.

Checklist GUI: «Archivio e scambio → Report completo dell’archivio», anteprima società, gruppo, stagione e atleta; controllare i conteggi e scaricare PDF/MD. «Test e analisi»: dettaglio dei metodi/aderenza, curve lattato e gas del primo atleta 2026. Per un nuovo import scegliere file e sessione, quindi «Importa sessione selezionata»; calcolare anteprima dopo aver impostato fine sforzo. Nel form creare un preset nuovo, aggiungere marker/esclusioni con motivo, condizioni e gas CSV quando disponibili. In «Storici e confronti», la ripetibilità richiede coppie confrontabili e conferma esplicita di condizioni stabili, con export PDF/MD+CSV.

Cinque esempi PDF e quattro ZIP generati in `output/pdf/`: società, gruppo, gruppo/2026, atleta e singolo test specialistico. Sono dimostrazioni sintetiche, non referti degli atleti dell’allegato. Il bundle Windows rimane `dist/Fuorigiri/Fuorigiri.exe`; va distribuita tutta la directory. Fedora e corpus FIT reali richiedono prove dedicate.


## Rinomina 0.4.1 e specifica dei metodi

Avvio da sorgenti e procedura GUI restano quelli sotto. Distribuzione aggiornata: `dist/Fuorigiri/Fuorigiri.exe` su Windows, `dist/Fuorigiri/Fuorigiri` su Linux dopo build nativa. Comandi installati `fuorigiri` e `fuorigiri-performance-lab`; variabili `FUORIGIRI_DATA`, `FUORIGIRI_TOKEN`, `FUORIGIRI_API_URL`. Header interni `X-Fuorigiri-Token` e `X-Fuorigiri-Workspace`: frontend e backend devono essere aggiornati insieme. Riaprire l’app dopo l’aggiornamento per ottenere una nuova sessione; impostazione lingua e selezione società nel browser usano nuove chiavi.

Nuove installazioni: `%LOCALAPPDATA%/Fuorigiri` o `~/.local/share/Fuorigiri`. Se esiste soltanto la directory storica, il programma la riusa senza rinominarla: il registro contiene percorsi assoluti. Se esistono entrambe, usa Fuorigiri; per aprire l’altra passare `--data` esplicito. Non spostare archivi a mano. Lo stesso vale per un canale cloud precedente già presente: viene riutilizzato con le stesse chiavi; i nuovi canali hanno prefisso `fuorigiri-`. Due canali con la stessa chiave sono segnalati come errore invece di dividerne la storia. Per un canale nuovo aggiornare tutti i collaboratori alla stessa versione prima dello scambio. Il formato cifrato e l’estensione `.ctsync` rimangono compatibili.

La [specifica 1.0](../METODI_INCREMENTALE.md) contiene i risultati attesi per lo sviluppo del motore successivo: **non tutti i suoi casi passano già nel motore 0.2.0**. Non confondere i test della rinomina con la validazione dei futuri algoritmi. Android è soltanto pianificato in [ANDROID.md](../ANDROID.md).


Aggiornato il 17 ottobre 2026. I comandi partono dalla cartella del progetto. Le prove usano archivi sintetici separati dai dati operativi. L'interfaccia e il motore funzionano senza collegamenti a servizi esterni.

## Novità della preview 0.4 — società, backup e accessi

Guida dettagliata: [SOCIETA_BACKUP_E_ACCESSI.md](../SOCIETA_BACKUP_E_ACCESSI.md). Suite corrente: **45 test passati**. Creare due archivi isolati su porte diverse, poi provare il flusso dal fondatore al visualizzatore/admin; nessun dato reale necessario.

1. Gestisci società → Crea nuova società: soltanto nome società/fondatore obbligatori; apertura automatica. Aggiungere un atleta sintetico.
2. In Condivisione e collaboratori generare un invito Visualizzatore e pubblicare i dati su una cartella locale condivisa di prova.
3. Nell’altra istanza usare Collega tramite invito. Prima di acquisire record, verificare che la società abbia già nome/ruolo e pulsante Prima sincronizzazione. Acquisire e controllare comparsa atleta e vincoli di modifica.
4. Dal fondatore usare Rinnova / cambia ruolo → Admin dati, scaricare il nuovo invito e pubblicare la revoca. Sul destinatario Applica nuovo invito: stesso archivio, nuovo ruolo, scrittura ora consentita. Provare anche la revoca e verificare che gli eventi già autorizzati rimangano disponibili su un terzo dispositivo appena collegato.
5. Esportare backup dati ZIP e recupero accessi cifrato separatamente. Usare una terza directory di avvio vuota per recuperare il fondatore: anteprima ZIP, modalità originale, file recupero e password. Verificare dati, possibilità di creare inviti e successiva sincronizzazione.
6. Provare lo stesso ZIP come copia di consultazione (nessuna modifica/canale) e come copia indipendente (nuovo fondatore/canale, nessun invito originale). Se contiene più società, verificarne la selezione.
7. Password errata, file di altra società, ZIP corrotto, destinazione occupata e società originale già registrata devono fallire senza sovrascrivere dati. Dopo errore la prova deve essere ripetibile; un annullamento prima della conferma non crea un archivio registrato.

Le prove automatiche simulano archivi diversi sullo stesso PC; i client cloud reali e Fedora richiedono ancora collaudo. Il recupero originale è una sostituzione/recupero del fondatore, non una procedura per clonarne l’identità su PC usati contemporaneamente. I segreti delle fixture rimangono fuori dai dati di produzione e dalla repository pubblica.

## Novità della preview 0.3 (precedenti)

Nome dell'app **Fuorigiri Performance Lab**; dalla 0.4.1 anche il bundle si chiama Fuorigiri. La sezione seguente conserva la procedura 0.3 (32 casi allora disponibili). Per provare la GUI con i nuovi esempi usare un percorso nuovo:

```powershell
.venv/Scripts/python.exe scripts/demo.py --data .local/demo-fuorigiri
.venv/Scripts/python.exe scripts/serve.py --data .local/demo-fuorigiri --port 8766
```

Aprire l'URL completo stampato (con token). Stesso comando `python scripts/demo.py ...` / `python scripts/serve.py ...` nell'ambiente attivo su Fedora. La demo contiene **quattro atleti, due ERG originali, due categorie con stagione e quattro FIT realmente decodificati**. Le esecuzioni sono simulate. Genera PDF di QA in `tmp/qa-fuorigiri/test.pdf` e `storico.pdf`.

Checklist aggiuntiva:

1. Selettore Società unico; Gestisci società apre creazione/associazione, Società e gruppi contiene solo categorie.
2. Crea gruppo con padre Allievi, stagione 2027 e nome vuoto: deve ereditare Allievi. Categoria principale senza nome deve essere rifiutata.
3. Protocolli → Crea protocollo manuale → Solo scheda d'archivio, senza step; salvare identità/versione. ERG disabilitato, JSON disponibile.
4. Nuovo test → Inserisci solo dati manuali: scegliere la scheda, data, MAP 230 e peso 50; risultato dichiarato 4,6 W/kg, nessun FIT obbligatorio. Lasciare FTP/FC vuote: non devono diventare zero. Correggere creando una revisione.
5. Storici: scegliere categoria/totale, media/mediana, metrica e protocollo; nella demo i due protocolli restano separati e le medie MAP sono 295 e 190 W. I test automatici includono una distribuzione asimmetrica con media 200 e mediana 100.
6. Esportare PDF e Markdown dello storico: metrica e statistica devono coincidere con la vista. Il PDF ha logo/credito nel footer di ogni pagina; niente sovrapposizioni.
7. Nel dettaglio di un FIT scorrere fino in fondo e tornare su: la lista sotto non deve muoversi né attraversare la superficie opaca. Chiudendo, lo scroll della pagina deve funzionare di nuovo.
8. Archivio e scambio: importazione, export/backup e report prima delle sezioni espandibili. I campi CSV richiesti sono indicati per ciascun profilo.

Esempi persistenti in `examples/synthetic/`: quattro `.fit`, manifest e CSV `atleti.csv`, `antropometria.csv`, `test_aerobico.csv`. Per provare il bulk CSV usare **un altro archivio vuoto**, importare prima atleti, poi antropometria e storico, confermando ciascun lotto dopo l'anteprima. I CSV storici rappresentano gli stessi test dei FIT: non importare entrambi nello stesso archivio. Per il percorso FIT usare gli ERG in `examples/protocols/`, riscaldamento 600 s, fine sforzo dal manifest (il file include 180 s di recupero). Peso/FC/RPE sono dati sintetici dichiarati nel manifest.

Le sezioni seguenti spiegano installazione, desktop, Vite e bundle; dove riportano fixture della 0.2 valgono gli aggiornamenti qui sopra.
