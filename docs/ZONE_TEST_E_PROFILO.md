# Zone FC e watt nei test e nel profilo

## Come cambiare schemi e riferimenti — 27 novembre 2026 (ZONE-04, SOGLIA-STIMA-01, FC-OSS-01)

Una zona è una fascia percentuale di un **valore di riferimento**: per esempio Z4 = 94–102 % della FTHR. Lo **schema** stabilisce le fasce e quale riferimento usano; il **valore** viene dall'atleta. Ci sono tre livelli:

1. **Schema della società** — *Archivio e scambio → Impostazioni società → Schemi delle zone di allenamento*. Mostra gli schemi in vigore, lo storico delle scelte e gli schemi disponibili. **Cambia schema predefinito** sceglie lo schema FC e quello potenza e **a quali test** si applicano: «Test con data dal …» (i test precedenti restano come sono) oppure «Anche i test passati (senza tracciato)». Ogni scelta si aggiunge allo storico; per una data vale l'ultima scelta che la copre. **Nuovo schema** (in «Schemi disponibili») crea uno schema della società con nome, canale, riferimento e limiti superiori. Admin dati.
2. **Riferimenti dell'atleta** — profilo → *Riferimenti per le zone*. Valori datati fuori dai test, con metodo, stato (misurato/provvisorio), contesto e fonte: FTHR (anche del test di 30 minuti), FC massima osservata (gara, allenamento, test), FC e potenza alla prima e seconda soglia (lattato o ventilatorie, P1/P2), potenza critica su strada, potenza di soglia (anche corretta dalla verifica sul campo; da CSV è ammesso anche il tipo FTP). Eliminazione recuperabile. Le stime provvisorie della guida si calcolano solo su richiesta, con gli input conservati:
   - **Stima la soglia da un test:** coefficiente × (Pint − 10 W), arrotondato ai 5 W inferiori; senza Pint, coefficiente × Pstep. Il coefficiente si sceglie (0,80 / 0,775 / 0,75); la categoria per età è solo suggerita. Esempio della guida: Pstep 240 W, Pint 253 W, 0,80 → 190 W.
   - **FTHR provvisoria dalla FC massima:** 0,90 / 0,91 / 0,92 × FC massima di riferimento.
   - **FC massima da un file FIT:** il file serve solo a leggere la FC più alta **mantenuta per almeno 5 s** (picchi isolati, pause e interruzioni oltre 5 s esclusi); restano impronta del file e valori, non il file.
3. **Scelta del profilo** — *Zone di allenamento del profilo → Scegli zone*:
   - **Schema della società con gli ultimi riferimenti** (automatica): schema in vigore oggi × valore più recente per data di ciascun riferimento, dai test o dai riferimenti dell'atleta (a parità di data prevale il riferimento esplicito). La **FC massima di riferimento** è invece la più alta osservata con segnale attendibile, dai test (escluso il segnale interrotto) e dalle osservazioni. Il profilo indica origine, data e stato provvisorio.
   - **Zone adottate da un test** e **Zone personalizzate**: invariate.

**Potenza di soglia.** FTP e Watt Soglia sono la stessa grandezza stimata con metodi diversi: uno schema watt basato sulla soglia usa il valore disponibile nel test e, nelle zone automatiche del profilo, il più recente con qualsiasi metodo. Il metodo resta indicato; MAP, potenza critica, P1 e P2 non la sostituiscono.

**Schemi predefiniti.** `PCRS-SOGLIA-5Z` v1 (specifica 0.5) resta per i test fino al 24 novembre 2026; dal 25 novembre 2026 vale **v2**, allineata alla guida all'allenamento 2.4.0 §7.3: FC su FTHR Z1 < 81 %, Z2 < 90 %, Z3 < 94 %, Z4 ≤ 102 %, Z5 oltre; potenza su soglia Z1 ≤ 55 %, Z2 ≤ 75 %, Z3 ≤ 90 %, Z4 ≤ 105 %, Z5 ≤ 120 %, Sprint oltre. È disponibile anche `PCRS-FCMAX-5Z` v2, le stesse fasce FC riportate sulla FC massima tramite FTHR provvisoria = 0,91 × FC massima (73,7 / 81,9 / 85,5 / 92,8 %), da usare quando manca una FTHR. Altri riferimenti ammessi negli schemi: FC massima del test, FC alla prima/seconda soglia, P1, P2, CP, MAP. Riferimenti diversi non sono mai intercambiabili; FTP e Watt Soglia sono invece la stessa potenza di soglia (vedi sopra).

**Cosa non cambia.** Le zone salvate nei test non vengono riscritte. Uno schema applicato al passato cambia la **lettura** dei test senza tracciato (storici e manuali), con l'indicazione delle zone salvate; i test con tracciato conservano zone e tempi calcolati nella loro analisi. Senza scelta della società, lo schema v2 predefinito riempie solo le zone mancanti dei test dal 25 novembre 2026. I nuovi test incrementali propongono lo schema della società per la data del test. I report di un test si rigenerano quando cambia lo schema in vigore per quella data.

**Compatibilità.** Scelte della società e riferimenti stanno in campi facoltativi dei record società e atleta: viaggiano nei pacchetti firmati e nei backup, e i client 0.10 li conservano quando modificano quei record, ma non li mostrano né li usano.

25 ottobre 2026 — ZONE-02. Gli intervalli delle zone non richiedono un file FIT: servono lo schema percentuale e un valore di riferimento valido. Il FIT/CSV temporale serve invece per calcolare il tempo trascorso in ciascuna zona. In assenza di campioni i secondi rimangono non disponibili, senza inventare una distribuzione dalla durata o dalle medie.

## Test aerobici, compresi gli import storici

Il dettaglio aerobico mostra gli intervalli FC e watt. Gli schemi e i risultati delle zone già salvati nel test hanno precedenza e non vengono ricalcolati. Se le zone mancano, vengono ricavati in lettura dai riferimenti salvati; per un canale senza schema si usa il preset PCRS-SOGLIA-5Z nella versione mostrata. La schermata distingue questi intervalli derivati dai risultati archiviati. I nuovi import CSV conservano anche lo snapshot delle zone nel nuovo test.

Il preset FC usa FTHR; quello watt usa la potenza di soglia. Se il riferimento richiesto manca, il canale resta visibile con una spiegazione. La MAP non diventa automaticamente potenza di soglia e FC massima non diventa automaticamente FTHR. Non vengono introdotti coefficienti universali o reinterpretati i dati storici.

Anche il report individuale PDF/Markdown usa questa lettura compatibile: renderer `0.10-training-zones-1`, nuovo cache key e report precedenti conservati. Nessuna modifica ai risultati scientifici o alle revisioni originali per riempire le zone mancanti.

## Scelta sul profilo

Apri il profilo e usa **Zone di allenamento del profilo → Scegli zone**.

Dal 26 ottobre l'editor si apre in una finestra immediatamente visibile. Per cambiare le percentuali scegli **Zone personalizzate** e modifica **Limite superiore %** nelle tabelle FC/potenza, poi i valori di riferimento in bpm/W. Gli intervalli adottati mostrano anche la colonna **% del riferimento**. Il riepilogo del profilo resta compatto; apri **Intervalli e percentuali FC/potenza** per le tabelle complete. Il grafico **MAP storiche** segue subito il riepilogo delle zone e parte dalla MAP, indipendentemente dalla metrica usata negli altri storici.

- **Ultime zone disponibili**, scelta iniziale: per ciascun canale viene usato il test aerobico non eliminato più recente, in ordine di data, che dispone del riferimento. FC e watt possono provenire da due test diversi: data e revisione sono riportate accanto al canale. Una correzione del test o un nuovo test può aggiornare questa vista automatica.
- **Zone adottate da un test:** scegli il test dalla data/protocollo, esamina l'anteprima e salva. Il profilo conserva uno snapshot della revisione scelta, compresi riferimento, schema e intervalli. Correzioni o eliminazione successiva del test non sostituiscono automaticamente questa scelta; per aggiornare occorre adottare di nuovo una revisione oppure tornare alla modalità automatica.
- **Zone personalizzate:** definisci nome degli schemi, riferimento FC/watt, valore del riferimento e limiti superiori percentuali delle zone. Puoi aggiungere o rimuovere zone e scegliere inclusività dei confini; l'ultima zona resta aperta. Ogni salvataggio assegna una nuova versione custom, distinta da quella del preset iniziale. Il profilo mostra gli intervalli in bpm/W risultanti.

Le zone del profilo sono definizioni di allenamento: non riportano il tempo di permanenza di un test e non riscrivono i test passati. I canali senza riferimento rimangono non disponibili, anche quando l'altro canale è completo. Per le zone custom sono necessari entrambi i riferimenti scelti, positivi e validi.

## Versioni e condivisione

La scelta è nel record atleta `training_zone_selection`, con nuova revisione e data di salvataggio, mode e provenienza. Per adottare un test devono corrispondere atleta, società e revisione esaminata; il controllo base dell'atleta previene sovrascritture concorrenti. La modifica anagrafica conserva la scelta delle zone. Le revisioni precedenti restano nello storico.

La scelta viaggia nei normali pacchetti firmati e nei backup societari; non è una preferenza del solo browser. Admin dati può modificarla, il visualizzatore può leggerla. Aggiornare le app sui dispositivi coinvolti per poter usare e modificare questa nuova impostazione del profilo. Non cambia il formato dei pacchetti di sincronizzazione.
