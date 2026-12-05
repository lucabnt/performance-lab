# Guida per chi sviluppa

Come preparare l'ambiente, avviare Fuorigiri dai sorgenti, creare dati di prova e lanciare le verifiche. Per usare l'app installata vedi [Usare Fuorigiri](USARE_FUORIGIRI.md); per le prove manuali dell'interfaccia vedi [Collaudo dell'interfaccia](COLLAUDO_GUI.md).

Tutti i comandi partono dalla radice della repository, in PowerShell. Su Linux sostituisci `.venv/Scripts/python.exe` con `.venv/bin/python`.

## Prerequisiti

- **Python 3.12 o successivo.**
- **Node.js 22.18 o successivo** (oppure 24). Le versioni 22 più vecchie compilano l'interfaccia, ma non eseguono i test del frontend.
- **Git.**

Le librerie comuni della suite (`cycling-suite-core` e `@cycling-suite/ui`) sono già incluse in `vendor/` e `frontend/vendor/`: non serve clonare altre repository.

## Preparare l'ambiente

```powershell
python -m venv .venv
.venv/Scripts/python.exe -m pip install --no-deps --no-index -r requirements-common.txt
.venv/Scripts/python.exe -m pip install -e ".[desktop,dev]"
npm --prefix frontend ci
npm --prefix frontend run build
```

- `desktop` aggiunge la finestra Qt; per usare solo il browser basta il backend.
- `dev` aggiunge test, linter e PyInstaller.
- `npm run build` genera l'interfaccia in `frontend/dist/`. Va ripetuto dopo ogni modifica al frontend; l'avviso di Vite sulle dimensioni di Plotly non è un errore.

Per un ambiente identico a quello di build su Windows, invece del secondo comando pip usa `pip install --require-hashes -r requirements-lock-windows.hashes`.

Su Fedora la stessa sequenza (con `python3` e `.venv/bin/python`) non è stata collaudata di recente.

## Avviare l'app

Tre modi, tutti sullo stesso archivio indicato con `--data`:

```powershell
# Finestra desktop
.venv/Scripts/python.exe desktop_entry.py --data .local/demo-nuova
# Stessa app nel browser di sistema
.venv/Scripts/python.exe desktop_entry.py --data .local/demo-nuova --browser
# Solo server, senza aprire finestre (porta predefinita 8766)
.venv/Scripts/python.exe scripts/serve.py --data .local/demo-nuova --port 8766
```

- Il server ascolta solo su `127.0.0.1` e stampa un indirizzo con `#token=…`. Il token cambia a ogni avvio: apri l'indirizzo completo.
- `Ctrl+C` arresta il server.
- **Senza `--data`, la finestra desktop apre l'archivio personale** (`%LOCALAPPDATA%\Fuorigiri`): per le prove indica sempre una cartella dedicata.
- Il server non crea dati: per avere contenuti usa i [dati di prova](#dati-di-prova).

### Interfaccia con ricarica automatica

Con il server già avviato sulla porta 8766, in un secondo terminale:

```powershell
npm --prefix frontend run dev
```

Apri l'indirizzo **Vite sviluppo** stampato dal server (con il token). Vite usa `127.0.0.1:5173` e inoltra le chiamate `/api` al backend. Se il backend è su un'altra porta, prima di avviare Vite imposta:

```powershell
$env:FUORIGIRI_API_URL = 'http://127.0.0.1:8767'
```

## Dati di prova

Tutti i dati generati sono inventati. Gli script rifiutano cartelle già popolate, così non si sovrascrive niente per errore.

| Comando | Contenuto |
|---|---|
| `scripts/demo_suite.py --data <cartella>` | **Corpus completo, consigliato.** Due società, decine di atleti e test 2024–2026, crescita e maturazione, file FIT/CSV da importare, repliche admin e visualizzatore, backup. Richiede alcuni minuti. |
| `scripts/demo_suite.py --small --data <cartella>` | Stessi scenari con meno atleti; usato dai test automatici. |
| `scripts/demo_suite.py --data <cartella> --export <file.zip>` | Come sopra, più uno ZIP portabile con backup e file di prova (senza le identità private delle repliche). |
| `scripts/demo.py --data <cartella>` | Demo minima storica: quattro atleti e quattro test. |

Composizione e casi coperti: [Dati sintetici](DATI_SINTETICI.md). File d'esempio fissi in `examples/` (FIT simulati, CSV, protocolli ERG).

### Rigenerare una demo esistente

Chiudi prima l'app, i server e le schede del browser che usano quella cartella, poi aggiungi `--reset`:

```powershell
.venv/Scripts/python.exe scripts/demo_suite.py --data .local/ui-test --reset
```

- **Cosa fa:** `--reset` non cancella niente. Sposta la vecchia cartella in `.local/demo-backups/<nome>-<data UTC>-<id>` e ricrea i dati.
- **Dove funziona:** accetta solo cartelle direttamente dentro `.local/` di questa repository e rifiuta archivi aperti.
- **Tornare indietro:** rimetti la copia conservata nel suo percorso originale. Contiene percorsi assoluti, quindi non funziona spostata altrove.
- **Dopo la rigenerazione:** apri il nuovo indirizzo in una scheda nuova, perché società e identità sono ricreate.

### Più istanze: ruoli e conflitti

Il corpus completo contiene due repliche già collegate alla prima società. Avvia ogni istanza in un terminale diverso, con una porta diversa:

```powershell
.venv/Scripts/python.exe scripts/serve.py --data .local/ui-test --port 8766
.venv/Scripts/python.exe scripts/serve.py --data .local/ui-test/repliche/admin --port 8767
.venv/Scripts/python.exe scripts/serve.py --data .local/ui-test/repliche/viewer --port 8768
```

Sono, nell'ordine, il fondatore, un admin dati e un visualizzatore. Per il conflitto previsto dal corpus:

1. sincronizza prima l'admin, poi il fondatore;
2. risolvi il conflitto;
3. sincronizza di nuovo tutti, visualizzatore compreso.

Non copiare database fra istanze. Inviti e recuperi dimostrativi usano la password pubblica `SoloDemo-NonUsareInProduzione-2026`: valida solo per questi dati.

## Verifiche automatiche

Un solo comando esegue tutto e alla fine riassume l'esito:

```powershell
.venv/Scripts/python.exe scripts/verify.py
```

`--list` elenca i passi, `--skip <passo>` ne salta alcuni. I passi sono:

- coerenza delle versioni;
- librerie comuni incorporate;
- hash del lockfile;
- linter `ruff`;
- formato Python e frontend;
- build del frontend con controllo dei tipi;
- `pytest`;
- test dei modelli frontend;
- `git diff --check`.

Lo stesso script gira su GitHub (workflow `verify.yml`) a ogni push su `main` e a ogni pull request.

Comandi singoli utili:

```powershell
.venv/Scripts/python.exe -m pytest -q                        # test Python (compila prima il frontend)
.venv/Scripts/python.exe -m pytest tests/test_lactate_levels.py -q   # un solo file
npm --prefix frontend run test:signals                       # modelli frontend
.venv/Scripts/python.exe -m ruff format .                    # formatta Python
npm --prefix frontend run format                             # formatta frontend
.venv/Scripts/python.exe desktop_entry.py --smoke-test --data .local/qa-smoke-nuova   # avvio senza finestre
```

Dopo una modifica a `requirements-lock-windows.txt` rigenera gli hash con `.venv/Scripts/python.exe scripts/lock_hashes.py --write` (serve la rete).

I test automatici non sostituiscono la prova dell'interfaccia: per le modifiche visibili segui il [collaudo manuale](COLLAUDO_GUI.md). Per i PDF apri il documento generato, non basta che il file esista.

## Pacchetto Windows

Il pacchetto richiede un bootloader PyInstaller compilato localmente e registrato in `packaging/windows/bootloader/PROVENIENZA.json`. Serve contro i falsi positivi di Defender, vedi [diagnosi](WINDOWS_DEFENDER.md). Se manca, preparalo una volta:

```powershell
.venv/Scripts/python.exe scripts/build_pyinstaller_bootloader.py --output .local/bootloader-nuovo --install --record
```

Poi, con il frontend compilato:

```powershell
.venv/Scripts/python.exe scripts/build.py --output-root .local/build-nuova
.local/build-nuova/bundle/Fuorigiri/Fuorigiri.exe --smoke-test --data .local/smoke-nuovo
```

- **Destinazione:** senza `--output-root` il bundle va in `dist/Fuorigiri/`. Con `--output-root` serve una cartella nuova.
- **Smoke test:** crea `smoke-ok.txt` nella cartella dati se import, logo e backend funzionano.
- **Cosa distribuire:** l'intera cartella del bundle, non il solo `.exe`.
- **Installer:** si compila con Inno Setup da `packaging/windows/Fuorigiri.iss`.

Candidati, firma e pubblicazione: [Distribuzione](DISTRIBUZIONE.md) e [Collaudo del candidato pilot](COLLAUDO_PILOT.md).

## Android

`python scripts/build_android.py --check` elenca i requisiti mancanti senza scaricare nulla. Architettura, build e prove su emulatore: [Android](ANDROID.md). Firma dell'APK: [Firma Android](FIRMA_ANDROID.md).

## Strumenti di misura

```powershell
# Dimensione di un archivio e stima del traffico di sincronizzazione, in sola lettura
.venv/Scripts/python.exe scripts/measure_archive_size.py --data "<cartella di una società>" --out output/misura.json
# Backup e ripristino oltre 100 MB su dati sintetici (circa 1 GB libero, cartella nuova)
.venv/Scripts/python.exe scripts/verify_storage_v2.py --data .local/qa-streaming-nuovo --large
```

Il primo vuole la cartella di **una** società (`<radice>/workspaces/<id>`), non la radice con più società. Spiegazione dei risultati in [Dimensioni e scalabilità](SYNC_DIMENSIONI_E_SCALABILITA.md).

## Problemi comuni

| Messaggio o sintomo | Causa e rimedio |
|---|---|
| «Interfaccia non compilata» | Manca `frontend/dist`: esegui `npm --prefix frontend run build`. |
| «Sessione non autorizzata» | Token di un avvio precedente: usa l'indirizzo appena stampato. |
| «Archivio non vuoto» o destinazione rifiutata | Gli script di prova non riusano cartelle piene: scegli una cartella nuova o usa `--reset`. |
| «Fuorigiri già aperto» o secondo avvio rifiutato | Un'altra istanza usa la stessa cartella dati: chiudila o cambia `--data`. |
| Porta già in uso | Un altro server usa la porta: scegline un'altra con `--port`. |
| `test:signals` fallisce con errore di sintassi | Node è precedente alla 22.18. |
| `pytest` fallisce nello smoke test desktop su un clone nuovo | Compila prima il frontend (`verify.py` lo fa da solo). |
| `build.py` rifiuta il bootloader | Manca il bootloader locale registrato: vedi [Pacchetto Windows](#pacchetto-windows). |
| Le modifiche ai sorgenti non compaiono nell'app installata | Un `.exe` o un APK già compilato non cambia: ricompila il pacchetto. |

Le procedure delle versioni 0.3–0.7 sono conservate in [archivio](archivio/GUIDA_TEST_VERSIONI_0.3-0.7.md).
