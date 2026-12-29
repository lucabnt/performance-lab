# Verifiche locali — Fuorigiri Performance Lab

## 29 dicembre 2026 — pypdf 7.4.2 (CVE-2026-150312)

- **Avviso:** [GHSA-vxwm-8m4v-3m2w](https://github.com/advisories/GHSA-vxwm-8m4v-3m2w), versioni precedenti alla 7.2.0. Nella repository pypdf è importato solo da `tests/test_archive_report_layout.py`; nel bundle Windows di `rc-20261220-01` è assente dai moduli Python inclusi e compare solo la sua cartella di licenza. Assente dai requisiti Android.
- **Aggiornamento:** pypdf 7.4.2 installato con verifica degli hash; negli hash del lockfile cambia solo questa voce.
- **Test**, eseguiti a gruppi di file in parallelo: Python 3.13 440 superati, 1 saltato; Python 3.12 con le versioni Android 439 superati, 2 saltati; frontend 52 superati; build e gli altri passi di `scripts/verify.py` riusciti.
- Non eseguiti: nuovo pacchetto Windows o Android; chiusura dell'avviso Dependabot, possibile solo dopo il push.

## 20 dicembre 2026 — pubblicazione della 0.12.0-alpha.1

- **Release** [`v0.12.0-alpha.1`](https://github.com/lucabnt/performance-lab/releases/tag/v0.12.0-alpha.1) pubblicata dal titolare alle 11:57 UTC, segnata come pre-release. Tag su `dfd225a`.
- **Allegati:** dimensioni e SHA-256 riportati dall'API GitHub per i sei file (cinque allegati e `SHA256SUMS.txt`) uguali a quelli di `dist/release/Fuorigiri-0.12.0-rc-20261220-01/`; testo uguale a `RELEASE_NOTES.md`. File non riscaricati.
- **Avviso di nuova versione:** funzione di confronto eseguita sull'elenco reale delle release, con versione installata simulata: 0.10.0 e 0.11.0 ricevono la 0.12.0 con il link corretto, la 0.12.0 nessun avviso. Le versioni 0.10 e 0.11 pubblicate non contengono questa funzione e non avvisano.
- Restano aperte le prove non eseguite elencate per `rc-20261220-01`.

## 20 dicembre 2026 — APK 0.12.0 firmato e cartella di release da rc-20261220-01

- **Firma:** release generato e firmato dal titolare in Android Studio. `apksigner`: schema v2, certificato SHA-256 `a04c6d2d…406d` (lo stesso delle alpha precedenti). `versionCode` 1200, `versionName` 0.12.0. Zipalign `-P 16` e scansione percorsi superati. **104.345.180 byte**, SHA-256 `55d7ccc3cf422a2686d05c7fa2136ef969ad1b280895202f8439cf1b39f99a7b`.
- **Confronto con il candidato:** stesse 261 voci del release non firmato di `rc-20261220-01`; contenuto identico, anche dentro le `.imy` di Chaquopy, salvo le intestazioni di 2077 `.pyc` e `assets/chaquopy/build.json`.
- **Installazione:** Pixel_9 API 35 x86_64 in sessione di sola lettura: 0.11.0-alpha.1 firmata installata e avviata, poi aggiornata con `install -r` a questo APK; hash installato uguale, avvio fino alla schermata iniziale, nessun FATAL/ANR. Nessuna società creata: conservazione dei dati con il release non provata (provata con il debug).
- **Cartella di release** `dist/release/Fuorigiri-0.12.0-rc-20261220-01/` (non pubblicata): installer, portabile, sorgenti e wheel native dal candidato dopo il ricontrollo dei checksum, APK firmato, `SHA256SUMS.txt` sui cinque allegati (riverificato) e `RELEASE_NOTES.md`. Output originale di Android Studio conservato in `.local/android-studio-release-rc-20261220-01`.
- Non provato: telefono ARM64, installazione e riapertura Windows con Defender attivo.

## 20 dicembre 2026 — candidato locale rc-20261220-01 (0.12.0, Windows + Android)

- **Origine:** commit `dfd225a` con working tree pulito, albero `bd7e5951254443e627663b8f13b982000cc3432c` identico prima delle verifiche e dopo le build. `npm ci` e frontend nuovi. Sostituisce `rc-20261219-06`. Questa registrazione è successiva e non è nello ZIP dei sorgenti.
- **Sorgenti:** Python 440 superati, 1 saltato; Python 3.12 con le versioni Android 439 superati, 2 saltati; gli altri passi di `scripts/verify.py` riusciti.
- **Windows** (`.local/candidate-windows-rc-20261220-01`): launcher SHA-256 `3b3de523…8b8d`; Defender su bundle e installer **senza minacce**; smoke riuscito.
- **Android** (`.local/candidate-android-rc-20261220-01`): zipalign e firma debug verificati, release non firmato; 222 ELF con **4 non allineati a 16 KB** (già noti); scanner dei percorsi predefinito pulito, `--strict` solo percorsi upstream Chaquopy già noti.
- **Emulatore** Pixel_9 API 35 x86_64, sessione di sola lettura: installato sopra `rc-20261219-02` (stesso versionCode, dati conservati), hash uguale a quello compilato, strumentale **OK (2 test)**. In orizzontale elenco Atleti, grafico della progressione con i comandi a fianco, menu e Archivio in ordine; nessun FATAL/ANR. Nessun avviso di nuova versione, come previsto (ultima pubblicata 0.11.0).
- **Confezionamento** → `dist/candidates/Fuorigiri-0.12.0-rc-20261220-01/`: 25 checksum riverificati. SHA-256: installer `1299b112…7db1`, portabile `1d2b332a…6595`, APK release non firmato `070b6f59…439d`, APK debug `317abe5e…1ca4`, sorgenti `e9939c1c…8997`.
- **Tag** annotato `v0.12.0-alpha.1` spostato da `693a587` a `dfd225a`, in locale e su GitHub. Nessuna release pubblica collegata.
- **Non eseguiti:** avviso di nuova versione visibile su Android e nell'app desktop, tratteggio fra metodi e test a prove su Android, interfaccia inglese, firma release, installazione e riapertura Windows con Defender attivo (WIN-AV-01), PC pulito, telefono ARM64, pagine 16 KB, provider cloud reali. Galleria delle schermate non aggiornata.

## 20 dicembre 2026 — app Android in orizzontale (sorgenti)

- Browser con bridge Android simulato e archivio sintetico. A 880 × 370 il grafico della progressione era alto 360 px, con i comandi fuori schermo; ora grafico (286 px) e cinque comandi da 48 px sono visibili insieme in profilo, Storici e dettaglio test con tre scale. A 700 × 340 verificato il grafico della progressione.
- A 880 × 370 nessun testo sovrapposto né scorrimento laterale in sezioni, schede dell'Archivio e profilo, né in menu, scelta del test e modifica atleta. Rotazione orizzontale–verticale–orizzontale, Esplora e Vista ampia funzionanti.
- In verticale (375 × 812) grafico e comandi come prima; con altezza ridotta dalla tastiera le regole orizzontali non si attivano. Desktop non riaperto: le regole valgono solo per l'app Android.
- Modelli frontend 52 superati, TypeScript, formato e build riusciti. Backend non modificato.
- **Emulatore** Pixel_9 API 35 x86_64, sessione di sola lettura: APK debug di prova (SHA-256 `4ac75b3d…7a38`, non un candidato) installato sopra la versione precedente con archivio sintetico conservato. Spazio della pagina 870 × 336: difetto riprodotto prima dell'aggiornamento; dopo, grafico e comandi interi in profilo, Storici e dettaglio test, nessuna sovrapposizione in sezioni, schede dell'Archivio e profilo.
- Sull'emulatore anche: scorrimento con il dito sopra il grafico, Vista ampia e Indietro, rotazione nei due versi e in verticale, tastiera aperta nella ricerca atleti, caratteri di sistema al 130 %. Strumentale **OK (2 test)**, nessun FATAL/ANR.
- Non provati: telefono reale, finestre di inserimento su Android (archivio di sola consultazione), interfaccia inglese.

## 20 dicembre 2026 — testata Android in orizzontale (sorgenti)

- Difetto riprodotto nel browser con bridge Android simulato e archivio sintetico a 880 × 370: testata di 78 px con contenuto di 102 px. Causa: altezza fissa della testata desktop oltre 760 px di larghezza.
- Dopo la correzione nessuna sovrapposizione fra testi, rilevata da uno script sulle posizioni: sette sezioni, schede dell'Archivio e profilo a 880 × 370, 700 × 340 e 375 × 812; a 880 × 370 anche 14 finestre (inserimento, import, protocolli, gruppi, analisi di un test). Dopo l'estensione della riga unica a 600 px, a 700 px è stato ricontrollato solo il profilo.
- Modelli frontend 52 superati, TypeScript, formato e build riusciti. Backend non modificato.
- Non provati: APK su emulatore o telefono, caratteri di sistema ingranditi, interfaccia inglese. Non inclusa in `rc-20261219-06`.

## 20 dicembre 2026 — avviso di nuova versione (sorgenti)

- Suite Python completa superata (un test saltato) prima della distinzione stabile/alpha; dopo, ripetuti solo gli 11 test di `test_updates.py`, superati. Modelli frontend 52 superati, build, linter e formato riusciti.
- GUI web con archivio sintetico, versione installata simulata 0.10.0 e API GitHub reale: avviso per 0.11.0 su larghezza desktop e telefono, link corretto.
- Non provati: app desktop Qt, Android, interfaccia inglese, release stabili reali (nessuna pubblicata). Non inclusa in `rc-20261219-06`.

## 20 dicembre 2026 — un colore per protocollo (sorgenti)

- Modelli frontend 52 superati, build e formato riusciti. Backend non modificato, suite Python non ripetuta.
- GUI web con archivio sintetico: stesso colore per l'incrementale in due atleti e in Storici e confronti, colore diverso per il 2 × 8.
- Non provati: Android, interfaccia inglese, società con più di otto protocolli. Non inclusa in `rc-20261219-06`.

## 20 dicembre 2026 — APK 0.12.0 firmato e cartella di release da rc-20261219-06

- **Firma:** release generato e firmato dal titolare in Android Studio il 19 dicembre. `apksigner`: schema v2, `CN=Luca Bontempi, C=IT`, certificato SHA-256 `a04c6d2d…406d` (lo stesso delle alpha precedenti). `versionCode` 1200, `versionName` 0.12.0. Zipalign `-P 16` e scansione percorsi superati. **104.344.564 byte**, SHA-256 `407056d938a99bdbfc33bd0540598395a3113751eba77375adf6171844ddabb4`.
- **Confronto con il candidato:** stesse 261 voci del release non firmato di `rc-20261219-06`; contenuto identico, anche dentro le `.imy` di Chaquopy, salvo le intestazioni di 2076 `.pyc` e `assets/chaquopy/build.json`.
- **Installazione:** Pixel_9 API 35 x86_64 in sessione di sola lettura: 0.11.0-alpha.1 firmata installata e avviata, poi aggiornata con `install -r` a questo APK; hash installato uguale, avvio fino alla schermata iniziale. Nessuna società creata: conservazione dei dati con il release non provata (provata con il debug).
- **Errori nel registro:** nella prima di due prove due `FATAL EXCEPTION` di processi non identificati, circa 80 e 45 secondi prima dell'avvio della 0.12.0; il secondo mentre era in prova la 0.11.0. Nella seconda prova, con registro completo, nessun FATAL/ANR e processo della 0.12.0 ancora attivo dopo l'avvio.
- **Cartella di release** `dist/release/Fuorigiri-0.12.0-rc-20261219-06/` (non pubblicata, nessun tag): installer, portabile, sorgenti e wheel native dal candidato dopo il ricontrollo dei checksum, APK firmato, `SHA256SUMS.txt` sui cinque allegati (riverificato) e `RELEASE_NOTES.md`. Output originale di Android Studio conservato in `.local/android-studio-release-20261219-06`.
- Non provato: telefono ARM64, installazione e riapertura Windows con Defender attivo.

## 19 dicembre 2026 — candidato locale rc-20261219-06 (0.12.0, Windows + Android)

- **Origine:** commit `bfd4770` più le modifiche non registrate in un commit (stile delle caselle a discesa e documenti); albero Git del contenuto `605e1c0eaa4b0f430655d5f790be1c947f22e0e5`, identico prima delle verifiche e dopo le build (`candidate.json`: `working_tree_dirty` vero, `source_tree`). `npm ci` e frontend nuovi. Sostituisce `rc-20261219-05`. Questa registrazione è successiva e non è nello ZIP dei sorgenti.
- **Correzione:** difetto riprodotto nel browser a 375 px (caselle di 469 px in un riquadro che finisce a 361 px); dopo la correzione nessun campo esce dal riquadro in pagine principali, schede dell'Archivio e profilo. A 1280 px Storici e Progressione in ordine. Finestre di inserimento non controllate a schermo stretto. Nel browser, a 375 e 1280 px, si vede anche il tratteggio fra metodi.
- **Sorgenti:** Python 429 superati, 1 saltato; Python 3.12 con le versioni Android 428 superati, 2 saltati; gli altri passi di `scripts/verify.py` riusciti.
- **Windows** (`.local/candidate-windows-20261219-06`): launcher SHA-256 `fea523d8…7a3b`; Defender su bundle e installer **senza minacce**; smoke riuscito.
- **Android** (`.local/candidate-android-20261219-06`): zipalign e firma debug verificati, release non firmato; 222 ELF con **4 non allineati a 16 KB** (già noti); scanner dei percorsi predefinito pulito, `--strict` solo percorsi upstream Chaquopy già noti.
- **Emulatore** Pixel_9 API 35 x86_64: installato sopra `rc-20261219-05` (stesso versionCode, dati conservati), hash uguale a quello compilato, strumentale **OK (2 test)**; elenco Atleti entro 17 s, caselle di Progressione e Storici dentro il riquadro con la freccia visibile; nessun FATAL/ANR.
- **Confezionamento** → `dist/candidates/Fuorigiri-0.12.0-rc-20261219-06/`: 25 checksum riverificati. SHA-256: installer `2c9e539c…5352`, portabile `a43fc5fa…6b42`, APK release non firmato `971f2eaf…cc15`, APK debug `e4c27f01…c379`, sorgenti `d4426b04…3342`.
- **Non eseguiti:** tratteggio fra metodi e test a prove su Android, interfaccia inglese, firma release, installazione e riapertura Windows con Defender attivo (WIN-AV-01), PC pulito, telefono ARM64, pagine 16 KB, provider cloud reali. Galleria delle schermate non aggiornata. Nessuna pubblicazione né tag.

## 19 dicembre 2026 — candidato locale rc-20261219-05 (0.12.0, Windows + Android)

- **Origine:** commit `bfd4770` con working tree pulito, albero `11fbd07fceded41ff8541a51081cea17ea99eac6` identico prima delle verifiche e dopo le build. `npm ci` e frontend nuovi. Sostituisce `rc-20261219-04`. Una prima build da `5f4d205` è stata interrotta e scartata perché i sorgenti erano cambiati.
- **Revisione:** elenco atleti e profilo scelgono la stessa soglia anche con più test nella stessa data; nessuna correzione necessaria.
- **Sorgenti:** Python 429 superati, 1 saltato; Python 3.12 con le versioni Android 428 superati, 2 saltati; gli altri passi di `scripts/verify.py` riusciti.
- **Windows** (`.local/candidate-windows-20261219-05`): launcher SHA-256 `d0c147ed…1545`; Defender su bundle e installer **senza minacce**; smoke riuscito.
- **Android** (`.local/candidate-android-20261219-05`): zipalign e firma debug verificati, release non firmato; 222 ELF con **4 non allineati a 16 KB** (già noti); scanner dei percorsi predefinito pulito, `--strict` solo percorsi upstream Chaquopy già noti.
- **Emulatore** Pixel_9 API 35 x86_64: installato sopra `rc-20261219-04` (stesso versionCode, dati conservati), hash uguale a quello compilato, strumentale **OK (2 test)**; elenco Atleti entro 10 s, scheda «Potenza di soglia» nel profilo, spazio sopra la tabella dei riferimenti, Storici e confronti aperto su soglia W/kg con quattro serie; nessun FATAL/ANR. Su schermo stretto alcune caselle a discesa (Progressione, Storici) escono dal bordo destro: solo aspetto, non corretto.
- **Confezionamento** → `dist/candidates/Fuorigiri-0.12.0-rc-20261219-05/`: 25 checksum riverificati. SHA-256: installer `01155b7e…e262`, portabile `cecc22d8…d78d`, APK release non firmato `4f4ac501…394f`, APK debug `32e4315f…0fe9`, sorgenti `63a9e7ff…b6a0`.
- **Non eseguiti:** tratteggio fra metodi e test a prove su Android, interfaccia inglese, termini nelle finestre di inserimento, firma release, installazione e riapertura Windows con Defender attivo (WIN-AV-01), PC pulito, telefono ARM64, pagine 16 KB, provider cloud reali. Galleria delle schermate non aggiornata. Nessuna pubblicazione né tag.

## 19 dicembre 2026 — soglia nel profilo e negli storici, termini delle pagine (sorgenti)

- Modelli frontend 50 superati, build e formato riusciti. Backend non modificato, suite Python non ripetuta.
- GUI web con archivio sintetico: scheda «Potenza di soglia» nel profilo; Storici e confronti aperto su soglia W/kg; termini letti in tutte le pagine e nelle schede dell'Archivio. Termini delle finestre di inserimento e del dettaglio test controllati solo nel codice.
- Non provati: Android, interfaccia inglese. Non inclusa in `rc-20261219-04`.

## 19 dicembre 2026 — APK 0.12.0 firmato e cartella di release da rc-20261219-04

- **Firma:** release generato e firmato dal titolare in Android Studio. `apksigner`: schema v2, `CN=Luca Bontempi, C=IT`, certificato SHA-256 `a04c6d2d…406d` (lo stesso delle alpha precedenti). `versionCode` 1200, `versionName` 0.12.0. Zipalign `-P 16` e scansione percorsi superati. **104.345.728 byte**, SHA-256 `330f20cd75ff49bb19775231d7dd186c3766030813274d0fce07b67dd2303d26`.
- **Confronto con il candidato:** stesse 261 voci del release non firmato di `rc-20261219-04`; contenuto identico, anche dentro le `.imy` di Chaquopy, salvo le intestazioni di 2076 `.pyc` e `assets/chaquopy/build.json`.
- **Installazione:** Pixel_9 API 35 x86_64 in sessione di sola lettura: 0.11.0-alpha.1 firmata installata e avviata, poi aggiornata con `install -r` a questo APK; avvio in 15 s fino alla schermata iniziale, nessun FATAL/ANR. Nessuna società creata: conservazione dei dati con il release non provata (provata con il debug).
- **Cartella di release** `dist/release/Fuorigiri-0.12.0-rc-20261219-04/` (non pubblicata, nessun tag): installer, portabile, sorgenti e wheel native dal candidato dopo il ricontrollo dei checksum, APK firmato, `SHA256SUMS.txt` sui cinque allegati (riverificato) e `RELEASE_NOTES.md`. Output originale di Android Studio conservato in `.local/android-studio-release-20261219-04`.
- Non provato: telefono ARM64, installazione e riapertura Windows con Defender attivo.

## 19 dicembre 2026 — candidato locale rc-20261219-04 (0.12.0, Windows + Android)

- **Origine:** commit `4e5bf62` più le modifiche non registrate in un commit; albero Git del contenuto `cb92dd52b75b473d4e528041c411c97ed0a2d2bf`, identico prima delle verifiche e dopo le build (`candidate.json`: `working_tree_dirty` vero, `source_tree`). `npm ci` e frontend nuovi. Sostituisce `rc-20261219-03`. Questa registrazione è successiva e non è nello ZIP dei sorgenti.
- **Sorgenti:** Python 429 superati, 1 saltato; Python 3.12 con le versioni Android 428 superati, 2 saltati; gli altri passi di `scripts/verify.py` riusciti.
- **Windows** (`.local/candidate-windows-20261219-04`): launcher SHA-256 `91039b35…c570`; Defender su bundle e installer **senza minacce**; smoke riuscito.
- **Android** (`.local/candidate-android-20261219-04`): zipalign e firma debug verificati, release non firmato; 222 ELF con **4 non allineati a 16 KB** (già noti); scanner dei percorsi predefinito pulito, `--strict` solo percorsi upstream Chaquopy già noti.
- **Emulatore** Pixel_9 API 35 x86_64: installato sopra `rc-20261219-03` (stesso versionCode, dati conservati), hash uguale a quello compilato, strumentale **OK (2 test)**, elenco Atleti entro 12 s, Progressione aperta sulla potenza di soglia con grafico disegnato; nessun FATAL/ANR. La casella «Metrica storico» esce dal bordo destro del riquadro (solo aspetto, non corretto).
- **Confezionamento** → `dist/candidates/Fuorigiri-0.12.0-rc-20261219-04/`: 25 checksum riverificati. SHA-256: installer `96bb3fea…1105`, portabile `0d49eebc…ce84`, APK release non firmato `f3ec0841…69bc`, APK debug `1826d82c…96c4`, sorgenti `9738832d…bfae5`.
- **Non eseguiti:** tratteggio fra metodi e test a prove su Android, interfaccia inglese, firma release, installazione e riapertura Windows con Defender attivo (WIN-AV-01), PC pulito, telefono ARM64, pagine 16 KB, provider cloud reali. Galleria delle schermate non aggiornata. Nessuna pubblicazione né tag.

## 19 dicembre 2026 — progressione sulla potenza di soglia (sorgenti)

- Modelli frontend 49 superati, build riuscita. Backend non modificato, suite Python non ripetuta.
- GUI web con archivio sintetico: Progressione aperta sulla potenza di soglia; quattro serie con colori propri collegate dal tratteggio, assente da riepilogo e tabella dei valori.
- Non provati: Android, interfaccia inglese. Non inclusa in `rc-20261219-03`.

## 19 dicembre 2026 — APK 0.12.0 firmato e cartella di release da rc-20261219-03

- **Firma:** release generato e firmato dal titolare in Android Studio. `apksigner`: schema v2, `CN=Luca Bontempi, C=IT`, certificato SHA-256 `a04c6d2d…406d` (lo stesso delle alpha precedenti). `versionCode` 1200, `versionName` 0.12.0. Zipalign `-P 16` e scansione percorsi superati. **104.328.248 byte**, SHA-256 `34d52c7b1e1c01769e59f4b18984728c778bd6539b92b7aea001944f60d56c99`.
- **Confronto con il candidato:** stesse 261 voci del release non firmato di `rc-20261219-03`; in ogni file, anche dentro le `.imy` di Chaquopy, contenuto identico salvo le intestazioni di 2076 `.pyc` e `assets/chaquopy/build.json`.
- **Cartella di release** `dist/release/Fuorigiri-0.12.0-rc-20261219-03/` (non pubblicata, nessun tag): installer, portabile, sorgenti e wheel native dal candidato dopo il ricontrollo dei checksum, APK firmato, `SHA256SUMS.txt` sui cinque allegati (riverificato) e `RELEASE_NOTES.md`. Output originale di Android Studio in `.local/android-studio-release-20261219-03`.
- Non provato: installazione e avvio dell'APK firmato, anche sopra la 0.11.0-alpha.1, su emulatore o telefono.

## 19 dicembre 2026 — candidato locale rc-20261219-03 (0.12.0, Windows + Android)

- **Origine:** commit `94b83b6` più le modifiche non registrate in un commit; albero Git del contenuto `64fae02871dd1378b36c57f0f0696619ecd94a4e`, identico prima delle verifiche e dopo le build (`candidate.json`: `working_tree_dirty` vero, `source_tree`). `npm ci` e frontend nuovi. Sostituisce `rc-20261219-02`.
- **Revisione prima della build:** a parità di data l'elenco atleti sceglie la stessa soglia delle zone automatiche; `zones.csv` indica `ftp_w` quando le zone vengono dalla FTP; tre indicazioni superate corrette in AGENTS e ZONE_TEST_E_PROFILO. Casi aggiunti ai test.
- **Sorgenti:** Python 429 superati, 1 saltato; Python 3.12 con le versioni Android 428 superati, 2 saltati; gli altri passi di `scripts/verify.py` riusciti.
- **Windows** (`.local/candidate-windows-20261219-03`): launcher SHA-256 `0c3bdbf0…0752`; Defender su bundle e installer **senza minacce**; smoke «Fuorigiri Performance Lab 0.12.0: import, logo e backend HTTP verificati».
- **Android** (`.local/candidate-android-20261219-03`): zipalign e firma debug verificati, release non firmato; 222 ELF con **4 non allineati a 16 KB** (già noti); scanner dei percorsi predefinito pulito, `--strict` solo percorsi upstream Chaquopy già noti.
- **Emulatore** Pixel_9 API 35 x86_64: installato sopra `rc-20261219-02` (stesso versionCode, dati conservati), hash uguale a quello compilato, strumentale **OK (2 test)**, elenco Atleti entro 21 s con potenza di soglia, metodo e data; nessun FATAL/ANR.
- **Confezionamento** → `dist/candidates/Fuorigiri-0.12.0-rc-20261219-03/`: 25 checksum riverificati. SHA-256: installer `32e3ffed…187d`, portabile `08b0c102…9836`, APK release non firmato `62022ae5…5037`, APK debug `b8370f2e…0d6e`, sorgenti `029bacb5…518d`.
- **Non eseguiti:** nuova prova della GUI desktop dopo le due correzioni (coperte dai test), test a prove nell'app Android, firma release, installazione e riapertura Windows con Defender attivo (WIN-AV-01), PC pulito, telefono ARM64, pagine 16 KB, provider cloud reali. Galleria delle schermate non aggiornata. Nessuna pubblicazione né tag.

## 19 dicembre 2026 — potenza di soglia unica (SOGLIA-UNICA-01, sorgenti)

- **Suite:** Python 429 superati, 1 saltato (quattro gruppi in parallelo); modelli frontend 47 superati (dopo la modifica dell'elenco atleti, che non tocca il backend); build, formati, linter, versioni, core e UI comuni riusciti.
- **GUI web** (archivio sintetico `.local/qa-soglia-unica-20261219`, quattro test con i quattro metodi): dettaglio, zone, profilo, riferimenti, storici con quattro serie, correzione del test e scelta «Dichiarata come», editor del protocollo a prove; elenco atleti con valore da test a prove, da MAP, da riferimento del profilo e assente, ordinato per potenza. Nessun errore in console.
- **PDF:** generati report del test, storico e archivio e controllato il testo estratto (etichette, metodo, zone), non l'impaginazione.
- Non provato: salvataggio dalla GUI dopo il cambio «Dichiarata come», interfaccia in inglese, Android, Python 3.12, sync con client 0.10/0.11. Galleria delle schermate non aggiornata.

## 19 dicembre 2026 — test a prove: cadenza massima e tempo in zona per fase (sorgenti)

- **FIT reale** (fuori dalla repository): cadenza massima 117 e 113 rpm nelle due prove, uguale al CSV della società. Un valore mantenuto 5 s, come per la FC, darebbe 111 e 107: si usa il picco registrato.
- **Tracciato sintetico 300 + 480 + 600 + 480 + 300 s:** 960 s nelle prove, 300/600/300 s in riscaldamento, recupero e defaticamento; un picco di cadenza nel recupero non viene contato.
- **Suite:** Python 424 superati, 1 saltato (quattro gruppi in parallelo); build, formati, linter, versioni, common e modelli frontend riusciti.
- **GUI web e PDF** (archivio QA `.local/qa-prove-fasi-20261219`): colonne nel dettaglio del test e nel report. I report già esportati dei test a prove vengono rigenerati con il nuovo formato.
- Non provato: interfaccia in inglese, Android, Python 3.12, correzione dalla GUI di un test da tracciato salvato prima.

## 19 dicembre 2026 — APK 0.12.0 firmato e cartella di release da rc-20261219-02

- **Firma:** release generato e firmato dal titolare in Android Studio. `apksigner`: schema v2, `CN=Luca Bontempi, C=IT`, certificato SHA-256 `a04c6d2d…406d` (lo stesso delle alpha precedenti). `versionCode` 1200, `versionName` 0.12.0. Zipalign `-P 16` e scansione percorsi superati. **104.327.468 byte**, SHA-256 `fe196df45806b8dc5e256e28172d3e9d7f168fec476aacf1bc9be6fc426522cb`.
- **Confronto con il candidato:** stesse 261 voci del release non firmato di `rc-20261219-02`; in ogni file, anche dentro le `.imy` di Chaquopy, contenuto identico salvo le intestazioni di 2075 `.pyc` e `assets/chaquopy/build.json`.
- **Cartella di release** `dist/release/Fuorigiri-0.12.0-rc-20261219-02/` (non pubblicata, nessun tag): installer, portabile, sorgenti e wheel native dal candidato dopo il ricontrollo dei checksum, APK firmato, `SHA256SUMS.txt` sui cinque allegati (riverificato) e `RELEASE_NOTES.md`. Output originale di Android Studio in `.local/android-studio-release-20261219-02`.
- Non provato: installazione e avvio dell'APK firmato, anche sopra la 0.11.0-alpha.1, su emulatore o telefono.

## 19 dicembre 2026 — candidato locale rc-20261219-02 (0.12.0, Windows + Android)

- **Origine:** commit `94b83b6` (correzioni di sicurezza), working tree pulito prima e dopo le build. Sostituisce `rc-20261219-01`.
- **Sorgenti:** suite Python 424 superati, 1 saltato; Python 3.12 con le versioni Android 423 superati, 2 saltati; gli altri passi di `scripts/verify.py` riusciti.
- **Windows** (`.local/candidate-windows-20261219-02`): launcher SHA-256 `1696c21c…049b`; Defender su bundle e installer **senza minacce**; smoke «Fuorigiri Performance Lab 0.12.0: import, logo e backend HTTP verificati».
- **Android** (`.local/candidate-android-20261219-02`): zipalign e firma debug verificati, release non firmato; 222 ELF con **4 non allineati a 16 KB** (già noti); scanner dei percorsi predefinito pulito, `--strict` solo percorsi upstream Chaquopy già noti.
- **Emulatore** Pixel_9 API 35 x86_64: installato sopra `rc-20261219-01` (stesso versionCode, dati conservati), hash dell'APK installato uguale a quello compilato, strumentale **OK (2 test)**, elenco Atleti visibile entro 33 s al primo avvio, nessun FATAL/ANR.
- **Confezionamento** → `dist/candidates/Fuorigiri-0.12.0-rc-20261219-02/`: 25 checksum riverificati. SHA-256: installer `153439dc…a571`, portabile `e458faea…33c7`, APK release non firmato `bbf5b665…3e7b`, APK debug `cdca1a9a…dc2a`, sorgenti `bb0344a2…39b5`.
- **Non eseguiti:** rifiuto dei percorsi relativi nella GUI del pacchetto (coperto dai test), test a prove nell'app Android, firma release, installazione e riapertura Windows con Defender attivo (WIN-AV-01), PC pulito, telefono ARM64, pagine 16 KB, provider cloud reali. Nessuna pubblicazione né tag.

## 19 dicembre 2026 — candidato locale rc-20261219-01 (0.12.0, Windows + Android)

- **Origine:** commit `06b1059`, working tree pulito prima e dopo le build, `npm ci` e frontend nuovi. Le modifiche successive nel checkout (fra cui Vite 6.4.6) non sono incluse: confezionamento e sorgenti da un worktree pulito sullo stesso commit. Verifiche dei sorgenti nella sezione «test a prove: revisione prima del candidato».
- **Windows** (`.local/candidate-windows-20261219-01`): bundle con bootloader locale registrato, launcher SHA-256 `6e1fd260…5a27`; Defender su bundle e installer **senza minacce**; smoke con PATH di sistema: «Fuorigiri Performance Lab 0.12.0: import, logo e backend HTTP verificati»; installer Inno Setup in 168 s.
- **Android** (`.local/candidate-android-20261219-01`, Gradle offline in 423 s): zipalign e firma debug verificati, release non firmato; audit native 222 ELF con **4 non allineati a 16 KB** (già noti); scanner dei percorsi predefinito pulito, `--strict` solo percorsi upstream Chaquopy già noti.
- **Emulatore** Pixel_9 API 35 x86_64: aggiornamento da 0.11.0 (1100 → 1200), strumentale **OK (2 test)**. Primo avvio non confermato: dopo 30 s «System UI isn't responding» e, sotto, la schermata di attesa dell'app con «Riprova». Dopo il riavvio a freddo dell'emulatore l'avviso della System UI si è ripetuto; chiuso con «Wait», l'app era aperta sull'elenco Atleti con i dati conservati (20 atleti). Nessun FATAL/ANR dell'app.
- **Confezionamento** → `dist/candidates/Fuorigiri-0.12.0-rc-20261219-01/`: 25 checksum riverificati, ZIP integri, portabile identico al bundle, frontend identico in bundle e APK, moduli cryptography riparati presenti. SHA-256: installer `620b88af…d752`, portabile `b8cb2679…2379`, APK release non firmato `da682ac6…aa17`, APK debug `edccdb1a…a311`, sorgenti `05b2f7a5…841e`.
- **Non eseguiti:** test a prove nell'app Android, firma release con la chiave del titolare, installazione e riapertura Windows con Defender attivo (WIN-AV-01), PC pulito, telefono ARM64, pagine 16 KB, provider cloud reali. Nessuna pubblicazione né tag.

## 19 dicembre 2026 — avvisi Dependabot e code scanning (sorgenti)

- **Vite 6.4.6:** provato l'identificativo malevolo dell'avviso sui due moduli virtuali: il testo resta dentro una stringa, nessun `import` iniettato (server in modalità middleware, senza porte aperte). Build prima e dopo: 19 file con gli stessi hash. `npm audit` non segnala più Vite; resta un avviso moderato su `semver` 6.x (GHSA-rfgr-cjwv-66j6), dipendenza di sviluppo, non toccato.
- **25 avvisi CodeQL esaminati sul codice:**
  - #25 (filtro HTML): corretto; strumento manuale su pagine ufficiali Qt, non incluso nell'app.
  - #5–#24 (percorsi): la cartella è scelta dall'operatore, con API locale protetta da token; ID di inviti e recuperi validati come UUID, oggetti dei backup come hash. Nessun attraversamento di cartelle trovato. Corretti i percorsi relativi. La scelta libera della cartella è voluta: CodeQL può continuare a segnalarla.
  - #1–#2 (segreti in chiaro): falsi positivi, password pubblica del corpus sintetico.
  - #3–#4 (eccezioni): messaggi `ValueError` destinati all'operatore, senza stack trace; nessuna modifica.
- **Test:** suite Python 424 superati, 1 saltato (quattro gruppi in parallelo), compresi i nuovi test su percorsi relativi e tag insoliti; frontend 43 superati; build, formati, linter, versioni e common riusciti.
- Non provato: nuova analisi CodeQL (parte dopo il push), Python 3.12, GUI, pacchetti Windows e Android.

## 19 dicembre 2026 — test a prove: revisione prima del candidato (sorgenti)

- **Revisione del codice** da `73efdce` ad `a25827e` (TEST-PROVE-01, IMPORT-PROVE-01): tre difetti corretti, i primi due riprodotti prima con test che fallivano: finestre proposte scambiate quando la prova 2 è più forte della prova 1; campi facoltativi persi dall'analisi nella correzione da CSV; FTP stimata chiamata «dichiarata» in storici, zone e PDF.
- **Test automatici:** `scripts/verify.py` completo, 11 passi riusciti; suite Python 420 superati, 1 saltato. Nuovi test: proposte con tre coppie di potenze e tre durate del defaticamento, tracciato incompleto, correzione CSV con campo facoltativo, etichetta FTP. Versioni Android (RT-16) su Python 3.12: 412 superati, 2 saltati; ripetuti i tre file dei test a prove dopo gli ultimi ritocchi, superati.
- **GUI in inglese** su copia nuova `.local/qa-prove-20261219-02`, dati sintetici: CSV con prove a 250 e 262 W e defaticamento di 15 minuti, finestre proposte a 5:00 e 23:00, FTP 230 W; correzione del test con tracciato (prova 1 spostata di 60 s → 231,25 W, FTP 222 W); protocolli e storici. Due prove che il 14–15 dicembre risultavano non eseguite: lingua inglese e correzione di un test con tracciato.
- **Tracciati sintetici di altri protocolli** (`tests/test_effort_traces.py`, 7 test): FIT con lap e sessione per 20 minuti, 30 minuti con analisi degli ultimi 20, 3-5-7 senza lap e 2 × 8 con la seconda prova più forte; CSV per 2 × 20 e 3 × 10. Potenza irregolare e deriva della FC; medie, FTP, soglia e FTHR confrontate con un calcolo indipendente dai campioni; inizi esatti dai lap, entro 10 s senza lap; report MD/PDF. Gli stessi sei protocolli importati come storico a due file danno gli stessi riferimenti del tracciato.
- **GUI, stessi dati:** FIT da 20 minuti (finestra 20:00–40:00 proposta dal lap, FTP 249 W, FTHR 178) e import dei due CSV con 20 minuti, 3-5-7 e 30 minuti: anteprima, avviso sulla soglia diversa dal calcolo, conferma ed elenco.
- **PDF** del test con zone del protocollo controllato come immagine.
- Non provato: flussi dei test a prove su Android, WebDAV con test a prove, telefono reale. Nessuna schermata nuova in galleria.

## 19 dicembre 2026 — importazione CSV dei test a prove (IMPORT-PROVE-01, sorgenti)

- **Test automatici:** nuovo `tests/test_effort_import.py` (7 test, dati sintetici): FTP calcolata e FTHR dichiarata, correzione dello storico, correzione dall'editor senza perdita dei dati importati, differenze segnalate, protocolli 3-5-7, 20 e 30 minuti, errori e versioni, tracciato sbagliato, riga `ftp` nei protocolli, intestazioni inglesi, export reimportato senza modifiche, annullamento del lotto. Suite Python: 401 superati, 1 saltato. Build, test dei modelli, formato, linter, versioni e common riusciti.
- **File reali di athletes-test v2.6** (fuori dalla repository, archivio temporaneo eliminato): i sette CSV si importano senza errori; ripetuti, non creano doppioni. Quattro test FTP con FTP e FTHR uguali al file. `test_ftp.csv` come «Test aerobici» viene rifiutato.
- **GUI** su archivio nuovo `.local/qa-import-prove-20261219-01`, dati sintetici: scelta dei due file, anteprima con avvisi, conferma, dettaglio del test, correzione dall'editor (FTHR, cadenza e ID conservati), errore di durata in inglese con conferma disattivata. Corretta nel dettaglio l'etichetta della FTHR dichiarata.
- Non provato: Android, Python 3.12, sync e backup dei test importati (stessi tipi di record dei test a prove già verificati il 15 dicembre), PDF controllato come immagine. Messaggi di errore e avvisi dell'import restano in italiano anche nell'interfaccia inglese. Nessuna schermata nuova in galleria.

## 15 dicembre 2026 — test a prove: backup, sync e client già distribuiti (sorgenti)

- **Backup e ripristino** (`tests/test_efforts.py`, 8 superati): archivio con protocollo a prove, test manuale e test da tracciato. Backup v3 in chiaro e `.fgbak` ripristinati come archivi indipendenti con revisioni e oggetti identici; zone, report PDF e una nuova correzione funzionano.
- **Sync fra due client attuali** (cartella di scambio): fondatore e amministratore hanno gli stessi record; l'amministratore sposta una finestra del test da tracciato e il fondatore riceve la revisione con medie ricalcolate.
- **Client 0.11.0-alpha.1 (`73efdce`) e 0.10.0-alpha.1 (`fc63893`)** come amministratori invitati: sorgenti delle due versioni in worktree temporanei, interfaccia compilata dai pacchetti portabili, dati sintetici.
  - Ricevono protocollo e test; stato, zone, report del test e dell'archivio, storico e profilo rispondono senza errori.
  - Non possono correggerli: il backend vecchio rifiuta le impostazioni con campi sconosciuti (`windows`, `effort_windows`). Nella 0.11 il salvataggio resta disattivato, nella 0.10 compare un errore tecnico grezzo. Rifiutati anche l'aggiornamento da CSV e un test incrementale sul protocollo («Protocollo senza step»). Solo una richiesta costruita a mano, senza quei campi, passerebbe e azzererebbe FTP/FTHR in una nuova revisione.
  - Mostrano il test come incrementale, con «MAP —» e FTP/FTHR «dichiarate».
  - **Rischio residuo:** «Nuovo test» propone il protocollo a prove come incrementale e permette di salvarci risultati manuali con MAP (provato nella 0.11; nella 0.10 stesso codice). Nella versione attuale il test resta un test storico con MAP, separato dai test a prove negli storici. Indicazione nella guida: aggiornare tutti i dispositivi prima di creare protocolli a prove.
- Non provato: Android, WebDAV, client vecchio come fondatore, telefono reale.

## 15 dicembre 2026 — test a prove: FTHR da FC massima e zone per canale (sorgenti)

- **Test automatici:** nuovo test in `tests/test_efforts.py` (6 in tutto): frase «FTHR = 0,9 × valore più alto della FC massima delle prove 1 e 2», manuale 186/190 bpm → FTHR 171, senza FC massima nessuna FTHR, tracciato CSV → FTHR 155 (0,9 × 172), FTP con FC massima rifiutata, zone FC del protocollo e watt della società (`zone_source = mixed`, avviso sul Watt Soglia), lettura delle zone dal test e report MD/PDF. Suite Python completa: 392 superati, 1 saltato. `ruff` F/E9 e `npm run build` superati.
- **GUI** sull'archivio `.local/qa-prove-20261214-01`: la versione 1 del 2 × 8 si apre con zone del protocollo su entrambi i canali; nuova versione 2 dall'editor con FTHR da FC massima, valore più alto, coefficiente 0,9 (frase ed esempio 180 → 162 bpm) e zone watt della società (editor delle zone solo per la FC, nota sul Watt Soglia). Test manuale con la versione 2: FTP 221, FTHR 171, zone FC del protocollo, zone watt della società senza riferimento con avviso; PDF con la riga «Zone: FC schema del protocollo; potenza schema della società» (testo estratto).
- Non provato: interfaccia in inglese di queste scelte, Android, sync/backup.

## 14–15 dicembre 2026 — test aerobici a prove (TEST-PROVE-01, sorgenti)

- **Test automatici:** `tests/test_efforts.py` (5 test) con i vettori della proposta calcolati a mano: medie manuali, W/kg, limiti delle zone, prova mancante, «valore più alto», calcolo FTP da FC rifiutato, versioni non unite nei confronti, revisione, report MD/PDF, storico, rotta dei test manuali rifiutata, tracciato CSV con finestre proposte, finestra spostata di 60 s, 30 s senza potenza (copertura 93,75 %, nessuna FTP), lap che dividono le prove, zone watt della società su Watt Soglia non calcolate dalla FTP. Superati, insieme a `test_anaerobic`, `test_archive_report_layout`, `test_custom_protocols`, `test_features`, `test_fuorigiri`, `test_saved_reports`, `test_training_zones`, `test_zone_policy` (80 test). Suite Python completa: 391 superati, 1 saltato. `ruff` F/E9, `npm run build` e `test:signals` superati.
- **FIT reale** (sessione indoor di un atleta esportata da Intervals.icu, fuori dalla repository): proposte inizi a 14 s e 1103 s da lap, medie 290,1 e 269,9 W, FC 175,3 e 170,7, FTP 252 W, FTHR 173,0. Il foglio della società riporta 292/270 W e 175/171 bpm: le differenze di pochi watt vengono dalle medie di Fuorigiri, come deciso.
- **GUI** su archivio nuovo `.local/qa-prove-20261214-01` (server compilato, dati sintetici): creazione del protocollo 2 × 8 dall'editor (fasi, due righe di calcolo, frase generata, esempio 250/240 W → FTP 221, zone del protocollo dagli schemi della società), test manuale (anteprima FTP 230, 3,54 W/kg, FTHR 179; zone del protocollo nel dettaglio), test da CSV con finestre proposte a 10:00 e 28:00 evidenziate sul grafico, anteprima, salvataggio e tempo in zona; correzione del test manuale con motivo (prova 1 da 260 a 270 W → FTP 234 W, nuova revisione); zone con riferimento «FTP/FTHR stimata dal protocollo». Nessun errore in console.
- **PDF** del test e dell'archivio generati con dati sintetici e controllati come immagine: grafico con finestre numerate, riepilogo, prove, calcoli, zone, avvisi, provenienza; riepilogo dei test a prove nella scheda atleta dell'archivio.
- Non provato: Android, backup/ripristino e sync con test a prove, lingua inglese nella GUI, correzione di un test con tracciato, schermate della galleria.

## 6 dicembre 2026 — APK 0.11.0 firmato e cartella di release da rc-20261205-01

- **Firma:** release generato e firmato dal titolare in Android Studio con il keystore esistente (sorgenti `430843d`, codice identico a `73efdce`). `apksigner`: schema v2, un firmatario, `CN=Luca Bontempi, C=IT`, certificato SHA-256 `a04c6d2d…406d` (lo stesso della 0.10.0-alpha.1). `versionCode` 1100, `versionName` 0.11.0. Zipalign `-P 16` e scansione percorsi superati. **104.261.940 byte**, SHA-256 `ba5dc4b4095c771e029dbb5e6f61711044e755a74f04e059f2fcdd4e45e5d4b0`.
- **Confronto con il candidato:** stesse 261 voci del release non firmato di `rc-20261205-01`; nelle quattro `.imy` di Chaquopy stessi file e stessi contenuti, differiscono solo le intestazioni dei `.pyc`, più `assets/chaquopy/build.json`.
- **Cartella di release** `dist/release/Fuorigiri-0.11.0-rc-20261205-01/` (non pubblicata, nessun tag): installer, portabile, sorgenti e wheel native da `rc-20261205-01` dopo il ricontrollo dei suoi checksum, APK firmato, `SHA256SUMS.txt` sui cinque allegati (riverificato) e `RELEASE_NOTES.md`. Output originale di Android Studio in `.local/android-studio-release-20261205-01`.
- `scripts/release.py`, lanciato per errore con `--help` il 5 dicembre, aveva scritto in `dist/release/` uno ZIP sorgenti dal working tree non pulito, `SHA256SUMS.txt` e `release.json`, sovrascrivendo le versioni precedenti di questi due file; spostati in `.local/release-py-accidentale-20261205/`. Lo script non gestisce argomenti.
- Non provato: installazione del release firmato sopra la 0.10.0-alpha.1 su emulatore o telefono.

## 5 dicembre 2026 — candidato locale rc-20261205-01 (0.11.0, Windows + Android)

- **Origine:** commit `73efdce`, working tree pulito: codice dell'applicazione identico a `rc-20261129-01`, più documentazione riorganizzata e componenti comuni UI 0.2.10 e core 0.2.1 (cambiano solo README e NOTICE dei pacchetti). `npm ci` e build frontend nuove, `verify_versions.py` coerente su 0.11.0.
- **Prima della build:** `scripts/verify.py` completo, tutti gli 11 passi riusciti (stato con UI 0.2.10 e core 0.2.1). Versioni Android (RT-16): `py -3.12 scripts/test_android_versions.py --venv .local/android-versions-312-20261205`, **385 passati, 2 saltati**.
- **Windows** (`.local/candidate-windows-20261205-01`): bundle con bootloader locale registrato, launcher SHA-256 `92efc4c0…d96e`; Defender su bundle e installer **senza minacce**; smoke con PATH di sistema: «Fuorigiri Performance Lab 0.11.0: import, logo e backend HTTP verificati»; installer Inno Setup in 198 s.
- **Android** (`.local/candidate-android-20261205-01`, Gradle offline in 467 s): zipalign e firma debug verificati, release non firmato; audit native 222 ELF con **4 non allineati a 16 KB** (già noti); scanner dei percorsi predefinito pulito, `--strict` solo percorsi upstream Chaquopy già noti. Emulatore Pixel_9 API 35 x86_64: aggiornamento sopra l'installazione con dati conservati, strumentale **OK (2 test)**, avvio dal launcher senza FATAL/ANR, società sintetica riaperta sull'elenco Atleti.
- **Confezionamento** → `dist/candidates/Fuorigiri-0.11.0-rc-20261205-01/`: 25 checksum riverificati, ZIP integri, portabile identico al bundle, frontend identico in bundle e APK, moduli cryptography riparati presenti. SHA-256: installer `585be55a…f71a`, portabile `e8be41db…ac32`, APK release non firmato `572d26b0…5349`, APK debug `72bbca6c…2231`, sorgenti `33b9d0e1…7a47`.
- **Non eseguiti:** firma release con la chiave del titolare, installazione e riapertura Windows con Defender attivo (WIN-AV-01), PC pulito, telefono ARM64, pagine 16 KB, provider cloud reali. Nessuna pubblicazione né tag.

## 29 novembre 2026 — APK 0.11.0 firmato e cartella di release da rc-20261129-01

- **Firma:** release rigenerato e firmato dal titolare in Android Studio con il keystore esistente (sorgenti `95d7900`, codice identico a `b2b4836`). `apksigner`: schema v2, un firmatario, `CN=Luca Bontempi, C=IT`, certificato SHA-256 `a04c6d2d…406d` (lo stesso della 0.10.0-alpha.1). `versionCode` 1100, `versionName` 0.11.0. Zipalign `-P 16` e scansione percorsi superati. **104.252.828 byte**, SHA-256 `8b73eb17d46b56bef554dda09a27ab34ae0a6197bb6e406ac2ebd64ba703a384`.
- **Confronto con il candidato:** stesse 219 voci del release non firmato di `rc-20261129-01`; nelle quattro `.imy` di Chaquopy stessi file e stessi contenuti, differiscono solo le intestazioni dei `.pyc`, più `assets/chaquopy/build.json` che ne elenca le impronte.
- **Cartella di release** `dist/release/Fuorigiri-0.11.0-rc-20261129-01/` (non pubblicata, nessun tag): installer, portabile, sorgenti e wheel native da `rc-20261129-01` dopo il ricontrollo dei suoi checksum, APK firmato, `SHA256SUMS.txt` sui cinque allegati e bozza `RELEASE_NOTES.md`. Output originale di Android Studio in `.local/android-studio-release-20261129-01`.
- Non provato: installazione del release firmato sopra la 0.10.0-alpha.1 su emulatore o telefono.

## 29 novembre 2026 — candidato locale rc-20261129-01 (0.11.0, Windows + Android)

- **Origine:** commit `b2b4836`, working tree pulito (`.claude/launch.json` escluso solo in `.git/info/exclude`), `npm ci` e build frontend nuova, `verify_versions.py` coerente su 0.11.0. Build in cartelle nuove `.local/candidate-windows-20261129-02` e `.local/candidate-android-20261129-02` (sostituiscono quelle di controllo -01, compilate prima della correzione anaerobica).
- **Windows:** bundle con bootloader locale registrato; Defender su bundle e installer senza minacce; smoke con PATH di sistema riuscito («0.11.0: import, logo e backend HTTP verificati»).
- **Android:** zipalign e firma debug verificati, release non firmato; audit native 222 ELF con 4 non allineati a 16 KB (già noti); scanner dei percorsi predefinito pulito, `--strict` solo percorsi upstream Chaquopy già noti. Emulatore Pixel_9 API 35 x86_64: aggiornamento sopra l'installazione con dati conservati, strumentale **OK (2 test)**, avvio senza FATAL/ANR.
- **Confezionamento** `scripts/package_candidate.py` → `dist/candidates/Fuorigiri-0.11.0-rc-20261129-01/`: 25 checksum riverificati, ZIP integri, portabile identico al bundle, frontend identico in bundle e APK, moduli cryptography riparati presenti. SHA-256: installer `31a48e2b…1868`, portabile `96751b9f…6844`, APK release non firmato `35be05b1…2b09`, APK debug `3496b7c4…02ba`, sorgenti `0a247a75…b088`.
- **Non eseguiti:** firma release con la chiave del titolare, installazione e riapertura Windows con Defender attivo (WIN-AV-01), PC pulito, telefono ARM64, pagine 16 KB, provider cloud reali. Nessuna pubblicazione.

## 29 novembre 2026 — controlli prima del candidato 0.11 (build locali, emulatore, galleria)

- **Versioni Android (RT-16):** `py -3.12 scripts/test_android_versions.py --venv .local/android-versions-312` sui sorgenti `45f1be3`: **385 passati, 2 saltati**.
- **APK** (`.local/candidate-android-20261129-01`, debug, release non firmato e test strumentale, Gradle offline, sorgenti `45f1be3`): zipalign e firma debug verificati, release non firmato come atteso. Audit native `--require-16k`: 222 ELF, **4 non allineati a 16 KB** (gli stessi già noti: FreeType Chaquopy entrambe le ABI, OpenBLAS/libpng x86_64). Scanner dei percorsi: predefinito pulito; `--strict` trova solo i percorsi dei builder upstream Chaquopy già noti.
- **Emulatore** Pixel_9, API 35 x86_64, pagine 4 KB: APK installato sopra la versione precedente con dati conservati; strumentale **OK (2 test)**; avvio dal launcher senza FATAL/ANR, società sintetica riaperta. Non provati: ARM64 reale, pagine 16 KB, flussi 0.11 su Android.
- **Windows** (`.local/candidate-windows-20261129-01`, bundle PyInstaller con bootloader locale registrato): moduli dei riferimenti e correzione del messaggio anaerobico presenti nel PYZ; Defender sul bundle e sull'installer `Fuorigiri-0.11.0-windows-x64-setup.exe` (`.local/installer-windows-20261129-01`) **senza minacce**; smoke con PATH di sistema: «Fuorigiri Performance Lab 0.11.0: import, logo e backend HTTP verificati». Non eseguiti: installazione e riapertura con protezioni attive (WIN-AV-01), PC pulito.
- **Galleria:** dieci catture Qt WebEngine 1280 × 800 dal corpus nuovo `.local/qa-galleria-20261129-01`, controllate visivamente ([provenienza](screenshots/README.md)). Anteprime di import anaerobici, appartenenze, antropometria e riferimenti; correzione dello storico (2 da aggiornare, 2 invariati); profilo con la FC 214 non attendibile esclusa dalla FC massima (201).
- **Correzione trovata durante le catture:** l'import anaerobico con un atleta eliminato mostrava l'errore `'SIM-1-018'`; ora un messaggio esplicito, con un controllo aggiunto in `tests/test_features.py`. Inclusa nella build Windows, **non nell'APK** (compilato prima).
- **Suite Python completa** dopo la correzione: **386 passati, 1 saltato**.
- Nessun candidato confezionato, firmato o pubblicato.

## 28 novembre 2026 — import CSV dei riferimenti (FC-OSS-01) e viste di gruppo (UI-VUOTI-01) (sorgenti)

- **Test automatici:** due test nuovi in `tests/test_csv_correction.py`: quattro riferimenti sintetici importati nello stesso record atleta con fonte CSV, FC non attendibile (214 bpm) conservata ma esclusa dalla FC massima di riferimento (201 bpm), secondo caricamento dello stesso file tutto saltato, correzione per `riferimento_id` (201 → 203 bpm) con differenze sulle colonne `valore` e `note`; intestazioni inglesi, stima rifiutata, FC fuori intervallo, segnale attendibile su un riferimento di potenza, atleta inesistente, modello con intestazioni canoniche.
- **GUI web** (archivio QA `.local/qa-011-import`, dati sintetici): scelta del tracciato in Archivio e scambio → Importa, anteprima con tipo, valore, metodo e stato, contesto e «segnale non attendibile», errore della riga con stima. Conferma non eseguita dalla GUI (coperta dai test). Build frontend riuscita dopo le modifiche alle viste di gruppo; queste non sono state riaperte nella GUI.
- **`scripts/verify.py` completo:** tutti gli 11 passi riusciti.
- Limiti: Android non provato; schermate della galleria non rinnovate.

## 27 novembre 2026 — ZONE-04, SOGLIA-STIMA-01, FC-OSS-01, UI-ARCHIVIO-01, UI-VUOTI-01, FIT-COMPAT-01, REL-011-01 (sorgenti)

- **Test automatici:** nuovo `tests/test_zone_policy.py` (5 test): periodi predefiniti v1/v2 e confini FC della guida (FTHR 180 bpm → Z4 169,2–183,6 bpm); periodo «anche al passato» che cambia la lettura dei test senza tracciato ma non di quelli con tracciato, periodo «dal giorno» senza effetto sul passato, predefinito v2 che non sostituisce zone salvate; stime con gli esempi della guida (240/253 W → 190 W con 0,80; 240/258 W → 185 W con 0,75 e 190 W con 0,775; FTHR 0,91 × 200 = 182); FC mantenuta 5 s che ignora picchi e interruzioni; API di schemi, periodi, riferimenti, stima FTHR, zone automatiche del profilo ed eliminazione recuperabile. `tests/test_fit_corpus.py` saltato: nessun FIT reale nel corpus. Suite Python prima delle ultime modifiche solo frontend/versione: **384 passati**.
- **GUI web** (archivio QA `.local/qa-011-import`, dati sintetici): schede di Archivio e scambio; Impostazioni società con schemi in vigore (v2), cambio del predefinito «anche ai test passati» → test storico del 2024 letto con v2 e indicazione delle zone salvate v1; profilo con riferimenti dai test, stima della soglia dal test (0,8 × 231,3 W → 185 W) salvata e usata dalle zone automatiche. Errore trovato e corretto durante la prova: pagina bianca per un effetto React che restituiva una promessa.
- **Versione:** `verify_versions.py` coerente su **0.11.0**.
- **`scripts/verify.py` completo sullo stato finale dei sorgenti:** tutti gli 11 passi riusciti (versioni, UI comune, core, hash del lockfile, ruff, formato Python e frontend, build con `tsc`, pytest, test dei modelli frontend, `git diff --check`).
- Limiti: nessuna verifica Android né build; vista di gruppo non rivista per UI-VUOTI-01; **schermate della galleria non rinnovate** (le catture del pannello di prova risultavano tagliate); stime con FIT reali non provate.

## 27 novembre 2026 — CSV-LINGUA-01 e STORICO-CORR-01 (sorgenti)

- **Test automatici:** nuovo `tests/test_csv_correction.py` (5 test: intestazioni inglesi e modelli, file misti rifiutati, alias `map_w`/`map_alt_w` con avviso, colonna precedente e nuova insieme rifiutate, aggiornamento con differenze, revisione, motivo, zone adottate elencate, anteprima superata rifiutata con 409, anagrafiche e protocolli). Suite Python completa: **379 passati**. Build frontend riuscita.
- **Prova su dati reali in archivio temporaneo** (cartella temporanea fuori dalla repository): CSV di athletes-test precedenti alla v2.4 importati in modalità normale (23 atleti, 103 rilevazioni, protocolli, 51 aerobici con 2 avvisi di colonna precedente, 38 anaerobici), poi CSV v2.5 in modalità correzione: 1 anagrafica, 7 protocolli, **51 test aerobici aggiornati** (40 MAP, 24 coefficienti, 43 soglie), 38 anaerobici invariati, nessun errore. Esempio: 12/03/2024 MAP 270 → 240 W, Pint 272 → 241,3 W, massimo a referto 270 W separato, soglia 216 → 192 W. Rampa di AER-SIM-CY2 registrata (80 W, +10 W, 60 s) in una seconda revisione del protocollo.
- **GUI web** (archivio QA nuovo `.local/qa-011-import`, dati sintetici): scelta dell'operazione, anteprima delle modifiche colonna per colonna, conferma con motivo predefinito, dettaglio del test con Pstep, Pint e massimo a referto distinti.
- Limiti: correzione **non applicata all'archivio reale** dell'utente; vista Android non provata; i messaggi del backend con parti variabili (codici protocollo, colonne) restano in italiano anche nell'interfaccia inglese.

## 21 novembre 2026 — APK firmato e cartella di release da rc-20261121-04

- **Firma:** release rigenerato e firmato dal titolare in Android Studio con il keystore esistente. `apksigner`: schema v2, un firmatario, `CN=Luca Bontempi, C=IT`, certificato SHA-256 `a04c6d2d…406d` (lo stesso del 20 novembre). Zipalign `-P 16` e scansione percorsi superati. **104.067.356 byte**, SHA-256 `05ca1542444c7f3def837e414ff94891268ea8d1e7393be1011b930669475088`.
- **Confronto con il candidato:** stesse 4.679 voci del release non firmato di `rc-20261121-04`, contenuti delle `.imy` compresi (anche `report_zip`); differiscono solo le intestazioni dei `.pyc` e `assets/chaquopy/build.json`, che ne elenca le impronte.
- **Cartella di release** `dist/release/Fuorigiri-0.10.0-alpha.1-rc-20261121-04/` (non pubblicata): installer, portabile, sorgenti e wheel native da `rc-20261121-04` dopo il ricontrollo dei suoi checksum, APK firmato, `SHA256SUMS.txt` sui cinque allegati e `RELEASE_NOTES.md` invariato. Output originale di Android Studio in `.local/android-studio-release-20261121-04`. Le cartelle da `rc-20261121-02` e `rc-20261121-03` restano come preparazioni superate.
- Tag `v0.10.0-alpha.1` spostato su `fc63893`.
- Non provato: installazione del release firmato su emulatore o telefono.

## 21 novembre 2026 — consegna rc-20261121-04 (Windows + Android)

Candidato nuovo `dist/candidates/Fuorigiri-0.10.0-rc-20261121-04/`, prodotto **0.10.0**, commit `fc63893` con working tree pulito, verificato anche al confezionamento: `rc-20261121-03` con REPORT-ZIP-01 reso compatibile con Python 3.12. Su richiesta dell’utente sostituisce `rc-20261121-03` come base della release `v0.10.0-alpha.1`; la cartella di release preparata da `rc-20261121-03` è superata. Nessuna pubblicazione o firma.

- Verifiche sullo stesso codice (sezione REPORT-ZIP-01 su Python 3.12): `scripts/verify.py` completo **374 passati**; `test_android_versions.py` su 3.12 **373 passati, 1 saltato**.
- **Windows:** PyInstaller in nuova `.local/candidate-windows-20261121-05` con bootloader locale, Inno Setup in 146 s. Smoke con PATH ristretto e dati QA nuovi: import, logo e backend HTTP in 6,8 s. Defender attivo, definizioni **1.463.398.0**: bundle, installer e intera consegna senza rilevamenti. Launcher SHA-256 `9435e203967ede7e30b8abcfb7cfa32cb8b8885f7def80c36670cadb23ac16db`.
- **Android:** JDK 21/Gradle 8.13 offline, nuova `.local/candidate-android-20261121-05` (318 s). Debug con certificato di test invariato; release non firmato; zipalign `-P 16` superato; scansione percorsi del release pulita; audit 222 ELF, 4 non conformi a 16 KB (invariati). Emulatore Pixel_9 API 35 x86_64: prima installazione subito dopo l’avvio fallita senza messaggio, ripetuta e riuscita; `OfflineRuntimeTest` **OK (2 tests)**, avvio dal launcher senza errori.
- **Contenuti:** correzione 3.12 presente nello ZIP sorgenti, `report_zip` nel bundle e in `app.imy`; ZIP sorgenti, portabile e documenti della consegna senza riferimenti alle segnalazioni, percorsi personali o email; frontend identico in Windows e APK, `_rust.abi3.so` riparati presenti, portabile identico al bundle; **25 checksum** e CRC verificati.
- Installer: **197.929.935 byte**, SHA-256 `c9d5f91640aa29f26d6ddeecd6f4bdaaa4342dff1b5dab13ff6421b7c4e11294`.
- Portabile: **282.001.292 byte**, SHA-256 `20fc39fba1294b2b85da9aed87d425facf8e35524d872dd2c312f594e3bedbaf`.
- Debug test: **105.122.775 byte**, SHA-256 `f64dd2a2fa86b8eceaab0838965b12aecadba0de78f1c25301b74eecc991f9ab`.
- Release non firmato: **104.058.664 byte**, SHA-256 `66967516603afe9c497c12b27631278e759d02003c9dd9e3a13b6898fbf490a1`.
- Sorgenti: **6.963.221 byte**, SHA-256 `2d32ee572fde477b33f63ac75e972289774493336adc9b3264854c4fa84bcbcc`; wheel native invariate (`7da8b2ea…9909`).
- Non provati: firma release, installazione con Defender attivo, Windows pulito, ARM64 su dispositivo reale.

## 21 novembre 2026 — REPORT-ZIP-01 su Python 3.12

- **Riscontro dal CI** (`test_android_versions.py`, Python 3.12 con le versioni delle librerie Android): 20 test falliti, tutti con `AttributeError: 'ZipInfo' object has no attribute 'compress_level'` in `report_zip.py`. L’attributo pubblico esiste solo da Python 3.13; su 3.12 `ZipInfo` ha uno slot privato e l’assegnazione fallisce. Ogni report Markdown ed export CSV era quindi rotto su 3.12, versione ammessa da `requires-python`.
- **Correzione:** il livello di compressione dell’archivio passa ora da `ZipFile.writestr`, che lo imposta su tutte le versioni; prima veniva assegnato direttamente a `ZipInfo`. Il valore è comunque `None`.
- **Byte invariati sul prodotto:** ZIP di prova identico prima e dopo la correzione con Python 3.13 (runtime Chaquopy di Android) e 3.14 (desktop); su 3.12 ora coincide con 3.13. I binari di `rc-20261121-03` (3.14 e 3.13) non erano colpiti; lo ZIP dei sorgenti contiene il codice precedente.
- `py -3.12 scripts/test_android_versions.py --venv .local/android-versions-312-20261121b`: **373 passati, 1 saltato**. `scripts/verify.py` completo (3.14): **374 passati**, tutti i passi riusciti.
- Limite: il controllo locale prima del candidato non includeva `test_android_versions.py`, che gira solo nel CI; l’errore è emerso solo lì.

## 21 novembre 2026 — APK firmato e cartella di release da rc-20261121-03

- **Firma:** release rigenerato e firmato dal titolare in Android Studio con il keystore esistente. `apksigner`: schema v2, un firmatario, `CN=Luca Bontempi, C=IT`, certificato SHA-256 `a04c6d2d…406d` (lo stesso del 20 novembre). Zipalign `-P 16` e scansione percorsi superati. **104.066.524 byte**, SHA-256 `312a1236dfead680d427f18f39591f136a16f078721559867d2cb9de35e4a4c2`.
- **Confronto con il candidato:** stesse 4.679 voci del release non firmato di `rc-20261121-03`, contenuti delle `.imy` compresi (anche `report_zip`); differiscono solo le intestazioni dei `.pyc` e `assets/chaquopy/build.json`, che ne elenca le impronte.
- **Cartella di release** `dist/release/Fuorigiri-0.10.0-alpha.1-rc-20261121-03/` (non pubblicata): installer, portabile, sorgenti e wheel native da `rc-20261121-03` dopo il ricontrollo dei suoi checksum, APK firmato, `SHA256SUMS.txt` sui cinque allegati e `RELEASE_NOTES.md` invariato. Output originale di Android Studio in `.local/android-studio-release-20261121-03`. La cartella da `rc-20261121-02` resta come preparazione superata.
- Tag `v0.10.0-alpha.1` spostato su `0a6c4be`.
- Non provato: installazione del release firmato su emulatore o telefono.

## 21 novembre 2026 — consegna rc-20261121-03 (Windows + Android)

Candidato nuovo `dist/candidates/Fuorigiri-0.10.0-rc-20261121-03/`, prodotto **0.10.0**, commit `0a6c4be` con working tree pulito, verificato anche al confezionamento: `rc-20261121-02` più REPORT-ZIP-01 (ZIP dei report deterministici). Su richiesta dell’utente sostituisce `rc-20261121-02` come base della release `v0.10.0-alpha.1`; la cartella di release preparata da `rc-20261121-02` è superata. Nessuna pubblicazione o firma.

- `scripts/verify.py` completo: tutti i passi riusciti, **374 Python passati**, 43 frontend, build `tsc`/Vite.
- **Windows:** PyInstaller in nuova `.local/candidate-windows-20261121-04` con bootloader locale, Inno Setup in 199 s. Smoke con PATH ristretto e dati QA nuovi: import, logo e backend HTTP in 6,1 s. Defender attivo, definizioni **1.463.398.0**: bundle, installer e intera consegna senza rilevamenti. Launcher SHA-256 `1d8885b3c5cd021fb8e69094e0258175a68acb2146ab859f6930308e9c27cd2a`.
- **Android:** JDK 21/Gradle 8.13 offline, nuova `.local/candidate-android-20261121-04` (372 s). Debug con certificato di test invariato; release non firmato; zipalign `-P 16` superato; scansione percorsi del release pulita (in modalità strict restano i percorsi noti dei builder Chaquopy); audit 222 ELF, 4 non conformi a 16 KB (invariati). Emulatore Pixel_9 API 35 x86_64: prima installazione subito dopo l’avvio fallita senza messaggio, ripetuta e riuscita; `OfflineRuntimeTest` **OK (2 tests)**, avvio dal launcher senza errori.
- **Contenuti:** `report_zip` presente nel bundle Windows, in `app.imy` dell’APK e nello ZIP sorgenti; ZIP sorgenti, portabile e documenti della consegna senza riferimenti alle segnalazioni, percorsi personali o email; frontend identico in Windows e APK, `_rust.abi3.so` riparati presenti, portabile identico al bundle; **25 checksum** e CRC verificati.
- Installer: **197.917.442 byte**, SHA-256 `61c87f2d93a9b3c0222cb50e262e66cb1eb5ef6e205710c08357d68022d410f5`.
- Portabile: **281.999.642 byte**, SHA-256 `5773e1aef6c9fda7dfe54d1873de0cc71e13fd70626bd6c87532c250a81ac8c8`.
- Debug test: **105.122.407 byte**, SHA-256 `05401c06fb2c6ba7f0528e2e3521910112ba0ec09fc1d4feae16d2da3b371226`.
- Release non firmato: **104.058.796 byte**, SHA-256 `a10d3ae430169804efb085dc3ef8d82590416bb0e67b1d9b5917a6bd4b1568cd`.
- Sorgenti: **6.961.643 byte**, SHA-256 `49eb3a6cf2fe9c5a6e2e89e55041b8f84ed4efd64dc9baf1a4c6e28ed5e11576`; wheel native invariate (`7da8b2ea…9909`).
- Non provati: firma release, installazione con Defender attivo, Windows pulito, ARM64 su dispositivo reale.

## 21 novembre 2026 — ZIP dei report deterministici (REPORT-ZIP-01)

- **Causa:** `ZipFile.writestr` per nome usa l'ora corrente e `ZipFile.write` (logo) data e permessi del file; due generazioni in secondi diversi davano byte e `file_sha256` diversi.
- **Prima della correzione** (commit `0e3f900`, checkout principale): `tests/test_features.py::test_revision_manual_report_and_lifecycle` ripetuto da solo 30 volte, **21 passati, 9 falliti**.
- **Dopo la correzione:** stesso test 30 volte consecutive, **30 passati, 0 falliti**. Controllo diretto di `report_zip`: due ZIP generati a 2,1 s di distanza identici byte per byte, membri con data 1980-01-01, deflate, modo `0o600`, sistema di origine Unix.
- `scripts/verify.py` completo riuscito: **374 test Python**, build `tsc`/Vite, test dei modelli frontend, formati e `git diff --check`.
- Limiti: report salvati prima della correzione restano con i loro byte e `file_sha256` (se il file locale manca, quello rigenerato differisce nei soli metadati ZIP); byte identici solo con la stessa versione di zlib e degli strumenti grafici; PDF (data di creazione reportlab), backup e pacchetti di recupero non resi deterministici; nessun binario ricompilato.

## 21 novembre 2026 — APK firmato e cartella di release da rc-20261121-02

- **Firma:** release rigenerato e firmato dal titolare in Android Studio con il keystore esistente. `apksigner`: schema v2, un firmatario, `CN=Luca Bontempi, C=IT`, certificato SHA-256 `a04c6d2d…406d` (lo stesso del 20 novembre). Zipalign `-P 16` e scansione percorsi superati. **104.066.044 byte**, SHA-256 `9663b12e357496e205ac76b211d1c8b22126dcba8192138202304bc52847a678`.
- **Confronto con il candidato:** stesse 4.678 voci del release non firmato di `rc-20261121-02`, contenuti delle `.imy` compresi; differiscono solo le intestazioni dei `.pyc` e `assets/chaquopy/build.json`, che ne elenca le impronte. A differenza della mattina, `certifi` coincide con il candidato.
- **Cartella di release** `dist/release/Fuorigiri-0.10.0-alpha.1-rc-20261121-02/` (non pubblicata): installer, portabile, sorgenti e wheel native da `rc-20261121-02` dopo il ricontrollo dei suoi checksum, APK firmato, `SHA256SUMS.txt` sui cinque allegati e `RELEASE_NOTES.md` invariato rispetto alla release eliminata. Output originale di Android Studio spostato in `.local/android-studio-release-20261121-02`.
- Non provato: installazione del release firmato su emulatore o telefono (il contenuto coincide con il debug provato sull'emulatore, ma firma e aggiornamento sopra la versione firmata precedente non sono stati riprovati).

## 21 novembre 2026 — consegna rc-20261121-02 (Windows + Android)

Candidato nuovo `dist/candidates/Fuorigiri-0.10.0-rc-20261121-02/`, prodotto **0.10.0**, commit `0e3f900` con working tree pulito, verificato anche al confezionamento. Stesso codice di `rc-20261121-01`: cambiano solo i documenti, senza le segnalazioni inviate a Microsoft, dopo la riscrittura della storia. Sostituisce `rc-20261121-01`, i cui allegati Windows e ZIP sorgenti contenevano ancora quei documenti; la release `v0.10.0-alpha.1` costruita su di esso è stata eliminata dall’utente. Nessuna pubblicazione o firma.

- `scripts/verify.py` completo: tutti i passi riusciti tranne un test Python, **373 passati / 1 fallito**, 43 frontend, build `tsc`/Vite. Il fallimento (`test_revision_manual_report_and_lifecycle`) è intermittente, circa 1 su 5 ripetendo il solo test: il report Markdown rigenerato è uno ZIP scritto con `writestr` per nome, che usa l’ora corrente, e differisce byte per byte se la rigenerazione cade in un secondo diverso. Codice invariato rispetto a `rc-20261121-01`; da correggere a parte.
- **Windows:** PyInstaller in nuova `.local/candidate-windows-20261121-03` con bootloader locale, Inno Setup in 144 s (una prima build in `-02` è stata interrotta da un riavvio della sessione ed è conservata incompleta). Smoke con PATH ristretto e dati QA nuovi: import, logo e backend HTTP. Defender attivo, protezione in tempo reale attiva, definizioni **1.463.398.0**: bundle, installer e intera consegna senza rilevamenti. Launcher SHA-256 `febf062f8cffb1e1f75e10d1ca0254e3cebdaeb7fc1a7255f69d2ad6cc383758`.
- **Android:** JDK 21/Gradle 8.13 offline, nuova `.local/candidate-android-20261121-03` (364 s). Debug con certificato di test invariato; release non firmato; zipalign `-P 16` superato; scansione percorsi del release pulita (in modalità strict restano i percorsi noti dei builder Chaquopy); audit 222 ELF, 4 non conformi a 16 KB (invariati). Emulatore Pixel_9 API 35 x86_64: aggiornamento sopra la versione precedente, `OfflineRuntimeTest` **OK (2 tests)**, avvio dal launcher senza errori.
- **Contenuti:** documenti nel bundle identici a quelli del commit; ZIP sorgenti, portabile e documenti della consegna senza riferimenti alle segnalazioni, percorsi personali o email; frontend identico in Windows e APK, `_rust.abi3.so` riparati presenti, portabile identico al bundle; **25 checksum** e CRC verificati.
- Installer: **197.905.835 byte**, SHA-256 `5f46ddb47a9936780422a75e5dc30220068bb8ecb10dd578155094fe3df2f16f`.
- Portabile: **281.996.257 byte**, SHA-256 `04dc593a455edb8727fb97e625487dd90d808722ef3eec8809e63fd62145ffb3`.
- Debug test: **105.120.235 byte**, SHA-256 `ee571133189d2cc1de250bc6610d80a2c8366576a08c1a60cd2035c99417d564`.
- Release non firmato: **104.058.344 byte**, SHA-256 `f6a8239d58b5bd96d1e87a04ef224189ccc0346d51db1a50751ccd1b0ff93e0e`.
- Sorgenti: **6.957.872 byte**, SHA-256 `0fe44241d8b98c8aa70df89dbd14937b1c4c7b49d3cb1ac82f394d0b6c4b8e79`; wheel native invariate (`7da8b2ea…9909`).
- Non provati: firma release, installazione con Defender attivo, Windows pulito, ARM64 su dispositivo reale.

## 21 novembre 2026 — APK firmato e cartella di release da rc-20261121-01

- **Firma:** release rigenerato e firmato dal titolare in Android Studio con il keystore esistente. `apksigner`: schema v2, un firmatario, `CN=Luca Bontempi, C=IT`, certificato SHA-256 `a04c6d2d…406d` (lo stesso del 20 novembre). Zipalign `-P 16` e scansione percorsi superati. **104.067.008 byte**, SHA-256 `91095c6f1aefaf565bbc5fa22839758ca1233d831392217b008c7be2e28feceb`.
- **Differenza dichiarata dal candidato:** stesse 261 voci del release non firmato di `rc-20261121-01`; oltre alle sole intestazioni dei `.pyc`, la ricompilazione di Android Studio ha installato `certifi` **2026.11.20** invece di 2026.10.23 (pubblicato il giorno prima). `certifi` è una dipendenza secondaria non fissata in `android/requirements.txt` e contiene solo l’elenco delle autorità di certificazione; codice, librerie native, frontend e altre dipendenze sono identici. Accettato dall’utente; fissare tutte le dipendenze secondarie Android è un seguito per la prossima versione.
- **Runtime:** emulatore Medium_Phone API 37 x86_64 con il release firmato del 20 novembre installato: aggiornamento con `adb install -r` riuscito senza disinstallare (stessa chiave, stesso versionCode), società sintetica e dati conservati, avvio senza errori. Non sostituisce A-11 (serve un versionCode crescente).
- **Cartella di release** `dist/release/Fuorigiri-0.10.0-alpha.1-rc-20261121-01/` (non pubblicata, la precedente `dist/release/Fuorigiri-0.10.0-alpha.1/` è conservata): installer, portabile, sorgenti e wheel native da `rc-20261121-01` dopo il ricontrollo dei suoi checksum, APK firmato, `SHA256SUMS.txt` sui cinque allegati e `RELEASE_NOTES.md` con una riga su REPORT-LOCALE-01. Output originale di Android Studio spostato in `.local/android-studio-release-20261121-01`.

## 21 novembre 2026 — consegna rc-20261121-01 (Windows + Android)

Candidato nuovo `dist/candidates/Fuorigiri-0.10.0-rc-20261121-01/`, prodotto **0.10.0**, commit `ccc50ce` (FIT-SESSIONE-01, REPORT-LOCALE-01 sopra `rc-20261120-02`) con working tree pulito, verificato anche al confezionamento. Nessuna pubblicazione o firma.

- `scripts/verify.py` completo: tutti i passi riusciti, **374 Python passati**, **43 frontend passati**, build `tsc`/Vite.
- **Windows:** PyInstaller in nuova `.local/candidate-windows-20261121-01` (439 s) con bootloader locale, Inno Setup in 224 s. Smoke con PATH ristretto e dati QA nuovi: import, logo e backend HTTP in 11,9 s. Defender attivo, definizioni **1.463.390.0**: bundle, installer e intera consegna senza rilevamenti. Launcher SHA-256 `a3649187994590a6415b1b38708e008142274e67255acef063226cceb6cb1eac`.
- **Android:** JDK 21/Gradle 8.13 offline, nuova `.local/candidate-android-20261121-01` (372 s). Debug con certificato di test invariato; release non firmato; zipalign `-P 16` superato; scansione percorsi del release pulita; audit 222 ELF, 4 non conformi a 16 KB (invariati). Emulatore Pixel_9 API 35 x86_64: la prima installazione, subito dopo l’avvio dell’emulatore, è fallita senza messaggio e i test hanno girato sulla versione precedente (1 fallimento, non attribuibile al candidato); dopo un nuovo avvio installazione riuscita, `OfflineRuntimeTest` **OK (2 tests)** e avvio dal launcher senza errori.
- **Contenuti:** frontend identico in Windows e APK, `_rust.abi3.so` riparati presenti, portabile identico al bundle, ZIP sorgenti senza percorsi personali, account, email o ID Intervals; **25 checksum** e CRC verificati.
- Installer: **197.916.918 byte**, SHA-256 `efb1284cfc26790608cf3597270e53956ad7de6a89cd36fd7b81d841f4154c51`.
- Portabile: **281.995.832 byte**, SHA-256 `311a6be35ddb0066f9c6292eafc759240142f93455ffb5dd594e649aadb69cd1`.
- Debug test: **105.128.539 byte**, SHA-256 `09bd25312b9f44bc9edb0eb8b9b876b8ab548c2bc453dadb09a4deb0320e8984`.
- Release non firmato: **104.067.128 byte**, SHA-256 `637b7f71cd90247e79c188047c6817bc620d9ad94b35d056346f2a2c7864f6ac`.
- Sorgenti: **6.957.214 byte**, SHA-256 `f242becf0f7cb1056469fbc0cfb4a53985e28288000ba728b6fa5e7abaddc724`; wheel native invariate (`7da8b2ea…9909`).
- Non provati: firma release, installazione con Defender attivo, Windows pulito, ARM64 su dispositivo reale.

## 20 novembre 2026 — FIT con fine sessione uguale all'inizio (FIT-SESSIONE-01)

- FIT reale di un ramp test MyWhoosh fornito dall'utente (non incluso nella repository): CRC valido, una sessione, 1734 record a 1 s, `start_time` = `timestamp` = inizio, `total_elapsed_time` 1734 s. Prima della correzione `decode_fit(session_index=0)` falliva («FIT privo di un tracciato temporale utilizzabile»); dopo, 1734 campioni, 1733 s, `session_bounds = elapsed_time`. Stesso esito con `POST /api/v1/traces` e `session_index=0` (come la UI) su un archivio temporaneo nuovo: 200.
- Nuovo test `test_session_end_rebuilt_from_declared_elapsed_time` con FIT sintetico: fine ricostruita dalla durata, durata più breve che limita i campioni, durata zero bloccante.
- `scripts/verify.py` completo riuscito: **374 test Python**, build `tsc`/Vite, test dei modelli frontend, formati e `git diff --check`.
- Limiti: nessun collaudo GUI dell'intero flusso fino all'analisi del test; gli avvisi del decodificatore FIT non sono mostrati nella UI; nessun binario ricompilato.

## 20 novembre 2026 — report solo metadati nello scambio (REPORT-LOCALE-01)

- Diagnosi reale fornita dall'utente con il pannello della fase 0: 66,9 MB, 443 file; 10 report pari a 44,7 MB nei pacchetti v1 e i loro blocchi v2 per 19,5 MB; 365 revisioni in 730 copie fra due dispositivi. Dettaglio in SYNC_SPAZIO_REMOTO.md.
- `scripts/verify.py` completo riuscito: **373 test Python**, build `tsc`/Vite, test dei modelli frontend, formati e `git diff --check`.
- Nuovi test: `test_saved_reports.py` (report salvato da un admin, scambio v1 e v2 senza il file nella cartella remota, record identico sull'altro dispositivo senza file, elenco con `file_available`/`saved_by`, download riuscito sul dispositivo d'origine e 422 con messaggio esplicito sull'altro); `test_features.py` (report di un test con file locale rimosso rigenerato con lo stesso contenuto, senza un secondo record). Il test preesistente sull'allegato mancante dei report vecchi resta verde.
- GUI web: archivi QA nuovi `.local/qa-report-locale-20261120/fondatore` e `/collaboratore` (società «Report QA - SIMULAZIONE», report PDF di archivio di 145.623 byte salvato dal fondatore, scambio v2 su cartella). Collaboratore: scheda con «File: Solo sul dispositivo di Fondatore QA», clic su Scarica → banner con il messaggio, nessun file. Fondatore: «Su questo dispositivo», download 200.
- Limiti: nessuna prova su WebDAV reale, Android o con client precedenti; nessun binario ricompilato.

## 20 novembre 2026 — candidato rc-20261120-02 e cartella di release v0.10.0-alpha.1 (non pubblicata)

Candidato nuovo `dist/candidates/Fuorigiri-0.10.0-rc-20261120-02/`, prodotto **0.10.0**, commit `8e9de2d` con working tree pulito (anche al confezionamento): `rc-20261120-01` più SYNC-SPAZIO-01 fasi 0–1. Su richiesta dell’utente la preparazione di release da `rc-20261120-01` non verrà pubblicata: la prima pre-release pubblica è `v0.10.0-alpha.1`, da questo candidato. Nessuna pubblicazione eseguita.

- `scripts/verify.py` completo riuscito sullo stesso codice (372 test Python, build `tsc`/Vite, test dei modelli frontend); `verify_versions.py` coerente.
- **Windows:** PyInstaller in nuova `.local/candidate-windows-20261120-02` (319 s), Inno Setup in output nuovo (121 s), stesso bootloader locale. Smoke con PATH ristretto e dati nuovi `.local/qa-windows-package-20261120-02`: import, logo e backend HTTP in 4,9 s. Defender, definizioni **1.463.384.0**: bundle e installer senza rilevamenti (non dimostra l’esito in installazione). Launcher SHA-256 `f7ed4824a843e831b19374916ad14120a454a69591d770d3ac46ee59512cce4a`. PYZ con `cycling_test.sync_space` e `sync_v2`.
- **Android:** JDK 21/Gradle 8.13 offline, `clean assembleRelease assembleDebug assembleDebugAndroidTest` in 201 s, APK copiati in nuova `.local/candidate-android-20261120-02`. Debug con certificato di test invariato `89d904a5…09e160b3`; release non firmato; zipalign `-P 16` superato su entrambi; scansione percorsi del release pulita; audit 222 ELF, 4 non conformi a 16 KB (invariati). `app.imy` con `sync_space` e `sync_v2`. Emulatore Pixel_9 API 35 x86_64: aggiornamento sopra l’installazione esistente con dati conservati, `OfflineRuntimeTest` **OK (2 tests)**, avvio dal launcher con elenco atleti della copia sintetica dopo circa 30 s (primo avvio dopo l’aggiornamento).
- **Contenuti:** 19 asset frontend identici a `frontend/dist` nel bundle e in entrambi gli APK; portabile identico al bundle (3.813 file); CRC ZIP e **25 checksum** verificati; ZIP sorgenti senza percorsi personali né email, con i file di SYNC-SPAZIO-01.
- Installer: **197.908.876 byte**, SHA-256 `7664cac7ef1a714229661c44b6dd0cd9f7a5b31ed37b163e70b4bc3d43afd65a`.
- Portabile: **281.988.577 byte**, SHA-256 `747f293d73c2bf86b604066897e16eb4c22f647d560a852230c98a1133d4447a`.
- Debug test: **105.128.891 byte**, SHA-256 `526fa71c78d2360e94c0c192fb93aba45fd1bd2470fd2383f2e55571b37ed893`.
- Release non firmato: **104.051.052 byte**, SHA-256 `b633c087b1e76c5b0430bac225a7c2052bb9cdbf62e0bb5e464340bac1bf9828`.
- Sorgenti: **6.942.116 byte**, SHA-256 `7a770f2f2b50d6c3dc13ce731116f1c52ed2e2dbf843c5748ca049769c00c7b5`.
- **Cartella di release** `dist/release/Fuorigiri-0.10.0-alpha.1/` (non pubblicata): installer, portabile, sorgenti e wheel native copiati dal candidato e ricontrollati con i suoi checksum; `RELEASE_NOTES.md` derivate da quelle di alpha.1 con le novità dello scambio; `SHA256SUMS.txt` sui soli cinque allegati, riepilogo in `.local/release-v0.10.0-alpha.1.json`.
- **Firma:** il titolare ha generato il release firmato con Android Studio (*Generate Signed APK*, variante release) sul codice di `8e9de2d`. `apksigner verify`: schema v2 valido, un firmatario, `CN=Luca Bontempi, C=IT`, RSA 2048, certificato SHA-256 `a04c6d2dbb2d47cb87b22e7e280e96d5a1b37c85f4522e9047b97f6af7a9406d` (lo stesso della preparazione `rc-20261120-01`). Zipalign `-P 16` e scansione dei percorsi superati. Le 261 voci sono **identiche byte per byte** a quelle del release non firmato del candidato. APK **104.059.244 byte**, SHA-256 `42d70206feabc0424b06dcc70eb3956bf169b1711fd0a820163fcddd363421fc`. Output di Android Studio spostato in `.local/android-studio-release-20261120-02`.
- **Aggiornamento fra release firmati (parte di A-11):** emulatore Medium_Phone API 37 x86_64 con l’APK firmato della preparazione `rc-20261120-01` installato alle 09:32 e la società «QA Firma Release»: `adb install -r` di alpha.1 riuscito, stessa firma, prima installazione conservata; all’avvio la società e l’identità del fondatore sono presenti. versionCode invariato (1000), quindi non copre l’aumento di versione richiesto da A-11; non provato su telefono.
- Non provati: installazione e riapertura con Defender attivo, Windows pulito, ARM64 su dispositivo reale, WebDAV reale con le pagine delta, pannello dello spazio su Android.

## 20 novembre 2026 — spazio dello scambio: diagnosi e pagine delta (SYNC-SPAZIO-01)

- Sorgenti, non pacchetti: nessun EXE/APK ricompilato. `scripts/verify.py` completo riuscito (versioni, UI comune, core, hash lockfile, ruff, formato Python e frontend, build con tsc, 372 test Python, test dei modelli frontend, `git diff --check`).
- Nuovi test: `tests/test_sync_v2.py` (una sync per modifica pubblica ogni evento una volta senza riscrivere pagine; un secondo admin non ripubblica lo storico ricevuto; dopo l'aggiornamento le pagine già pubblicate non vengono ricaricate; nuova destinazione con tutto lo storico; blocco rimosso ripristinato dall'editore, verificato che senza ripristino il test fallisce) e `tests/test_sync_space.py` (lunghezza esatta dei token Fernet; conteggi v1/v2 coerenti con il journal e con i byte su disco, cartella invariata per hash; duplicati, blocchi orfani e pagina alterata; job e rotte API). I test v2 preesistenti restano verdi.
- Misure con dati sintetici (script nella cartella temporanea della sessione, non nella repository): 320 eventi non gestiti con una sync per evento 5.091 KB → 393 KB (scambio unico 294 KB); archivio gestito, 40 modifiche singole dopo l'attivazione +1.146 KB → +99 KB; primo scambio di un secondo admin +575 KB → +0 KB; due admin e 20 modifiche alternate: 764 → 221 copie per 221 eventi.
- GUI web: archivio QA nuovo `.local/qa-spazio-20261120-02` con scambio su cartella `.local/qa-spazio-20261120-02-scambio` (8 atleti e 69 misure sintetiche, v1 poi v2 e 5 modifiche singole). Pannello «Spazio occupato dallo scambio» provato in italiano a 800 px e in inglese a 375 px senza scorrimento orizzontale: 83 file, 201,5 KB, 73 pacchetti v1 tutti presenti in v2, 78 revisioni distinte in 78 copie, nessun errore in console. Un primo archivio QA (`.local/qa-spazio-20261120`) con record `test` incompleti generati a mano faceva fallire la pagina dei test (`custom_fields` indefinito): difetto dei dati sintetici, non usato per la prova.
- Limiti: nessuna prova su WebDAV reale, Android, client precedenti in parallelo o sull'archivio segnalato dall'utente; il consolidamento (fase 2) non esiste, quindi lo spazio già accumulato resta.

## 20 novembre 2026 — riscrittura della storia: rimozione dell’ID Intervals.icu

- Richiesta dell’utente prima di rendere pubblica la repository. Backup completo prima della riscrittura: `.local/backup-prima-riscrittura-20261120/performance-lab-completo.bundle` (verificato con `git bundle verify`), HEAD precedente registrato accanto.
- `git filter-repo` 2.47.0 (solo in `tmp/filter-repo-tools`), limitato a `refs/heads/main`: l’ID con la `i` e le sole cifre sostituiti con il valore sintetico `i000000`/`000000` in tutte le revisioni; la vecchia versione di `docs/screenshots/intervals-id.png` (che mostrava l’ID nel campo) sostituita con l’immagine attuale. Le altre due schermate Intervals sono state controllate visivamente e non lo contengono.
- Esito: 72 commit, nessuno dei 1.680 blob della storia di `main` contiene l’ID; albero del commit finale identico a quello precedente la riscrittura, e identico anche l’albero del commit delle traduzioni da cui è compilato `rc-20261120-01` (ora `46959ed`). Gli hash citati nei messaggi di commit sono stati aggiornati automaticamente, quelli nei documenti con la mappa dei commit (36 riferimenti).
- Gli artefatti locali già prodotti (`candidate.json` dei candidati, `.local/release-rc-20261120-01-non-pubblicata.json`, prima `.local/release-v0.10.0-alpha.1.json`) conservano gli hash precedenti: per esempio `ef56468` corrisponde a `46959ed` e `73c562d` a `9239cb8`. Mappa completa in `.git/filter-repo/commit-map` del clone locale.
- Limiti: GitHub può conservare per un periodo le vecchie revisioni raggiungibili per hash diretto (cache, eventuali fork o riferimenti di pull request); per eliminarle definitivamente serve una richiesta al supporto GitHub. I riferimenti locali `refs/codex/…` di un altro strumento non sono stati riscritti né pubblicati.

## 20 novembre 2026 — APK release firmato e preparazione di release da rc-20261120-01 (non pubblicata)

- **Firma:** il titolare ha creato la chiave e generato il release firmato con Android Studio (*Generate Signed APK*, variante release, commit `46959ed`), quindi una nuova build e non la firma del file non firmato del candidato. `apksigner verify`: schema v2 valido (v1 non necessario con minSdk 26), un firmatario, `CN=Luca Bontempi, C=IT`, RSA 2048, certificato SHA-256 `a04c6d2dbb2d47cb87b22e7e280e96d5a1b37c85f4522e9047b97f6af7a9406d`. Zipalign `-P 16` superato; scansione dei percorsi del builder e del checkout pulita. APK **104.057.880 byte**, SHA-256 `72094a8031d35550b803a4d28923ab4cc01c3b55e583a15de5548e9c55dfefca`.
- **Equivalenza con il candidato:** stesse 261 voci del release non firmato di `rc-20261120-01`; differiscono solo cinque archivi Chaquopy, nei quali tutte le 2.052 differenze sono `.pyc` con bytecode identico e sola intestazione (data) diversa; librerie native e asset identici.
- **Runtime:** emulatore Medium_Phone API 37 x86_64 senza installazioni precedenti: prima installazione, avvio, creazione di una società sintetica «QA Firma Release» (backend, archivio e identità nel Keystore con la firma release). Nessun test strumentale (l’APK di test ha la firma debug); ARM64 non provato.
- **Cartella di release** `dist/release/Fuorigiri-0.10.0-rc-20261120-01-non-pubblicata/` (non pubblicata; chiamata alpha.1 fino al pomeriggio, poi superata da `rc-20261120-02`): installer, portabile, sorgenti e wheel native copiati da `rc-20261120-01` dopo il ricontrollo dei suoi checksum, APK firmato; `SHA256SUMS.txt` calcolato solo sui cinque allegati; bozza `NOTE_DI_RILASCIO.md` fuori dai checksum. ZIP sorgenti controllato: nessun percorso personale, account o indirizzo email. Output originale di Android Studio (APK, metadati, baseline profile) spostato fuori dalla repository in `.local/android-studio-release-20261120-01`.
- Non verificati: telefono ARM64, aggiornamento fra due release firmati (A-11), Defender con installazione, Windows pulito.

## 20 novembre 2026 — consegna rc-20261120-01 (Windows + Android)

Candidato nuovo `dist/candidates/Fuorigiri-0.10.0-rc-20261120-01/`, prodotto **0.10.0**, commit `46959ed` (I18N-01) con working tree pulito, verificato anche al confezionamento. Nessuna pubblicazione, firma o sostituzione di candidati precedenti.

- `scripts/verify.py` completo: tutti i passi riusciti, **363 Python passati**, **43 frontend passati**, build `tsc`/Vite.
- **Windows:** PyInstaller in nuova `.local/candidate-windows-20261120-01` (308 s, avvisi invariati), Inno Setup in 123 s; bootloader `runw.exe` locale `9776c4f7…1c85`. Smoke con PATH ristretto e dati QA nuovi `.local/qa-windows-package-20261120-01`: import, logo e backend HTTP in 7,2 s. Defender attivo, definizioni **1.463.382.0**: bundle, installer e intera consegna senza rilevamenti. Launcher SHA-256 `0e0b6bb884c0a968bee8179d327d5b93fcc3b44d567ce76cf042de8e9a3c4c78`.
- **Android:** JDK 21/Gradle 8.13 offline, nuova `.local/candidate-android-20261120-01` (290 s). Debug con certificato di test invariato `89d904a5…09e160b3`; release non firmato; zipalign `-P 16` superato; scansione percorsi del release pulita (in modalità strict solo builder upstream); audit 222 ELF, 4 non conformi a 16 KB (invariati). Emulatore Pixel_9 API 35 x86_64: `OfflineRuntimeTest` **OK (2 tests)**, avvio dal launcher, menu e passaggio a English con elenco atleti tradotto (resta in italiano il nome dato alla copia d’archivio, che è un dato), ripristino dell’italiano.
- **Contenuti:** 19 asset frontend identici a `frontend/dist` nel bundle Windows e in entrambi gli APK; `_rust.abi3.so` riparati di `ABI3_REPAIR.json` presenti negli APK; portabile confrontato byte per byte con il bundle; CRC ZIP e **25 checksum** verificati.
- Installer: **197.884.857 byte**, SHA-256 `1713561fbaa292a30a8bf56c3db40a7f28e59691bc7c67a1f5acac33c9ed93c0`.
- Portabile: **281.963.740 byte**, SHA-256 `59e105f4b3c92928c7fa3b4625699ffd507c62ac4728788cc0fa2827f21551fd`.
- Debug test: **105.112.459 byte**, SHA-256 `4a8104d7a3536f49f107600bb7b65f9e633d80d90a52466874dced584dff2551`.
- Release non firmato: **104.048.292 byte**, SHA-256 `bfcc8832548d3330e17c368c098860ad75ebe44ab545a0babd82047569131046`.
- Non provati: installazione e riapertura con Defender attivo, Windows pulito, ARM64 su dispositivo reale, firma release, provider reali.

## 20 novembre 2026 — traduzioni inglesi dell'interfaccia (I18N-01)

- Analisi statica (TypeScript AST) dei sorgenti `frontend/src`: dopo la correzione restano senza voce nel dizionario solo stringhe identiche nelle due lingue (unità, sigle, segnaposto di percorso, riferimenti bibliografici).
- `tsc -b`, `npm --prefix frontend run test:signals` (43/43), `format:check`, `npm --prefix frontend run build`, `scripts/verify_suite_ui.py` e `git diff --check` superati.
- GUI in inglese su archivio sintetico nuovo `.local/qa-i18n-20261120` (`demo_suite.py --small`, server su porta dedicata): sezioni Atleti, Test e analisi, Protocolli, Società e gruppi, Storici, Archivio e scambio; dettaglio di test incrementale con tracciato, rampa, Wingate 15 s, sprint e custom; editor nuovo test (incrementale, anaerobico, custom), protocollo (tutte le famiglie), atleta, gruppo/stagione, appartenenze, misura, import CSV di tutti i profili; profilo atleta con maturazione. Un rilevatore di parole italiane nel DOM non trova più testi di interfaccia non tradotti; restano dati sintetici dell'archivio (nomi di protocolli, campi personalizzati, note) e il footer della UI comune.
- Limiti: non verificati i flussi Android e i dialoghi non raggiungibili con i dati demo (OAuth reale, errori di rete); gli errori del backend non presenti nel dizionario restano in italiano. Nessun EXE/APK ricompilato.

## 20 novembre 2026 — tentativo ARM64 su emulatore con traduzione

- L’utente non dispone di un telefono ARM64. Emulatore Pixel_9 API 35 x86_64 con traduzione ARM (`ro.dalvik.vm.native.bridge=libndk_translation.so`, Berberis aarch64 0.2.3, `abilist` x86_64,arm64-v8a). APK debug di `android-neutre-20261120-01` installato con `adb install -r --abi arm64-v8a`: `primaryCpuAbi=arm64-v8a`.
- Esito: **non qualificabile in questo ambiente.** Sia `am instrument` sia l’avvio dal launcher terminano dopo il caricamento di `libchaquopy_java.so` (ARM64 tradotta), prima di qualsiasi import delle wheel: «Process crashed», SIGABRT nel thread di sistema `hwuiTask`, uscita con codice 1, nessun tombstone nuovo né messaggio Python.
- Controllo di confronto: l’APK debug di `win-av02-20261115-02`, con le wheel precedenti, installato nello stesso modo, termina allo stesso punto. Il crash non è quindi attribuibile alle wheel neutre ma alla combinazione traduzione ARM dell’emulatore / runtime Chaquopy.
- Ripristinato l’APK nuovo con `--abi x86_64` (`primaryCpuAbi=x86_64`), avvio riuscito; emulatore spento.
- Limite: il runtime ARM64 resta da provare su un dispositivo ARM reale (telefono di un collaboratore o servizio di dispositivi remoti) o su un emulatore ARM nativo in un host ARM; la verifica strutturale delle wheel ARM64 (ELF, LOAD 16 KB, abi3audit, scanner) non sostituisce il runtime.

## 20 novembre 2026 — candidato android-neutre-20261120-01, abi3audit e confezionamento per piattaforma

- **abi3audit 0.0.26** `--strict --assume-minimum-abi3 3.13` sulle due cryptography riparate in `android/wheels`: 1 estensione per ABI, **0 incompatibilità di versione e 0 violazioni ABI** (x86_64 e arm64). Lo strumento è installato solo in `tmp/abi3audit-tools`.
- `scripts/package_candidate.py` accetta ora Windows (`--bundle` con `--installer`), Android (`--apk`) o entrambi; LEGGIMI, gate e limiti dipendono dalle piattaforme presenti, campo `platforms` nel manifest. Errori verificati per argomenti mancanti o spaiati; ruff senza rilievi. Il percorso combinato non è stato rieseguito con questa modifica.
- Candidato nuovo `dist/candidates/Fuorigiri-0.10.0-android-neutre-20261120-01/`, **solo Android**, dagli APK di `.local/candidate-android-20261119-01` (commit di riferimento `388e612`; il manifest riporta `working_tree_dirty` per la modifica a `package_candidate.py` non ancora committata, che è inclusa nello ZIP sorgenti). Prima del confezionamento verificato che debug e release contengano i moduli `_rust.abi3.so` riparati registrati in `ABI3_REPAIR.json`. Contiene debug di test (`f0ae5ef9…07d7`, 105.097.387 byte), release non firmato (`7533206a…ae75`, 104.035.220 byte), APK strumentale (`f6858060…fdbf`), wheel native, sorgenti, log di firma/allineamento/audit/scansione/abi3audit e riepilogo del runtime su emulatore. **20 checksum** e CRC ZIP verificati.
- `DISTRIBUZIONE.md`: comando ISCC che cerca sia l’installazione per utente (`%LOCALAPPDATA%/Programs/Inno Setup 6`) sia quella per tutti gli utenti.
- Limiti: nessuna nuova prova su dispositivo; release ancora da firmare; ARM64 non provato.

## 19 novembre 2026 — consegna core020-20261119-01 (solo Windows)

Candidato nuovo `dist/candidates/Fuorigiri-0.10.0-core020-20261119-01/`, prodotto **0.10.0**, commit `9239cb8` con working tree pulito al confezionamento. Rispetto a `win-av02-20261115-02` aggiunge PERIMETRO-01 (etichetta «sperimentale»), core comune 0.2.0 e la correzione di `backup_crypto`. Nessuna build Android, pubblicazione, firma o sostituzione di candidati precedenti.

- `scripts/verify.py` completo: tutti i passi riusciti, **363 Python passati** (nessuno saltato), **43 frontend passati**, build `tsc`/Vite.
- Windows: PyInstaller in nuova `.local/candidate-windows-20261119-01` (358 s), avvisi invariati (pycparser lextab/yacctab, tzdata, plugin QML assetdownloader). Bootloader `runw.exe` del `.venv` compilato localmente (`9776c4f7…1c85`, come in `PROVENIENZA.json`); `VERSIONINFO` presente (prodotto, 0.10.0, autore, copyright con attribuzione fissa). Inno Setup in 139 s; `ISCC.exe` è installato in `%LOCALAPPDATA%\Programs\Inno Setup 6`, non nel percorso indicato in DISTRIBUZIONE.md.
- Smoke dell’EXE su `.local/qa-windows-package-20261119-01` nuovo, PATH limitato alle directory Windows e variabili Python/Qt rimosse: import, logo e backend HTTP in 6,0 s.
- Defender attivo, definizioni **1.463.367.0**: bundle, installer e intera consegna senza rilevamenti; nessun evento 1116/1117 nelle due ore della build.
- Contenuti: 19 asset frontend del bundle identici a `frontend/dist`; portabile confrontato byte per byte con il bundle (3.812 file); bytecode congelato di `backup_crypto`, `sync_jobs`, `csv_safety` e dei moduli `cycling_suite.crypto`/`jobs` del core 0.2.0 equivalente ai sorgenti correnti (numeri di riga esclusi). Sorgenti ZIP: 413 file tracciati più `bundle-resources.json`. **15 checksum** ricontrollati. Confezionamento con uno script locale che riusa le funzioni di `scripts/package_candidate.py`, che richiede un APK.
- Launcher: **17.436.932 byte**, SHA-256 `d04c0bd0246a3443d84ba294296d70eaeac8b7c9c4164ba1793d5c8b566fb0b0`.
- Installer: **197.786.408 byte**, SHA-256 `aeea72b6041909b427528b8534ccdee477cb180b4004d4bfb83c646b49aef48f`.
- Portabile: **281.877.970 byte**, SHA-256 `1d20c1b67258ba2a4a2094e2a43a6d35cfd844eb11d2bd5e9ac38359452e03d8`.
- Non provati: installazione e riapertura con Defender attivo (WIN-AV-01/02), aggiornamento sopra l’installazione dell’utente, Windows pulito, provider reali. Le guide copiate nella consegna precedono questa annotazione.

## 19 novembre 2026 — wheel Android neutre e APK

- **Builder** (Fedora Kinoite 44, Toolbox `fuorigiri-android`, radice `/build/fuorigiri-20261119-01`, kit `-02`): rustup ha reinstallato la toolchain 1.99.1 e i target Android, assenti; cibuildwheel 4.3.1, maturin 1.15.0, NDK 27.3.13750724, host Python 3.14.8. Commit pydantic-core `396499c61cc402bbaf5d287844a0f240ac61a816`, cryptography `4dda5c7fe4ae71b8925f2551910a0ef959df9c7a`; OpenSSL 3.5.9 con checksum ufficiale.
- **Primo tentativo cryptography scartato:** scanner `--strict` positivo su `_rust.abi3.so` di entrambe le ABI. Unica stringa con la home: la riga `compiler:` di OpenSSL, che conteneva i flag `-ffile-prefix-map=<home>=…` passati a `Configure`. OpenSSL ricompilato senza mappatura (`strings` sulle `.a`: 0 occorrenze) e cryptography ricompilata in output separato: pulita.
- **Wheel finali**, scanner `--strict` pulito sul builder e su Windows (anche con account e percorso del checkout): pydantic_core x86_64 `83e7e58f…3ed5`, arm64 `908b0f70…a865`; cryptography originali x86_64 `28236da3…e3a9`, arm64 `01461cdb…8215`, riparate ABI3 (DT_NEEDED `libpython3.so` aggiunto) x86_64 `67c6209e95eedb55423c3345fc1a253e6e695665df494e4e3d6c7401e82862f6`, arm64 `2af52d4707bd89711bf741707f306ad57781580a2aab5284408d920a560afb26`; Pillow x86_64 `e69744c8…d080`, arm64 `ed51882d…461f`; CFFI invariate. Trasferimento ZIP verificato contro `SHA256SUMS.txt` del builder. CRC, RECORD, macchina ELF, LOAD 16 KB e congruenza verificati su 14 moduli (10 Pillow, 2 pydantic-core, 2 cryptography); gate `check_wheels` superato.
- **APK** (JDK 21, Gradle 8.13 offline, `.local/candidate-android-20261119-01`, 330 s): debug **105.097.387 byte** `f0ae5ef9946e350a016abfec5ea4ce16cb81473cb4bc1341340612e90cea07d7`, firma v2 con certificato di test invariato `89d904a5…09e160b3`; release non firmato **104.035.220 byte** `7533206ab7a70bd32fd845b150c52371cbfbcfd97e94973651e5df95f586ae75`. Zipalign `-P 16` superato. Scansione percorsi del release (pattern predefiniti e checkout): **pulita**, prima 10 voci. In modalità `--strict` restano home di builder upstream (`_sysconfigdata` e `libchaquopy_java.so` di Chaquopy, moduli NumPy/Matplotlib), non dell’account del builder; il nome dell’account compare solo nel link `lucabontempi.com` dell’attribuzione. Audit nativo: 222 ELF, **4** non conformi LOAD 16 KB (FreeType Chaquopy entrambe le ABI, OpenBLAS e libpng x86_64); pydantic-core ora conforme.
- **Emulatore** Pixel_9 API 35 x86_64, pagine 4 KB: APK debug installato con `adb install -r` sopra la versione del 21 ottobre, dati conservati; APK di test installato. `am instrument` di `OfflineRuntimeTest`: **OK (2 tests)**. `nativeImportsPrivateArchiveAndKeystore` (import di pydantic-core, CFFI, cryptography, NumPy, Matplotlib, ReportLab; Fernet, Ed25519, Keystore, stato API) e `pillowImagesFontsAndPdf` (Pillow 13.0.0, libjpeg-turbo 3.2.0, FreeType 2.14.3, PNG/JPEG/font, logo, Matplotlib, PDF di 101.463 byte). Un primo tentativo risultava interrotto perché il filtro PowerShell `Select-Object -First` chiudeva l’output di `adb`; ripetuto senza filtro, è riuscito. Avvio dell’app dal launcher: nessun errore in logcat, società sintetica ricordata riaperta con elenco atleti e dati dal backend Python.
- Limiti: ARM64 senza runtime (nessun telefono), nessuna qualifica runtime a 16 KB, nessun flusso UI completo (import, export, sync), nessuna firma release, nessun candidato confezionato; abi3audit non eseguito sulle nuove cryptography.

## 19 novembre 2026 — prefisso neutro delle wheel Android

- Con i pattern di `scan_build_paths.py --strict`: `/home/builder/x` segnalato, `/build/tools/...` e `/build/src/...` non segnalati. Corretti `android_neutral_env.sh` e `build_android_pillow.py`; ruff e formato senza differenze. Kit `tmp/android-neutral-kit-20261119-01.zip` superato lo stesso giorno da `-02` (52.012.426 byte, SHA-256 `ebda50379b36c4e74c3ded696b1d426aed23773b3dd97077c3ccf11e500b86e0`), che mappa anche il percorso reale della home: nella Toolbox la venv risulta sotto `/var/home/<utente>` mentre `$HOME` è `/home/<utente>`; script copiati dai sorgenti con fine riga LF, archivi sorgente identici al kit del 13 novembre.
- Limiti: nessuna compilazione eseguita; l’assenza di altri percorsi (per esempio SBOM o percorsi assoluti del NDK fuori dalla home) si vedrà solo con le wheel reali.

## 19 novembre 2026 — schermata crescita e maturazione

- `docs/screenshots/crescita-maturazione.jpg` rinnovata con la card «HV massima osservata» (MAT-PHV-01). Frontend compilato corrente, backend reale, nuovo corpus `.local/qa-galleria-20261119-01` da `demo_suite.py`; profilo «Crescita DEMO peak Andrea», anteprima al 20/10/2026: HV 3,01, PHV 8,96 cm/anno con tratto valido 9 stature, HV massima osservata 8,84. Cattura con Qt WebEngine (viewport 1231 × 944, scala 1,25) perché il browser integrato produce solo catture ridotte; nessun ritocco o token. Solo italiano.

## 19 novembre 2026 — backup protetto, pulizia limitata al file creato

- `tests/test_backup_crypto.py`: 17 passati, compresa la nuova regressione (origine mancante con destinazione preesistente intatta; file parziale rimosso dopo errore di cifratura). Ruff e formato senza differenze.
- A Ruota (sospesa, non archiviata) aveva la stessa struttura: corretta lo stesso giorno con regressione propria, documentata nella sua `docs/VALIDAZIONE.md`.

## 19 novembre 2026 — core comune 0.2.0

- `scripts/verify.py` completo riuscito con la wheel 0.2.0 installata (versioni, UI/core incorporati, hash, ruff, formati, build tsc/Vite, pytest, modelli frontend, diff). Prima della consegna: **362 test Python passati** contro le sorgenti comuni.
- Common: vettori crittografici generati dal codice Fuorigiri/Ammiraglia precedente e riprodotti byte per byte dal core (venv con `cryptography`); `sync-core.py --check` riuscito.
- Limiti: nessuna build EXE/APK, nessuna prova su dispositivo o provider reale; la pubblicazione concorrente dello stesso evento è coperta solo dal test del core.

## 19 novembre 2026 — etichetta «sperimentale» dei provider cloud (PERIMETRO-01)

- Prettier senza differenze su `cloud.tsx`, `synchronization.tsx`, `i18n.ts`; build frontend `tsc`/Vite riuscita; `npm run test:signals` **43 passati**. Nessuna modifica Python: `pytest` e `scripts/verify.py` completo non eseguiti.
- GUI web (build compilata, `scripts/serve.py`) su archivio nuovo `.local/qa-provider-sperimentale-20261119` con una società sintetica creata dalla UI. Menu «Come vuoi sincronizzare?»: «Google Drive · API · sperimentale», «Dropbox · API · sperimentale», «OneDrive · API · sperimentale»; WebDAV, cartella e servizio dedicato senza etichetta. Selezionando Google Drive e OneDrive compare in testa al pannello l'etichetta SPERIMENTALE (stile `tag amber` del common) con l'avviso italiano; con servizio dedicato e WebDAV l'avviso è assente. Nessuna connessione salvata o account collegato.
- Limiti: controllo eseguito leggendo DOM e stili calcolati, perché il pannello del browser integrato era nascosto e non produceva catture; pannello Dropbox non aperto (stesso ramo di codice); testo inglese non verificato a schermo; nessuna nuova build Windows/Android, quindi i candidati esistenti non contengono l'etichetta. Nessuna schermata della galleria mostra questo pannello.

## 15 novembre 2026 — consegna win-av02-20261115-02

Candidato nuovo `dist/candidates/Fuorigiri-0.10.0-win-av02-20261115-02/`, prodotto **0.10.0**, commit `d66d337` con working tree pulito. Rispetto a revisione-tecnica-20261115-01 aggiunge WIN-AV-02 (bootloader locale, risorsa di versione) e MAT-PHV-01. Nessuna pubblicazione, firma o sostituzione di candidati precedenti.

- `scripts/verify.py` completo: tutti i passi riusciti, **362 Python passati** (nessuno saltato), **43 frontend passati**, build `tsc`/Vite.
- Windows: PyInstaller in nuova `.local/candidate-windows-20261115-02` (578 s), Inno Setup in 148 s. Il registro PyInstaller usa `runw.exe` del `.venv` compilato localmente (`9776c4f7…1c85`); `VERSIONINFO` presente. Smoke su `.local/qa-windows-package-20261115-02` nuovo con PATH limitato alle directory Windows: import, logo e backend HTTP in 15,1 s. Defender attivo, definizioni 1.463.310.0: bundle, installer e intera consegna senza rilevamenti.
- Launcher: **17.426.002 byte**, SHA-256 `22f4f69f8ddcee17e41ec1b01e2e7e6f278e8d0e4327de5c3b302489f1e1f190`.
- Android: JDK 21/Gradle 8.13 offline, nuova `.local/candidate-android-20261115-02`, debug/release/androidTest in 567 s; 39 dipendenze per variante. Debug con certificato di test invariato `89d904a5…09e160b3`; release senza firma. Zipalign `-P 16` superato; audit **222 ELF / 6 problemi LOAD 16 KB** invariati; scansione percorsi del release con le sole wheel native note: non distribuibile.
- Contenuti: 19 asset frontend identici in Windows/debug/release, 56 moduli backend nell'APK, `growth-maturity/3` e `hv-max-observed/1` nel PYZ Windows e `growth-maturity/3` nell'APK. Sorgenti ZIP (411 file tracciati) e portabile confrontati, CRC ZIP e **26 checksum** ricontrollati dopo la scansione della consegna.
- Installer: **197.772.955 byte**, SHA-256 `3975ff3fdff993b305803502ec740b7a565746cbcbf84b4f298ac1ae4a04f482`.
- Debug test: **105.080.595 byte**, SHA-256 `efbcbc83fbb4d9d455ed643addd8ace94f775885c59daeba5191ed5f35ab4c8f`.
- Release non firmato: **104.019.052 byte**, SHA-256 `a95dfb136bd77a5e062075f6e0484cc94782b9c78d2deddf17d80acfcad0e2c5`.
- Non provati: installazione e riapertura con Defender attivo (scopo del candidato, WIN-AV-01/02), Windows pulito, runtime Android su emulatore o telefono, provider reali.

## 15 novembre 2026 — WIN-AV-02 (bootloader locale e risorsa di versione)

- Episodio: due eventi 1116 `Bearfoos.A!ml` alle 18:42 sul launcher installato di `revisione-tecnica-20261115-01`, definizioni 1.463.310.0, senza 1117 al momento della diagnosi; file illeggibile, digest non confrontato. [Diagnosi](WINDOWS_DEFENDER.md).
- Sdist `pyinstaller-6.22.3.tar.gz` verificato con lo SHA-256 PyPI (`05eb2f56…362d`); bootloader compilati con MSVC Build Tools 18.9 in `output/pyinstaller-bootloader-20261115-01`, wheel installata nel `.venv`. `runw.exe` locale `9776c4f7…1c85`, diverso da quello pubblico `2291f269…5d41`, che coincide con il binario precompilato nello sdist. Gate di `build.py` superato con la wheel locale e con la provenienza indicata da `--bootloader-record`; rifiuto verificato con una provenienza che riporta il `runw.exe` pubblico. Workflow `desktop-build` modificato ma non eseguito.
- Build di prova `output/winav02-build-20261115-01` (non un candidato): il registro PyInstaller usa `runw.exe` del `.venv`; risorsa di versione presente (prodotto, versione 0.10.0, autore, nome file originale). Scansione Defender del bundle senza rilevamenti; smoke dell'EXE su `.local/qa-smoke-winav02-20261115-01` nuovo riuscito in 9 s, nessun evento 1116/1117 nei 30 s successivi. Dopo la build è stato tolto un punto doppio dal testo di copyright della risorsa, quindi l'EXE di prova non coincide con le build future.
- Limiti: anche i candidati precedenti superavano scansione e smoke al confezionamento e sono stati segnalati dopo l'installazione. Non provati installer, installazione, riapertura dal collegamento e firma Authenticode; l'efficacia contro il rilevamento non è dimostrata.

## 15 novembre 2026 — MAT-PHV-01 (PHV raggiungibile, `growth-maturity/3`)

- `pytest` completo: **362 passati**. In `tests/test_maturation.py` nuovi casi: curva cubica nota invariata (≈8,96 cm/anno al 01/01/2024, stato `available`); stature ravvicinate, dichiarate, da verificare e buco oltre 400 giorni saltati senza cambiare il risultato; calo lontano dal picco elencato, calo che tocca la finestra bloccante; picco non ancora confermato, picco forse precedente ai dati, HV massima osservata.
- `ruff` (F/E9) e formato Python/prettier senza differenze; build frontend `tsc`/Vite riuscita. `npm run test:signals` superato; `scripts/verify.py` completo non eseguito in questo intervento.
- GUI su archivio sintetico nuovo `.local/qa-phv-20261115-01` (`demo_maturation.py`) più un atleta sintetico aggiunto via API: card PHV con «Picco non ancora confermato» e avanzamento 6/6 stature, 4 intervalli prima e 0 dopo; card HV massima osservata; elenco di due stature non usate (dichiarata, a 10 giorni). Profilo «Crescita DEMO peak Andrea» al 20/10/2026: PHV 8,96 cm/anno con «Tratto valido: 9 stature (minimo 6) · 3 intervalli prima e 4 dopo il massimo» e HV massima osservata 8,84. Solo italiano verificato a schermo. `docs/screenshots/crescita-maturazione.jpg` **non ancora aggiornata** (il pannello ora ha la card HV massima): il browser integrato produce solo catture ridotte. Nessun nuovo EXE/APK.

## 15 novembre 2026 — consegna revisione-tecnica-20261115-01

Candidato nuovo `dist/candidates/Fuorigiri-0.10.0-revisione-tecnica-20261115-01/`, prodotto **0.10.0**, commit `c9c829a` con working tree pulito. Contiene la revisione tecnica del 14–15 novembre (RT-01/02/09/10/11/12/16/18/19/20, RT-05, CSV protetti) oltre alle funzioni di alpha.1. Nessun commit, pubblicazione, firma release o sostituzione di candidati precedenti.

- `scripts/verify.py` completo: tutti i passi riusciti, **359 Python passati** (nessuno saltato), **43 frontend passati**, build `tsc`/Vite.
- Windows: PyInstaller in nuova `.local/candidate-windows-20261115-01` (325 s), Inno Setup in 134 s. Avvisi PyInstaller invariati (tzdata e plugin QML assetdownloader opzionali, pycparser lextab/yacctab). Smoke dell’EXE su `.local/qa-windows-package-20261115-01` nuovo con PATH limitato alle directory Windows: import, logo e backend HTTP in 10,1 s. Defender attivo, definizioni 1.463.310.0: bundle, installer e intera consegna senza rilevamenti.
- Android: JDK 21/Gradle 8.13 offline, nuova `.local/candidate-android-20261115-01`, `assembleDebug assembleRelease assembleDebugAndroidTest` riuscito in 5m19s; 39 dipendenze per variante. Debug con firma v2 valida e certificato di test invariato `89d904a5…09e160b3`; release senza firma. Zipalign `-P 16` superato per entrambi; audit **222 ELF / 6 problemi LOAD 16 KB** invariati. `scan_build_paths.py` sul release: 10 voci, solo le wheel native note (pydantic-core, cryptography, Pillow), nessun `direct_url.json` né percorso del checkout: release non distribuibile.
- Contenuti: 19 asset frontend identici in Windows/debug/release, 56 moduli backend nell’APK, `backup_crypto` (FGBAKENC) e `viewer_allowed` presenti nel PYZ Windows. ZIP sorgenti (408 file tracciati) confrontato con lo snapshot, portabile confrontato file per file con il bundle, CRC ZIP e **26 checksum** ricontrollati.
- Installer: **197.763.339 byte**, SHA-256 `0491736b9b1c0d8ef2a9393cbc45cf443028cae56a0a43a4d2e2842250ea9c0f`.
- Debug test: **105.080.831 byte**, SHA-256 `882fec35fa4275b55b8d0e1a9eb59e322539a248e7a095235f49e9e7157ad495`.
- Release non firmato: **104.019.396 byte**, SHA-256 `5936d1637fff8c79591abc7bb18adcb0b9a75e017eec6331019675f2226913be`.
- Non provati: installazione/aggiornamento sopra l’installazione dell’utente, Windows pulito e WIN-AV-01, runtime della build su emulatore o telefono, provider reali. Gli inviti emessi da questa build non si aprono con app precedenti (RT-12): aggiornare tutti i dispositivi prima di emettere nuovi inviti.

## 15 novembre 2026 — primo run del workflow Verify e correzioni

- Run #1 su GitHub (commit `f739dea`): falliti `verify` e `android-versions`. Cause: `test_smoke_starts_http_without_console` richiede `frontend/dist`, che `verify.py` compilava dopo pytest; `test_presets_new_version_and_legacy_migration` riceveva il 405 dal mount statico del frontend (in locale `dist` esiste), mentre senza frontend la PUT dà 404 perché la rotta non esiste. Nessun difetto dell'app.
- Correzioni: build prima di pytest in `verify.py`; test dei preset senza frontend, con 404 atteso.
- Riproduzione in un checkout pulito senza `frontend/dist` né `node_modules`: pytest da solo 358 superati e 1 fallito (solo lo smoke desktop, atteso senza build); `verify.py` dopo `npm ci` con tutti i passi riusciti (`whitespace` saltato perché il diff era applicato a mano). Esito su GitHub da confermare con un nuovo push.
- Avvisi non bloccanti del run: le azioni fissate (`checkout`, `setup-python`, `setup-node` v4/v5) dichiarano Node.js 20, deprecato su GitHub.

## 15 novembre 2026 — rotte API per area (RT-05) e CI su push

- Estrazione dei router: elenco delle rotte di `create_app` (percorso, metodi, nome della funzione, marcatore `viewer_allowed`, ordine) e schema `app.openapi()` serializzati prima e dopo la modifica: file identici, 112 rotte. Il codice spostato nei quattro moduli coincide riga per riga con l'originale (443 righe non vuote, stessa indentazione).
- `scripts/verify.py`: tutti gli 11 passi riusciti (versioni, UI comune, core, hash del lock, ruff, formato Python e frontend, pytest, test dei segnali, build con `tsc`, `git diff --check`).
- Workflow `verify.yml` attivato su push a `main` e pull request: non ancora eseguito su GitHub (serve il push). GUI non riaperta: nessun cambio di comportamento atteso, coperto dai test API.

## 15 novembre 2026 — revisione tecnica, blocco 5 voce 12

- RT-12: nuovo involucro con `kdf` n = 2^17 aperto; password errata rifiutata; n = 2^21, n non potenza di due e r diverso rifiutati con invito ad aggiornare; involucro costruito come prima di RT-12 (n = 2^14, senza parametri) ancora aperto. Test esistenti di invito, rinnovo e recupero riusciti. La suite `pytest` passa da circa 95 a 120 s per il costo maggiore di scrypt negli inviti dei test.
- RT-18: intestazione presente sulle pagine e assente sulle risposte `/api/` (test). Pagina di prova servita dal backend con la stessa policy (`.local/qa-rt18-probe-20261115`) in Chrome headless: grafico Plotly del bundle con linee su due assi, barre su un terzo asse, rettangolo, zoom e `toImage` PNG, nessuna violazione. App completa sul corpus `.local/qa-rt01-demo-20261115` caricata in Chrome headless senza messaggi CSP nel log. La shell Qt non inietta script.
- La prova nel pannello browser dell'app non è conclusiva: con il pannello nascosto la pagina non disegna, né con la policy né senza (server di confronto su una copia del corpus).
- RT-20: confronto su tutte le rotte di scrittura tra vecchio elenco e marcatori, con differenze solo su scollegamento e ricollegamento; test con un visualizzatore reale: atleta 403, preferenza sync consentita, scollegamento 200.
- RT-19: SHA delle azioni letti con `git ls-remote` dai tag correnti (checkout v4.4.0, setup-python v5.6.0, setup-node v4.4.0, setup-java v4.9.1, setup-android v3.2.2, gradle v4.4.3, download-artifact v4.3.0, upload-artifact v4.6.2). Workflow non eseguiti su GitHub.
- RT-19, hash: `lock_hashes.py --write` ha scritto gli SHA-256 di 59 pacchetti da PyPI. `pip install --dry-run --ignore-installed --require-hashes -r requirements-lock-windows.hashes` risolve tutti i pacchetti senza dipendenze mancanti; `--no-deps --no-index -r requirements-common.txt` installa la wheel comune. Test del controllo offline: versione diversa e pacchetto in più segnalati. Lo script è poi stato sostituito dalla versione generale del common (consegna `sync-core.py --app ../performance-lab --install`, `--check` riuscito) e gli hash rigenerati con lo stesso esito.
- RT-16: `py -3.12 scripts/test_android_versions.py --venv .local/android-versions-312` con Python 3.12.10 e numpy 1.26.2, matplotlib 3.8.4, pydantic 2.12.3, pydantic-core 2.41.4, reportlab 4.4.4, cffi 2.0.0, fastapi 0.143.3 (starlette 1.10.0 risolta da pip): 358 superati e 1 saltato (finestra Qt, PySide6 non installato). 13 avvisi in più rispetto al desktop: deprecazioni interne di matplotlib 3.8.4 con il pyparsing più recente, senza effetti sui risultati. Le dipendenze transitive non fissate in `android/requirements.txt` possono differire dall'APK; l'interprete Chaquopy 3.13 resta non coperto. Job su GitHub non eseguito.
- Non provati: Android (la CSP non vi si applica), EXE ricompilato, apertura di un nuovo invito con un'app precedente (atteso il rifiuto).

## 15 novembre 2026 — revisione tecnica, blocco 5 voce 11 (prestazioni)

- Misure sul PC di sviluppo, archivi sintetici in cartelle nuove (`.local/qa-rt01-20261115`, `.local/qa-rt01-demo-20261115`):
  - `/state` con 60 atleti e 300 test da 30 minuti a 1 Hz (database di 49 MB): mediana di 5 richieste da 513 ms a 93 ms; risposta da 101 KB identica byte per byte prima e dopo;
  - proiezione senza campioni identica alla precedente sui 7 archivi e 82 test del corpus dimostrativo ridotto;
  - seconda sync con 1.500 record: v1 da 2,15 a 0,19 s, v2 da 2,23 a 0,91 s. La v2 verifica ancora tutto lo storico per comporre le pagine;
  - apertura dello store di una società: da 5,2 a 0,42 ms;
  - `Store.history` su 1.500 record: da 17,3 a 6,0 ms, piano di esecuzione sull'indice `changes_record`.
- Nuovi test: storico per record con piano sull'indice; store riusato e riaperto dopo la sostituzione del file, rifiutato dopo lo scollegamento; verificatore che rifiuta evento alterato, certificato falsificato e workspace diverso; proiezione con campioni assenti, vuoti, nulli e traccia esterna.
- `scripts/verify.py` completo dopo voci 11 e 12: tutti i passi riusciti (formato ripetuto dopo l'uniformazione delle fini riga e una riga di test riformattata) e di nuovo dopo RT-19 e RT-16 con il passo `lock-hashes`: `pytest` 358 superati e 1 saltato.
- Non provati: Android ed EXE ricompilato; archivi reali di grandi dimensioni.

## 15 novembre 2026 — revisione tecnica, blocco 4 (backup protetto da password)

- `tests/test_backup_crypto.py`, 16 test:
  - andata e ritorno con 0, 1, 1 MiB − 1, 1 MiB, 1 MiB + 1 e 2 MiB;
  - password errata o vuota senza file di uscita;
  - blocco finale rimosso, blocchi riordinati, byte alterato, blocco tagliato e blocco aggiunto rifiutati;
  - dimensione dei blocchi modificata e costo scrypt fuori limite rifiutati;
  - nessuna sovrascrittura di destinazioni esistenti; password corta rifiutata.
- Ripristino reale via API: download `.fgbak` senza testo in chiaro riconoscibile; salvataggio su disco senza file temporanei residui; anteprima senza password o con password errata respinta e area temporanea vuota; anteprima corretta, poi ripristino indipendente con storico e allegati identici; v3 in chiaro ancora scaricato e ripristinabile.
- Costo misurato di scrypt con n = 2^17: 0,27 s sul PC di sviluppo.
- GUI web, archivio QA nuovo `.local/qa-rt11b-20261115`, porta 8799, società e atleta sintetici:
  - con password diverse il pulsante si disattiva con l'avviso, e lo stesso con una password corta;
  - download di `fuorigiri-backup-v3.fgbak`, con intestazione `FGBAKENC`;
  - il ripristino dello stesso file chiede la password e segnala la password errata; con la password corretta l'anteprima mostra 1 atleta e i checksum verificati;
  - il ripristino come copia indipendente apre la società con «Ada Sintetica»; `restore-staging` è vuota dopo il ripristino;
  - etichette verificate anche in inglese.
- Il file è stato passato al selettore tramite script, perché il pannello browser non consente di scegliere file dal disco.
- Una prima impaginazione dei campi password allargava la colonna; corretta con uno stile dedicato e verificata a schermo.
- `scripts/verify.py`: dieci passi riusciti, `pytest` 350 superati e 1 saltato.
- Non provati: emulatore o telefono Android, EXE ricompilato, backup cifrati di grandi dimensioni oltre i test a 2 MiB.

## 15 novembre 2026 — revisione tecnica, blocco 3 voce 9

- Python: `ruff format` su 124 file; l'AST di tutti i 126 file Python tracciati (escluso `android/`) coincide con quello del commit precedente, a meno della sola indentazione dei docstring.
- Frontend: `prettier` su 76 file. Bundle Vite confrontato con quello precedente a parità di nomi con hash: CSS, `index`, Plotly e risorse identici. In `main` cambiano solo testi JSX adiacenti divisi (`"misurata "` → `"misurata"," "`), con stesso testo concatenato, e uno spazio di cinque caratteri tra `<summary>` e `<section>` dentro `<details>`, ridotto a uno (stessa resa, nessun `white-space: pre` applicato).
- `scripts/verify.py`: dieci passi riusciti, inclusi `format-py` e `format-js`; `pytest` 334 superati, 1 saltato; `test:signals` 43/43; build con `tsc` riuscita.
- GUI web su archivio QA nuovo (`.local/qa-rt05-20261115`, porta 8798): schermata iniziale resa correttamente, nessun errore in console. Android ed EXE non ricostruiti.

## 14 novembre 2026 — revisione tecnica, blocco 3 voce 8

- `scripts/verify.py` eseguito in locale (Windows, `.venv`): tutti gli otto passi riusciti. Versioni, UI comune e common Python coerenti; `ruff check` senza rilievi; `pytest` 334 superati, 1 saltato (335 raccolti); `test:signals` riuscito; build frontend con `tsc` riuscita; `git diff --check` pulito. `--list` e il rifiuto di un passo sconosciuto sono stati provati a mano.
- Linter: 70 rilievi iniziali (63 import inutilizzati, 6 variabili, 1 ridefinizione) corretti. Prima della rimozione ho verificato che nessun modulo o test importasse quei nomi dai moduli toccati. Le chiamate con effetti sono conservate dove veniva tolta solo l'assegnazione.
- Workflow `verify.yml` non eseguito su GitHub: «workflow verde» non verificato.

## 14 novembre 2026 — revisione tecnica, blocco 2

- RT-15: 17 nuovi test in `tests/test_csv_safety.py`. Reversibilità per i sei caratteri iniziali, apice preesistente e testo vuoto; numeri (`-12.5`, `-12,5`, `+3`, valori numerici) invariati. Export reale: cognome, nome e note con prefissi pericolosi preceduti da apice, misure `50.5,160` intatte; reimport con profilo `atleti` in un archivio nuovo restituisce i testi originali.
- RT-11: build frontend e `tsc` riusciti; nella GUI web desktop (archivio QA nuovo `.local/qa-rt11-20261114`, porta 8797) la finestra «Licenza e limiti» mostra la nota in italiano e, cambiata la lingua, in inglese. Vista Info Android non provata sull'emulatore; la nota è nello stesso componente `Legal` che la vista Info già include.
- Suite: `pytest -q` 334 superati, 1 saltato, 2 avvisi; `test:signals` 43/43; `git diff --check` pulito.

## 14 novembre 2026 — revisione tecnica, blocco 1

Sei nuovi test, ciascuno fallito sui sorgenti precedenti (tranne il caso RT-14 e RT-13, scritti insieme alla correzione) e superato dopo la modifica:

- RT-03: tre download dello storico producono un solo record `report`; una lingua diversa ne crea un secondo (prima: 3 record).
- RT-04: admin revocato scarica lo storico con 200 e nessun record (prima: 422).
- RT-08: con un `.ctindex` non decifrabile la sync v2 riceve il test e riporta un solo errore (prima: `InvalidToken` non gestito).
- RT-07: con il lock di scrittura tenuto da un’altra connessione che applica una revisione più recente, `save` con la base vecchia riceve `ConflictError` (senza `BEGIN IMMEDIATE`: sovrascrittura silenziosa).
- RT-14: allegato assente → 422 con messaggio.
- RT-13: anteprima di 2 giorni rimossa alla creazione dell’app, anteprima recente conservata.

Suite: `pytest -q` 317 superati, 1 saltato, 2 avvisi (baseline 311); `test:signals` 43/43; build frontend riuscita; `git diff --check` pulito. Non eseguiti: collaudo grafico (nessuna modifica UI), prove Android, provider cloud reali, concorrenza reale UI/job oltre al test simulato.

## 13 novembre 2026 — avvisi Qt, percorsi di build e wheel Android

- **Avvisi Qt/Chromium:** sorgente `qtwebengine-everywhere-src-6.140.0.tar.xz` da download.qt.io, MD5 ufficiale verificato (SHA-256 in `packaging/licenses/qt/PROVENIENZA.json`). Il collettore ha trovato i testi dei 126 componenti elencati da Qt: 116 dai README.chromium, 10 dalle pagine ufficiali della stessa versione, nessuno mancante. Build Windows isolata `tmp/build-check-20261113-01` riuscita: `licenses/qt` presente (118 file di avvisi in totale), DLL Qt come file separati in `_internal/PySide6`, smoke dell’EXE riuscito su archivio QA nuovo. Non è un nuovo candidato né un installer.
- **Percorsi:** `scan_build_paths.py` sull’APK alpha.1 trova 11 file, cioè le 6 wheel note in entrambe le ABI più `direct_url.json`. Nuovo APK debug (Gradle 8.13, JDK 21; la JBR di Android Studio è Java 25 e non è supportata) senza `direct_url.json`: restano le 10 voci delle wheel. Portabile Windows alpha.1 e nuova build: nessun percorso del PC o del checkout, anche nei 1.923 moduli del PYZ. `--strict android/wheels`: 12 file nelle 6 wheel, CFFI pulite. `build_android.py --check --release` ora si ferma su questo gate; il controllo debug resta superato.
- **Kit:** `tmp/android-neutral-kit-20261113-01` (sorgenti Pillow/libjpeg/FreeType con checksum, builder aggiornato, ambiente neutro, scanner). Nessuna wheel ricostruita, nessuna prova sul telefono o firma.
- Test mirati dello scanner: 3 superati.

## 13 novembre 2026 — sincronizzazione WebDAV Windows–Android (riferita)

L’utente riferisce una prova di sincronizzazione WebDAV fra Windows e Android con due operatori distinti, con esito funzionante. Registrato come S-02 in COLLAUDO_PILOT.md. Non sono annotati build esatte, server, ruoli, modifiche offline, conflitti, allegati o revoche: S-03–S-09 restano aperti. Gli altri provider non sono qualificati da questa prova. Nella stessa giornata la regressione locale ha dato 308 test Python superati (uno saltato) e 43 test frontend superati.

## 10 novembre 2026 — confezionamento alpha.1-20261110

Consegna privata in `dist/candidates/Fuorigiri-0.10.0-alpha.1-20261110/`. Installer e portabile x64, APK release non firmato, wheel e ZIP sorgenti prodotti. Il controllo Defender del bundle e dell’installer, con protezione in tempo reale attiva e definizioni 1.463.227.0, non ha rilevato minacce. Restano aperti WIN-AV-01 e la prova su PC pulito. Ricontrollati i checksum dell’intera consegna, ogni file del portabile rispetto al bundle, le wheel rispetto al manifest e tutti i 380 file dello ZIP sorgenti rispetto al working tree, più la lista generata delle risorse desktop. Gli asset UI del candidato corrispondono alla build finale.

Bozza e materiale per il titolare in `dist/pre-release/v0.10.0-alpha.1/`. In `allegati/` sono presenti esclusivamente lo ZIP sorgenti e SHA256SUMS.txt. SHA-256 dello ZIP: `fa53d593ba28d073cb3a6611006fe44c6e8234410a2ab8cfa05a9f741107ee6c`. Copia Git indipendente creata dai contenuti verificati dello ZIP con un solo commit radice, tag locale e nessun remoto. Git fsck superato, Gitleaks sullo snapshot estratto senza segnalazioni. Annotazione aggiunta dopo il congelamento. Nessuna pubblicazione, firma release o modifica della storia privata.

## 10 novembre 2026 — verifica per la prima pre-release pubblica

Esaminati 41 commit raggiungibili e 1.161 blob distinti. Il solo branch annunciato da origin è main, coincidente con la copia locale, senza tag. Controllati nomi dei file, pattern di credenziali e chiavi, link e identificativi, messaggi di commit, email autore/committer e contenuti delle dipendenze vendorizzate TGZ/WHL. Gitleaks 8.24.3 (release ufficiale, checksum verificato) non ha segnalato segreti nei 41 commit. Le stringhe password rilevate in demo e test sono fixture sintetiche. Le email Git sono indirizzi GitHub. Esaminate le 53 immagini della galleria attuale e la provenienza sintetica. Il logo ufficiale ha metadati tecnici di elaborazione grafica. Nessun archivio operativo o chiave privata individuato tra i file tracciati. Controlli a pattern e revisione manuale hanno limiti, specialmente per binari e contenuti ospitati fuori da Git.

L’esempio Intervals.icu appare nelle revisioni 5a7fdde, 50956f2, 785ca31 e 0fee804, anche nell’immagine storica. 9ddd557 sostituisce testo e cattura. I riferimenti a pratiche Microsoft nel documento Windows sono stati rimossi dal working tree e restano nello storico. I vecchi pacchetti non vanno riutilizzati. Nessun riferimento pull request annunciato dal remoto. Nessuna riscrittura remota. Il percorso di pubblicazione usa uno snapshot senza storia privata. Inventario Android: le wheel cryptography, pydantic-core e Pillow contengono percorsi di home del builder in entrambe le ABI, inclusi ELF e alcuni SBOM. Nel candidato compilato il file direct_url.json della wheel comune contiene anche il percorso del checkout. Prima di distribuire APK o wheel, ricostruirle con percorsi neutri, aggiornare provenienza e digest, ricontrollare contenuti e runtime.

Regressione completa sul codice del candidato: 308 test Python superati, uno saltato, 43 test frontend superati. Versioni prodotto, core e UI coerenti. Build frontend riuscita, bundle Windows PyInstaller e smoke dell’EXE con PATH di sistema riusciti, 113 file di avvisi raccolti dalle distribuzioni installate. Build Gradle release riuscita. Controllati CRC, 19 asset frontend identici, zipalign e assenza di firma. Audit APK su 222 ELF, 6 con allineamento LOAD inferiore a 16 KB. Nessuna nuova prova runtime Android. [Allegati e condizioni della bozza](DISTRIBUZIONE.md).

## 10 novembre 2026 — rimozione ID di esempio Intervals.icu

Ricerca nei file tracciati: l’ID era presente nel placeholder/testo IT/EN, guida, citazione dei requisiti, fixture API/sync/backup e didascalia della galleria; presente anche nella cattura `intervals-id.png`. Rimossi i riferimenti testuali e sostituita la cattura con una nuova acquisizione reale senza ID salvato. Nessuna verifica online del profilo: non serve accertare a chi appartenga per evitare di usarlo come esempio.

- `pytest -q tests/test_intervals_automatic.py`: **4 passati**, un avviso di deprecazione Starlette/httpx. Fixture sintetica locale, nessun accesso Intervals.icu.
- `npm --prefix frontend run build`: riuscita; avviso dimensioni chunk Vite. Primo tentativo bloccato dal sandbox sulla copia LICENSE, ripetuto con autorizzazione di esecuzione e riuscito.
- API reale su nuovo archivio `.local/qa-intervals-placeholder-20261110-01`: atleta creato senza ID, risposta con stringa vuota. GUI compilata verificata nel browser a 1280 × 720: editor con valore vuoto, segnaposto `i…` e istruzione sul formato. Cattura senza ritocchi aggiornata in galleria.

Nessuna modifica agli archivi esistenti, riscrittura della storia Git o nuova build Windows/Android. Vecchi pacchetti congelati e precedenti dati QA possono ancora contenere l’esempio.

## 10 novembre 2026 — Defender sul candidato installato

Quarantena alle 09:53 con definizioni 1.463.222.0. Tutti i 19 file frontend installati coincidono con ordine-maturazione; launcher assente. [Eventi e limiti del confronto](WINDOWS_DEFENDER.md).

## 9 novembre 2026 — consegna ordine-maturazione-20261109-01

Candidato nuovo `dist/candidates/Fuorigiri-0.10.0-ordine-maturazione-20261109-01/`, prodotto **0.10.0**, base `785ca31` e snapshot del working tree (comprende modifiche non committate). UI-ORDINE-02, MAT-AVVISI-01/growth-maturity/2 e aggiornamenti precedenti; UI comune 0.2.9 invariata. Nessun commit, pubblicazione, firma release o sostituzione di vecchi candidati.

- Versioni prodotto, core 0.1.2 e UI verificati. Test sul medesimo codice funzionale nella fase precedente: **308 Python passati / 1 saltato, 43 frontend**, build e GUI come registrato sotto; nessuna modifica funzionale durante il confezionamento.
- Windows: PyInstaller in nuova `.local/candidate-windows-20261109-01`, completato in circa **346,2 s**; Inno Setup nuovo in **128,969 s**. Avviso QML opzionale assetdownloader invariato. Avvio EXE su `.local/qa-windows-package-20261109-01` nuovo riuscito in **15,34 s**, con PATH limitato alle directory Windows: import, logo e backend HTTP verificati; marker incluso in WINDOWS_SMOKE.txt.
- Defender attivo, protezione in tempo reale attiva, definizioni **1.463.214.0**: scansioni bundle, installer e intera consegna senza rilevamenti. Primo tentativo installer fallito con `0x80508023` sul percorso con slash; ripetuto con percorso Windows risolto, esito positivo. Log fallito conservato separatamente; nessuna esclusione o modifica alle protezioni. WIN-AV-01 attende ancora la prova di reinstallazione/riapertura con protezione attiva; nessuna installazione sul profilo operativo o accettazione Windows pulito.
- Android: JDK 21/Gradle 8.13, otto wheel verificate e nuova `.local/candidate-android-20261109-01`. `assembleDebug assembleRelease assembleDebugAndroidTest`: **BUILD SUCCESSFUL in 6m8s**, 136 task (135 eseguiti). Gradle offline, pip/cache separati: non una build completamente offline. **39 voci dipendenze per variante identiche** al candidato precedente. Debug v2 valido e certificato di test invariato `89d904a555285aaf9e6488d8d1ac0d4e92061f9d33cb14b4236baeb909e160b3`; release senza firma. Supporto strumentale incluso, non eseguito; nessuna nuova chiave.
- Entrambi gli APK superano zipalign `-c -P 16`; audit completo **222 ELF / 6 problemi LOAD 16 KB** invariati. `--require-16k` fallisce come atteso: pydantic-core e FreeType entrambe le ABI, OpenBLAS/libpng x86_64. Nessuna prova runtime su emulatore/telefono della nuova build o qualifica 16 KB.
- Contenuti: **19 asset frontend identici** in Windows/debug/release, **49 moduli backend Android**; growth-maturity/2 verificato nel PYZ Windows e nel codice Android, inclusa la policy non bloccante. SOURCE_MANIFEST/BUNDLE_MANIFEST/CONTENTS inclusi. Sorgenti ZIP confrontati byte per byte con lo snapshot, launcher portabile confrontato al bundle, CRC ZIP e **25 checksum finali ricontrollati dopo scansione completa** (`.local/defender-delivery-20261109-01.log`).
- Installer: **197.648.947 byte**, SHA-256 `021ca31f388d27636e556d9909e443f325c2b168e7b1e551f07c97dbebb672ba`.
- Debug test: **105.063.603 byte**, SHA-256 `73ff44fa3e7e9c8b262f65eb31c27f8f87f7446ec5f2196dc21aab1fe3dec5aa`.
- Release non firmato: **104.002.064 byte**, SHA-256 `465c18f46958f3f943b3edaed2de3068b55a73c962f7e12bff59ae1b14ffaa38`.

Pacchetti congelati prima di questa annotazione finale e dell’aggiornamento dei riferimenti al candidato corrente. Nessuna successiva modifica agli artefatti. Restano firma del titolare, Windows pulito/aggiornamento, runtime Android/telefono/16 KB, provider reali e validazione esterna dei metodi.

## 9 novembre 2026 — UI-ORDINE-02 / MAT-AVVISI-01

- Suite Python completa: **308 passati, 1 saltato**, 2 avvisi (deprecazione httpx/Starlette e duplicato ZIP intenzionale). Inclusi cinque casi fonte/qualità non bloccante con valori confrontati agli stessi input misurati, nascita mancante bloccante e HV invariata.
- Frontend: **43 test passati**, build TypeScript/Vite riuscita (avviso dimensione chunk Plotly), verify_suite_ui riuscito. Build iniziale fermata da EPERM sulla copia legale, poi riuscita con autorizzazione automatica.
- GUI reale compilata con backend, nuovo archivio sintetico `.local/qa-ordine-20261109-01`: tre atleti con 17 test e misure ciascuno. Cognome/nome iniziale e click ascendente/discendente verificati senza interferenza dell’avatar. Test e misure prima pagina 17→3, seconda pagina 2→1, indicatori 1–15 / 17 e 16–17 / 17; ritorno indipendente alle prime pagine.
- Stime Moore/Mirwald dal 17 al 1 gennaio 2024: valori e APHV disponibili con fonte dichiarata/qualità incerta e avviso leggibile. HV/PHV non disponibili per misure non confermate. Screenshot in docs/screenshots con provenienza nell’indice.
- Nessun nuovo EXE/APK, dispositivo Android o qualifica esterna dei modelli. Snapshot storici non riscritti.

## 8 novembre, ore 23:12 — reinstallazione con definizioni 1.463.191.0

WIN-AV-01 riprodotto dopo aggiornamento e reinstallazione. Sistema in tempo reale: eventi 1116 e 1117, quarantena riuscita del launcher installato. [Diagnosi](WINDOWS_DEFENDER.md).

## 8 novembre 2026, ore 18:42 — candidato Windows bloccato sul PC destinatario

Defender ha messo in quarantena il launcher installato con lo stesso rilevamento Bearfoos del 7 novembre. I 19 asset frontend installati coincidono con il candidato corrente. Le prove di confezionamento riportate sotto precedono questo blocco. [Eventi, digest e limiti della diagnosi](WINDOWS_DEFENDER.md).

## 8 novembre 2026 — candidato import-avvisi-20261108-01

Consegna locale nuova `dist/candidates/Fuorigiri-0.10.0-import-avvisi-20261108-01/`, prodotto **0.10.0**, base sorgenti `785ca31`, working tree iniziale pulito. Include **ANTRO-IMPORT-AVVISI-01**, **UI-SCROLL-01** (UI comune 0.2.9), import incrementale, altezza perineale e funzioni precedenti. Nessun commit, pubblicazione, firma release o sostituzione di vecchi candidati.

- Controlli ripetuti: versioni/core/UI coerenti; avvisi presenti nel JavaScript compilato. Test funzionali della fase precedente sul medesimo codice: **305 Python superati / 1 saltato e 43 frontend**, GUI degli avvisi e dello scorrimento documentata sopra. Nessuna modifica funzionale in questa fase di packaging.
- Windows: nuova build `.local/candidate-windows-20261108-03`, PyInstaller **293,4 s**, installer Inno Setup **182,29 s**, avviso plugin QML opzionale assetdownloader invariato. Smoke EXE su nuovo archivio `.local/qa-windows-package-20261108-03` riuscito in **12,81 s**, PATH limitato alle directory Windows; marker reale di import/logo/backend HTTP in WINDOWS_SMOKE.txt (stdout windowed vuoto). Defender attivo, definizioni **1.463.187.0**: bundle, installer e intera nuova consegna senza rilevamenti; nessuna esclusione. Nessuna installazione sul profilo operativo o qualifica Windows pulito; WIN-AV-01 storico aperto.
- Android: JDK 21/Gradle 8.13, otto wheel native verificate; nuova directory `.local/candidate-android-20261108-03`. `assembleDebug assembleRelease assembleDebugAndroidTest` riuscito in **6m54s**, 136 task (135 eseguiti). Gradle offline, pip/cache distinti: non una build completamente offline. Dipendenze risolte identiche al candidato precedente. Firma v2 debug valida e certificato abituale `89d904a555285aaf9e6488d8d1ac0d4e92061f9d33cb14b4236baeb909e160b3`; release senza firma, nessuna nuova chiave. APK strumentale incluso, non eseguito in questa fase.
- Zipalign `-c -P 16` superato da entrambi gli APK; audit debug **222 ELF / 6 problemi LOAD 16 KB** invariati. `--require-16k` fallisce come previsto: pydantic-core e FreeType entrambe le ABI, OpenBLAS/libpng x86_64. Nessuna prova runtime della nuova build su emulatore o telefono e nessuna qualifica 16 KB implicita.
- Contenuti: **19 asset frontend identici** in Windows/debug/release e **49 moduli backend Android**. Verificata presenza della logica degli avvisi nei backend Windows PYZ e Android, oltre a perineale/lifecycle. SOURCE_MANIFEST/BUNDLE_MANIFEST/CONTENTS inclusi; snapshot sorgenti confrontato byte per byte, launcher nel portabile confrontato, CRC ZIP e **25 checksum finali** verificati dopo scansione dell’intera consegna (`.local/defender-delivery-20261108-04.log`).
- `Fuorigiri-0.10.0-windows-x64-setup.exe`: **197,471,898 byte**, SHA-256 `aa0bbb04abec0d325f0b11049e60d03dcb3c1cc2bab4234a5b7908c65f36fa06`.
- `Fuorigiri-0.10.0-android-debug-test.apk`: **105,063,935 byte**, SHA-256 `91ca29567448fe9c1f6d351d47ad3498f0d2f312b94226a515c6c9b75dfda126`.
- `Fuorigiri-0.10.0-android-release-unsigned.apk`: **104,001,364 byte**, SHA-256 `e2fc33c93b945df34236f067f606077dbbd197cebb743337fdbc16198e3c112e`.

Documentazione congelata nei pacchetti precedente a questa annotazione finale e ai riferimenti aggiornati al candidato corrente; nessuna successiva modifica ai binari. Restano firma release del titolare, Windows pulito/aggiornamento, runtime Android/telefono/16 KB, provider reali e validazione esterna prevista dai gate pilot.

## 8 novembre 2026 — ANTRO-IMPORT-AVVISI-01

- Suite completa: **305 Python superati / 1 saltato**, 86,98 s; avvisi Starlette/httpx e duplicato ZIP intenzionale invariati. Regressioni sul caso di stesso peso/data con dichiarato e derivato, integrazione discriminata dai metadati, differenze di fonte/origine e fonte CSV sconosciuta su record esistente, reimport senza scritture e controlli numerici ancora bloccanti. Il test preesistente sulla fonte sconosciuta ora distingue record nuovi ed esistenti.
- Frontend **43 test superati**, build riuscita (avviso dimensione Plotly), `verify_suite_ui.py` riuscito. Conservata la consegna UI comune **0.2.9** già presente da altra attività; nessuna modifica al relativo tarball, lockfile o provenienza da questo intervento. Build ripetuta con autorizzazione dopo EPERM sulle risorse legali generate.
- GUI compilata/backend reale, nuovo archivio `.local/qa-import-avvisi-20261108-01`, dati esclusivamente sintetici. CSV da due righe: **1 già presente, 1 integrazione, 0 errori**, due avvisi (fonte e origine) con valori precedente/CSV. Conferma riuscita nonostante gli avvisi: cavallo 80 cm aggiunto a statura 168 cm, rapporto 47,62%, fonte misurato conservata; le due rilevazioni storiche da 70 kg con fonti diverse restano presenti senza nuove copie. Origine preservata verificata dalle regressioni API. Cattura reale aggiornata in galleria. Nessun dato personale importato o modifica ai candidati già confezionati; la correzione è nei sorgenti e nel frontend locale compilato.

## 8 novembre 2026 — UI-SCROLL-01, blocco dopo eliminazione

- Riproduzione effettiva sul frontend compilato con UI 0.2.8, backend reale e nuovo archivio `.local/qa-scroll-delete-20261108-01` interamente sintetico: Correggi rilevazione → Elimina → Conferma chiude entrambi i dialoghi ma lascia `body.style.overflow='hidden'`, zero dialoghi aperti, scrollTop 1344. Causa: ogni Dialog ripristinava separatamente il valore rilevato in apertura; il cleanup del figlio poteva riscrivere hidden dopo quello del genitore.
- Correzione nel common, UI **0.2.9**, con blocco condiviso per documento, stile iniziale e rilascio idempotente dopo l’ultimo dialogo. Quattro nuove regressioni: tutte le sei permutazioni di chiusura di tre finestre; annullamento del figlio mentre il genitore resta aperto; replay/rilascio ripetuto; documenti e stile hidden iniziale indipendenti. Common **17 test JavaScript + 3 core Python superati**, build UI/catalogo riuscita. Tarball versionato consegnato alle tre app con sync:ui e --check, senza pubblicazione; SHA-256 `b2d93ec844cbf4a399dca37d9bfc6e8a7990320d565886be2d0a262c304b72f4`.
- Fuorigiri: **43 test frontend superati**, build e `verify_suite_ui.py` riusciti. Verificato con UI 0.2.9: annullando la conferma resta un dialogo aperto e sfondo bloccato; confermando l’eliminazione nessun dialogo aperto e overflow originale vuoto ripristinato. Scorrimento reale verso il basso da 1344 a **2064**, poi verso l’alto a **1344**. Ritorno all’elenco e riapertura profilo: scrollTop 0 → **720**, overflow libero e zero dialoghi. [Cattura reale](screenshots/scorrimento-dopo-eliminazione.png), nessun token o dato personale.
- Consumatori comuni: Ammiraglia **6 test frontend** e build, A Ruota **20 test frontend** e build, verificatori UI standalone riusciti; nessun nuovo test GUI completo delle altre app. Primo pack fermato dalla cache npm non scrivibile, poi consegna eseguita con autorizzazione estesa; build Ammiraglia analogamente ripetuta dopo permessi temporanei Vite. Nessun dato reale o pacchetto nativo modificato.
- API, dati e calcoli non modificati da questo intervento; nessuna nuova suite Python applicativa necessaria per il solo lifecycle visivo. Modifiche CSV concorrenti apparse nel frattempo sono state preservate e non sono qualificate da queste prove. Candidati Windows/APK già congelati rimangono alla UI precedente: questa correzione richiede una nuova build nativa per essere presente nell’EXE/APK.

## 8 novembre 2026 — candidato antro-incrementale-20261108-01

Richiesta esplicita di creare il nuovo candidato con le funzionalità implementate. Consegna locale nuova `dist/candidates/Fuorigiri-0.10.0-antro-incrementale-20261108-01/`, prodotto **0.10.0**, snapshot del working tree con ANTRO-INCREMENTALE-01, ANTRO-PERINEALE-01, RECORD-LIFECYCLE-01 e aggiornamenti precedenti. Nessun commit, pubblicazione o sovrascrittura delle vecchie consegne.

- Test ripetuti prima delle build: **302 Python superati / 1 saltato** in 88,72 s (avvisi Starlette/httpx e duplicato ZIP intenzionale), **43 frontend superati**; versioni, core e UI comune coerenti. Frontend compilato già verificato nella fase di implementazione e invariato.
- Windows: build PyInstaller nuova `.local/candidate-windows-20261108-02`, 209,3 s; installer Inno Setup in 146,53 s. Avviso plugin QML opzionale assetdownloader invariato. Defender attivo, definizioni **1.463.187.0**: scansioni bundle, installer e intera consegna senza rilevamenti, senza esclusioni. Smoke dell’EXE su QA nuovo `.local/qa-windows-package-20261108-02`, PATH limitato alle directory Windows, riuscito in 8,71 s (import, logo, backend HTTP). Marker reale conservato in WINDOWS_SMOKE.txt; l’EXE windowed non emette stdout. Nessuna installazione sopra dati operativi o accettazione su Windows pulito; WIN-AV-01 storico aperto.
- Installer: **197.435.096 byte**, SHA-256 `65b5e8b984973a7f1c1769d498148d1bf76231444b808406f8cd4eb3915846c3`. Launcher SHA-256 `fb054ea4ae20a9b30b8f48487d3f7175ddb5522a4c0bc1cefcea1ca2e4e57619`. Portabile completo **281.181.558 byte**. Nessuna firma Authenticode.
- Android: JDK 21/Gradle 8.13, otto wheel verificate, build isolata `.local/candidate-android-20261108-02`, `assembleDebug assembleRelease assembleDebugAndroidTest` riuscito in **4m52s**, 136 task (135 eseguiti). Gradle offline, pip/cache distinti: non una build completamente offline. Dipendenze risolte identiche al candidato record-lifecycle precedente. Debug **105.064.087 byte**, SHA-256 `4c14379b617889480c2af4c7a824c23fa7f8026da8565a4837659380424d8586`; firma v2 valida, certificato debug abituale `89d904a555285aaf9e6488d8d1ac0d4e92061f9d33cb14b4236baeb909e160b3`. Release non firmato **104.000.252 byte**, SHA-256 `2beb86426bb0754c5dcac8ae65e546887742909a9945a0c3039151774fd649e3`; assenza firma verificata. Nessuna chiave nuova generata. APK strumentale incluso, non eseguito in questa fase.
- Entrambi gli APK superano zipalign `-c -P 16`. Audit completo debug **222 ELF / 6 problemi LOAD 16 KB** invariati; `--require-16k` fallisce come previsto (pydantic-core e FreeType entrambe le ABI, OpenBLAS/libpng x86_64). Nessuna prova runtime della nuova build Android o qualifica 16 KB implicita.
- Contenuti: **19 asset frontend identici** in Windows/debug/release e **49 moduli backend Android** presenti. Verificati nel PYZ Windows e negli APK i nuovi campi/metodi dell’import incrementale/perineale e il lifecycle. SOURCE_MANIFEST/BUNDLE_MANIFEST/CONTENTS inclusi; sorgenti confrontati byte per byte con lo ZIP, portabile completo, CRC ZIP e **25 checksum finali** verificati dopo la scansione dell’intera consegna (`.local/defender-delivery-20261108-03.log`). Primo confezionamento bloccato dai permessi prima della creazione della destinazione, poi completato con autorizzazione estesa. Nessun artefatto precedente modificato.

Documentazione e sorgenti congelati nei pacchetti precedono questa annotazione finale e l’aggiornamento dei riferimenti al candidato corrente. Nessuna successiva modifica funzionale o ricompilazione implicita; manifest/checksum descrivono gli artefatti effettivi. Restano firma release del titolare, Windows pulito/aggiornamento, runtime Android/telefono, provider reali e gate pilot.

## 8 novembre 2026 — ANTRO-INCREMENTALE-01

- Suite Python completa: **301 passed, 1 skipped**, 93,37 s. Due avvisi già osservati (Starlette/httpx e duplicato ZIP intenzionale). Successivo test aggiuntivo di firma/sync: **10 test incrementali superati**, 4,35 s, inclusi quelli già presenti nella suite completa; nessuna modifica ai sorgenti dopo la suite completa.
- Regressioni: statura già importata e aggiunta del cavallo sullo stesso ID, cronologia e campi avanzati preservati, reimport di sottoinsiemi, righe complementari dello stesso lotto, discordanza di misure/fonte/origine, validazione dei dati combinati, ambiguità e record eliminati, piano cambiato e rollback transazionale per revisione concorrente. Il test aggiuntivo verifica nuova revisione firmata, base originale, ricezione su replica viewer e rifiuto di scrittura del viewer. Non è una nuova prova di provider reale.
- Frontend: **43 test superati**, build riuscita (avviso dimensione chunk Plotly); `verify_suite_ui.py` riuscito. Build rieseguita con autorizzazione dopo EPERM del sandbox sulle risorse legali generate.
- GUI web compilata con backend reale, nuovo archivio `.local/qa-incrementale-20261108-01`, dati interamente sintetici. Import da statura 168 cm già registrata: anteprima Integra rilevazione, aggiunte peso 56 kg e cavallo 80 cm; conferma GUI e profilo con **una sola riga**, rapporto **47,62%**, nessun duplicato. Catture riviste e aggiornate in galleria. Nessuna modifica agli archivi personali, nuova build EXE/APK o prova runtime Android.

## 8 novembre 2026 — ANTRO-PERINEALE-01

- Suite Python completa: **292 passed, 1 skipped**, 87,95 s. Due avvisi: deprecazione Starlette/httpx e duplicato ZIP intenzionale nel test di corruzione. Regressioni dedicate su compatibilità CSV, modello, anteprima/commit, duplicati con altezza perineale diversa, misura isolata, correzione ed export; valori invalidi rifiutati e modelli maturativi invariati.
- Frontend: **43 test superati**; build riuscita (avviso dimensione chunk Plotly), `verify_suite_ui.py` riuscito. Prima build bloccata da EPERM sulle risorse legali generate, poi riuscita con autorizzazione del comando.
- GUI web compilata con backend reale e archivio nuovo `.local/qa-perineale-20261108-01`, persone e misure sintetiche: colonne e valori 47,5% / 47,56%, righe parziali della stessa data senza rapporto, editor con misura precaricata, anteprima CSV con nuova colonna e una riga pronta. Catture in galleria. Controllo anche su viewport stretto con scorrimento orizzontale della tabella; nessuna prova APK/dispositivo reale o nuova build EXE. File personale usato soltanto come riferimento di intestazione, non importato in QA.

## 8 novembre 2026 — candidato record-lifecycle-20261108-01

Richiesta: creare un nuovo candidato con gli aggiornamenti di eliminazione/ripristino e suggerire un titolo di commit. Consegna locale nuova `dist/candidates/Fuorigiri-0.10.0-record-lifecycle-20261108-01/`, versione prodotto **0.10.0**, working tree preservato; nessun commit o pubblicazione eseguito. Include RECORD-LIFECYCLE-01 e le funzioni già integrate (IMC, gruppi, sincronizzazione automatica e Intervals.icu).

- Windows: build PyInstaller in `.local/candidate-windows-20261108-01` completata (raccolta in circa 324,5 s), bundle completo e installer Inno Setup nuovo in 104,62 s. Conservato l’avviso QML sul plugin opzionale assetdownloader. Defender attivo, definizioni osservate **1.463.187.0**: scansione bundle, installer e intera nuova consegna senza rilevamenti, nessuna esclusione. Smoke EXE su QA nuovo `.local/qa-windows-package-20261108-01`, con sole directory Windows nel PATH, riuscito in 12,86 s: import, logo e backend HTTP. Marker incluso in WINDOWS_SMOKE.txt. Nessuna installazione sul profilo operativo o accettazione Windows pulito; WIN-AV-01 del candidato precedente rimane aperto.
- Installer: **197.326.262 byte**, SHA-256 `a8032b9ce615457249ce4b212f2d9dbfe2b78c9dbf819e650477d9cd139b22f8`. Launcher: SHA-256 `56b193876597a35532213746a646d78fb39f370a01e29ecb65a1e5dfaf449b71`. Portabile completo: **281.056.403 byte**; digest nel registro della consegna. Nessuna firma Authenticode aggiunta.
- Android: JDK 21/Gradle 8.13, gate otto wheel verificato; `assembleDebug assembleRelease assembleDebugAndroidTest` in nuova directory `.local/candidate-android-20261108-01`, **5m37s**, 136 task (135 eseguiti). Gradle offline; pip/cache distinti, non una build completamente offline. Debug **105.063.783 byte**, SHA-256 `828889bc74980a7265327eade2756695a42e24bb7a7bcad29bf79204ae3d8c41`; firma v2 valida, certificato debug abituale `89d904a555285aaf9e6488d8d1ac0d4e92061f9d33cb14b4236baeb909e160b3`. Release non firmato **104.000.124 byte**, SHA-256 `80bf1353cb510c24fcc644af83dcaa10e5d0807b7ce67f1e482a3e3fdda6626e`. Assenza firma verificata; nessuna nuova chiave generata.
- Entrambi gli APK superano zipalign `-c -P 16`; audit completo debug **222 ELF, 6 problemi LOAD 16 KB** invariati. `--require-16k` fallisce come previsto: pydantic-core e FreeType entrambe le ABI, OpenBLAS/libpng x86_64. Report incluso in ANDROID_NATIVE_AUDIT.json; nessuna qualifica 16 KB o prova runtime della nuova build su emulatore/telefono implicita.
- Contenuti/integrità: **19 asset frontend byte-identici** in Windows/debug/release e **49 moduli backend** negli APK. Verificati nel PYZ Windows il lifecycle measurement e il nuovo elenco state `deleted_measurement`; lo stesso elenco è presente nel modulo API compilato Android. SOURCE_MANIFEST/BUNDLE_MANIFEST/CONTENTS, sorgenti GPL, wheel e APK strumentale inclusi; CRC ZIP e tutti i sorgenti dello snapshot confrontati. **25 checksum finali** ricontrollati anche dopo la scansione della consegna (log locale `defender-delivery-20261108-02.log`). Primo tentativo di confezionamento fermato dai permessi prima di creare la destinazione; completato con autorizzazione estesa, nessuna consegna sovrascritta.
- Test funzionali della fase immediatamente precedente: **290 Python superati / 1 saltato, 42 frontend**, senza ulteriori modifiche al codice in questa fase di packaging. Ripetuti versioni/core/UI e diff check. Provider reali, runtime Android, firma release e gate pilot restano distinti. La documentazione congelata nei pacchetti precede questa annotazione finale e i nuovi riferimenti di consegna; nessuna successiva modifica funzionale o riscrittura dei pacchetti.

## 8 novembre 2026 — RECORD-LIFECYCLE-01, eliminazione dagli editor

- Stato Git iniziale pulito. Suite completa Python: **290 superati, 1 saltato**, 93,94 s; avvisi Starlette/httpx e ZIP con nome duplicato nel test di corruzione. Nuove otto regressioni: misura eliminata esclusa da state/defaults/anteprima, snapshot conservato identico, ripristino esatto degli input, conflitto obsoleto, rifiuto dello stato archived per misure; lifecycle di sei famiglie test con campioni/analisi/oggetti conservati; eventi firmati di eliminazione/ripristino scambiati con una replica e scritture viewer vietate.
- Frontend: **42 test superati**, build riuscita, common UI verificata con `scripts/verify_suite_ui.py`, `git diff --check` senza errori. Compilazione iniziale bloccata dai permessi sulle risorse legali generate; eseguita con autorizzazione estesa, poi ricompilata dopo completamento delle traduzioni. Rimane l’avviso Vite sui chunk grandi.
- Collaudo reale nel browser con frontend compilato e backend su nuovo archivio sintetico `.local/qa-eliminazione-20261108-01`: Correggi rilevazione → Elimina, annullamento ritorna all’editor senza scrittura, conferma riuscita con motivo di correzione vuoto. Misura del 2026-01-01 spostata tra le eliminate; tabella attiva e anteprima aggiornate. Ripristino riuscito con valori 45 kg/155 cm. Test manuale: Correggi test → Elimina, chiusura degli editor dopo conferma, storico attivo 0/0 e Test eliminati con Ripristina. Dopo recupero lo storico torna 1/1 e il dettaglio conserva MAP 200 W. Verificata apertura da Test e analisi dopo il recupero. Catture reali e provenienza in [screenshots/README.md](screenshots/README.md).
- API lifecycle generica estesa alle misure, contratti frontend additivi (`deleted_measurement` separato); nessuna riscrittura di schemi, snapshot, pacchetti, dati utente o oggetti originali. La GUI è stata provata su misura e test manuale; copertura delle altre famiglie tramite codice condiviso e API, non collaudo grafico completo dei rispettivi editor. Nessun nuovo EXE/APK o collaudo Android nativo.

## 8 novembre 2026 — consegna sync-intervals-20261107-01

Richiesta esplicita: creare nuovo EXE e APK dopo SYNC-AUTO-01 / INT-ICU-01. Build eseguite il 7 novembre, confezionamento completato l’8 dopo l’interruzione del servizio di approvazione. Candidato locale nuovo `dist/candidates/Fuorigiri-0.10.0-sync-intervals-20261107-01/`, prodotto **0.10.0**, base Git `f972c5c060477cb9bd65fb6a867efc39f5839f56` con working tree modificato e sorgenti congelati. Include anche le altre modifiche locali correnti; consegne precedenti conservate, nessuna pubblicazione.

- Windows: `build.py --output-root .local/candidate-windows-20261107-01` riuscito; PyInstaller e controlli common/versioni, dipendenze incluse. Installer Inno Setup in output nuovo, compilazione riuscita in 125,703 s. Bundle portabile completo, non il solo launcher. Avviso QML sul plugin opzionale assetdownloader già noto.
- Defender attivo con definizioni **1.463.180.0**: scansione del nuovo bundle il 7 e del nuovo installer l’8 riuscite senza rilevamenti, nessun nuovo evento per le due directory. Primo comando di scansione installer fallito con `0x80508023`; ripetuto con percorso Windows risolto e log separato, riuscito. Nessuna esclusione, riparazione della quarantena o indebolimento delle protezioni. Lo smoke dell’EXE su archivio nuovo `.local/qa-windows-package-20261107-01`, con sole directory Windows nel PATH, ha verificato import/logo/backend HTTP. **WIN-AV-01 rimane aperto per il vecchio candidato**: queste prove non confermano un falso positivo e non sostituiscono installazione/riapertura su Windows pulito.
- Controllo finale dopo aggiornamento Defender a **1.463.187.0**: scansione dell’intera cartella di consegna completata senza rilevamenti (log locale `defender-delivery-20261108-01.log`), checksum congelati invariati.
- Launcher: 17.404.690 byte, SHA-256 `8371267205e2a05021431e022302ff6ce17a8da66d77f8e3a353a486ff17869b`. Installer: 197.182.260 byte, SHA-256 `8449c65a760d6e8a59fcad7d75ecf46fe46de579685eb88350825b6484fba88d`. Portabile: 280.908.533 byte; digest in SHA256SUMS.txt.
- Android: JDK 21/Gradle 8.13, gate otto wheel superato, `assembleDebug assembleRelease assembleDebugAndroidTest` in output nuovo `.local/candidate-android-20261107-01` riusciti in 6m14s (136 task, 135 eseguiti). Gradle offline ma risoluzione pip/cache distinta: non dichiarare build completamente offline. Conservati avvisi SDK XML, librerie non stripped e deprecazioni Gradle. Nessuna nuova chiave.
- Debug installabile per test: 105.066.355 byte, SHA-256 `63b380cc3abc348609f1ee0744b8822733333d3ac52239af0a97cecb4298bbf0`, firma v2 valida e certificato debug invariato `89d904a555285aaf9e6488d8d1ac0d4e92061f9d33cb14b4236baeb909e160b3`. Release non firmato: 104.002.716 byte, SHA-256 `39505b2cd165194769995b7d2198dcd0894904ce7b1a49ba46398a368c58b745`, assenza firma verificata. Entrambi superano zipalign `-c -P 16`; la firma release resta del titolare.
- Audit completo nuovo APK: **222 ELF, 6 non allineati LOAD a 16 KB**, gli stessi problemi già aperti: pydantic-core e FreeType entrambe le ABI, OpenBLAS/libpng x86_64. `--require-16k` fallisce come previsto; zipalign non corregge questo gate. Report incluso in ANDROID_NATIVE_AUDIT.json.
- Contenuti: i **19 file frontend** sono identici alla build corrente in Windows/debug/release; **49 moduli backend** presenti negli APK. SOURCE_MANIFEST/BUNDLE_MANIFEST/CONTENTS registrano input, launcher e dipendenze Android risolte. Confrontati tutti i sorgenti nello ZIP con lo snapshot e il launcher nel portabile con il bundle; CRC ZIP e **24 checksum** finali verificati. Suite funzionali della precedente attività: 282 Python passati/1 skip e 42 frontend, non rieseguite per il solo confezionamento. `verify_versions.py` e `git diff --check` ripetuti riusciti.
- Nessuna installazione su dati operativi, nessuna prova runtime di questo nuovo APK su emulatore o telefono, nessun provider reale, Windows pulito o firma Authenticode. La documentazione congelata precede soltanto questa annotazione finale e i riferimenti di consegna aggiunti dopo il confezionamento; codice funzionale incluso per intero. I checksum della consegna rimangono invariati.

## 7 novembre 2026 — SYNC-AUTO-01 / INT-ICU-01

- Suite Python completa finale: **282 passati, 1 saltato**, 93,48 s. Avvisi già presenti: deprecazione TestClient/httpx e ZIP duplicato intenzionale nel test di corruzione. Nuovi casi: preferenza locale persistente/isolata, viewer, ID non valido, conflitto di revisione, client senza campo, vero scambio firmato a un secondo archivio, ripristino backup v3 con ID/opzione e senza preferenza locale, ultima riuscita conservata dopo errore e invalidata al cambio destinazione.
- Frontend: **42 test passati**, inclusi apertura/debounce, modifiche durante scambio, periodicità, assenza di sovrapposizioni, backoff/reset e distinzione scritture/preview/polling. Build TypeScript/Vite riuscita; avviso dimensioni chunk ancora presente, Plotly resta differito. `verify_suite_ui.py`, `verify_core.py` e `git diff --check` riusciti.
- GUI reale compilata e backend reale, archivio nuovo `.local/qa-intervals-automatic-20261107-01`, soli dati sintetici. Verificati scambio all’apertura senza comando, pubblicazione dopo salvataggio profilo, preferenza automatica disattivata conservata al reload e riattivazione. Verificati Intervals disattivo senza pulsante ma con ID conservato nell’editor, attivazione e destinazione HTTPS esatta, rendering responsive stretto e desktop 1280 × 720. Corretto l’aggiornamento dopo job: rinnova lo stato senza smontare le pagine; conserva sezioni aperte e bozza della connessione.
- Le prove GUI usano il trasporto cartella locale, i test WebDAV il server locale della suite. Nessun collaudo con account/server WebDAV esterno o accesso effettivo al profilo Intervals.icu; nessuna nuova build EXE/APK, prova Qt/telefono o modifica al candidato bloccato da Defender. Screenshot e provenienza in [galleria](screenshots/README.md).

## 7 novembre 2026 — GRUPPI-05 e ANTRO-IMC-01

- Frontend: `npm --prefix frontend run test:signals` **39 test superati**, inclusi vettori IMC (72 kg/200 cm = 18; 67,5 kg/176 cm = 21,791064049586777), null/zero/negativi/non finiti e record incompleti anche nella stessa data. Build frontend riuscita; rimane l’avviso Vite sui chunk grandi. `scripts/verify_suite_ui.py` superato e `git diff --check` senza errori.
- Backend invariato: regressioni pertinenti `tests/test_memberships.py` e `tests/test_group_management.py`, **11 test superati**, incluso salvataggio atomico/duplicati; avviso preesistente Starlette/httpx. Non eseguita la suite Python completa per questa modifica frontend.
- GUI reale compilata 0.10.0/common UI 0.2.8 con backend reale e archivio QA nuovo `.local/qa-gruppi-imc-20261107-01`, esclusivamente sintetico: filtro categoria con rosa già popolata, comando Aggiungi atleti al gruppo, destinazione inizialmente non selezionata e conferma disabilitata. Scelta 2026 ⇒ date annuali corrette e atleta già assegnato non selezionabile. Salvataggio effettivo di Bruno e Carla ⇒ due appartenenze aggiunte, rosa da uno a tre, filtro categoria conservato. Apertura dal filtro stagione 2027 vuoto ⇒ destinazione bloccata sulla stagione e date 01/01–31/12/2027, tutti e tre gli atleti della società disponibili; chiuso senza salvare.
- Profilo Ada: cinque rilevazioni, tre IMC visibili (17,78; 18,73; 18,75), due mancanti espliciti; fonte dichiarata conservata accanto al valore del 2026-01-01. Grafico storico espandibile con tre punti cronologici, separato dalle scale peso/statura. Nessuna classificazione e nessun requisito di nascita completa per il valore numerico. Verificati in inglese pulsante collettivo, intestazione BMI, fonti Measured/Declared e testo esplicativo.
- Catture reali senza ritocchi in `docs/screenshots/`: `gruppi-filtro-atleti.png`, `gruppi-filtro-assegnazione.png`, `antropometria-imc.png`, `antropometria-imc-storico.png`. Nessun dato personale o token nelle immagini. Guide, requisiti, architettura e regole operative aggiornati; record, schemi, report e snapshot di maturazione invariati. Nessuna nuova build EXE/APK, prova Android nativa o pubblicazione.

## 7 novembre 2026 — WIN-AV-01, rimozione EXE da Defender

- [Confronto con il predecessore Windows](WINDOWS_DEFENDER.md#confronto-con-il-predecessore-windows): verificati snapshot, manifest, intermedi PyInstaller, metadati del portabile e cronologia delle definizioni. I rilevamenti del 5 e del 7 novembre usano due versioni diverse delle definizioni. Nessun nuovo test di esecuzione dei candidati.

- Registro operativo Defender, ore locali: per la copia di lavoro del launcher, evento 1116 alle 21:03:33 e quarantena (1117) alle 21:04:05. Verificata l'assenza di entrambe le copie nelle directory di lavoro e del bundle.

- Verifica di provenienza successiva: 13 checksum della consegna confermati. Nel portabile controllati tutti i 361 binari di supporto rispetto a wheel pubbliche o distribuzioni ufficiali CPython, inclusa la variante SQLite dell'installer Windows. Confrontati il bootloader originale PyInstaller e il codice applicativo negli intermedi di build. Restano da identificare direttamente le copie del launcher segnalato. [Perimetro, digest e limiti](WINDOWS_DEFENDER.md#verifica-di-provenienza-del-7-novembre-2026).

- Diagnosi sul PC indicato dall'utente: eventi Defender confermano quarantena di `Fuorigiri.exe` installato il 5 e il 7 novembre, rilevamento `Trojan:Win32/Bearfoos.A!ml`. EXE assente, dipendenze/disinstallatore presenti; percorsi `[Icons]` e `[Run]` corretti, nessuna cancellazione post-installazione nello script Inno.
- Anche la lettura dell'originale di build viene bloccata e genera un nuovo evento alle 20:46, confermato dalla schermata dell'utente. Impossibile completare il confronto hash. Scansione mirata senza remediation stampa esito negativo, contraddetto dai blocchi in tempo reale: non usato per qualificare il file. Aggiornamento definizioni tentato, versione invariata 1.463.178.0.
- **Candidato Windows `windows-alpha-review-20261102-01` bloccato**, falso positivo solo ipotizzato. [Diagnosi e criteri di chiusura](WINDOWS_DEFENDER.md). Nessun upload, esclusione, ripristino dalla quarantena, reinstallazione o nuova build. Dati applicativi non modificati. Gli smoke precedenti restano storici e non dimostrano accettazione antivirus.

## 7 novembre 2026 — ANTRO-CHART-01, andamento antropometrico

- Compilazione frontend riuscita (rimane l’avviso Vite sulla dimensione dei chunk); verifica `scripts/verify_suite_ui.py` superata. Primo tentativo build fermato dai permessi sulle copie legali generate, successivo eseguito con autorizzazione estesa.
- Collaudo visivo del frontend compilato nel browser locale con backend reale e archivio QA nuovo `.local/qa-antropometria-20261107-01`: sette rilevazioni sintetiche, sei pesi e due stature, con valori mancanti alternati. Confermate linea blu continua tra tutti i pesi e linea arancione tra le due stature; tabella con mancanti ancora indicati da —. Cattura reale [antropometria-collegata.png](screenshots/antropometria-collegata.png), senza ritocchi.
- Nessuna modifica ai dati esistenti o ai metodi; nessuna ricompilazione EXE/APK né prova su dispositivo Android. AGENTS.md resta valido: nessun cambiamento a comandi, struttura o regole operative.

## 2 novembre 2026 — seguito autorizzato native 16 KB e ricompilazione Windows

- Stato Git iniziale con modifiche preesistenti della fase Pillow conservato; nessun reset o pubblicazione. [Piano e ricette native](ANDROID_NATIVE_16KB.md). Interrogati indici Chaquopy: provider FreeType/libpng/OpenBLAS ancora alle versioni storiche, nessun sostituto aggiornato osservato. Esaminati metadati NumPy/Matplotlib: vincoli minimi, non pin esatti; nessuna modifica delle formule per adottare librerie nuove.
- Nuovo auditor `scripts/audit_android_native.py`: **222 ELF** nell'APK Pillow contando tutti i contenitori `.imy`, incluse le estensioni stdlib, contro i 106 del precedente controllo limitato a requirements/lib. Confermati gli stessi **sei** oggetti non qualificati 16 KB. Contratto dei consumatori derivato dall'APK con SHA-256 noto: 28 export FreeType e 57 OpenBLAS richiesti per ABI. Nessun consumatore ELF diretto di libpng osservato; non equivale a dimostrare che ogni codice runtime la ignori.
- Selezionati sorgenti pydantic-core **2.41.4 invariato**, FreeType **2.15.0**, libpng **1.6.59**, OpenBLAS **0.3.34**. Pagina ufficiale libpng consultata: CVE-2026-46675 corretta in 1.6.59, quindi scartata 1.6.58 come candidato. Digest sdist PyPI/OpenBLAS release verificati; FreeType/libpng da commit fissati con digest osservati distinti da firme o checksum indipendenti. Nessuna affermazione di audit completo o assenza di vulnerabilità dello stack.
- Preparati builder e wheel native-only per il layout Chaquopy, controlli macchina/LOAD, dipendenze e simboli, avvisi originali nelle wheel; OpenBLAS C_LAPACK/LP64 con LAPACK mantenuta, vettori runtime preparati (sistemi reali/complessi, autovalori, SVD, minimi quadrati, polyfit e font/PNG). **Ricette non ancora eseguite sul builder**: nessuna nuova wheel di questa fase ricevuta/adottata e nessun nuovo APK; pin e SHA256.json dell'app invariati. Rimane valido il rinvio del report con grafico sul telefono.
- Kit finale `tmp/native16k-kit-20261102-02.zip`: **29.037.834 byte**, SHA-256 `00b6eb048392c422ea95cacb44ca9287344da0dc69344a5aab28f682464911b5`; CRC verificati, sorgenti/hash ricontrollati, script nel kit byte-identici alle sorgenti correnti e sintassi verificata. Preliminare 01 conservato. Prima azione sul builder: pydantic-core x86_64 in output nuovo, poi revisione dei log prima degli altri componenti/ABI.
- Strumenti: **11 test mirati passati** (sette nuovi casi su ELF/segmenti/congruenza/troncamenti, lettura .imy incluse stdlib, wheel/RECORD e protezione output, oltre ai quattro Pillow precedenti). Cinque script nativi compilati in memoria; verify_versions/core/suite_ui e git diff --check riusciti. La verifica non prova le ricette CMake/Rust su Linux o il runtime Android dei nuovi provider.
- Windows: regressione completa prima della build **271 passati, 1 skip, 2 warning, 98,15 s**; warning Starlette/httpx e duplicato ZIP intenzionale, skip symlink Windows. **37 test frontend passati**. PyInstaller in `.local/candidate-windows-native16k-20261102-01` riuscito in circa **245,5 s**, con dipendenze correnti e correzione backup; frontend già compilato nella fase Pillow, asset inclusi byte-identici. Warning QML assetdownloader e raccolta Qt conservati; non dichiarati risolti dal solo smoke.
- Smoke nuovo EXE con PATH ridotto a sole directory Windows e dati QA nuovi: **riuscito**, marker `smoke-ok.txt` conferma import, logo e backend HTTP. Non è una macchina Windows pulita o un collaudo GUI completo. Installer Inno Setup compilato in **138,344 s**, AppId/versione conservati, nessuna installazione automatica. **196.889.335 byte**, SHA-256 `402e9f45e4e6c97bed2a02444bad866b3edb8bb9aba81ec5887b0ded494b27c5`, non firmato Authenticode.
- Consegna Windows separata **`dist/candidates/Fuorigiri-0.10.0-windows-alpha-review-20261102-01/`**: installer, intero portabile, sorgenti working tree, inventari/dipendenze, guide e checksum. **13 checksum ricontrollati**, ZIP/CRC verificati e asset del bundle identici a frontend/dist. Il sorgente confezionato precede questa annotazione conclusiva e i riferimenti finali aggiunti dopo il confezionamento; documentazione/strumenti di packaging hanno continuato a evolvere dopo il freeze dell'eseguibile. Candidati precedenti conservati. Nessun APK nuovo combinato come se avesse superato i gate nativi, nessuna build desktop Fedora, firma o pubblicazione. Windows pulito, uso operativo backup/ripristino, provider reali e firma del titolare restano gate distinti.

## 2 novembre 2026 — riscontro manuale telefono e PDF esportato

**Decisione successiva dell'utente:** rimandare per il momento la prova del report con grafico sul telefono, accettando per questa fase il riscontro positivo dell'emulatore. Non preparare un archivio QA aggiuntivo per questa prova ora; mantenerla come rimandata, non come eseguita su ARM64. La decisione riguarda questa prova specifica, non chiude gli altri gate nativi/16 KB/firma e pilot.

- L'utente riferisce aggiornamento/avvio apparentemente riusciti sul telefono e successivamente esportazione PDF riuscita. Percorso manuale, senza debug USB o test strumentali ARM64; non equivale al controllo automatico di versione/ABI o dei dati prima/dopo sul dispositivo fisico.
- Esaminato il PDF fornito dopo l'esportazione: **96.700 byte, due pagine, non cifrato**, leggibile con pypdf e renderizzato integralmente con Poppler. Ispezionate entrambe le pagine: testi/tabelle, logo e attribuzione visibili, nessun taglio o sovrapposizione osservato. Poppler segnala font di visualizzazione Symbol/ArialUnicode assenti nell'ambiente host, ma la resa delle due pagine esaminate è leggibile. Allegato e immagini di lavoro conservati solo localmente, nessun dato anagrafico o contenuto del report copiato nella documentazione/galleria.
- Il report dichiara risultati storici senza campioni/tracciato: **nessun grafico**, coerentemente con il contenuto. Questo file conferma produzione/esportazione di un PDF apribile sul PC; non dimostra la generazione di grafici sul telefono o l'apertura con un lettore esterno sul telefono. Per questi ultimi controlli serve un report da dati sintetici con segnale disponibile e riscontro del lettore mobile. Restano gli altri gate nativi/16 KB/firma e pilot.

## 2 novembre 2026 — integrazione Pillow, nuovi APK e runtime x86_64

Confezionato candidato Android separato **`dist/candidates/Fuorigiri-0.10.0-android-pillow-20261102-01/`**, senza sostituire `alpha-prep-20261102-01` o altre consegne. Debug, release non firmato, APK instrumentation finale, sorgenti working tree, otto wheel, provenienza Fedora, guide, inventario e log test; **16 file originali con checksum verificati**, ZIP/CRC ricontrollati. Manifest esplicita i sei moduli non qualificati 16 KB e i gate telefono/firma/audit. Sorgenti e copie delle guide precedono soltanto questa annotazione finale e i riferimenti al nuovo candidato aggiunti dopo il confezionamento. Nessuna nuova build Windows o pubblicazione.

- ZIP Fedora ricevuto in `tmp/pillow-fedora-20261102-01.zip`, **5.659.410 byte**, SHA-256 `49479885c5ce6c313ddbc2c684605ff3e13d0f729ed0add10b4c70db3548dc5e`, coincidente con il valore comunicato. Wheel x86_64 `3588d293e34c299c6ad71f71613454d71a6a55947a73c645ec46eefa444c4969`; ARM64 `620f3697ff2801d2092d4d84c3e842c9f223bd559aa30cd4f0e4b7e217220323`. Verifica locale di SHA, CRC, RECORD (hash e dimensioni), tutti i dieci ELF, DT_NEEDED libpython3.13.so e segmenti LOAD congruenti/allineati a 16 KB. Prima verifica RECORD corretta per ignorare le directory ZIP, che non devono comparire nel manifest.
- Pin Android Pillow 13.0.0, gate di **otto wheel**, manifest e `PILLOW_BUILD.json` aggiornati dopo revisione; copiate soltanto le due nuove wheel, senza modificare le altre sei. Provenienza preserva x86_64 build.json incompleto e log di ripresa manuale; sorgenti e strumenti registrati dal builder. Avvisi originali Pillow/libjpeg-turbo/FreeType nel canonico THIRD_PARTY.md e asset legali rigenerati dalla build, nessuna modifica manuale delle copie.
- Frontend TypeScript/Vite riuscito, warning Plotly noto. Quattro regressioni degli strumenti Pillow passate; verify_versions/core/suite_ui e gate Android riusciti. Nessuna modifica a UI applicativa o formule, nessuna suite dati/scienza completa ripetuta per questa integrazione di packaging.
- Gradle 8.13/JDK 21, output isolato `.local/android-pillow-20261102-01` tramite init script locale: `assembleDebug assembleRelease assembleDebugAndroidTest` **riusciti in 6m45s**, lintVital incluso. Gradle offline, risoluzione pip con rete/cache: non è una build interamente offline. Warning SDK XML, librerie non stripped e deprecazioni Gradle conservati, nessuna disattivazione dei controlli.
- Debug **105.048.575 byte**, SHA-256 `24d96772c8b5c9e1653fd9df047b7ae20b9f8472ab2001c47271c65e211e9c1e`; firma v2 valida e certificato debug storico `89d904a555285aaf9e6488d8d1ac0d4e92061f9d33cb14b4236baeb909e160b3`. Release unsigned **103.986.236 byte**, SHA-256 `4cf23d641bb7a5fb9df05d83456509029836ae8584bca53430368c98dfac1031`; apksigner rifiuta per firma assente come atteso. Entrambi: CRC, tutti gli asset frontend byte-identici, testi legali completi, dieci moduli Pillow byte-identici alle wheel, metadati Pillow **13.0.0** e python-multipart **0.0.32**, inventari dipendenze coincidenti, zipalign `-c -P 16 -v 4` riuscito. Nessuna chiave release generata.
- **Gate 16 KB dell'intero APK ancora aperto:** esaminati **106 oggetti ELF per APK**, di cui sei non soddisfano allineamento/congruenza LOAD 16 KB: pydantic-core ARM64/x86_64, chaquopy/lib/libfreetype.so ARM64/x86_64, chaquopy/lib/libopenblas.so x86_64 e chaquopy/lib/libpng16.so x86_64. Pillow supera il controllo, zipalign non corregge questi segmenti interni. Matplotlib richiede ancora separatamente chaquopy-freetype **2.9.1**, libpng **1.6.34** e altre native storiche: nessuna qualifica di sicurezza dell'intero stack dal solo aggiornamento Pillow. Rapporto completo locale `tmp/pillow-apk-inspection-20261102.json`.
- Emulatore Pixel_9 API **35**, x86_64, pagine **4096 byte**: aggiornamento `adb install -r` con la firma precedente riuscito. Inventario/hash di tutti i **106 file d'archivio identici subito dopo installazione**; dopo test/avvio cambia solo `files/archive/archive.sqlite` della radice, restano identici tutti i file dei due workspace, oggetti e identità. Nessun reset/disinstallazione, nessuna cancellazione; la schermata apre la società sintetica precedente con 20 atleti. Questo non è un confronto semantico completo della radice SQLite o di tutti i dati storici.
- Test Android finale: **2 passati in 2,574 s**, import scientifici/native, Fernet/Ed25519, API/Keystore e Pillow PNG/JPEG/font/logo/Matplotlib/ReportLab. Primo tentativo con errore dell'adattatore del test (accesso ad attributo anziché elemento del dizionario Python), corretto; nessun errore Pillow dimostrato da quel tentativo. Report finale distingue API dispositivo **35** da API di compilazione Python **21**. Verificate nel runtime Pillow **13.0.0**, libjpeg-turbo **3.2.0**, FreeType **2.14.3**, zlib di sistema; PDF sintetico **101.463 byte**, salvato nella cache e aperto/renderizzato con Android PdfRenderer. PDF trasferito in `tmp/`, renderizzato con Poppler e ispezionato visivamente; logo e grafico presenti, nessuna sovrapposizione. Avvio GUI e lista sintetica verificati con screenshot locale, nessuna schermata della galleria sostituita per simulare nuove funzioni.
- Restano **telefono ARM64**, aggiornamento con i suoi dati conservati, export tramite interfaccia/SAF e apertura con app esterna, report operativi completi, runtime 16 KB e audit nativo, firma release del titolare, Windows pulito/provider reali e gli altri gate pilot. APK release non installato perché non firmato; nessuna pubblicazione.

## 2 novembre 2026 — Pillow x86_64 compilata, riscontri dal builder

- Ripresa manuale senza `--platform`: cibuildwheel ha prodotto `pillow-13.0.0-cp313-cp313-android_26_x86_64.whl` (circa 2,9 MB, 31 secondi dichiarati dal log), con repair auditwheel. Il messaggio «No audit required ... not abi3» riguarda ABI3, non qualifica il runtime o l'intero contenuto nativo.
- SHA-256 ricontrollato sul builder: `3588d293e34c299c6ad71f71613454d71a6a55947a73c645ec46eefa444c4969`, coincidente con il log di produzione. `unzip -t` senza errori. Output `readelf` fornito dall'utente per cinque moduli PIL: `_imaging`, `_imagingft`, `_imagingmath`, `_imagingmorph`, `_imagingtk`; tutti ELF64 x86_64, tutti con DT_NEEDED libpython3.13.so e segmenti LOAD con p_align 0x4000 e offset/indirizzi congruenti modulo 16 KB. Dipendenze dichiarate: libc/libdl/libm e, per `_imaging`, libz; nessuna dipendenza Fedora osservata nell'elenco.
- Rapporto completo conservato dal builder nella directory di audit generata sotto l'output x86_64. Questi sono riscontri remoti comunicati dall'utente: wheel non ancora trasferita o ricontrollata su Windows; non aggiornato SHA256.json dell'app. La ripresa manuale non ha completato il `build.json` del primo script: conservare log originale, retry e rapporto ELF insieme alla wheel. Nessun import Android, test codec/PDF, APK o qualifica runtime 16 KB; prossima fase ARM64 con il comando corretto.

## 2 novembre 2026 — primo tentativo Pillow sul builder Fedora

- Riscontro dell'utente nella Toolbox: ambiente ripristinato creando `ambiente.sh`; Python host 3.14.8, cibuildwheel 4.3.1, Temurin 21.0.12.1, NDK 27.3.13750724, CMake e Ninja presenti. Kit generato dal repository sul builder nella nuova destinazione `pillow-kit-20261102-03`.
- Primo tentativo x86_64: il builder raggiunge cibuildwheel dopo le compilazioni native; il log fornito conferma compilazione e installazione statica FreeType riuscite. Cibuildwheel rifiuta la combinazione `--platform android --only cp313-android_x86_64` prima di compilare Pillow. Corretto il comando dello script eliminando `--platform`: la piattaforma è dedotta da `--only`.
- Preparata ripresa manuale della sola fase Pillow con la configurazione e le librerie Android già prodotte, log distinto e output originale conservato. Nessuna wheel Pillow ancora prodotta o verificata; ARM64, runtime e APK ancora aperti. I kit precedenti contengono il vecchio comando e non sono aggiornati dalle modifiche al repository.

## 2 novembre 2026 — primo passo Pillow Android

- Interrogati direttamente PyPI JSON e indice Chaquopy: Pillow corrente 13.0.0, nessuna wheel Android nell'inventario PyPI delle release; Chaquopy cp313 offre soltanto 11.0.0 API 24 ARM64/x86_64. Risposte originali conservate nel kit. Confermata raccomandazione ufficiale cibuildwheel Linux/macOS per cp313+.
- Preparati i tre sorgenti: Pillow 13.0.0 con SHA-256 PyPI; archivio release ufficiale libjpeg-turbo 3.2.0 con digest GitHub; FreeType 2.14.3 da commit fissato, hash osservato sul download distinto da un checksum indipendente. Tutti i digest e le estrazioni sicure ricontrollati sui file scaricati. Versioni native scelte dal file dipendenze Pillow 13, non audit esaustivo.
- Kit `tmp/pillow-android-kit-20261102-02.zip`: **52.007.399 byte**, SHA-256 `d0896901e7b8e367e24b969920861f1ceff8efda8f56a259ce918ec03dca4641`; ZIP CRC verificati. Include sorgenti, manifest, indici originali, builder, controllo runtime e guida. Kit preliminare 01 conservato; nessuna wheel o consegna esistente sostituita.
- **4 test strumenti passati** (digest errato, traversal tar, estrazione valida, output precedente preservato); sintassi dei tre script verificata in memoria e `verify_versions.py` riuscito. `py_compile` inizialmente impedito dai permessi sulla cache, nessun errore sintattico; verifica in memoria eseguita in alternativa. `git diff --check` riuscito, soli avvisi CRLF del checkout. Nessuna modifica UI, quindi nessun nuovo screenshot.
- ADB non rileva dispositivi; WSL fuori sandbox non elenca distribuzioni. Builder Fedora non collegato: l'utente ha scelto di eseguirvi i comandi. [Ricetta sperimentale e prossima azione](ANDROID_PILLOW.md): x86_64 prima di ARM64. Nessuna compilazione Linux, analisi ELF di nuove wheel, esecuzione dello smoke Android, APK, test telefono/aggiornamento, firma o pubblicazione. Pin Pillow e manifest nativo dell'app invariati; codice scientifico e dati non toccati.

## 2 novembre 2026 — revisione pre-alpha ALPHA-REVIEW-01

- [Resoconto completo, fonti e limiti](archivio/REVISIONE_ALPHA.md). Conservate le otto modifiche documentali preesistenti. Riprodotti due errori ZIP prima della correzione; dopo: 265 test Python passati, 1 skip, 2 warning in 111,68 s. Successiva estensione ai membri database: 4 regressioni mirate passate. Nessuna formula modificata.
- 37 test frontend passati, build Vite 6.4.5 riuscita, 19 asset identici al candidato. Audit npm: zero avvisi. PyPI dopo aggiornamento di certifi/Pillow/pypdf/setuptools: nessun avviso nelle distribuzioni pubbliche risolte; pacchetti locali e vecchio metadato ciclo-test esclusi dalla qualifica pubblica. pip check, controlli versioni/core/UI e diff riusciti; smoke dai sorgenti in `.local/qa-alpha-review-20261102-smoke` riuscito.
- APK esistente: audit separato delle 40 dipendenze risolte nell'inventario release, con Pillow 11.0.0 e python-multipart 0.0.20 segnalati; sei pacchetti chaquopy-* non risolti su PyPI. Multipart aggiornato soltanto nei requisiti Android; Pillow richiede wheel corrette. Nessuna nuova build EXE/APK, GUI completa, telefono, Windows pulito o provider reale. Il candidato precedente non contiene queste correzioni.

## 2 novembre 2026 — pacchetti correnti e preparazione prima alpha

- Checkout inizialmente pulito, commit `8fe3c77`. Versione prodotto 0.10.0, common UI 0.2.8, core 0.1.2 e digest delle sei wheel Android verificati. Nessuna modifica funzionale, di versione o di chiavi. Preparazione locale `alpha-prep-20261102-01`, distinta da una pubblicazione Alpha 1.
- Installer Windows `pilot-20261101-01`: tutti i checksum originali validi; confronto dei sorgenti con lo snapshot originale, differenze limitate a README e registri documentali aggiornati dopo la build. **168 file di codice/configurazione/dipendenze identici**; frontend ricompilato identico nei **19 asset**, inventario e digest di tutti i **3665 file del bundle** verificati. Installer riutilizzato senza ricompilazione, SHA-256 `0169b82c3d3431c97131d7c6ff70bb2acf6a3497712220ea404f970c162d9219`. Nuovo smoke EXE su `.local/smoke-alpha-20261102-01` con PATH limitato a Windows e variabili Python/Qt rimosse: exit 0, marker import/logo/backend HTTP. Prima esecuzione con creazione cache font Matplotlib. Non è collaudo GUI completo o Windows pulito.
- Regressione completa: **263 test Python passati, 1 saltato, 2 warning**, in 273,32 s (deprecazione Starlette/httpx e fixture ZIP duplicata intenzionalmente). **37 test frontend passati**. Build TypeScript/Vite riuscita; avviso dimensione chunk Plotly già noto, caricamento differito conservato. `verify_versions.py`, `verify_core.py`, `verify_suite_ui.py` riusciti.
- Android: Gradle 8.13 con JDK 21, `assembleDebug assembleRelease` riusciti in **10m20s**, dopo ricostruzione dei percorsi Python dovuta al trasferimento del checkout. Usato `--offline` per Gradle, ma pip/Chaquopy ha effettuato anche download di dipendenze: non è una build interamente offline. Versioni risolte identiche fra debug/release, inventariate in CONTENTS.json; non costituiscono una prova runtime né un mirror completo. Avvisi su metadati SDK, deprecazioni Gradle e simboli nativi non rimossi: build riuscita, nessuna modifica arbitraria alla toolchain.
- Entrambi gli APK: ZIP/CRC integri, versionName 0.10.0/versionCode 1000, 19 asset frontend byte-identici, presenza dei 49 moduli backend compilati e runtime Python ARM64/x86_64. `zipalign -c -P 16 -v 4` riuscito su entrambi. Questo non qualifica il runtime con pagine da 16 KB.
- Debug: **100802179 byte**, SHA-256 `7502b87a0d7a5e86e8607454d9e1e139be6c1fac7fa06100edc9479c1197e549`; firma v2 valida, certificato SHA-256 invariato `89d904a555285aaf9e6488d8d1ac0d4e92061f9d33cb14b4236baeb909e160b3`. Release: **99740748 byte**, SHA-256 `37a895b0a4dee781758a166e9cc6bd4901ba7eb6e969c091c7d77ff711ebae00`, intenzionalmente non firmato; apksigner fallisce per firma assente come atteso, con verifica strutturale aggiuntiva nel confezionamento. Nessuna chiave release generata.
- Nessuna installazione automatica, prova su PC pulito/telefono, qualifica di provider reali o pubblicazione. Prima dell'alpha distribuita seguire COLLAUDO_PILOT.md e FIRMA_ANDROID.md. Sorgenti del confezionamento includono questo registro; l'esito finale del confezionamento è annotato successivamente e nei manifest della consegna.
- Confezionamento completato in `dist/candidates/Fuorigiri-0.10.0-alpha-prep-20261102-01/`: installer originale riusato, portabile, due APK, sorgenti correnti, wheel native, guide, manifest dei contenuti/dipendenze e provenienza originale Windows. **21 checksum ricontrollati**, tutti gli ZIP verificati tramite CRC; digest dei tre binari corrispondenti ai valori sopra. Nessuna consegna precedente sostituita. Lo snapshot sorgenti precede soltanto questa annotazione finale del registro. Supporti e log locali in `.local/`, non necessari al funzionamento dei pacchetti.

## 1 novembre 2026 — trasferimento locale in performance-lab

- Entrambi i checkout inizialmente puliti, stesso commit `fc75206` e remoto `performance-lab`. Inventario comprendente i file ignorati: 125.139 file nella sorgente, esclusa `.git`; 124.819 mancanti trasferiti tramite spostamenti sullo stesso volume. Verifica finale dell'inventario: nessun file mancante. Le 97 differenze iniziali tra file presenti in entrambe le cartelle erano esclusivamente fine riga CRLF/LF.
- Originali residui e `.git` conservati in `.local/repo-migration-2026-11-01/old-checkout/`; inventario, esito e copie dei file di ambiente corretti nella stessa area locale, non versionata. Dati e consegne precedenti conservati; nessuna rigenerazione degli archivi. La cartella `test-analysis` è vuota, ma la rimozione è impedita da un processo che la mantiene aperta, anche con esecuzione fuori sandbox.
- Ripristinati i percorsi di attivazione, installazioni editable, metadati locali e 53 launcher Python; corretti i due junction dello staging comune. Import di `cycling_test`, pip e pytest risolvono il nuovo percorso. `verify_core.py`, `verify_suite_ui.py`, `verify_versions.py` e `git diff --check` superati.
- Test mirati `tests/test_core.py` e `tests/test_desktop.py`: **16 passati**, un warning di deprecazione Starlette/httpx; comprendono lo smoke HTTP desktop. Test frontend: **37 passati**. Nessuna nuova build EXE/APK, prova grafica completa, suite Python completa o prova su dispositivo: trasferimento locale, senza modifiche funzionali ai sorgenti.

## 31 ottobre 2026 — installer e APK VO₂, candidato 01

- Versioni prodotto 0.10.0, common UI 0.2.8, core 0.1.2 e gate delle sei wheel Android verificati. Nessuna modifica a versioni o firme. Valgono i risultati funzionali VO2-01 sotto: 263 test Python passati, 1 saltato; 37 test frontend passati; build TypeScript/Vite riuscita.
- Windows: PyInstaller completato in directory nuova `candidate-windows-20261031-01` (circa 310 s), 19 asset frontend identici al dist corrente; nel PYZ verificati `VO2Observation` e `attach_gas`. Smoke EXE con PATH limitato alle directory Windows su archivio QA nuovo: exit 0, marker import/logo/backend HTTP. Inno Setup compilato con successo in 124,969 s dal medesimo bundle. Installer non firmato Authenticode; avvisi PyInstaller su tzdata opzionale/plugin QML assetdownloader assente, senza errore nello smoke. Nessuna installazione sul profilo operativo o prova su PC pulito.
- Android: Gradle 8.13 / JDK 21, assembleDebug offline riuscito in 1m3s. ZIP/CRC integri, 19 asset frontend byte-identici, runtime Python ARM64 e x86_64 presenti; nel runtime Python inclusi `VO2Observation` e `attach_gas`. apksigner: firma v2 valida, certificato SHA-256 identico ai precedenti (`89d904a555285aaf9e6488d8d1ac0d4e92061f9d33cb14b4236baeb909e160b3`); zipalign -P16 superato. Nessuna nuova chiave, nessuna installazione o prova su dispositivo fisico; l’allineamento non è qualifica runtime 16 KB.
- Consegne separate `dist/candidates/Fuorigiri-0.10.0-pilot-20261031-01/` e `dist/android-tests/Fuorigiri-0.10.0-pixel9-test-20261031-01/`, con snapshot sorgenti del working tree, GPL/avvisi dipendenze, guide, manifest e SHA-256. Il solo commit base non identifica le modifiche locali. Nessuna distribuzione pubblica o accesso a provider reale.

## 31 ottobre 2026 — VO2-01

- Suite completa Python: **263 passati, 1 saltato, 2 warning** (deprecazione Starlette/httpx e fixture ZIP volutamente duplicata). Frontend: **37 test passati**, build TypeScript/Vite completata; resta l’avviso dimensione chunk Plotly. `verify_suite_ui.py` e `git diff --check` superati. Dopo l’ultimo affinamento delle etichette report, rieseguiti i 7 test VO₂: tutti passati.
- Regressioni VO₂: CSV temporale con lattato/VO₂ insieme, L/min e mL/kg/min con oracolo 3 L/min e 50 kg → 60 mL/kg/min; valori negativi/nulli/non finiti rifiutati per VO₂, peso assente, copertura insufficiente e intervalli esclusi, fonti concorrenti rifiutate, sorgenti distinte nei confronti, API/revisioni immutabili, export risultati/osservazioni e report Markdown. Modello grafico: asse VO₂ indipendente, tempi conservati, lacune e punti manuali; nessuna curva da un riepilogo.
- GUI web compilata, backend reale, nuovo corpus QA sintetico ridotto: aperto test Riva Giulia 15/03/2026 e conservata una revisione QA esplicita con le osservazioni del CSV gas originale. Verificati VO₂ selezionabile insieme a potenza/FC/cadenza e lattato, scala L/min e picco 3,03 L/min / 65,49 mL/kg/min. Provata anche una misura manuale 3 L/min a 600 s con nota: TimeInput mostra 10:00; anteprima VO₂peak e VO₂max indisponibili per campione isolato. Modifiche manuali poi scartate mediante il dialogo dedicato. Aggiornata e rivista la cattura reale `screenshots/test-incrementale.jpg`.
- Report PDF QA generato dal codice corrente e renderizzato con Poppler: controllate le sei pagine, provenienza/numerosità VO₂, risultati e figure gas leggibili, nessun taglio dei dati; l’ultima pagina contiene la sola tracciabilità tecnica del renderer individuale. Poppler segnala font di fallback Symbol/ArialUnicode assenti, senza impedire il rendering. Nessuna modifica ai criteri scientifici del motore gas esistente.
- Limiti: prove con dati sintetici; nessuna nuova validazione fisiologica esterna, acquisizione diretta da metabolimetro, verifica su telefono o pacchetto Windows/Android prodotto. I vecchi dati non vengono ricalcolati; le serie già scartate da import precedenti richiedono reimportazione/revisione esplicita dall’originale. Il nuovo supporto temporale riguarda l’editor incrementale con tracciato; non ricostruisce serie da soli riepiloghi storici.

## 26 ottobre 2026 — ZONE-03, SYNC-UX-02, AND-START-01

- Suite completa Python: 256 passati, 1 saltato, 2 warning; frontend 35 test passati e build TypeScript/Vite riuscita. Test concorrenti con scambio bloccato su un evento QA: preferenze/stato rispondono, avvio duplicato restituisce lo stesso job, scollegamento durante sync rifiutato senza attesa. Secondo scambio ordinario: zero pacchetti riscaricati, già noti saltati. Job interrotto distinto dal successo, errori sanitizzati; MobileRuntime risponde al bridge durante il proprio sync_all background. Deadline bootstrap testata su successo, errore e promessa bloccata.
- Browser con build reale, archivio gestito e dati sintetici: Scegli zone apre immediatamente il Dialog; percentuali custom visibili, annullamento e ritorno al profilo, MAP storiche subito dopo riepilogo compatto. Avvio scambio con ritardo QA, passaggio da Archivio ad Atleti con stato e rotellina ancora visibili, successivo esito completato. Nessun account remoto reale o archivio operativo utilizzato.
- Windows candidato 20261026-01: PyInstaller completato, smoke EXE riuscito (import, logo, backend HTTP), 19 file frontend correnti; Inno Setup completato in 115,281 s. Android assembleDebug offline finale riuscito in 47 s, ZIP integro, runtime ARM64 e sync_jobs.pyc inclusi, 19 asset frontend correnti e watchdog AVVIO-03 presente. Firma APK v2 valida con lo stesso certificato debug precedente, zipalign -P16 superato. Pacchetti con sorgenti, licenze e checksum separati dalle consegne precedenti. Nessuna prova su Pixel fisico o account Koofr reale, né diagnosi dei log del telefono dell'utente.

## 25 ottobre 2026 — ZONE-02

- Python completo: 252 passati, 1 saltato, 2 warning; frontend 34 test passati e build TypeScript/Vite riuscita. 17 test mirati zone/import ripetuti dopo la pulizia dei metadati degli snapshot CSV. Prove su limiti numerici, riferimenti assenti senza deduzioni MAP/FTHR, tempi non inventati, snapshot esistenti preservati, latest per canale, adozione della revisione, conflitti di base/sorgente, custom e modifica anagrafica conservativa, scambio firmato e divieto di modifica per viewer.
- Browser su build compilata, backend reale e tre test storici sintetici senza FIT: dettaglio del 4 aprile con FTHR 178 e potenza 141 W, intervalli FC e watt visibili; profilo automatico con FC dal 4 aprile e watt dal 5 maggio (FTHR assente in quest'ultimo). Adottata esplicitamente la revisione del 4 aprile per entrambi. Salvate poi zone custom con FTHR 180, potenza 250 W e primo limite watt al 60%, intervallo fino a 150 W; nuova versione custom mostrata dopo riapertura. Nessun test originale riscritto.
- Windows candidato 06: PyInstaller completato, smoke EXE riuscito (import, logo, backend HTTP), 19 file frontend corrispondenti; Inno Setup riuscito in 122,656 s. Android assembleDebug offline riuscito in 23 s, ZIP integro, ARM64 incluso, 19 asset frontend correnti e modulo training_zones.pyc presente nel runtime. APK test 03 separato, firma v2 valida con lo stesso certificato debug dei test 01/02, zipalign -P16 superato. Nessuna installazione operativa o prova su Pixel fisico eseguita in questo passaggio.

## 25 ottobre 2026 — SYNC-UX-01, DEVICE-PREF-01, SOCIETY-LOCAL-01

- Suite Python completa: 242 passati, 1 saltato, 2 warning; frontend 34 passati e build TypeScript/Vite riuscita. Test preferenze fra origini/porte diverse, merge lingua/fuso, validazione e autenticazione; scollegamento/ripristino con identità e dati preservati, altra società invariata e protezione ID; fuso Roma in estate/inverno e timestamp senza offset.
- Browser, backend reale e società sintetiche: scambio in cartella con ritardo QA, stato animato Sincronizzazione in corso e comandi disabilitati; conversione UTC 16:23 → Europe/Rome 17:23 CET; selezione lingua inglese e riapertura su nuova porta senza cache precedente, correttamente in inglese. Gestione società rende i comandi locali e la conferma; roundtrip scollegamento/ripristino verificato via test API, non completato nel browser per limite dell'automazione sul confirm nativo. Nessun archivio operativo o account cloud reale utilizzato.
- Android assembleDebug offline riuscito in 1m9s; firma v2 valida con lo stesso certificato debug del test 01 (impronta 89d904a5…09e160b3), zipalign -P16 e ZIP integri, runtime ARM64 presente, 19 asset frontend identici alla build. APK test 02 separato, nessuna nuova chiave. Windows candidato 05: build completata, smoke EXE riuscito (import, logo, backend HTTP), 19 file frontend corrispondenti; Inno Setup completato in 119,735 s. Nessuna installazione fisica o prova Koofr reale eseguita.

## 25 ottobre 2026 — REPORT-SAVED-02 e APK per Pixel 9

- Build TypeScript/Vite riuscita; browser su archivio sintetico con 25 report: sezione inizialmente chiusa, apertura, ricerca 2023, chiusura e riapertura con filtro conservato e paginazione a 5.
- Gradle assembleDebug offline riuscito in 33 s, con JDK 21 e SDK 35; firma APK v2 valida (Android Debug esistente), zipalign -P 16 superato, ZIP integro, libpython ARM64 presente, 18 asset frontend identici alla build corrente. APK di test in dist/android-tests/Fuorigiri-0.10.0-pixel9-test-20261025-01/. Nessuna chiave release generata, installazione su Pixel fisico o scambio Google Drive reale effettuato. Installer Windows 04 precedente invariato.

## 25 ottobre 2026 — AEROBIC-REF-01

- Windows candidato 04: bundle PyInstaller completato; smoke EXE congelato riuscito (import, logo, backend HTTP) e 18 file frontend identici alla build corrente. Inno Setup completato in 126,875 s: installer in `dist/candidates/Fuorigiri-0.10.0-pilot-20261025-04/`. Nessun APK ricompilato in questo passaggio, nessuna installazione operativa effettuata.

- Modifica verificata anche nel browser: Correggi test precompila 0,8 dal CSV storico; cambiando a 0,75, svuotando Watt Soglia e salvando il motivo, nuova revisione con MAP 176 W e soglia 132 W, zone aggiornate. Test backend verifica separatamente MAP 250 W → 187,5 W con coefficiente 0,75 ed export coerente. Build Windows candidata 04 in preparazione; nessuna installazione sull'archivio operativo.

- 7 test backend in test_fuorigiri passati, incluso import coefficiente 0,8 con soglia originale 141 W conservata e rifiuto del coefficiente fuori intervallo. 32 test frontend passati, inclusi precedenza impostazioni, compatibilità CSV con virgola decimale, null esplicito e divieto di deduzione dai watt. Build TypeScript/Vite riuscita.
- Browser su build compilata, backend reale e archivio sintetico nuovo: test storico con coefficiente solo nei campi originali mostra 0,8 (80%) e 176 W × 0,8 ≈ 141 W; caso senza coefficiente segnala dato non disponibile. Nessun dato privato modificato. Installer precedente non ricompilato.

## 25 ottobre 2026 — REPORT-SAVED-01

- 5 test backend mirati report/workspace passati: data e contesto con atleta archiviato, ordine, esclusione maturazione, originali invariati e download. 31 test frontend passati; build TypeScript/Vite riuscita dopo limite finale a 5. Warning dimensione chunk preesistente.
- Browser sull'app compilata con backend reale e 25 report sintetici in archivio QA nuovo: 1–5 e 6–10, filtro MD con 9 risultati e ritorno a 1–5, ricerca senza risultati, download dalla scheda; date e ambiti leggibili anche nel viewport stretto. Paginazione locale; nessun benchmark su inventari remoti grandi. Nessun archivio operativo modificato, installer 03 non ricompilato.

## 25 ottobre 2026 — report archivio e rose storiche

- Python completo: 238 passati, 1 saltato; frontend: 31 test passati e build TypeScript/Vite riuscita. Versione prodotto 0.10.0 e UI comune 0.2.8 verificate. Warning Plotly sulla dimensione del chunk invariato.
- Browser su build compilata e backend reale con dati sintetici: ricerca senza risultati e filtro Attivi precedenti, apertura Esordienti 2023 con 3 atleti archiviati; risultato Tutti, ricerca vuota e 3 righe. Esportazione PDF reale con spinner, messaggio accessibile, controlli disabilitati e ripristinati al termine; verificata anche anteprima.
- PDF sintetico con 19 atleti, 89 test e 51 misure: 93 pagine renderizzate e ispezionate tramite cinque fogli di contatto; indice, aggregati, scheda atleta, dettagli e protocolli esaminati anche a risoluzione maggiore. Indice completo a pagina 2 con collegamenti e segnalibri; font incorporati, tabelle nei margini. Test automatici su indice/destinazioni, ambito individuale, dati invariati e tabelle lunghe. Il numero di pagine non è confrontabile con il PDF privato dell'utente, che contiene un altro dataset. Originale preservato.
- Windows candidato 03: PyInstaller e Inno Setup completati, EXE congelato avviato in smoke con esito 0 (import, logo e backend HTTP). Android assembleRelease offline riuscito; nessuna firma generata o installazione operativa effettuata.
- Guida Drive confrontata con documentazione ufficiale Google; nessun consenso reale o scambio fra account eseguito. Questi gate restano aperti.

## 22 ottobre 2026 — GRUPPI-01 assegnazioni

- 9 test mirati appartenenze/workspace passati: aggiunta atomica, ripetizione senza duplicati, sovrapposizioni inclusive, periodi consecutivi, anno di categoria, gruppo/stagione, dati di altra società, atleti archiviati, date incoerenti, compatibilità con appartenenze singole precedenti e blocco viewer.
- Suite completa in esecuzione separata dalla build: 219 passati, 1 saltato; 25 test frontend passati. La prima esecuzione concorrente alla build frontend aveva incontrato un file del logo temporaneamente non accessibile; ripetizione a build conclusa riuscita. Nessuna modifica allo smoke o ai controlli per aggirarlo.
- Browser sull’app compilata completa, backend reale e archivio sintetico nuovo: aggiunti Beta/Gamma alla stagione 2026 dopo ricerca con selezione conservata; Alfa già assegnato disabilitato. Conferma con due aggiunte e conteggi 1→3. Dal profilo Beta aggiunta singola al gruppo padre, senza riscrivere l’appartenenza alla stagione. Nessun dato personale o archivio operativo usato.
- Ultima build frontend ricontrollata nel browser: comandi su gruppo/stagione e lista filtrata, dialogo con due scelte e conferma, stagione distinta nel profilo. Screenshot reale in `docs/screenshots/gruppi-aggiungi-atleti.png`.
- Build 05: bundle Windows completato e smoke EXE congelato con PATH Windows riuscito. Installer Inno Setup compilato in 112,781 s. APK release/debug completati offline in 1 min 2 s; ZIP, frontend corrente e runtime di entrambe le ABI verificati, firma debug v2 valida, release non firmato e allineamento controllati.
- Consegna 05 completata: 14 checksum finali verificati, ZIP integri e sorgenti funzionali confrontati con lo snapshot; frontend bundle/APK corrente. Portabile estratto in directory nuova e smoke con PATH Windows riuscito. Nessuna installazione operativa o collaudo su telefono/PC pulito eseguito in questa sessione.
- Preparazione pacchetti successivi `pilot-20261022-05`, con versione prodotto 0.10.0 invariata e consegne precedenti conservate; telefono e PC pulito rimangono verifiche distinte.

## 22 ottobre 2026 — IMPORT-03 test e modelli CSV

- Lettura in sola pianificazione dei CSV forniti: 51 test aerobici e 2 protocolli, 38 test anaerobici e 1 protocollo; nessun errore. File originali e archivi operativi non modificati; dati personali non inclusi nelle fixture o nelle consegne.
- Suite completa: 214 passati, 1 saltato; 25 test frontend e build riusciti. Tre test aggiuntivi coprono modelli canonici con sole intestazioni, preview vuota valida per tutti i profili, download, conteggio separato protocolli/righe, preview limitata a 20 test effettivi e commit, Sprint/15/30 e legacy nello stesso lotto, duplicati e conflitti dei metadati legacy. 29 test mirati import/anaerobici passati; warning preesistenti.
- Browser con backend reale e archivio QA nuovo: caricati quattro CSV sintetici, controllate le preview; download effettivo dei quattro modelli confrontato byte per byte con le intestazioni canoniche. Screenshot reale della pagina QA in `docs/screenshots/import-csv-anaerobici.png`. Nessuna alterazione delle regole di origine o sicurezza per eseguire il collaudo.
- Bundle Windows 04 compilato e smoke EXE congelato con PATH limitato a Windows riuscito. Android release/debug completati offline in 33 s.
- Installer Windows 04 compilato da bundle isolato in 127,672 s (196097209 byte). Verificati firma debug v2, assenza firma release, allineamento APK, ZIP e hash del frontend corrente nelle due build Android, entrambe con runtime ARM64/x86_64. 53 test mirati import/anaerobico/crescita passati sullo stato finale.
- Consegna 04 completata in `dist/candidates/Fuorigiri-0.10.0-pilot-20261022-04`: installer, portabile, APK debug e release non firmato, sorgenti, wheel e ZIP dei quattro modelli vuoti. Verificati 14 checksum e corrispondenza byte dei sorgenti funzionali nello ZIP; portabile estratto e smoke indipendente riuscito con PATH Windows. Nessun pacchetto precedente o archivio operativo sostituito. Firma release, telefono e PC pulito restano da collaudare.
- Preparazione finale Windows/Android `pilot-20261022-04` dai sorgenti con IMPORT-02/03; build precedenti conservate. Le nuove anteprime non certificano la comparabilità scientifica dei protocolli o ricreano campioni assenti.

## 22 ottobre 2026 — IMPORT-02 antropometria

- CSV personale letto soltanto per pianificazione, senza commit: 51 righe pronte, nessun errore; 44 pesi misurati, 2 arrotondati, 5 derivati, nessuna statura presente. Nessun dato personale copiato nelle fixture, negli archivi QA o nei pacchetti.
- 35 test mirati import/crescita passati; suite completa 211 passati, 1 saltato; 25 test frontend e build riusciti. Test sintetico API su anteprima, fonti incluso stimato e default dichiarato, commit, duplicati, correzione, origine ed export; fonte sconosciuta segnalata e derivato non ammesso al modello Moore.
- Browser: componente ImportPanel reale in pagina QA temporanea con API sintetica; atleta, data, peso, statura mancante, fonte derivata e origine verificati visivamente. Cattura in `output/qa-import-antropometria/anteprima.png`; non prova il bridge Android.
- Preparazione `pilot-20261022-03` interrotta prima del confezionamento per includere IMPORT-03 nel successivo candidato 04, separato dalle consegne precedenti. Android assembleRelease e assembleDebug completati offline in 40 s con JDK 21. Nessuna installazione operativa o modifica dei dati già importati.

## 22 ottobre 2026 — build pilot-20261022-02

- Suite Python completa: 210 passati, 1 saltato, warning preesistenti Starlette/httpx e ZIP con nome duplicato nel caso di corruzione intenzionale. Frontend corrente già compilato e 25 test modelli passati; versioni prodotto 0.10.0, UI 0.2.8 e core 0.1.2 coerenti.
- Bundle Windows isolato in `output/build-pilot-20261022-02/bundle/Fuorigiri`: PyInstaller completato; smoke EXE congelato con PATH limitato ai percorsi Windows riuscito, backend HTTP/logo/dipendenze verificati su dati QA nuovi.
- Installer Inno Setup compilato dal bundle corrente (129,969 s), destinazione isolata; 196062762 byte. Pacchetto finale in `dist/candidates/Fuorigiri-0.10.0-pilot-20261022-02/`, con sorgenti e materiali di ricostruzione.
- Android: Gradle 8.13 offline con JDK Temurin 21 ha completato assembleRelease e assembleDebug. ZIP, frontend corrente confrontato per SHA-256 e runtime Python di entrambe le ABI verificati; firma debug v2 valida, release non firmato confermato, zipalign con controllo 16 KB riuscito per entrambi. Allineamento non equivale a qualifica runtime su dispositivo 16 KB. Nessuna nuova chiave di firma generata.
- Confezionamento finale completato: 13 checksum verificati, ZIP controllati dal packager, portabile estratto in directory nuova e smoke indipendente riuscito con PATH Windows. APK debug aggiuntivo e relative informazioni inclusi nel manifest finale; nessun artefatto precedente sovrascritto.
- Nessuna installazione sopra dati operativi o prova su telefono/PC pulito in questa sessione; cloud reale e qualifica biologica restano gate separati. Consegne precedenti conservate.

## 22 ottobre 2026 — anteprima anagrafica CSV

- CSV fornito letto senza commit: 19 righe pronte, nessun errore; cognomi e anni presenti. Nessun dato personale aggiunto alla repository o agli archivi QA.
- 10 test Python di tests/test_features.py passati, inclusa regressione anteprima/commit su identità, nascita, fonte, sesso, stato e note con dati sintetici; 25 test frontend passati e build riuscita. Warning preesistenti Starlette/httpx e dimensioni bundle.
- Browser: componente ImportPanel reale in pagina QA temporanea con risposta API sintetica, due atleti attivo/archiviato e nascita confermata/non confermata; tabella e messaggio senza errori verificati visivamente. Non eseguito import del CSV personale nell’archivio operativo.

## 22 ottobre 2026 — PROTOCOLLI-01, codice modificabile

- Python: `pytest -q tests/test_features.py tests/test_custom_protocols.py tests/test_anaerobic.py`: **40 passati**. Regressioni Sprint/Wingate con codice personalizzato, metodo conservato, versione collegata, duplicati e codice vuoto rifiutati, inserimento manuale e compatibilità con payload senza codice. Avviso deprecazione Starlette/httpx preesistente.
- Frontend: `npm --prefix frontend run test:signals`: **25 passati**; `npm --prefix frontend run build`: riuscita (avviso dimensione chunk Plotly). `scripts/verify_suite_ui.py`: UI comune 0.2.8 coerente. `git diff --check`: pulito.
- Browser locale sul frontend compilato, archivio QA nuovo con soli dati sintetici: Codice iniziale visibile per incrementale, Sprint, Wingate 15/30 e personalizzato; modifica e salvataggio Wingate con `ANA-DEMO-15`, visualizzazione nel catalogo e codice ereditato in Nuova versione. Acquisizione reale verificata visivamente in `screenshots/protocollo-codice.png`. Import ERG aggiornato nei sorgenti e compilato, senza prova di caricamento file in questa sessione.
- Nessuna modifica agli archivi reali, migrazione, metodo scientifico o pacchetto UI comune. Nessun EXE/APK/installer ricostruito; nessun collaudo Android implicito. Per incrementali e personalizzati restano i vincoli precedenti di codice invariato durante la revisione.


## 22 ottobre 2026 — DESKTOP-01, riapertura ultima società

- Suite Python completa: **206 passati, 1 saltato**; nuovi casi di persistenza dopo ricreazione backend/cambio porta/token, preferenza malformata, ID incoerenti, autenticazione e visualizzatore. Restano i warning noti Starlette/httpx e ZIP duplicato intenzionale.
- Frontend: **25 test passati**, TypeScript/Vite compilati; warning noto sul chunk Plotly.
- GUI desktop web compilata su archivio QA nuovo `.local/qa-last-society-20261022`: creata società sintetica, arrestato backend sulla porta 8774, riavviato sulla 8775 con nuova sessione/token e nuova scheda. La società ricordata si apre direttamente sulla pagina Atleti, senza selezione manuale. Verificato stato accessibile della GUI.
- Nessun layout cambiato; schermate della galleria ancora rappresentative. Nessun archivio preesistente modificato. Il candidato del 21 ottobre e l’installazione precedente non contengono questa correzione. Nuova build Windows isolata in `.local/candidate-windows-20261022-01`: PyInstaller riuscito e smoke dell’EXE congelato superato con PATH limitato a Windows, senza Python/Node. Installer Inno Setup compilato con successo (111,625 s), consegna `dist/candidates/Fuorigiri-0.10.0-windows-20261022-01`, SHA-256 `b4d1538adb7d1f0f5659ec41b07662fb3e38d774884799f8859aaa507c9f7915`, 196051115 byte, quattro checksum verificati. Non firmato Authenticode; aggiornamento sopra l’installazione dell’utente non eseguito dall’agente, resta W-04/W-07.


## Aggiornamento candidato pilot-20261021-02 — 21 ottobre 2026

Anche lo ZIP portabile finale è stato estratto in una nuova cartella QA: smoke dell'EXE estratto riuscito, PATH limitato a Windows e archivio di prova separato.

Consegna completata in `dist/candidates/Fuorigiri-0.10.0-pilot-20261021-02`: installer 196044889 byte, ZIP portabile 279666090 byte, APK unsigned 99396505 byte (SHA-256 `c512ac572ae5d67d6dc3008806425ac5f325c45cc8a4730887e6d500e00a27ff`). Verificati i 12 checksum finali e CRC degli ZIP; smoke dell'EXE compilato riuscito con PATH senza Python/Node. Installer creato da Inno Setup 6.7.3 senza installazione o firma Authenticode. Sorgenti e wheel incluse in archivi separati; vecchia consegna conservata.

Ricompilati bundle Windows e APK release dai sorgenti corretti nella revisione odierna; versione prodotto 0.10.0/code 1000 invariata, candidato distinto. PyInstaller in `.local/candidate-windows-20261021-02`; Gradle 8.13 offline con JDK Temurin 21, `assembleRelease` e lintVital riusciti. Primo tentativo con JDK 25 di Android Studio fallito per incompatibilità del runtime, senza modifica al progetto. APK con arm64-v8a/x86_64, minSdk 26/target 35, non debuggable; zipalign 16 KB riuscito, apksigner conferma assenza di firma. Nessuna chiave generata, nessuna installazione Android o prova ARM64/pagine 16 KB runtime. Candidato precedente conservato; checklist corrente aggiornata al nuovo ID.

## Revisione sorgenti e correzioni conservative — 21 ottobre 2026

- Header token non ASCII rifiutati con 401; misure eliminate escluse anche dal CSV antropometrico principale; CSV malformati o con campi oltre limite rifiutati con 422, senza importazione parziale. Preservati CSV multilinea validi, virgolette raddoppiate, formati e metodi scientifici.
- I tre nuovi test di regressione fallivano prima delle correzioni. Suite finale: **204 test Python superati, 1 saltato**, in 74,57 s. Dopo l'aggiunta dell'ulteriore asserzione sui CSV validi, i 6 test di `test_review_regressions.py` sono stati rieseguiti con successo. Baseline: 201 passati e 1 saltato.
- **25 test frontend superati**, build TypeScript/Vite riuscita; `pip check`, verificatori versioni/UI/core e `git diff --check` riusciti. `npm audit --json` non segnala vulnerabilità note nei pacchetti npm. Non equivale a scansione CVE Python: `pip-audit` non disponibile nell'ambiente controllato.
- Restano warning Starlette/httpx, ZIP duplicato intenzionale nel test di corruzione e dimensione del chunk Plotly già separato. Non modificata la UI, non ripetuto il collaudo grafico. Nessun installer/EXE/APK rigenerato o provider reale contattato.
- Export CSV grezzo con rischio di interpretazione formule conservato per compatibilità: occorre una scelta distinta per l'export destinato ai fogli di calcolo. Analisi trasversale in `cycling-suite-common/docs/REVISIONE_APPLICAZIONI_2026-10-21.md`. I candidati compilati esistenti non includono queste correzioni.

## Preparazione candidato pilot — 21 ottobre 2026

Candidato locale prodotto 0.10.0, ID pilot-20261021-01; nessuna pubblicazione. Regressione completa: **201 Python passati, 1 saltato**, due warning noti (Starlette/httpx e ZIP corrotto intenzionalmente duplicato). **25 test frontend passati**, build TypeScript/Vite e verificatori versioni/UI 0.2.8/core 0.1.2 riusciti. Sintassi dei due script Python di packaging e dei due blocchi PowerShell della guida firma verificata senza eseguire generazione chiavi.

Windows: PyInstaller 6.22.3 in directory nuova .local/candidate-windows-20261021-01, bundle dipendenze incluso (circa 691 MB prima degli archivi). Smoke del binario congelato con PATH limitato alle directory Windows: exit 0, import/logo/backend HTTP riusciti, dati QA nuovi; non è un PC pulito né collaudo GUI completo. Warning PyInstaller su plugin QML opzionale non presente; nessun errore bloccante nello smoke, verifica grafica sul PC di destinazione ancora aperta. ISCC locale con Authenticode Valid del compilatore; installer Fuorigiri **non firmato** prodotto con Inno Setup (196030915 byte), nessuna installazione/disinstallazione sul profilo operativo per non toccare registrazioni esistenti.

Android: digest delle sei wheel verificati; assembleRelease --offline inizialmente fermato da Lint non in cache. Ripreso con download delle dipendenze ufficiali, senza disabilitare lintVitalRelease, build riuscita. APK release unsigned con package org.fuorigiri.performancelab, versione 0.10.0/code 1000, minSdk 26, target/compile 35, ABI arm64-v8a e x86_64, flag application-debuggable assente. zipalign -c -P 16 -v 4 riuscito; apksigner verify fallisce come atteso per assenza di firma. Questi controlli non qualificano runtime ARM64 o pagine 16 KB. Nessuna chiave generata, APK non installato perché non firmato, come richiesto dal titolare.

Consegna congelata in dist/candidates/Fuorigiri-0.10.0-pilot-20261021-01: installer Windows 196030915 byte, ZIP portabile 279664863 byte, APK release non firmato 99396505 byte, sorgenti 4510737 byte e wheel native 13773852 byte. CRC di tutti gli ZIP e SHA-256 dei 12 file della consegna verificati. APK SHA-256 `358b660953639cc7d6c3ad45cfee245ff14ae851f67e27735e6a59123dcd334b`, installer `31a85b0da2a3a01d9cb2c7e696a13fa8f2cd4172ff941b2c89d88190f4765dc0`; Authenticode installer NotSigned. ZIP portabile estratto in una nuova directory QA e secondo smoke del suo EXE con PATH senza Python/Node e percorso dati con spazi/accenti: exit 0. La checklist allegata al candidato è la fotografia al packaging, quella nei sorgenti registra anche le verifiche successive.

Checklist in COLLAUDO_PILOT.md: marcate solo prove effettive; PC pulito, firma del titolare, telefono, aggiornamento operativo, provider/account reali e validazione scientifica esterna rimangono aperti. Manifest/checksum della consegna identificano i byte; sorgenti dal working tree con modifiche locali, non dal solo commit base.


## Correzione TD-106 — logo a destra, 21 ottobre 2026

Testata Android corretta su indicazione esplicita: scritta prima dell’icona e allineamento a destra. Common UI 0.2.8 consegnata a Fuorigiri (10 test Node/3 core passati); primo tentativo di installazione npm fermato da apertura transitoria del lockfile, secondo riuscito senza modifiche manuali al vendor. Build frontend/APK e verify_suite_ui riusciti; APK installato senza reset, SHA-256 `34e6f569585d60f3c6e1167a290387671457be5b7dfee983fa1c58d8bf9a4635`.

Prova reale emulatore API 35 x86_64: bounding rect dell’icona interamente a destra del testo, text-align right, bordo destro del gruppo uguale a quello della testata. Screenshot Atleti/Menu/Info rinnovati e ispezionati con sola società sintetica. Nessuna modifica a dati/metodi o altre schermate; test dei modelli/backend non ripetuti per il solo riordino visivo.

## Android TD-106–107 — 21 ottobre 2026

25 test frontend passati, build TypeScript/Vite e APK debug riusciti; verificatori UI 0.2.7/versione prodotto 0.10.0 coerenti. Common: 10 test Node/3 test core passati durante la consegna, build e sync:ui --check riusciti. APK installato senza reset, SHA-256 `4eecdbe9e0d9c7331186aae2aa948eab705762b99bffc0266f512d0dde760b25`. Nessuna pubblicazione o ricalcolo scientifico.

Emulatore API 35 x86_64: fullscreen reale della WebView 870×412 CSS px (cutout rispettato), dialogo a x=0/y=0 e figura alta 412 px; intestazione visuale assente, nome accessibile Esplora grafico conservato, X raggiungibile e pannello richiamabile. Rimossa la prima istruzione di sistema “Viewing full screen” con Got it prima della cattura reale, senza ritocchi alla foto. Comandi Esplora richiudono il pannello; Back torna a Scorri pagina mantenendo fullscreen, poi chiude pannello se aperto e infine vista. Dopo chiusura, viewport verticale 412×846 con barre nuovamente visibili e test ancora aperto. Screenshot fullscreen sostituito e ispezionato; nuovo elenco acquisito. Header: logo interamente a sinistra del testo, stessa riga verificata con bounding rect e screenshot.

L’avvio nativo include il marchio orizzontale nei sorgenti compilati; il tentativo di catturarlo immediatamente mostrava ancora il launcher e non viene usato come prova visiva del bootstrap. Header e fullscreen verificati effettivamente. Restano telefono/gesture reali/TalkBack, altre configurazioni di barre e tablet/multiwindow. Nessun nuovo collaudo desktop o modifica ai dati reali.

## Android TD-105 — 21 ottobre 2026

Build TypeScript/Vite, 25 test frontend, verificatori UI 0.2.6/versioni 0.10.0 e assembleDebug --offline riusciti. APK aggiornato installato con -r senza reset, SHA-256 `7ba3671a08145a3bf1c7b3aa09c7b7e6b4eca781ef588d96cb08ab0ab2d27aad`. Nessuna modifica ai metodi o dipendenze native, test backend/runtime scientifico non ripetuti.

Su emulatore API 35 x86_64, società esclusivamente sintetica: Vista ampia ruota da viewport 412×846 a 870×336 CSS px; dopo assestamento figura alta 220 px, tracciato/assi/legenda realmente disegnati e screenshot orizzontale 2424×1080 ispezionato. Primo Back da Esplora mantiene due dialoghi e landscape con Scorri pagina; chiusura tramite Back o X torna al viewport verticale e mantiene il test aperto. Nessuna navigazione o reimportazione dati durante la rotazione. Non provati telefono, autorotazione nelle due posizioni orizzontali, reload durante la vista ampia o tablet/multiwindow. Documento Android consultato per il contratto di orientamento; non dichiarata compatibilità completa di tali configurazioni.

## Android TD-102–104 — 21 ottobre 2026

- **Build e modelli:** 25 test frontend superati, inclusi mancanti/zero/coordinate indipendenti e paginazione su 100.000 valori della tabella accessibile. TypeScript/Vite riusciti. Bundle iniziale circa 479,95 kB (gzip 148,19 kB), Plotly locale separato circa 4.843,38 kB; rimane avviso Vite sul chunk grafico grande. Common UI 0.2.6: 10 test Node e 3 test core passati, build catalogo/UI e sync:ui --check Fuorigiri riusciti. Verificatori versione 0.10.0 e integrità UI passati. Nessuna modifica ai motori o backend; suite backend completa non ripetuta.
- **APK reale:** assembleDebug --offline riuscito; installazione -r senza cancellare dati e force-stop/riavvio sulla stessa società sintetica. APK 102239106 byte, SHA-256 `1dcb46a8a0f72c78302280bf9301d63a63848caf681385991a9a9e63306f172a`. Nessuna pubblicazione. Un collegamento ADB inizialmente offline è tornato operativo prima dell’installazione riuscita.
- **Emulatore API 35 x86_64:** prima schermata atleti con hamburger come primo pulsante, società/sezione/ruolo visibili e nessun overflow orizzontale; nessuna risorsa Plotly caricata nell’elenco. La prima figura visibile carica un solo chunk locale. Modalità iniziale Scorri pagina con grafico statico; swipe nativo scorre il dialogo. Comandi sotto la figura (ordine DOM e verifica visiva). Zoom con swipe ADB cambia l’asse X da circa −0,05–22 a 5,67–17,34 min senza scorrere il dialogo; Back torna a Scorri pagina mantenendo l’intervallo e il test aperto; Ripristina restituisce l’intervallo completo. Vista ampia parte anch’essa in Scorri pagina; Back chiude solo quella vista. Corretto durante il collaudo il cancel sintetico React che prima raggiungeva il dialogo genitore e la cattura touch esplicita durante zoom/pan.
- **Alternativa tabellare:** sul tracciato sintetico Riva Giulia 01/10/2026, 4 serie, conteggi/min/max con unità corretti, 30 righe visibili su 3969 e controlli di paginazione. Le coordinate non sono allineate artificialmente fra serie. Modulo vuoto aperto e chiuso senza salvataggio. Lingua EN: documento lang=en, Open menu, Athletes/Founder; ripristinata IT e medesima società. Catture reali finali di menu, Info, elenco, modulo e grafico ispezionate visivamente e collegate al README.
- **Limiti:** nessun benchmark comparativo del tempo d’avvio totale/Python; misurata la separazione del bundle e osservato il caricamento delle risorse. Non forzati errori di inizializzazione per collaudare Riprova. Nessun nuovo collaudo visivo desktop (immagini desktop conservano provenienza precedente), TalkBack, telefono ARM64, testo di sistema ingrandito o provider reali. Le migliorie di semantica/focus/contrasto/movimento ridotto non costituiscono una certificazione completa di accessibilità. Nessun dato reale modificato né reset di demo esistenti.

## Android TD-99–101 — completamento 21 ottobre 2026

- **Implementazione:** Indietro chiude prima il dialogo (con protezione delle modifiche), poi torna nella cronologia limitata; schede per atleti/test con 20 elementi per pagina, filtri richiudibili e stato conservato tornando dal profilo. Azioni dei moduli persistenti, controlli touch e campi facoltativi raccolti. Ultima società persistita come coppia di ID, verificata contro inventario prima del caricamento.
- **Prove automatiche:** 23 test frontend passati; build TypeScript/Vite riuscita con avviso noto sul bundle >500 KB. Common UI 0.2.4: 10 test Node e 3 test Python core passati durante la consegna; build UI/catalogo e sync:ui --check su Fuorigiri riusciti. Verificatori prodotto 0.10.0 e integrità UI superati. Backend scientifico e formati invariati; suite backend completa non ripetuta per questo intervento UI.
- **Prove sull’emulatore API 35 x86_64:** ripristinata come copia indipendente una società esclusivamente sintetica (20 atleti attivi, 149 test visibili). Filtro Wingate e pagina 21–40/50 mantenuti dopo apertura/chiusura dettaglio e passaggio al profilo atleta; nessuno scorrimento orizzontale negli elenchi provati. Indietro nativo chiude il dettaglio; modulo modificato mostra conferma, consente di continuare e di scartare senza creare record. Salva rimane visibile nel modulo scorrevole. Force-stop/riavvio riapre la medesima società. Non modificati archivi sorgenti o dati reali, nessuna sync avviata.
- **Artefatto:** APK debug ricompilato e installato senza reset dati; SHA-256 `696b347fcdfb53f291574b07a50d94805a876ad827f306ea5302d15ef72deb34`. Catture finali reali di menu, Info, elenco e modulo in docs/screenshots/, ispezionate visivamente il 21 ottobre. Nessuna pubblicazione; il precedente test strumentale runtime rimane distinto da queste prove UI.
- **Limiti:** l’emulatore usa la tastiera Gboard flottante/minimale: apertura IME osservata, ma non qualificata la tastiera completa su telefono. Restano telefono ARM64, TalkBack, tutte le schermate analitiche mobili e provider reali. Nessun nuovo collaudo grafico desktop. Guida riutilizzabile nel common e registro d’adozione in ANDROID_PRATICHE_SUITE.md; consegnata UI 0.2.4 soltanto a Fuorigiri.

## Preparazione Android Studio — 20 ottobre 2026

- **TD-98 navigazione Android:** frontend compilato (TypeScript/Vite; solo avviso bundle >500 KB), 19 test frontend passati, verify_suite_ui conferma common 0.2.2. APK debug ricompilato e installato con successo sull’emulatore API 35 x86_64 senza reset dell’archivio. Verifica visiva delle schermate menu/Info, catture integrali in docs/screenshots/android-menu.png e android-info.png. Verifica su WebView: nessuna sidebar/footer sulla pagina Android ordinaria; menu con società/sei sezioni/Info/lingua; tasto nativo Indietro chiude il menu senza terminare l’app; Gestisci società apre un solo dialogo; Info accessibile senza società e licenza apribile. Provate etichette EN (Open menu/About/Version), poi ripristinata lingua IT. Nessun dato reale creato o cambiato. Il ramo desktop conserva JSX/layout precedenti e common invariato; non eseguito nuovo collaudo visivo desktop o su telefono per questa modifica. Screenshot e documentazione aggiornati.

- **Avvio Android x86_64 corretto e verificato:** emulatore API 35, installazione APK con adb install -r riuscita, nessun reset/dato cancellato. Riprodotto l’errore runtime `cannot locate symbol PyType_GetFlags` e verificato ELF: cryptography originale senza dipendenza libpython, simbolo presente nel runtime. Riparazione DT_NEEDED libpython3.so su entrambe le wheel con LIEF 1.0.0 tramite scripts/repair_android_abi3.py; originali conservati in tmp/android-original-wheels-before-abi3, provenienza e hash prima/dopo in android/wheels/ABI3_REPAIR.json. RECORD/CRC delle due wheel e sezioni .text/architettura/allineamento LOAD 16 KB verificati, hash correnti in SHA256.json. Primo tentativo di rigenerazione RECORD includeva directory: rifiutato da Chaquopy, corretto escludendole prima della build riuscita.
- **Packaging e test effettivi:** aggiunti wheel/manifest agli input Gradle perché prima il cambio binario non invalidava installDebugPythonRequirements. assembleDebug/assembleDebugAndroidTest riusciti. connectedDebugAndroidTest --offline bloccato da una dipendenza UTP non in cache; APK test compilato ed eseguito direttamente con ADB am instrument: **OK (1 test)**. Test nativo prova import numpy, matplotlib, reportlab, pydantic-core, CFFI e cryptography, Fernet encrypt/decrypt, Ed25519 sign/verify, API state e Keystore. Primo test exec senza globals falliva nel contesto Java: corretto con dizionario esplicito. Quattro test Python mobile su Windows passati; verify_versions 0.10.0 e diff --check passati. Test ARM64/telefono, report completi, provider reali e dispositivo 16 KB non eseguiti.
- **Rendering sull’emulatore:** schermata reale Gestisci società visibile; capture verificata in tmp/android-runtime-ready-insets.png. Corretto contenitore WebView con insets di sistema/cutout/tastiera e icone barre leggibili; testi di avvio/errore rispettano le barre. Eccezioni di avvio registrate solo nelle build debug con tag FuorigiriStartup; release mantiene messaggio generico AVVIO-01 senza attribuire sempre la causa alle dipendenze. APK debug aggiornato SHA-256 `4e4f69dd4ad2648e638d2e58a018a6cedc6e9fc6b1a19b5612cc37f7e201a5bf`, presente e installato. Questo è un primo collaudo di avvio, non accettazione dell’intera app. Nessuna pubblicazione.

- **Primo APK debug Windows prodotto:** log utente `:app:assembleDebug` riuscito in 4m28s (47 task), installazione requisiti Python completata per ARM64 e x86_64. Verifica locale successiva: sei wheel presenti e digest coerenti con SHA256.json; `android/app/build/outputs/apk/debug/app-debug.apk` presente, 100544590 byte (~95,9 MiB), SHA-256 `6787f7ba8bb2f78d3cfaca94b65f6ddc1c77c0bf365bc60cb132cdc08de7a4ce`. ZIP/CRC verificati, entrambe le directory native lib/arm64-v8a e lib/x86_64 e assets/index.html presenti. Il warning stripDebugDebugSymbols non ha impedito il packaging; né quel warning né BUILD SUCCESSFUL certificano runtime o pagine 16 KB. ADB locale restituisce lista dispositivi vuota al controllo successivo: installazione e avvio non eseguiti, nessuna cancellazione dati. APK debug locale, nessuna release pubblicata.

- **Guida Fedora consolidata:** controllata la sintassi di 21 blocchi Bash con bash -n, cinque blocchi/script Python con ast.parse e tre configurazioni TOML con tomllib. Verificati 50 link locali nelle guide/indice/istruzioni coinvolti; git diff --check passa. Questi controlli non eseguono download, estrazioni o ricompilazioni Fedora: le sei wheel restano provate dai log/output utente, non da una nuova esecuzione della guida end-to-end.

- Verifica locale successiva: manifest con sei digest valido; check_wheels segnala correttamente tutti e sei i binari assenti, comprese le due CFFI. verify_versions.py conferma 0.10.0 e git diff --check passa. Non eseguita build Android; gate positivo da verificare dopo trasferimento.

- **Sei wheel prodotte sul builder utente:** elenco e SHA-256 ricevuti per pydantic-core 2.41.4, cffi 2.0.0 e cryptography 50.0.2, entrambe le ABI Android API 26. Cryptography x86_64 supera abi3audit strict (baseline 3.13); ARM64 confermata da elenco/checksum, non dal log di audit completo. Hash attesi registrati in android/wheels/SHA256.json; file ancora da trasferire e verificare localmente, nessun import Android/APK. Risolti sul builder selezione errata Rust Fedora e header Python.h mediante staging degli header target nel solo prefisso temporaneo. Gate locale esteso anche a CFFI, versione runtime fissata a 2.0.0.

- **CFFI entrambe le ABI presenti:** elenco/checksum forniti dall’utente confermano ARM64 `cffi-2.0.0-cp313-cp313-android_26_arm64_v8a.whl` (~204 KB), SHA-256 `fbfcfa61d649dc8f894cf71aa1045a63673aeeb74c01b62709e2b54f48730baa`, e x86_64 con checksum invariato `c950835e10bd2dd0bb3ab970503e0c75cfe4364f682bdb7c0a8cfe0be24c8e6e`. Nessun trasferimento/import nell’app ancora verificato; prossima build cryptography 50.0.2 con OpenSSL Android statico e vincolo cffi 2.0.0.
- **CFFI x86_64 riuscito:** log utente conferma `cffi-2.0.0-cp313-cp313-android_26_x86_64.whl`, circa 212,4 kB, auditwheel repair riuscito, SHA-256 dichiarato `c950835e10bd2dd0bb3ab970503e0c75cfe4364f682bdb7c0a8cfe0be24c8e6e`. Risolto mediante hook before-build che copia ffi.h/ffitarget.h/libffi.a nel prefisso target temporaneo. In seguito a un errore di copia `__file__`→`file`, lo script sul builder usa Path.cwd() ed è eseguito dalla radice del builder. Restano ARM64 CFFI, cryptography e test runtime. Le righe sotto descrivono i tentativi precedenti, non lo stato finale di x86_64.
- Terzo tentativo CFFI ancora senza prefisso libffi Android. Analisi dei sorgenti ufficiali cibuildwheel `platforms/android.py`: setup_android_env acquisisce ambiente da android.py e sovrascrive CFLAGS/LDFLAGS/PKG_CONFIG dopo l’ambiente utente; confermato perché flag e wrapper precedenti non arrivavano al build finale. Correzioni precedenti insufficienti, non verificate come riuscite. Proposta hook before-build che installa ffi.h/ffitarget.h/libffi.a nel prefisso target temporaneo già presente nei flag NDK. Nessun nuovo esito di compilazione ancora disponibile.
- Secondo tentativo CFFI fornito dall’utente: header ora risolto tramite CPPFLAGS, compilazione C completata con warning non fatali; linking fallisce `unable to find library -lffi`. Nel comando effettivo manca il prefisso `-L` passato tramite LDFLAGS. Nessuna wheel prodotta. Prossima correzione: wrapper pkg-config per ABI che imposta internamente LIBDIR/PATH senza SYSROOT host, così setup.py riceve include_dirs/library_dirs direttamente; non ancora verificata.
- Prima build CFFI 2.0.0 x86_64 fallita sul builder: `ffi.h` assente dai percorsi di ricerca; comando clang mostrava solo include predefiniti `/usr/include/ffi` e `/usr/include/libffi`, senza prefisso libffi Android. Nessuna wheel CFFI prodotta da quel tentativo. Correzione proposta: CPPFLAGS/CFLAGS/LDFLAGS espliciti sul prefisso della rispettiva ABI e disabilitazione della ricerca pkg-config per evitare fallback host; esito ancora da verificare.
- Builder dell’utente: archivi statici `libffi.a` x86_64 (93 KB) e ARM64 (118 KB) presenti nei due prefissi della ricetta libffi 3.8.0/NDK Android. Confermata la presenza dei file dall’output, non ancora ricevuti checksum, ispezione ELF o test CFFI/runtime. Prossima prova: wheel CFFI 2.0.0 cp313 con pkg-config ristretto al prefisso Android della rispettiva ABI.
- L’utente mostra `libcrypto.a` Android x86_64 e ARM64, circa 12 MB ciascuna, ai percorsi di installazione OpenSSL della ricetta 3.5.9/API 26. Non ancora ricevuti log completi, hash o verifica degli archivi/header. Ispezione sorgenti ufficiali cryptography 50.0.2: richiede anche **cffi >=2.0.0** in build e runtime; catalogo Chaquopy cp313 consultato precedente a 2.0, nessuna wheel Android nel JSON PyPI cffi consultato. Aggiunto gate transitivo CFFI/libffi: non installare la libffi Fedora come binario target e non dichiarare sufficienti le sole quattro wheel iniziali.
- L’utente conferma anche la wheel ARM64 `pydantic_core-2.41.4-cp313-cp313-android_26_arm64_v8a.whl` (circa 1,9 MB), SHA-256 dichiarato `34dbd1267ddd193122c9361333f1e1446990cd09b558899a27dc3c3a8cf579ae`; x86_64 confermato con checksum già registrato. Entrambe presenti nella wheelhouse Fedora. File non ancora trasferiti né importati in Android; gate di packaging/runtime ancora aperto, cryptography non costruita.
- Log fornito dall’utente da Fedora Kinoite 44/Toolbox x86_64: prima wheel **pydantic_core 2.41.4**, CPython 3.13, Android API 26 x86_64 compilata e riparata con auditwheel. File `pydantic_core-2.41.4-cp313-cp313-android_26_x86_64.whl`, circa 2,1 MB; SHA-256 dichiarato dal builder `9d5b792e1d46177e247514adb3cf8fbf803b83656cb6618105e837b4211e1518`. Rust 1.99.1/rustup 1.29.1, Temurin 21.0.12.1 e NDK 27.3.13750724. Durata riportata circa tre minuti; warning di visibilità Rust non fatali. Wheel non ancora trasferita/ispezionata in questa sessione, nessun test di import su Android: checksum da riverificare sul file dopo trasferimento. ARM64 e cryptography restano aperti; nessun APK.
- Tentativo successivo fornito dall’utente: Python host ora trovato; `installDebugPythonRequirements` avvia l’installazione ARM64 e legge il core comune 0.1.2, poi fallisce con **No matching distribution found for pydantic-core==2.41.4**. Confermato il gate reale della wheel Android mancante; il log non prova ancora la risoluzione di cryptography o delle altre librerie native. Emulatore x86_64 non ancora destinatario di un APK; entrambe le ABI richieste dalla build restano da predisporre.
- Primo `:app:assembleDebug --stacktrace` eseguito dall’utente con Gradle 8.13: fallimento in `:app:installDebugPythonRequirements`, **Couldn't find Python 3.13**. Launcher locale rileva 3.14 e 3.11, ambiente di sviluppo 3.14.7; serve installazione host 3.13 affiancata, senza sostituire la venv desktop. Il tentativo non ha ancora raggiunto la risoluzione delle wheel native Android né la compilazione Kotlin/APK.
- Output IDE fornito dall’utente: `:wrapper` e modello Kotlin riusciti con Gradle 9.6; warning deprecazione kotlinOptions non fatale. Verificati wrapper generato e SDK configurato in local.properties; distribuzione wrapper riallineata a 8.13, senza eseguirla con il JBR 25 configurato. JDK 21 ancora da selezionare nell’IDE. Nessuna task assembleDebug eseguita e nessuna prova APK implicata dal BUILD SUCCESSFUL di `:wrapper`.
- Aggiornamento: ADB rileva `emulator-5554` online; `sys.boot_completed=1`, API **35**, ABI **x86_64**. Questo conferma l’avvio di Android, non l’esecuzione di Fuorigiri. Processo emulator rilevato, ma directory SDK non accessibile dalla sessione di verifica; accelerazione non misurata. `build_android.py --check` continua a segnalare quattro wheel native e configurazione SDK/JDK/Gradle mancanti nella sessione; nessun APK prodotto/installato.
- Dopo l’installazione comunicata dall’utente, rilevati processo Studio e JDK incluso 25.0.3; SDK e AVD non presenti nei percorsi predefiniti al controllo. Preferenza aggiornata: emulatore prima del telefono. Per Gradle 8.13 serve JDK 17/21 separato; accelerazione non ancora verificabile perché manca emulator.exe nel percorso SDK standard.
- Richiesta di riprendere il collaudo Android locale; ispezione non distruttiva di configurazione e toolchain. Nessuna installazione Studio rilevata nei percorsi standard o nei programmi registrati, nessun processo studio64 rilevato; SDK standard assente. Presente adb separato. Il controllo build segnala SDK/JDK/Gradle non configurati e quattro wheel native Android verificate mancanti.
- `pytest tests/test_mobile_runtime.py -q`: **4 passati**; `scripts/verify_core.py`: core 0.1.2 integro e installato. Sono prove del bridge su Windows, non Android. Nessun download/installazione toolchain, build Gradle, APK o test su telefono/emulatore eseguito. Le wheel crypto richieste non risultano nel catalogo Chaquopy consultato; il loro gate rimane aperto.

## 20 ottobre: estrazione del runtime Python common

Portachiavi OS, trasporti cartella/WebDAV, lock d'istanza e finestra Qt derivati da `cycling-suite-core` 0.1.2, con adattatori prodotto e nomi di vault/canali/lock conservati. **201 test backend superati, 1 saltato; 19 test frontend superati**, build TypeScript/Vite e verificatori autonomi UI/core riusciti. Il common verifica anche la derivazione nei due consumatori. Smoke del launcher desktop dai sorgenti su nuovo archivio sintetico `.local/qa-common-desktop-20261020`: import, logo e backend HTTP verificati. L'estrazione non modifica il motore scientifico o archivi reali.

Predisposta l'inclusione della wheel in Chaquopy e nella wheelhouse Flatpak; build e qualificazione Android/Linux restano rinviate. Nessun nuovo installer Fuorigiri prodotto da questo intervento. Restano i warning noti Starlette/httpx e chunk Plotly grande; il test di corruzione ZIP genera deliberatamente un nome duplicato. Un warning della cache pytest su Windows non ha impedito la regressione. [Consegna e compatibilità](CORE_CONDIVISO.md).

## Galleria README — 20 ottobre 2026

- Sette JPEG acquisite dalla GUI compilata corrente (0.10.0, UI comune 0.2.2), con sole persone e misure sintetiche: squadra, protocolli, incrementale, Wingate 30 s, aggregati stagionali, crescita/maturazione, report/esportazioni. Catture reali del browser locale e ispezione visiva delle immagini; tracciati e curva HV effettivamente disegnati, nessun token o credenziale nelle inquadrature.
- Nessuna rigenerazione di demo esistenti, nessun ricalcolo dei risultati o scambio cloud avviato. Provenienza e istruzioni di rinnovo in `screenshots/README.md`, regola di manutenzione in AGENTS.md. Aggiornamento solo documentale: nessuna build applicativa nuova o suite funzionale ripetuta.
- Verificati i sette JPEG (504.296 byte complessivi), 308 collegamenti Markdown locali senza destinazioni mancanti e `git diff --check`. Server QA arrestati e scheda browser chiusa al termine.

## Riallineamento 0.10.0 — 20 ottobre 2026

- `verify_versions.py` riuscito per Python, frontend e lockfile, Android (versionName 0.10.0 / versionCode 1000), installer Windows e prima voce AppStream. Verificato il rifiuto di una versione frontend discordante su una copia temporanea dei soli metadati.
- API FastAPI e pannello legale verificati a 0.10.0 tramite TestClient; GUI compilata aperta su archivio QA nuovo: barra laterale mostra 0.10.0. Smoke desktop dai sorgenti riuscito.
- 13 test cloud e 19 test frontend passati; build TypeScript/Vite riuscita, compilazione Python e `git diff --check` riusciti. Rimangono warning Starlette/httpx e chunk Plotly già noti. Nessuna modifica a metodi scientifici o formati dei dati; non ripetuta l’intera suite per questo riallineamento.
- Changelog raggruppato sotto 0.10.0, con precedenti versioni e prove storiche conservate. Controllo metadati richiamato prima di build desktop/Android e preparazione release; nomi APK letti da pyproject. Nessun EXE/installer/Flatpak/APK prodotto o pubblicato e nessun tag Git creato da questa operazione.

## Sync v2, backup v3 e separazione società — 19 ottobre 2026

- Suite completa: **200 passati, 1 saltato** (permessi symlink Windows). Dopo l’ultimo affinamento della cache per ricezione interrotta: **8 test v2 mirati passati**, compreso il nuovo caso di ripresa dall’ultimo blocco mancante. Warning Starlette/httpx preesistente; warning ZIP duplicato prodotto intenzionalmente dal test di rifiuto.
- Verificati firme originali e firma dell’involucro v2, rifiuto di pagine contraffatte da un visualizzatore, deduplicazione tra revisioni, ricezione mancante/ritentata e corruzione con verifica completa, convivenza v1/v2, conflitti e revoca. Interruzione durante la pubblicazione e durante la ricezione: riuso dei blocchi già validati, senza cancellare storico.
- Backup v3: export/verifica/ripristino senza letture integrali degli allegati, rifiuto di corruzione/duplicati/percorsi estranei/oggetti storici mancanti, lettura legacy e recupero originale. Separazione legacy con dipendenze, tutte le revisioni, file propri, nuovi accessi, impronta obsoleta rifiutata, ambiguità bloccate e rollback in caso di errore del registro.
- Prova effettiva `verify_storage_v2.py --large` su `.local/qa-streaming-101mb-20261019`: payload sintetico non comprimibile **101.000.000 byte**, ZIP **101.033.574 byte**, ripristino indipendente e SHA-256 verificati. Picco allocazioni Python durante l’export **4.280.330 byte**, circa **8,92 s** per export/verifica/ripristino su questo PC; non comprende tutta la memoria nativa/OS e non è un benchmark dei limiti massimi. Riepilogo locale `verification.json` nel corpus QA.
- **19 test frontend passati**, build TypeScript/Vite riuscita e UI comune verificata; rimane il noto chunk Plotly. Smoke desktop dai sorgenti riuscito; compilazione sintattica e controllo diff riusciti.
- GUI su archivio QA dedicato: analisi di due società legacy → estrazione indipendente → apertura della società corretta; attivazione v2 subordinata al controllo dei dispositivi aggiornati; scambio locale v2 completato; salvataggio diretto del backup v3 e ispezione via CLI. Screenshot `output/sync-v2-verifica.png` e `output/backup-v3-verifica.png`. Archivi operativi e demo dell’utente non migrati né rigenerati.
- Limiti: inventario remoto ancora completo, nessuna compattazione/garbage collection, record canonici ancora nel DB locale; legacy ambigui richiedono correzione prima dell’estrazione. Non collaudati volumi 64/256 GB, un milione di file, account cloud reali, Windows pulito o backup nativi Android grandi. Nessun installer ricompilato e nessuna build Fedora/Android avviata. [Contratto e uso](SYNC_V2_E_BACKUP.md).

## Riordino documentazione — 19 ottobre 2026

- Verificati 280 collegamenti locali in 33 documenti (README, AGENTS, architettura, changelog e documentazione): nessuna destinazione mancante prima delle sole aggiunte a questo registro e ai requisiti. Nessun riferimento Markdown ai nomi delle tre guide rinominate rimasto. `git diff --check` riuscito.
- Modifica documentale: non ripetute build o prove applicative; valgono le verifiche dei sorgenti riportate sotto.

## Profilo da test e corpus maturazione — 19 ottobre 2026

- 25 test mirati passati (`test_maturation.py`, `test_demo_suite.py`): riferimenti numerici maschili/femminili, indici opzionali, inclusione degli snapshot nel visualizzatore e nei backup, manifest e ripristino.
- 19 test frontend passati; build TypeScript/Vite riuscita. Rimane il noto avviso sulle dimensioni Plotly.
- GUI verificata su archivio QA nuovo: dettaglio Wingate → «Apri profilo atleta» → Elena Moretti, anche se archiviata. Corpus ridotto generato fino al riepilogo finale in `.local/qa-profile-maturity-20261019`: 14 atleti, 102 rilevazioni, 36 test e 8 snapshot maturativi. Nessun archivio demo dell’utente rigenerato; nessun installer aggiornato.

## Attuazione TD-83–97 — 19 ottobre 2026

- **180 test backend passati, 1 saltato** (permessi symlink Windows), warning Starlette/httpx preesistente. Nuovi 24 casi maturazione: oracoli Moore/Mirwald, null/zero/domini/qualità, HV e picco cubico noto, stabilità adulta, API e revisione concorrente, snapshot conservati, CSV/MD/PDF, sync firmata verso visualizzatore e ripristino indipendente effettivo. Verifica dell'accesso cartella vincolata alla destinazione.
- **19 test Node passati**, inclusa conversione mm:ss e arrotondamento al minuto; TypeScript/Vite e artefatto UI comune verificati. Rimane l'avviso del chunk Plotly (circa 5,3 MB minificati).
- GUI compilata verificata sul nuovo corpus QA, senza modificare la demo dell'utente: profilo crescita con PHV atteso 8,96 cm/anno, scelta snapshot, dettaglio incrementale con soglie/zone, X persistente fino al glossario, editor dedicato, 23:45 → 1425 s e annullamento esplicito senza salvataggio. Verificati anche editor custom e Wingate 15 s (60 s = 1:00), pannello licenza e Drive non configurato con spiegazione e comando disabilitato. Nessun consenso o account reale usato.
- Report sintetico atleta con maturazione: PDF di tre pagine generato, renderizzato con Poppler e ispezionato; tabelle, grafico HV, provenienza e footer societario. Corretto salto della sezione e precisione APHV. Artifact `output/pdf/crescita-maturazione-esempio.pdf`, Markdown corrispondente e screenshot `output/crescita-maturazione-gui.png`, `output/dettaglio-soglie-zone.png`, `output/dettaglio-chiusura-persistente.png`.
- Smoke desktop dai sorgenti riuscito su archivio QA nuovo. Nessun installer ricompilato o account cloud reale collegato. Validazione scientifica esterna, revisione giuridica e build/collaudo Fedora/Android rimangono distinti. [Metodi e limiti](MATURAZIONE.md).

## Revisione generale e sincronizzazione per società — 19 ottobre 2026

- **156 test backend passati, 1 saltato** per permessi symlink Windows; warning Starlette/httpx preesistente. Il gruppo mirato sync/backup/provider passa 43 test.
- **18 test Node passati**, TypeScript/Vite e verifica dell'artefatto UI comune riusciti. Rimane il chunk Plotly di circa 5,3 MB minificati. `pip check`, compilazione sintattica e smoke desktop dai sorgenti riusciti.
- Verificati isolamento di due società, rifiuto di archivi multi-società prima dell'accesso al trasporto, firme/record estranei, download incrementale e verifica completa, simmetria dei limiti ZIP. Non provati account cloud reali o installer aggiornati su PC pulito.
- Misure sintetiche: archivio Aurora 150 test, circa 6,9 MB locali e 7,9 MB di pacchetti v1; registrazione di 63 minuti a 1 Hz circa 0,81 MB per revisione nel canale. Modelli a 5 Hz e revisioni ripetute inclusi nella [valutazione dimensionale](SYNC_DIMENSIONI_E_SCALABILITA.md).
- Correzioni, prove UI, limiti residui e sequenza del lavoro nella [revisione completa](archivio/REVISIONE_GENERALE_2026-10-19.md).

## Interpolazione lattato v2 — 18 ottobre 2026

- Suite backend: **147 passati, 1 saltato** (symlink Windows); warning Starlette/httpx preesistente. Nuovi 19 casi: oracolo 220 W/155 bpm a 4 mmol/L, livelli decimali, mancanze FC/peso, copertura/step parziali/rampa, ambiguità, validazione livelli, associazione CSV/manuale, API, storici, CSV/MD, revisioni e cache del vecchio renderer.
- **12 test Node passati**, TypeScript/Vite compilato con avviso dimensione chunk Plotly. GUI verificata sul solo archivio QA separato: livelli 2/3/3.5/4/6 nel modulo di correzione, curve e tabella con W/W/kg/FC; 6 mmol/L indisponibile fuori intervallo. Nessuna modifica dei dati nell'archivio demo principale.
- PDF sintetico generato, 4 pagine renderizzate con Poppler e ispezionate; verificati titolo atleta, valori, descrizione metodo, grafico e footer. Artifact: `output/pdf/lattato-livelli-esempio.pdf`, screenshot `output/lattato-livelli-gui.png`.
- Android `build_android.py --check`: prerequisiti mancanti (wheel pydantic_core/cryptography verificate per arm64/x86_64, SDK 35, JDK, Gradle). Sorgenti Kotlin presenti; nessun APK compilato o testato, nessuna build Linux/Android avviata.

## Grafico unico e confronto di serie — 18 ottobre 2026

- **12 test Node passati**: sovrapposizione con assi indipendenti, selezione dei canali, lattato puntuale nello stesso grafico, lacune e zero; raggruppamento di più anni nella stessa serie, esclusione delle serie senza valori, metodi/protocolli/origini separati, selezione iniziale e limite quattro, categorie globali ordinate e colori stabili.
- Build TypeScript/Vite riuscita, con il consueto avviso dimensione del chunk Plotly. Nessuna modifica a formule, aggregazioni backend o schema dati in questo intervento; la precedente suite backend resta documentata sotto.
- GUI verificata sul corpus completo: MAP mostra inizialmente 1 delle 6 serie utili, anziché legende per tutti i protocolli; quattro serie ALL/ESO selezionabili, ulteriori scelte disabilitate e avviso di confronto descrittivo visibile. Incrementale Riva Giulia 15/03/2026 mostra potenza/FC/cadenza e lattato nello stesso grafico, su assi colorati indipendenti.
- Screenshot: `output/test-linee-sovrapposte.png`, `output/storico-serie-selezionate.png`. Archivi demo non rigenerati, installer non ricompilati.

## Grafici nel dettaglio test — 18 ottobre 2026

- **128 test backend passati, 1 saltato** (permessi symlink Windows), warning Starlette/httpx preesistente. Nuove regressioni su CSV con canali opzionali/null/zero, valori non validi, unità reali dei campi FIT e recupero campioni senza alterare la revisione del record.
- **5 test Node** del modello grafico: scale indipendenti, canali visibili, nessuna curva da riepiloghi, tempi dei prelievi, lacune e target allineato. Build TypeScript/Vite riuscita; rimane l'avviso dimensione chunk Plotly.
- GUI compilata verificata su corpus completo esistente: filtro 22 tracciati nella società Aurora, incrementale Riva Giulia del 15/03/2026 con tre canali e lattato, Wingate 15 s Moretti Elena con tre canali; custom manuale con spiegazione esplicita. Nessun test demo modificato o rigenerato. Screenshot locale `output/test-tracciato-canali.png`.
- Nessun installer ricompilato; canali aggiuntivi non conservati dal vecchio decoder richiedono nuova importazione del file originale.

## Reset e rigenerazione delle demo — 18 ottobre 2026

- Suite completa: **122 test passati, 1 saltato**, warning Starlette/httpx preesistente. Il test saltato riguarda i link simbolici, non creabili con i permessi Windows di questa sessione.
- Verificati conservazione integrale della vecchia cartella, più reset sullo stesso nome, percorsi rifiutati, archivi principali/repliche aperti, nessun accesso ai riferimenti esterni e retry limitato per handle transitori Windows. Il corpus ridotto viene rigenerato sullo stesso percorso con nuove identità e gli stessi conteggi.
- Collaudo CLI reale su una cartella QA nuova: creazione demo minima di 4 test, `demo.py --reset`, rifiuto di `demo_suite.py --reset` e serve.py con archivio bloccato, quindi sostituzione con corpus ridotto (6 atleti / 36 test) ed export ZIP riuscito. Sentinella e directory precedenti conservate nei backup; `.local/ui-test` dell’utente non svuotata durante il collaudo.
- Guida principale riordinata con comandi completi, distinzione demo minima/completa, recupero dei backup raw al percorso originale, nuove schede browser, repliche e ZIP portabili. Nessun installer ricompilato.

## Estrazione UI comune — sorgenti successivi alla 0.8

Repository autonoma UI 0.1.0 installata e compilata da sola, 4 test Node passati; catalogo browser verificato con nome Ammiraglia e logo societario fisso. Fuorigiri usa l’artefatto in vendor: TypeScript/Vite riusciti e 117 test backend passati. GUI Fuorigiri verificata per ordinamento MAP e apertura modulo atleta su corpus fittizio, senza salvataggi. Checksum, sorgenti/licenza e immagine originale verificati da scripts/verify_suite_ui.py. Non ricompilati gli installer; nessuna CI remota o build Linux/Android. [Dettagli](SUITE_CONDIVISA.md).

## Verifica 0.8 — 18 ottobre 2026

- **117 test passati** su Windows, inclusi protocollo custom, tipi/limiti, null/zero/false, revisioni e conflitto 409, confronti, PDF/MD/CSV, corpus ridotto con due società/repliche, casi FIT invalidi, oracoli numerici indipendenti e ripristino di backup con campi custom. Rimane il warning preesistente Starlette/httpx.
- TypeScript e build Vite riusciti; rimane l’avviso sulle dimensioni del chunk Plotly.
- Corpus completo generato in `.local/demo-fuorigiri-completo`: 24 atleti, 216 misure, 192 test (190 non eliminati), 12 versioni di protocollo per ciascuna delle due società. Distribuzione portabile separata con due backup e fixture, senza identità private né configurazione di percorsi assoluti. [Matrice e istruzioni](DATI_SINTETICI.md).
- GUI browser verificata sul corpus sintetico: catalogo e creazione custom con campi tipizzati; nuova prova manuale custom con anteprima 900 W, zero e No distinti dai mancanti; FIT Wingate con scelta sessione, offset 60 s, zoom e calcolo; storico custom con etichette, medie e mediane. Anteprime non archiviate per mantenere i conteggi del corpus.
- Due PDF sintetici (custom: 1 pagina; Wingate: 2 pagine) generati, renderizzati e ispezionati, incluse tabelle, grafico e footer con logo/attribuzione; ZIP Markdown corrispondenti generati. Nessuna analisi di persone reali.
- Corretto un difetto scoperto dal corpus: i backup prodotti dopo sincronizzazione contengono `sync_audit`; il validatore ora ne ammette soltanto la struttura nota. Il ripristino ricostruisce l’archivio e avvia un nuovo registro locale del dispositivo. Verificati sia ripristino valido sia rifiuto di una struttura audit estranea.
- Bundle Windows 0.8 ricompilato; smoke test finale con exit code 0 (import, logo, backend HTTP). Verificata la presenza del codice finale per le anteprime di revisione e l’identità SHA256 delle risorse frontend incluse rispetto alla build GUI verificata. Non è una prova su PC pulito.
- Restano distinti: qualificazione scientifica esterna, device reali e provider/account cloud reali, Windows pulito, Fedora e APK Android. Le nuove funzioni non costituiscono quei collaudi.

## Verifica 0.7

Suite completa: **102 test passati**; TypeScript e build Vite completati. Eseguibile Windows ricompilato e smoke test locale completato con exit code 0 (import, branding e backend HTTP); non è una prova su PC pulito.

Aggiunti test per Sprint/Wingate, integrali, finestre, lacune/offset/esclusioni, provenienza, storico ed export/reimport esteso, revisioni e report. Adapter cloud verificati con risposte API simulate: PKCE, stato monouso, rinnovo, ruoli, duplicati, download senza Bearer e contratto relay. Il CSV privato fornito supera la validazione (38 prove, 0 errori) in archivio temporaneo rimosso; non è incluso nella distribuzione. GUI verificata con dati sintetici; report sintetici renderizzati e ispezionati. Registrazioni e account reali, Kotlin/APK, Fedora e PC Windows pulito restano da collaudare.

## Software 0.6 / architettura 1.4 — 18 ottobre 2026

- Bundle finale `dist/Fuorigiri/Fuorigiri.exe` compilato; smoke test con PATH limitato a Windows/System32 riuscito (codice 0, versione 0.6.0). Import, logo, icona, backend HTTP e portachiavi importabile verificati. Risorse PE: sette immagini icona e un gruppo icone.
- Installer `dist/release/Fuorigiri-0.6.0-windows-x64-setup.exe` compilato con Inno Setup 6.7.3. Installazione per utente in `.local/installed-06-qa`, senza installazione precedente registrata: codice 0. Eseguibile installato identico al bundle per SHA256; smoke test con PATH senza Python/Node riuscito. Disinstallazione tramite il suo uninstaller: codice 0, binari e chiave di disinstallazione rimossi, archivio SQLite e sentinella sintetica separati conservati. Non è una prova su un Windows pulito o un collaudo di aggiornamento da ogni versione precedente.
- Su richiesta esplicita dell’utente, consegna Windows + sorgenti; build Linux/Android rimandate. Nessun commit/push, run CI remoto o pubblicazione eseguiti. Installer Fuorigiri non firmato Authenticode; la firma del compilatore Inno Setup scaricato è stata verificata separatamente e non attribuita al prodotto.
- **74 test passati** su Windows. Rispetto alla 0.5: WebDAV con server loopback, timeout dopo commit, idempotenza, conflitti, viewer con server in sola lettura, integrità dei PUT, inventario esterno respinto, URL/autenticazione, collisioni immutabili, nessun rollback dei controlli firmati, versioni divergenti, rotazione e ripresa dopo interruzione, password escluse dal JSON, accessi viewer e conservazione della cartella precedente. Regressioni anche contro riuso di un elenco accessi firmato come revoche e pacchetti con forma JSON errata.
- Contratto mobile: creazione e riapertura di società/atleta/protocollo/test, PDF/MD/CSV/backup, upload multipart FIT e viewer senza scrittura attraverso il backend ASGI reale. **Eseguito su PC**, non su Android. Lock OS della doppia apertura e smoke desktop coperti.
- TypeScript e build Vite riusciti. Resta l’avviso sul chunk Plotly grande; non è un errore di compilazione. JSON/XML di packaging e manifest Android e collegamenti locali nuovi verificati.
- GUI browser su archivio sintetico `.local/qa-06-gui`: prima pubblicazione 2 eventi, ripetizione 0, configurazione conservata, modulo WebDAV, rifiuto URL HTTP e blocco di Sincronizza ora con impostazioni non salvate. Nessun account cloud reale o dato operativo utilizzato.
- Windows Credential Manager realmente verificato, con scrittura/lettura/rimozione della sola credenziale fittizia `Fuorigiri.QA/synthetic-06` nella sessione utente. La prima prova nella sandbox non aveva una sessione di logon utilizzabile; la prova nella sessione utente è riuscita. Nessun altro segreto letto.
- Icona SVG renderizzata in PNG/ICO e ispezionata; logo originale della società preservato. DLL VC runtime presenti nel bundle insieme a Python/Qt; verifica su Windows pulito ancora necessaria.
- Android: `scripts/build_android.py --check` **fallisce correttamente**, elencando wheel native Pydantic Core/Cryptography per le due ABI, SDK 35, JDK completo e Gradle mancanti. Verificati gli indici ufficiali Chaquopy: nessuna wheel Pydantic Core e Cryptography cp313 solo 42.0.8, non usata come sostituto della versione richiesta. Sorgente shell/bridge presente, APK e test strumentali non eseguiti. Nessun Linux/WSL/toolchain Android disponibile qui.
- Collaudi ancora aperti: Nextcloud con due account e tre dispositivi, Fedora/Wayland/X11/Secret Service, Windows pulito, firma prodotto, inventario completo licenze di distribuzione, compatibilità Android delle dipendenze native e pagine 16 KB. Il lavoro non certifica questi ambienti.

## Software 0.5 / architettura 1.3 — 17 ottobre 2026

- **59 test passati** su Windows: dodici nuovi casi per copertura 95% senza arrotondamento, aderenza distinta, interpolazione, esclusioni sovrapposte, marker/FC al termine, canali mancanti, rampa, copia schema 2 e migrazione 3 senza riscrittura, versioni immutabili, lattato/Dmax, unità/finestre gas, ripetibilità e incertezza, sessioni FIT/duplicati, ambiti dei report e API con allegati/revisioni gas conservati.
- TypeScript e Vite compilati; persiste l’avviso sul bundle Plotly grande. Audit nomi e collegamenti locali riuscito; nessun nome di prodotto precedente reintrodotto.
- Verifica conclusiva del bundle Windows il 18 ottobre 2026: build finale riuscita; `dist/Fuorigiri/Fuorigiri.exe --smoke-test --data .local/smoke-fuorigiri-05-final` concluso con codice 0. Import, logo e backend HTTP verificati; marker con versione 0.5.0 presente nell’archivio isolato. La GUI 0.5 è stata verificata nel browser come descritto sotto; non è stato ripetuto il collaudo completo della finestra Qt.
- GUI browser su archivi sintetici isolati: anteprima società 4 atleti/8 test/8 misure; filtro Allievi/2026 2 atleti/2 test/2 misure; dettaglio con aderenza, curve lattato, gas ed etichette. Pubblicazione di preset FC 20 s, calcolo anteprima e archiviazione di una revisione motivata confermati nel dettaglio. Nessun dato reale importato.
- Cinque PDF sintetici prodotti e renderizzati: società 15 pagine, gruppo 8, gruppo/2026 5, atleta 3, test specialistico 5. Controllati tavole di tutte le pagine, pagine rappresentative a maggiore risoluzione, footer/attribuzione, grafici e testi. Quattro ZIP Markdown con immagini e manifest. Compattati i dettagli e accorpate le avvertenze comuni.
- Collaudi non eseguiti: Fedora/PC pulito, corpus FIT reali autorizzati per tutte le versioni degli esportatori, formati gas proprietari e validazione fisiologica/laboratoristica dei risultati. I breakpoint ventilatori sono suggerimenti da revisione, VO2max è una verifica dichiarata con evidenze; nessuna certificazione clinica implicita.

## Software 0.4.1 / specifica 1.0 — 17 ottobre 2026

- **47 test passati** su Windows: inclusi riconoscimento della directory dati precedente senza spostamenti e scambio nel canale cifrato preesistente con gli stessi eventi/chiavi; due canali per la stessa chiave producono errore esplicito.
- Bundle `dist/Fuorigiri/Fuorigiri.exe` compilato; smoke test con codice di uscita 0 e marker 0.4.1 in `.local/smoke-fuorigiri-041`: dipendenze, logo e backend HTTP verificati. Nuove specifiche ed esempio JSON inclusi nella distribuzione. La GUI Qt completa della 0.4.1 e Fedora non sono stati nuovamente collaudati in questa revisione.
- TypeScript e Vite compilati; persiste l’avviso sul bundle Plotly grande. Audit dei file mantenuti: nessuna occorrenza del nome storico, collegamenti locali delle nuove specifiche e JSON di esempio validi. Le scritture separate del marchio ritirato sono limitate al riconoscimento dei percorsi su disco.
- La specifica dei metodi documenta convenzioni confermate, risultati attesi e scostamenti del motore attuale: **non equivale al superamento dei casi futuri** né a validazione fisiologica. Nessun algoritmo incrementale o risultato storico modificato. Android documentato, non implementato o collaudato.
- I nomi negli esempi storici di eseguibile/percorso sottostanti sono stati normalizzati in Fuorigiri per richiesta dell’utente: non descrivono una seconda esecuzione retroattiva delle vecchie verifiche.

## Software 0.4 — 17 ottobre 2026

- 45 test automatici passati su Windows: 13 nuovi casi di recupero/ruoli, inclusi tre modi di ripristino, schema precedente, più società, integrità, file di recupero precedente con directory accessi più recente, password/società errate, percorsi non consentiti, destinazione occupata, rollback, bootstrap, cambio ruolo e revoche con preservazione degli eventi esatti.
- TypeScript e Vite compilati. GUI browser con dati sintetici: creazione società/apertura automatica, collegamento invito visualizzatore, onboarding senza record e prima sincronizzazione locale con acquisizione di un atleta; anteprima ZIP e ripristino di consultazione, ruolo esplicito nel contesto.
- I flussi completi di recupero fondatore, copia indipendente, promozione/demozione e revoca sono verificati dalle API/prove automatiche; la GUI è stata provata sui percorsi sopra, non su ogni combinazione di piattaforma e client cloud.
- Nessun dato operativo o identità reale importati. Archivi e credenziali delle fixture isolati sotto .local/ e tmp/, esclusi dalla repository. Nessuna validazione fisiologica nuova.
- Pacchetto Windows 0.4 ricompilato: smoke test con import, logo e backend HTTP riuscito in .local/smoke-04; modulo cycling_test.recovery incluso nel bundle. Finestra Qt realmente aperta, versione 0.4 e tre percorsi verificati; apertura della scheda Ripristina da backup controllata. Nessun archivio creato nel profilo predefinito durante questa verifica; finestra poi chiusa. Flussi completi sui dati verificati nelle istanze browser/API isolate.


## Software 0.3 — 17 ottobre 2026

- **32 test passati** su Windows, inclusi sei nuovi casi: protocollo senza step, creazione/revisione di test manuali, gruppo figlio senza nome, CSV obbligatori/facoltativi, media diversa dalla mediana e decodifica/analisi di quattro FIT basati sugli ERG originali.
- TypeScript e build Vite completati. Rimane l'avviso di bundle Plotly grande; non è un errore di compilazione.
- GUI nel browser, su archivio isolato sintetico: aggregazione per categoria e media, etichette leggibili, creazione scheda senza step, inserimento di MAP 230 W/peso 50 kg senza FIT e risultato dichiarato 4,6 W/kg.
- PDF di test e aggregato renderizzati e controllati visivamente: stile blu, tabelle leggibili, logo/credito fisso nel footer di ogni pagina. Report di esempio con tracciato su tre pagine e aggregato su una; il numero di pagine varia con contenuti e zone.
- Nessuna importazione dei dati personali originali. I quattro FIT sono simulazioni e non certificano gli esportatori reali.
- Bundle Windows ricompilato: `dist/Fuorigiri/Fuorigiri.exe --smoke-test --data .local/smoke-03` riuscito, con marker Fuorigiri 0.3.0. Apertura effettiva della finestra Qt verificata: titolo Fuorigiri Performance Lab, nuovo selettore e asset del prodotto presenti. Le operazioni complete sui dati e lo scroll sono stati provati nella GUI browser; la finestra Qt è stata aperta e chiusa sull'archivio predefinito vuoto, senza aggiungere dati.
- GUI finale: creazione di Allievi/2027 senza nome; anteprima del contratto CSV antropometria; dettaglio FIT scorso fino al fondo senza trasparenze nel pannello, sfondo bianco e `body` con overflow bloccato. Archivi runtime isolati, nessun dato operativo alterato.
- La distribuzione comprende anche `examples/protocols` ed `examples/synthetic` con i quattro FIT/CSV e manifest, così possono essere provati senza la repository sorgente.

Le prove della 0.2 riportate sotto sono cronologia; eventuali riferimenti a dodici test riguardano la vecchia demo. Il nuovo generatore crea quattro esecuzioni corrispondenti ai file in `examples/synthetic`.

## Software 0.2 — verifiche precedenti

17 ottobre 2026. Ambiente Windows, Python 3.14 e Node.js 24. I risultati descrivono prove locali su dati sintetici; non costituiscono validazione fisiologica del metodo. Per ripeterle: [guida completa, inclusa GUI](TESTARE_IL_PROGETTO.md).

## Automatiche

`python -m pytest -q`: **26 test passati**. Copertura dei comportamenti principali:

- avvio completo del backend HTTP senza stdout/stderr, come nel bundle Windows senza console;
- ERG forniti, salti e rampe, validazione dei punti e confini degli step;
- ultimo step completo, interpolazione distinta, dati mancanti, campionamento irregolare e recupero;
- FIT sintetico con CRC e rifiuto dei file alterati;
- aggiornamenti concorrenti, revisioni di test con campioni e risultati storici;
- preset zone ai confini esatti, schemi a 3/5/7 zone e tempi non classificati;
- CSV con anteprima, commit atomico, blocco del lotto errato, ID e reimportazioni;
- storico per atleta rispetto a tutti i test, crescita descrittiva e confronto appaiato;
- report MD/PDF, lingua dei titoli, logo incluso e attribuzione fissa; rifiuto di un campo logo nell'anagrafica società;
- workspace separati, visualizzatore bloccato, inviti cifrati, verifica delle firme anche con pacchetto alterato usando la chiave di lettura;
- conflitto fra due admin e convergenza dopo risoluzione.

È presente un avviso di deprecazione dell'integrazione Starlette/httpx; i test passano. Non è un errore del metodo o dei dati.

Controllo TypeScript `tsc -b`: riuscito. Build Vite di produzione: riuscita. Asset PNG copiato in `frontend/dist/branding/progetto-ciclismo.png`; bundle JavaScript circa 5,17 MB prima della compressione. Avviso Vite sul chunk grande dovuto soprattutto a Plotly, da ottimizzare nel consolidamento.

## Interfaccia

Verificata nel browser locale su archivio sintetico separato `.local/qa-02`:

- elenco atleti, pulsanti di ordinamento, profilo e grafici della MAP/peso/statura;
- logo leggibile nel footer e dicitura fissa richiesta;
- categoria Allievi con sottogruppo Stagione 2026;
- pagina storici: 4 atleti e 4 test selezionati nel default, 12 test nella modalità Tutti i test;
- pannello copertura, variazioni antropometriche e disponibilità del confronto appaiato;
- cambio IT → EN → IT, con branding invariato;
- apertura Nuovo test e aggiunta di due zone FC: 7 zone FC e 5 potenza, con 12 campi nome zona complessivi.

Durante il collaudo è stato individuato un ridimensionamento Plotly su un elemento non più visualizzato: gestione aggiornata con stato del rendering, controllo di visibilità e pulizia dell'observer. La navigazione non deve generare errori di resize quando i grafici vengono rimossi.

I test API coprono salvataggio e revisione; la checklist GUI completa rimane necessaria per ogni rilascio e sistema operativo. Non tutte le righe della guida sono state eseguite manualmente in questa sessione.

## Report

Report sintetico con logo, attribuzione e zone renderizzato in tre pagine PNG e ispezionato visivamente: tabelle, grafico, crediti e cambi pagina leggibili. Verificati anche export Markdown con asset e manifest e generazione del report storico via API. I PDF di prova sono sotto `tmp/qa/`, esclusi dalla repository.

## Limiti del collaudo

Nessun FIT reale di GoldenCheetah/MyWhoosh/Zwift fornito. Nessuna prova su Fedora, PC Windows pulito o client cloud reale eseguita. Lo scambio testato fra directory locali non certifica affidabilità di Google Drive/Dropbox o consegna su due PC reali.

La regola provvisoria di step completo richiede durata prevista e almeno 95% di copertura potenza, senza controllo dell'aderenza al target. I riferimenti per le zone derivano dagli input/metodi dichiarati; nessun coefficiente fisiologico universale viene validato dai test software.

## Avvio senza finestra e risorse

Smoke test della shell da sorgente eseguito con `--smoke-test --data .local/smoke-02-source`: riuscito. Verificato che il logo originale, quello in repository e quello nel frontend compilato siano identici byte per byte. Collegamenti locali e blocchi Markdown della documentazione verificati.

## Correzioni del packaging Windows

Individuata e rimossa dalla ricerca delle dipendenze una DLL ICU di Poppler introdotta dal PATH degli strumenti. La build usa ora un PATH isolato per il solo sottoprocesso. Lo smoke test è stato esteso: importa Qt WebEngine, controlla il logo, avvia il backend e verifica `/health`. Logging desktop indipendente dalla console e diagnostica locale in `server.log`; avvio del backend fallito segnalato esplicitamente. Il test automatico senza stdout/stderr passa.

## Esito finale del bundle Windows

Build pulita riuscita con PATH isolato. Eseguito `Fuorigiri.exe --smoke-test` sul bundle finale: import, logo e backend HTTP verificati, marker in `.local/smoke-02-final/smoke-ok.txt`. Avviata anche la finestra sul desktop Windows: interfaccia caricata e footer con logo/attribuzione verificati visivamente e tramite accessibilità. Non equivale ancora al collaudo su un PC pulito.


## 20 ottobre 2026 — UI comune 0.2.2

Riallineamento alla UI corrente di Fuorigiri e dipendenza condivisa da common. Verificati 8 test della libreria, 5 test frontend Ammiraglia e 19 frontend Fuorigiri; build TypeScript/Vite dei due prodotti e del catalogo, controlli standalone dei tarball e allineamento versione/impronta sorgenti comune. Browser su archivi QA nuovi e sintetici: shell/onboarding di entrambe, società/dashboard/liste e scarto protetto Ammiraglia, finestra licenza Fuorigiri. Catalogo a larghezza ridotta: focus iniziale, Esc con modifiche, continua a modificare, blocco della chiusura durante salvataggio. Resta il warning sul grande bundle Plotly. Nessun nuovo installer, prova Qt su PC pulito, collaudo completo di tutte le pagine o suite backend completa; backend invariato. Artefatti da checkout locale modificato (`source_dirty=true`).

## 25 ottobre 2026 — GRUPPI-02

- `npm --prefix frontend run test:signals`: 30 test superati, inclusi 5 casi stagioni (compatibilita radice, intervalli futuri/scaduti/confini, esclusione figli e record eliminati, aggregazione odierna, default e gruppi senza stagione).
- `.venv/Scripts/python.exe -m pytest -q tests/test_memberships.py`: 5 superati; warning preesistente Starlette/httpx. API non modificata.
- `npm --prefix frontend run build`: TypeScript e build Vite riusciti; avviso dimensione chunk Plotly. `scripts/verify_suite_ui.py`: UI comune 0.2.8 integra. `git diff --check`: riuscito.
- Browser con app completa compilata, backend reale e archivio QA nuovo interamente sintetico: categorie Allievi/Esordienti con 2026 sul padre e 2027 figlio; schede sorelle. Assegnazione di un secondo atleta al 2027 salvata con date 2027-01-01 / 2027-12-31, conteggio aggiornato e due atleti visibili nel filtro 2027 prima dell'inizio della stagione. Esclusione della selezione gia assegnata preservata. Creata stagione 2028 sotto Allievi; modulo categoria principale privo di stagione incorporata. Screenshot in screenshots/README.md.
- L'utente riferisce collaudi personali su creazione societa/protocolli, quattro import bulk e gruppi: non equivale a nuova esecuzione automatica di quei flussi. Nessun dato reale modificato, nessuna nuova distribuzione EXE/APK e nessun collaudo del bridge Android o telefono.

## 25 ottobre 2026 — candidato installabile Windows con GRUPPI-02

Consegna locale `dist/candidates/Fuorigiri-0.10.0-pilot-20261025-01`, generata dal commit `326af8220c5f202b6d0de74a45bd0788989d76e1` con working tree pulito. Versione prodotto 0.10.0, nessuna modifica a schemi o motori per il packaging. Precedenti consegne preservate.

- Build frontend, verify_versions, verify_suite_ui e verify_core riusciti. Bundle Windows nuovo tramite build.py --output-root; installer Inno Setup compilato (AppId e directory precedente conservati). Installer 196237791 byte, SHA-256 `e1fb5b47842faff8d40b55e703fc109d334c58f27ecd8645953e2c3752130ee3`.
- EXE compilato: --smoke-test con archivio QA nuovo, exit 0 e marker smoke-ok.txt; import, logo e backend HTTP verificati. Frontend incluso nel bundle identico byte per byte a frontend/dist. Nessuna installazione automatica sopra i dati dell'utente o nuova prova su PC pulito.
- Android: Gradle 8.13 offline con JDK Temurin 21, assembleRelease riuscito. APK integro, tutti gli asset frontend identici, Python 3.13 ARM64/x86_64 presenti; zipalign -c -P 16 riuscito. APK non firmato confermato da apksigner (Missing META-INF/MANIFEST.MF); nessuna chiave creata o firma debug sostitutiva. Richiede firma del titolare prima dell'installazione; nessuna nuova prova sul telefono.
- package_candidate.py: installer, portabile, APK non firmato, sorgenti, wheel native, manifest e checksum prodotti; checksum di tutti i file consegnati ricontrollati. Sorgenti congelati prima di questo aggiornamento del registro. Nessuna pubblicazione.
- Warning di build: chunk Plotly grande; plugin QML opzionale assetdownloader assente segnalato da PyInstaller; SDK XML e deprecazioni Gradle. Smoke del bundle riuscito; nessuna qualifica aggiuntiva dei plugin QML opzionali.

## 25 ottobre 2026 — GRUPPI-03 / IMPORT-04

- Suite Python completa: **235 superati, 1 saltato**, 2 warning (Starlette/httpx e fixture ZIP duplicata); log locale test-groups-import-full-20261025.log. Include 6 test gestione gruppi, 10 import appartenenze e permessi visualizzatore sui nuovi endpoint. Coperti preservazione di ID/appartenenze, ripristino, conflitti di revisione, gerarchie, eliminazione stagione legacy, atomicita, riconciliazione ID/nome/date, reimport, sovrapposizioni e annullamento protetto da dipendenze.
- Frontend: **31 test superati**, TypeScript/build Vite e verify_suite_ui riusciti. Avviso Plotly oltre soglia chunk; UI comune invariata 0.2.8, nessun vendor modificato.
- Browser, app completa compilata e backend reale su archivio QA nuovo e sintetico: eliminata/ripristinata stagione legacy 2026 senza toccare 2027 e atleti; modifica nome stagione salvata; eliminazione categoria con figli attivi bloccata nella conferma. Modello/esempio accessibili dal quinto profilo import. Caricato CSV esempio: sovrapposizione con anno_categoria diverso rilevata e conferma disabilitata. Caricato lotto valido di 3 appartenenze, anteprima con 3 gruppi nuovi, salvataggio reale e conteggi 2024/2025/2027 verificati nella gerarchia.
- Download CSV verificati con TestClient (contenuto/BOM/intestazioni), copie canoniche in examples/import-appartenenze. Screenshot reali e provenienza in screenshots/README.md. Nessun dato reale, provider o telefono coinvolto; il nuovo stato binario e documentato nella consegna successiva, non attribuito al candidato 01 gia prodotto.

## 25 ottobre 2026 — consegna GRUPPI-03 / IMPORT-04, candidato 02

Nuovo candidato locale `dist/candidates/Fuorigiri-0.10.0-pilot-20261025-02`, versione prodotto 0.10.0, commit di base 326af8220c5f202b6d0de74a45bd0788989d76e1 con modifiche locali congelate nell'archivio sorgenti (`working_tree_dirty=true`). Il candidato 01 e le consegne precedenti sono preservati.

- Bundle EXE ricompilato in output nuovo; frontend finale ricompilato e riallineato nella sola directory di staging del bundle prima di Inno Setup, con confronto del set di file e dei byte. Modulo cycling_test.membership_import presente nel PYZ. Installer Inno riuscito; 196334194 byte, SHA-256 `0371fc81891430f067cc3efd939c761a41c1058847a371b685c2caea4e06406e`.
- EXE finale: --smoke-test con archivio QA nuovo, exit 0 e marker; import, logo, dipendenze e backend locale verificati. Nessuna installazione sopra i dati dell'utente e nessuna prova Windows pulito.
- Android assembleRelease offline con JDK 21 riuscito; APK ZIP integro, frontend finale identico e membership_import.pyc incluso. zipalign -c -P 16 riuscito e apksigner conferma assenza firma. Nessuna chiave generata, APK da firmare dal titolare; nessuna qualifica aggiuntiva su telefono.
- Consegna completa con installer, portabile, APK, sorgenti e wheel native; checksum di tutti i file ricontrollati. Sorgenti funzionali e CSV di esempio nel pacchetto confrontati con i file finali. Nessuna pubblicazione. Registro e screenshot finali aggiornati successivamente al congelamento della consegna; i binari comprendono tutte le modifiche funzionali.
- Ultimo controllo browser su archivio QA sintetico nuovo: download reale del CSV di esempio riuscito; caricamento del file completo da 4 righe, anteprima 4 appartenenze e 6 gruppi/stagioni nuovi senza errori. Screenshot import-csv-appartenenze.png aggiornato ai testi finali. Il salvataggio reale del lotto da 3 righe resta la prova precedente, distinta dalla cattura finale.


## UI-ORDER-01 — 26 ottobre 2026

- Frontend: 36 test passati (`.local/test-ui-order-20261026.log`), TypeScript/Vite build completata (`.local/build-ui-order-20261026.log`); warning noto sulla dimensione del chunk Plotly. Verifica standalone common UI 0.2.8 passata. Nessun cambio backend, calcolo o protocollo di scambio: suite Python non rieseguita per questo riordino.
- Nuova regressione sul posizionamento del grafico: riepiloghi e soli riferimenti file non bastano; campioni con tempo/canale validi, zeri reali e prelievi lattato temporizzati sono rappresentabili, coerenti con il modello del grafico.
- Browser su frontend compilato/backend reale: aerobico con 2.571 campioni e Wingate con 166 campioni, grafico prima dei KPI; test manuale senza FIT con riepilogo in alto, cinque KPI e MAP una sola volta. Altri risultati anaerobici apre/chiude la tabella complementare senza ripetere i quattro KPI. Verificato ordine zone/MAP/test/antropometria/maturazione nel profilo, elenco test prima della guida, storico principale prima della ripetibilità e report conservati fra generazione e import CSV.
- Controllo visivo desktop 1280 × 900 e KPI su viewport stretto 412 × 915; catture reali in docs/screenshots, dati interamente sintetici. Nessuna prova su telefono fisico, nessuna compilazione di nuovi installer o APK in questo intervento. I candidati 20261026-01 precedenti restano invariati.


## Preparazione pacchetti UI-ORDER-01 — 27 ottobre 2026

- Ripetuti 36 test frontend, tutti passati; suite Python completa: 256 passati, 1 saltato e 2 warning in 84,59 s. Integrità/versioni prodotto 0.10.0, UI comune 0.2.8 e core 0.1.2 verificate.
- APK debug `pixel9-test-20261027-01` compilato offline: firma v2 valida, certificato SHA256 identico ai test precedenti, zipalign con pagine 16 KB valido, ZIP integro, ARM64 e tutti i 19 file frontend identici alla build corrente. Include UI-ORDER-01 e tutte le correzioni precedenti; nessun dato reale usato. Collaudo su Pixel fisico e provider reale rimangono distinti.

- Windows: bundle PyInstaller isolato `candidate-windows-20261027-01` completato, tutti i 19 file frontend identici alla build corrente; eseguibile finale --smoke-test su archivio QA nuovo con exit 0 e marker import/logo/backend. Installer Inno Setup costruito dal medesimo bundle; nessuna installazione sui dati dell’utente e nessuna prova su Windows pulito.
- Consegne in nuove cartelle con sorgenti GPL del working tree, guide, manifest e SHA256; pacchetti precedenti invariati. Gli artefatti 20261027-01 includono il riordino, quelli 20261026-01 no.


## KPI soglia relativa — 27 ottobre 2026

Ripristinato Soglia relativa in W/kg nel riepilogo comune a dettaglio aerobico e anteprima, accanto alla soglia in watt. TypeScript/Vite build riuscita; 36 test frontend passati. Browser su backend reale e dati sintetici: 141 W, soglia relativa salvata 2,66 W/kg, peso associato al test. Schermate desktop e strette rinnovate, senza modifiche ai calcoli, ai dati reali o al posizionamento del grafico. Nessun nuovo installer/APK per questa correzione; i pacchetti 20261027-01 restano invariati.


## Pacchetti con soglia relativa — 27 ottobre 2026, build 02

- Aggiornati installer Windows `pilot-20261027-02` e APK debug `pixel9-test-20261027-02`: includono Soglia relativa in W/kg nel dettaglio e nell’anteprima. Versione prodotto 0.10.0, pacchetti precedenti conservati.
- Windows: nuovo bundle autonomo ottenuto dal runtime del candidato 01, dopo confronto byte per byte di 53 sorgenti/dipendenze Python con lo snapshot consegnato; solo frontend e documentazione aggiornati. Nessuna dipendenza esterna dal vecchio bundle. Tutti i 19 asset frontend correnti inclusi; eseguibile --smoke-test con archivio QA nuovo, exit 0 e marker import/logo/backend. Installer Inno Setup compilato dal nuovo bundle.
- Android assembleDebug offline completato; 19 asset frontend identici, ZIP integro e runtime ARM64 incluso, firma v2 valida e certificato debug identico al precedente, allineamento pagine 16 KB valido. Nessuna chiave nuova, nessuna installazione o prova sul Pixel fisico.
- Restano valide le verifiche funzionali del KPI nel browser e i 36 test frontend; backend/runtime invariati rispetto alla suite Python completa di 256 test superati del candidato 01. Consegne con sorgenti GPL, guide, manifest e SHA256 verificati.

## UI-SUITE-001 — organizzazione contestuale, 1 novembre 2026

Audit delle funzioni omologhe con Ammiraglia/A Ruota; aggiunti accessi CSV in Atleti/Gruppi/Test/Antropometria, con lo stesso ImportPanel e tracciati pertinenti. Archivio conserva tutti e cinque i tracciati in una sezione espandibile. Modello/file prima delle istruzioni estese; nessun glossario dei protocolli nei flussi CSV anagrafici. Nessuna modifica backend, scientifica, ai formati o ai permessi.

- `npm.cmd --prefix frontend run build` finale riuscita; avviso Vite sui chunk oltre 500 kB (Plotly), nessuna nuova ottimizzazione o qualifica prestazionale dichiarata. La prima esecuzione sandbox non poteva scrivere copie legali/cache TypeScript/Vite (`EPERM`); build ordinaria completata con l'esecuzione autorizzata. Licenze conservate dal normale script, nessuna modifica al build script.
- `npm.cmd --prefix frontend run test:signals`: **37 test superati** sulla versione finale.
- Browser sulla build finale, corpus nuovo esclusivamente sintetico `.local/ui-coherence-20261101-01`: anagrafiche dal contesto Atleti, appartenenze da Gruppi, due soli tracciati da Test, sole rilevazioni da Antropometria. Punto completo in Archivio con cinque opzioni. CSV sintetico arrivato all'anteprima con una riga pronta e nessun errore, poi scartato senza commit; protezione delle modifiche verificata. Finestra compatta 390×844 senza fuoriuscite (larghezza/contenuto 390 px). Console acquisita senza errori/avvisi. [Catture](screenshots/README.md), [guida](IMPORT_CSV.md).

Non rieseguite suite backend per il solo riallineamento UI. Nessun provider reale, Qt/Android, nuovo installer/APK o rilascio qualificato. I test scientifici e gli archivi reali restano fuori da questo collaudo. Verifiche documentali/UI comune riportate nella chiusura sotto.

Chiusura UI-SUITE-001: `verify_suite_ui.py` superato (UI comune 0.2.8); controllo UTF-8 e link degli 8 documenti interessati superato (172 link locali), `git diff --check` senza errori. Servizio/browser QA chiusi; nessun commit del CSV di anteprima.

## Preparazione installer UI-SUITE-001 — 1 novembre 2026

Richiesta esplicita di nuova consegna Windows, ID `pilot-20261101-01`, versione 0.10.0 invariata. Previsti snapshot del working tree, build isolata in `.local/candidate-windows-20261101-01`, smoke del binario su radice QA nuova e installer Inno in `dist/candidates/Fuorigiri-0.10.0-pilot-20261101-01`. Packaging solo Windows, senza riutilizzare un APK precedente per dichiarare una nuova consegna Android. Risultati e digest effettivi da registrare dopo la compilazione.

### Esito installer Windows UI-SUITE-001 — 1 novembre 2026

- Destinazione nuova `dist/candidates/Fuorigiri-0.10.0-pilot-20261101-01`, versione prodotto invariata. Frontend ricompilato; snapshot di 328 sorgenti del working tree creato e verificato prima della build, senza segreti/dati QA. Controllo dopo compilazione di sorgenti invariati e 19 asset frontend identici nel bundle.
- `scripts/build.py --output-root .local/candidate-windows-20261101-01` completato; core/UI/versioni verificati. Compilazione isolata con PyInstaller 6.22.3, nessun bundle precedente sostituito. Avviso QML sul plugin opzionale assetdownloader mancante, non bloccante per lo smoke effettuato; nessuna qualifica delle funzioni QML non usate dichiarata.
- EXE congelato, `--smoke-test --data .local/smoke-windows-20261101-01`: **passato in 5,504 s**, PATH ristretto alle directory Windows e variabili Python/Qt di sviluppo rimosse. Marker import/logo/backend HTTP coerente con 0.10.0; hash dell'eseguibile in SMOKE/BUNDLE_MANIFEST. Non è una prova della finestra Qt o di tutti i flussi del congelato; le verifiche browser dei sorgenti restano distinte.
- Installer Inno Setup 6.7.3 compilato da ISS/licenza/icona estratti dallo snapshot, AppId/destinazione preservati. Setup `Fuorigiri-0.10.0-windows-x64-setup.exe`, **196823276 byte**, SHA-256 **0169b82c3d3431c97131d7c6ff70bb2acf6a3497712220ea404f970c162d9219**. Installer non firmato Authenticode, nessuna installazione operativa.
- SOURCE_MANIFEST, BUNDLE_MANIFEST, candidate.json, SMOKE, sorgenti ZIP e **12 checksum** verificati nuovamente dopo il confezionamento. Controllati inventario e tutti i 328 sorgenti nello ZIP. Preparazione Windows-only tramite supporto locale `.local/build_windows_suite_20261101.py`, senza usare un vecchio APK per attestare una nuova build Android. Predecessori conservati.

Documentazione live aggiornata dopo il congelamento: la copia nella consegna fotografa la preparazione e i manifest attestano gli esiti effettivi. Nessuna modifica agli artefatti congelati o riscrittura dei loro checksum. Restano aperti installazione/upgrade/disinstallazione su copia QA/PC pulito, provider reali e accettazione staff. Nessun APK nuovo o pubblicazione.
