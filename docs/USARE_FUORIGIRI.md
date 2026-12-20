# Usare Fuorigiri

Guida per chi installa l'app e la usa in società. Per avviarla dai sorgenti vedi la [guida per chi sviluppa](TESTARE_IL_PROGETTO.md).

## Installare

### Windows

Requisiti: Windows 10 (build 19045 o successiva) oppure Windows 11, a 64 bit. Python e le altre librerie sono già inclusi, non serve installare altro.

Scarica dalla pagina [Releases](https://github.com/lucabnt/performance-lab/releases) uno dei due pacchetti:

| Pacchetto | Come si installa |
|---|---|
| `Fuorigiri-<versione>-windows-x64-setup.exe` | Avvialo e segui la procedura. Non servono permessi di amministratore: il programma va in `%LOCALAPPDATA%\Programs\Fuorigiri` e compare nel menu Start. |
| `Fuorigiri-<versione>-windows-x64-portable.zip` | Estrai **tutta** la cartella e avvia `Fuorigiri.exe`. Il solo file `.exe`, copiato da solo, non funziona. |

Se Microsoft Defender blocca o rimuove `Fuorigiri.exe`, non aggiungere esclusioni: segnalalo con una issue. Lo stato del problema è nella [diagnosi Defender](WINDOWS_DEFENDER.md).

### Android

Requisiti: Android 8 o successivo, processore ARM64 (quasi tutti i telefoni) o x86_64.

1. Scarica dalla pagina [Releases](https://github.com/lucabnt/performance-lab/releases) l'APK firmato (`…-android-release-signed.apk`) e copialo sul telefono.
2. Aprilo dall'app File. Se Android lo chiede, consenti l'installazione da quella origine solo per questa volta; Play Protect può restare attivo.
3. Per aggiornare, installa il nuovo APK sopra il precedente. Se Android segnala un **conflitto di firma**, fermati e non disinstallare: disinstallando perdi i dati dell'app. Prima fai un backup (vedi sotto).

L'app Android è completa: archivio, modifiche, report e condivisione funzionano anche senza PC. Il collaudo sui telefoni reali è ancora in corso.

## Dove stanno i dati

| Sistema | Cartella predefinita |
|---|---|
| Windows | `%LOCALAPPDATA%\Fuorigiri` (di solito `C:\Users\<nome>\AppData\Local\Fuorigiri`) |
| Android | Memoria privata dell'app, non visibile dagli altri programmi |

Su Windows puoi aprire un'altra cartella di dati, per esempio un archivio di prova:

```powershell
& "$env:LOCALAPPDATA\Programs\Fuorigiri\Fuorigiri.exe" --data "D:\Fuorigiri-prova"
```

Ogni società ha il suo archivio dentro questa cartella. L'app **non cifra** i dati sul disco: proteggi il dispositivo con BitLocker o con la crittografia di Windows e, su Android, con un blocco schermo. Dettagli in [Società, backup e accessi](SOCIETA_BACKUP_E_ACCESSI.md#proteggere-i-dati-sul-dispositivo).

Non copiare la cartella dati dentro Google Drive, OneDrive o Dropbox per condividerla: il database aperto si rovina. Per condividere usa la [sincronizzazione](#lavorare-in-più-persone).

## Primi passi

1. **Crea la società.** Al primo avvio scegli **Crea nuova società**, poi inserisci il nome della società e il tuo. Diventi il **fondatore**, cioè chi gestisce gli accessi dei collaboratori. Più avanti trovi il comando in **Gestisci società**.
2. **Aggiungi gli atleti.** In **Atleti → Aggiungi atleta**, oppure importa un elenco CSV con **Importa CSV** ([formati e modelli](IMPORT_CSV.md)).
3. **Registra le misure.** Nel profilo dell'atleta usa **Nuova rilevazione** per peso, statura e le altre misure. Indica sempre se il valore è misurato, dichiarato o stimato.
4. **Prepara un protocollo.** In **Protocolli → Crea protocollo** descrivi il test: carichi e durate (anche da un file ERG), oppure solo una scheda senza fasi. Per cambiarlo crea una nuova versione: i test già fatti restano legati alla versione usata. [Protocolli e campi facoltativi](PROTOCOLLI_E_CAMPI_CUSTOM.md).
5. **Registra un test.** Dal profilo o da **Test e analisi** premi **Nuovo test**. Puoi caricare un file FIT o CSV dal ciclocomputer o dal rullo, oppure inserire solo i valori a mano.
6. **Guarda i risultati.** Apri il test per grafico e valori; in **Storici e confronti** confronta atleti, gruppi e stagioni.
7. **Esporta un report.** Da **Archivio e scambio → Esporta e report** produci PDF, Markdown o CSV per società, gruppo, stagione o atleta.

Le altre sezioni:

- **Società e gruppi:** categorie e stagioni.
- **Archivio e scambio:** import, export, backup, sincronizzazione e impostazioni della società (per esempio gli schemi delle zone e il collegamento a Intervals.icu).

## Backup e aggiornamenti

La sincronizzazione **non è un backup**: se una modifica sbagliata arriva a tutti, resta sbagliata ovunque. Fai backup regolari, soprattutto prima di ogni aggiornamento.

- **Nuove versioni:** quando sei connesso, **Archivio e scambio** segnala se è uscita una versione più recente e apre la pagina da cui scaricarla. Il controllo interroga GitHub e non invia dati degli atleti; nulla viene installato da solo.
- **Creare un backup:** **Archivio e scambio → Backup e ripristino → Scarica backup**. Scegli **Proteggi con password** se il file uscirà dal dispositivo; senza la password il file non è recuperabile. Su Windows, per archivi grandi, usa **Salva direttamente su disco**.
- **Ripristinare:** **Gestisci società → Ripristina da backup**. Il ripristino crea sempre un archivio nuovo e non sovrascrive quello esistente.
- **Salvare gli accessi del fondatore:** il backup contiene i dati ma non le chiavi del fondatore. Le salvi a parte in **Sincronizzazione e collaboratori → Proteggi il recupero degli accessi del fondatore**, con un file protetto da password, da conservare lontano dai backup. Senza questo file, se perdi il PC del fondatore nessuno potrà più invitare nuovi collaboratori nella società.
- **Verificare:** almeno una volta, ripristina il backup su un altro dispositivo o in una nuova cartella e controlla che i dati ci siano.

Le tre modalità di ripristino e il file di recupero sono spiegati in [Società, backup e accessi](SOCIETA_BACKUP_E_ACCESSI.md). Formato e limiti del backup cifrato sono in [Backup protetto da password](BACKUP_CIFRATO.md).

## Lavorare in più persone

Ogni persona ha la sua copia dell'archivio sul proprio dispositivo. Le modifiche passano da una cartella comune: un server WebDAV (per esempio Koofr o Nextcloud) oppure una cartella condivisa. L'app scambia pacchetti cifrati e firmati, mai il database.

1. Il fondatore configura la cartella comune in **Archivio e scambio → Sincronizzazione e collaboratori**.
2. Crea un **invito** per ogni persona e dispositivo, con il ruolo adatto:
   - **Admin dati:** può modificare;
   - **Visualizzatore:** può solo consultare ed esportare.
3. Manda il file dell'invito e la sua password per due canali diversi.
4. Il collaboratore usa **Gestisci società → Collega tramite invito**, configura la stessa cartella comune e preme **Sincronizza ora**.

Guide passo per passo:

- [Configurare la sincronizzazione](CONFIGURARE_LA_SINCRONIZZAZIONE.md): WebDAV, cartella e servizi sperimentali.
- [Primo scambio WebDAV fra Windows e Android](WEBDAV_ANDROID_PRIMO_SCAMBIO.md).
- [Ruoli, revoche e conflitti](SOCIETA_BACKUP_E_ACCESSI.md).

## Problemi comuni

| Cosa succede | Cosa fare |
|---|---|
| All'avvio compare «Fuorigiri già aperto» | Lo stesso archivio è già aperto in un'altra finestra. Chiudila; due programmi non possono usare insieme la stessa cartella dati. |
| Nel browser compare «Sessione non autorizzata» | L'indirizzo appartiene a un avvio precedente. Riapri l'app oppure usa il nuovo indirizzo completo, con `#token=…`. |
| Defender blocca o rimuove `Fuorigiri.exe` | Non aggiungere esclusioni; segnalalo. Vedi [diagnosi Defender](WINDOWS_DEFENDER.md). |
| Android: «conflitto di firma» durante l'aggiornamento | Non disinstallare. Fai un backup e chiedi l'APK firmato corretto. Vedi [firma Android](FIRMA_ANDROID.md). |
| Dopo la sincronizzazione l'altro dispositivo non vede le modifiche | Anche l'altro dispositivo deve premere **Sincronizza ora**. Con una cartella condivisa, controlla che il programma di sincronizzazione del cloud abbia finito di caricare i file. |
| Un collaboratore non riesce più a modificare | Il fondatore può averne revocato l'accesso o cambiato il ruolo: serve un nuovo invito. |
| Un test non mostra il grafico | Il test ha solo valori riepilogativi (inseriti a mano o da CSV di storico), non un tracciato. L'app non inventa curve. |
| Un valore compare come «—» | Il dato manca. Un dato mancante non viene mai trattato come zero. |

Per altri problemi apri una issue (senza dati reali di atleti) dalla pagina del progetto.
