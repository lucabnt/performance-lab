# Documentazione di Fuorigiri Performance Lab

Le guide descrivono i sorgenti attuali (versione 0.11.0). Un pacchetto già compilato può essere più vecchio: lo stato delle prove è nel [registro delle verifiche](VERIFICA.md).

## Usare l'app

| Documento | Contenuto |
|---|---|
| [Usare Fuorigiri](USARE_FUORIGIRI.md) | **Da qui si parte.** Installazione, dove stanno i dati, primi passi, backup, lavoro in più persone, problemi comuni. |
| [Società, backup e accessi](SOCIETA_BACKUP_E_ACCESSI.md) | Creare una società, inviti e ruoli, file di recupero del fondatore, tre modi di ripristinare. |
| [Backup protetto da password](BACKUP_CIFRATO.md) | Il formato `.fgbak`: uso, garanzie e limiti. |
| [Configurare la sincronizzazione](CONFIGURARE_LA_SINCRONIZZAZIONE.md) | WebDAV e cartella condivisa; Google Drive, Dropbox e OneDrive sperimentali. |
| [Primo scambio WebDAV fra Windows e Android](WEBDAV_ANDROID_PRIMO_SCAMBIO.md) | Passo per passo con Koofr, fusi orari, scollegare una società dal dispositivo. |
| [Primo collegamento Google Drive](GOOGLE_DRIVE_PRIMO_COLLEGAMENTO.md) | Servizio sperimentale: progetto OAuth e prove su una società di test. |
| [Importazione CSV](IMPORT_CSV.md) | Tracciati, intestazioni italiane o inglesi, modelli vuoti, correzione dello storico. |
| [Protocolli e campi facoltativi](PROTOCOLLI_E_CAMPI_CUSTOM.md) | Creare e versionare protocolli, campi personalizzati. |
| [Zone nei test e nel profilo](ZONE_TEST_E_PROFILO.md) | Schemi della società, riferimenti dell'atleta, zone personalizzate. |
| [Android](ANDROID.md) | Cosa fa l'app Android e cosa resta da collaudare. |

## Metodi scientifici

Ogni specifica indica fonti, formule, dominio di validità e limiti. Una stima non diventa mai una misura, e protocolli diversi non diventano confrontabili da soli.

- [Metodi dell'incrementale](METODI_INCREMENTALE.md)
- [Sprint e Wingate](TEST_ANAEROBICI.md)
- [Crescita e maturazione](MATURAZIONE.md)
- [Test aerobici a prove (2 × 8 minuti)](PROPOSTA_TEST_2X8.md): proposta e criteri; fase 1 implementata nei sorgenti, uso in [Protocolli](PROTOCOLLI_E_CAMPI_CUSTOM.md#test-aerobici-a-prove-test-prove-01)

## Sviluppare

| Documento | Contenuto |
|---|---|
| [Guida per chi sviluppa](TESTARE_IL_PROGETTO.md) | Ambiente, avvio dai sorgenti, dati di prova, verifiche automatiche, pacchetto Windows. |
| [Collaudo dell'interfaccia](COLLAUDO_GUI.md) | Prove manuali per sezione dell'app. |
| [Dati sintetici](DATI_SINTETICI.md) | Composizione del corpus dimostrativo e risultati attesi. |
| [Come contribuire](../CONTRIBUTING.md) | Segnalazioni, regole del progetto, dove modificare cosa. |
| [Architettura](../ARCHITETTURA_PROPOSTA.md) | Decisioni su backend, interfaccia, dati e distribuzione (documento con sezioni datate). |
| [Sync v2 e backup v3](SYNC_V2_E_BACKUP.md) | Formato di scambio e di backup, compatibilità, separazione delle società. |
| [Spazio dello scambio remoto](SYNC_SPAZIO_REMOTO.md) | Perché cresce la cartella remota e cosa pubblica ogni dispositivo. |
| [Dimensioni e scalabilità](SYNC_DIMENSIONI_E_SCALABILITA.md) | Misure dell'archivio e limiti dello scambio. |
| [Componenti condivisi della suite](SUITE_CONDIVISA.md) · [Runtime comune](CORE_CONDIVISO.md) | Librerie in comune con Ammiraglia e come si aggiornano. |
| [Pratiche Android della suite](ANDROID_PRATICHE_SUITE.md) | Navigazione, elenchi e moduli condivisi fra le app. |
| [Galleria](screenshots/README.md) | Schermate del README e come rifarle con dati sintetici. |

## Build e rilascio

- [Distribuzione](DISTRIBUZIONE.md): allegati della release, licenze, decisioni sui candidati.
- [Collaudo del candidato pilot](COLLAUDO_PILOT.md): prove di accettazione Windows e Android.
- [Firma Android](FIRMA_ANDROID.md): chiave del titolare, firma e verifica dell'APK.
- [Microsoft Defender](WINDOWS_DEFENDER.md): blocchi dell'eseguibile, diagnosi e criteri di chiusura.
- [Wheel Android su Fedora](ANDROID_WHEEL_FEDORA.md), [Pillow Android](ANDROID_PILLOW.md), [Librerie native e pagine da 16 KB](ANDROID_NATIVE_16KB.md): compilazione delle dipendenze native.

## Registri del progetto

Servono a chi mantiene il progetto. Sono ordinati per data, con le voci più recenti in alto, e le sezioni nuove prevalgono su quelle vecchie.

- [Requisiti e to-do](REQUISITI_E_TODO.md): richieste, identificativi e stato.
- [Prossimi passi](PROSSIMI_PASSI.md): priorità attuali.
- [Verifiche](VERIFICA.md): prove eseguite e loro limiti.
- [Revisione tecnica](REVISIONE_TECNICA.md): rilievi del 14 novembre 2026 e avanzamento del piano.
- [Changelog](../CHANGELOG.md).
- [Istruzioni per gli assistenti di programmazione](../AGENTS.md).

## Archivio

Analisi, commenti originali, revisioni e guide di versioni passate sono in [archivio](archivio/README.md). Spiegano perché sono state prese certe decisioni, ma non descrivono lo stato attuale.

## Come mantenere la documentazione

- Ogni argomento ha una sola guida; le altre la collegano.
- Le istruzioni d'uso vanno nella guida del tema, formule e limiti nella specifica del metodo, lo stato nei registri.
- La cronologia va nel changelog, non in testa alle guide.
- Quando una guida descrive cose superate, aggiornala o spostala in archivio con i collegamenti corretti.
