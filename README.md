# Fuorigiri Performance Lab

Applicazione per società di ciclismo che vogliono registrare, analizzare e confrontare nel tempo i test dei propri atleti. Funziona senza connessione a Internet: i dati restano sul computer o sul telefono, in un archivio separato per ogni società. Se serve, più collaboratori possono condividere lo stesso archivio.

Software libero ([GPL-3.0-or-later](LICENSE)) per Windows e Android, con interfaccia in italiano e inglese. **Sviluppato da Luca Bontempi per Progetto Ciclismo - Rodengo Saiano A.S.D.**

> **In English.** Fuorigiri Performance Lab is an open-source (GPL-3.0-or-later), offline-first application for cycling clubs to record, analyse, compare and archive athlete tests: incremental tests from FIT/CSV or manual entry, lactate, VO₂, sprint and Wingate, training zones, growth and maturation indicators, history and comparisons, and PDF/Markdown reports. Each club has its own local archive; data can optionally be shared between collaborators through signed, encrypted exchange via WebDAV or a shared folder. It runs on Windows and Android, with an Italian and English interface. The latest pre-release is **0.10.0-alpha.1** (see [Releases](https://github.com/lucabnt/performance-lab/releases)); the sources are at 0.11.0. The rest of the documentation is in Italian.

## Cosa fa

- **Atleti e squadra:** anagrafica, misure (peso, statura e altre), categorie, gruppi per stagione e storico individuale.
- **Test:** incrementali da file FIT/CSV o inseriti a mano, lattato, VO₂, sprint, Wingate 15 e 30 secondi, prove personalizzate. Ogni protocollo è versionato, quindi test fatti in modi diversi non vengono mescolati.
- **Zone di allenamento** di frequenza cardiaca e potenza, calcolate dai test o dai valori di riferimento dell'atleta.
- **Crescita e maturazione:** velocità di crescita e stime dello stadio di sviluppo per gli atleti giovani, con il metodo usato e i suoi limiti sempre indicati.
- **Storici e confronti:** medie, mediane e numerosità per società, gruppo, stagione o atleta, con i dati mancanti dichiarati.
- **Report** in PDF e Markdown, esportazioni e importazioni CSV.
- **Condivisione facoltativa** tra collaboratori con ruoli diversi (chi modifica e chi consulta), tramite un server WebDAV o una cartella condivisa. I dati viaggiano cifrati.

## Stato del progetto

Fuorigiri è in fase **alpha**: utilizzabile, ma ancora in collaudo.

- **Ultima pre-release:** `v0.10.0-alpha.1`. Download e note nella pagina [Releases](https://github.com/lucabnt/performance-lab/releases).
- **Sorgenti:** versione 0.11.0, non ancora pubblicata come pacchetto. Novità nel [changelog](CHANGELOG.md).
- **Ancora da collaudare:**
  - installazione su un PC Windows pulito con l'antivirus Defender attivo (alcune build precedenti sono state bloccate, vedi [diagnosi](docs/WINDOWS_DEFENDER.md));
  - Android su telefoni reali (oggi è provato su emulatore);
  - condivisione WebDAV tra due account reali;
  - validazione esterna dei metodi scientifici.
- **Condivisione:** WebDAV e cartella condivisa sono supportati. Google Drive, Dropbox e OneDrive diretti sono **sperimentali**.

Prima di aggiornare un archivio che contiene dati veri, fai un backup e verifica di saperlo ripristinare.

## Come iniziare

| Se vuoi… | Vai a |
|---|---|
| Installare e usare l'app (Windows 10 build 19045 o successiva / Windows 11 x64, Android 8 o successivo) | [Guida all'uso](docs/USARE_FUORIGIRI.md) |
| Avviarla dai sorgenti, provarla con dati finti o modificarla | [Guida per chi sviluppa](docs/TESTARE_IL_PROGETTO.md) · [Come contribuire](CONTRIBUTING.md) |
| Cercare un argomento preciso | [Indice della documentazione](docs/README.md) |

Avvio rapido dai sorgenti, con l'ambiente già installato come descritto nella [guida per chi sviluppa](docs/TESTARE_IL_PROGETTO.md):

```powershell
npm --prefix frontend run build
.venv/Scripts/python.exe scripts/demo_suite.py --data .local/demo-nuova
.venv/Scripts/python.exe scripts/serve.py --data .local/demo-nuova --port 8766
```

Il secondo comando crea un archivio dimostrativo con dati interamente inventati e può richiedere alcuni minuti. Il terzo stampa un indirizzo che contiene `#token=…`: aprilo così com'è nel browser.

## L'interfaccia in immagini

Schermate reali con dati inventati. Le altre viste, comprese quelle Android, sono nella [galleria](docs/screenshots/README.md).

[![Elenco atleti con ricerca, filtri e risultati recenti](docs/screenshots/ui-coherence-010/atleti.png)](docs/screenshots/ui-coherence-010/atleti.png)

| Protocolli | Test incrementale |
|---|---|
| [![Protocolli versionati, definizioni manuali e importazione ERG](docs/screenshots/protocolli.jpg)](docs/screenshots/protocolli.jpg) | [![Test incrementale con potenza, frequenza cardiaca, cadenza, VO₂ e prelievi di lattato sovrapposti](docs/screenshots/test-incrementale.jpg)](docs/screenshots/test-incrementale.jpg) |
| Creati a mano o da file ERG; ogni versione resta conservata. | Un unico grafico con più segnali, ciascuno con la sua scala. |
| **Sprint e Wingate** | **Storici e confronti** |
| [![Wingate 30 secondi con tracciato e risultati della prova](docs/screenshots/test-wingate.jpg)](docs/screenshots/test-wingate.jpg) | [![Evoluzione stagionale della MAP con mediana, media e numerosità](docs/screenshots/storici-confronti.jpg)](docs/screenshots/storici-confronti.jpg) |
| Durate e metodi diversi restano separati. | Serie scelte esplicitamente, con numerosità e dati mancanti. |
| **Crescita e maturazione** | **Zone della società** |
| [![Profilo atleta con velocità di crescita, PHV esplorativo e stime datate](docs/screenshots/crescita-maturazione.jpg)](docs/screenshots/crescita-maturazione.jpg) | [![Schemi delle zone di frequenza cardiaca e potenza della società con storico dei periodi](docs/screenshots/zone-schemi-societa.png)](docs/screenshots/zone-schemi-societa.png) |
| Ogni stima riporta metodo, data e limiti. | Schemi di zone per periodo, senza riscrivere i test passati. |

| Android: menu | Android: grafico |
|---|---|
| <a href="docs/screenshots/android-menu.png"><img src="docs/screenshots/android-menu.png" width="230" alt="Menu Android con società, sezioni, Info e lingua"/></a> | <a href="docs/screenshots/android-grafico.png"><img src="docs/screenshots/android-grafico.png" width="230" alt="Grafico Android con comandi di esplorazione sotto la figura"/></a> |

## Licenza e dati personali

Codice distribuito con licenza [GPL-3.0-or-later](LICENSE); le licenze delle dipendenze sono in [THIRD_PARTY.md](THIRD_PARTY.md). Logo e nome della società sono un marchio, distinto dalla licenza del codice, e non sono personalizzabili.

L'archivio contiene dati sanitari di atleti, spesso minorenni. Non pubblicare né allegare a segnalazioni archivi, backup, file FIT personali, inviti o credenziali. Per segnalare una vulnerabilità segui [SECURITY.md](SECURITY.md).
