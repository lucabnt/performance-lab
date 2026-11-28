# Corpus FIT reali (FIT-COMPAT-01)

Cartella per i file FIT reali usati come test di regressione degli esportatori (GoldenCheetah, Zwift, MyWhoosh, Garmin, Wahoo, Rouvy e altri). **Vuota finché non arrivano file autorizzati.**

Regole:

- Solo file con autorizzazione esplicita alla conservazione nella repository, **anonimizzati**: senza posizione GPS, numeri di serie, nomi o identificativi personali. I dati sintetici restano in `tests/synthetic.py`.
- Una sottocartella per esportatore (`goldencheetah/`, `zwift/`, `mywhoosh/`, …). Accanto a ogni `nome.fit` un `nome.json` con il risultato atteso, ricavato in modo indipendente (per esempio dal software d'origine):

```json
{
  "exporter": "GoldenCheetah 3.7",
  "session_index": 0,
  "samples": 1734,
  "duration_s": 1733,
  "max_power_w": 412,
  "max_hr_bpm": 191,
  "warnings_contain": ["Fine sessione assente"],
  "error_contains": null
}
```

- Se il file deve essere rifiutato, `error_contains` riporta una parte del messaggio atteso e gli altri campi restano `null`.
- `tests/test_fit_corpus.py` legge tutte le coppie e confronta i valori; senza file il test viene saltato. Un controllo rilassato del decodificatore va introdotto solo con il file che lo richiede, un avviso visibile e la motivazione nel registro.
