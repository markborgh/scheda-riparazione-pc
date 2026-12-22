# Scheda di Riparazione PC — App offline

Pagina web **autonoma** per **report di riparazione PC**: checklist di operazioni tracciata, annotazioni cliente, **sensori CPU / GPU / RAM** e firma di consegna. **Nessun download da internet necessario**: tutto è contenuto in un singolo file HTML (`index.html`), perciò funziona ovunque, anche offline.


## App Android (APK)

Questa app è disponibile anche come app Android via **Capacitor** (vedi `ANDROID.md`).
La sorgente web resta il singolo file `index.html`: il progetto Android copia www/index.html
dagli stessi asset con `npm run sync`.

- Build locale: `npm install && npm run sync`, poi `npm run open:android` (Android Studio) oppure `npm run build:android` (APK debug in `android/app/build/outputs/apk/debug/`).
- Build CI: il workflow `.github/workflows/android-apk.yml` compila l'APK su GitHub Actions a ogni push.

## Avvio rapido

Doppio clic su `index.html` (apre nel browser di sistema) oppure dal terminale:

```bash
# Windows (PowerShell)
Invoke-Item scheda-riparazione-pc/index.html

# Linux / macOS
start scheda-riparazione-pc/index.html     # macOS
xdg-open scheda-riparazione-pc/index.html  # Linux
```

Nessun installatore, nessun server, nessun download. L'app funziona anche da un USB stick o da copia su un PC a cui non è connesso il web.

## Cosa fa l'app

- **Elenco report** con ricerca istantanea per cliente, modello, seriale o tag, con barra di avanzamento e stato (attesa → in lavorazione → consegnato).
- **Dati di presa in carico**: cliente/azienda, modello PC, seriale, tag/asset, sistema operativo, operatore, data presa in carico e data di consegna, stato.
- **Sensori & temperatura**: CPU a riposo e sotto sforzo, GPU a riposo e sotto sforzo, capacità / tipo / temperatura RAM e esito del **test RAM** (OK / Anomalia / Da sostituire). La soglia (85 °C) genera un avviso visivo quando si supera.
- **Checklist assistenza in 2 colonne** (7 sezioni, 29 voci standard + voci personalizzate). Barra di avanzamento a caratteri terminale `[███░░░░░░]`. Gli item **auto-attivati** (tag `(auto)`) vengono segnati da soli quando i dati di presa in carico diventano completi.
- **Auto-check**: il tecnico compila i campi dati e la prima parte della checklist (dati registrati, segnalazione cliente, data presa in carico) si segna da sola; il test RAM aggiorna la voce hw-7. Un'operazione segata a mano con il checkbox viene rispettata e rimane segnalata come override.
- **Annotazioni** per ogni voce, note generali, firma del cliente e data di consegna.
- **Print & PDF**: stampa a pagina A4 (Salva come PDF) dal browser, con tabella sensori dedicata.
- **Backup & ripristino** in JSON: esportazione singola o globale, importazione con aggiornamento per id.

## Come si usa

1. Clicca **+ Nuovo report**: la scheda viene creata e selezionata.
2. Compila i dati del cliente in alto. Le prime voci di accoglienza si spuntano **da sole** in base ai dati inseriti (PC + seriale + tag, segnalazione, data presa in carico).
3. Compila i **sensori** (CPU / GPU / RAM). La voce hw-7 "Test RAM completato" si spunta quando scegli il risultato del test.
4. Spunta le voci della checklist e annota le note dove serve — in ordine: Accoglienza → Hardware → Diagnostica → Dati/Pulizia → Software → Configurazione → Consegna.
5. Quando hai finito, imposta lo **Stato** su *Consegnato* (la data di consegna viene impostata automaticamente con la data corrente) e compila firma e note.
6. **Stampa** (PDF) quando vuoi il documento cartaceo/PDF.

## Auto-check — come funziona

All'apertura di un report, o a ogni modifica di campo dati, vengono rivalutate le condizioni:

| Item | Condizione di completamento automatico |
|---|---|
| acq-1 | Modello PC + Seriale + Tag compilati |
| acq-3 | Segnalazione cliente compilata |
| acq-4 | Data presa in carico compilata |
| hw-7 | Esito test RAM selezionato |

Un item auto-attivato mostra il tag `(auto)` accanto alla voce. Se il tecnico toglie manualmente lo spunta, l'item rimane segnalato come override e non viene più forzato in automatico.

## Tabelle sensori

| Campo | Formato |
|---|---|
| CPU — a riposo / sotto sforzo | Temperatura (°C) |
| GPU — a riposo / sotto sforzo | Temperatura (°C) |
| RAM — capacità | Es. `32 GB` |
| RAM — tipo | Tendina: `DDR3` / `DDR4` / `DDR5` / `DDR4 ECC` / `DDR5 ECC`. I valori vecchi restano leggibili come opzione extra |
| RAM — temperatura | Temperatura (°C) |
| RAM — test | OK / Anomalia rilevata / Da sostituire |

### Controllo batteria

Box dedicato con tabella `Controllo | Lettura`, visibile anche in stampa quando compilata:

- **Stato** — OK / Anomalia rilevata / Da sostituire
- **Carica residua** — es. `78 %`
- **Cicli totali** — es. `412`
- **Capacità residua** — es. `62 %`
- **Nota** — es. `batteria gonfia, sostituzione prevista`


Il file di stampa include le tabelle **Sensori & temperatura** e **Controllo batteria** (se compilate), con i valori compilati.

## Sidebar

- Cerca un report per cliente, modello, seriale o tag.
- Cambia report selezionando la scheda nell'elenco.
- Elimina un report con il pulsante **Elimina** nella scheda.

## Barra di stato

In basso, sempre visibile: `● SYS:OK · OFFLINE · REPORT: <nome> ▸ CHECKLIST: n / totale · STORAGE: localStorage · ...`.

## Stampa / PDF

Il layout di stampa è **A4 bianco e nero**, formale, pensato per il cartaceo o per il "Salva come PDF", ed è **sempre una sola pagina**: il contenuto è disposto in due colonne, con margine minimo di 5 mm, e il layout si ridimensiona automaticamente (scale) per rientrare nella pagina anche con note lunghe o checklist estese. Include: titolare, tabella dati, tabella sensori, checklist completa con note, firma del cliente e data di consegna. Le note e la firma non vengono perse.

## Backup e ripristino

- **Esporta** (in basso, nel report): `.json` con quel singolo report.
- **Esporta tutto** (in alto, nell'header): `.json` con tutti i report.
- **Importa** (in alto): ripristina uno o più report dai file `.json`, sovrascrivendo per id.

Il file di backup ha schema `scheda-riparazione-pc/1`. Il file può contenere un singolo report, oppure `{ reports: [...] }`, o un array di report.

## Struttura di un report

```json
{
  "id": "uuid",
  "createdAt": "2025-06-14T10:00:00.000Z",
  "updatedAt": "2025-06-14T12:30:00.000Z",
  "client": "Rossi Elettronica S.r.l.",
  "pcModel": "Dell Latitude 5520",
  "serial": "ABC12345",
  "assetTag": "WS-014",
  "os": "Windows 11 Pro",
  "assignedTo": "Mario Rossi",
  "status": "attesa | lavorazione | consegnato",
  "inputDate": "2025-06-14",
  "deliveryDate": "2025-06-14",
  "inputNotes": "Schermo nero",
  "sensors": {
    "cpuIdle": "42 °C", "cpuLoad": "71 °C",
    "gpuIdle": "41 °C", "gpuLoad": "79 °C",
    "ramSize": "32 GB", "ramType": "DDR4", "ramTemp": "44 °C",
    "ramTest": "ok"
  },
  "items": { "acq-1": { "done": true, "note": "", "auto": true } },
  "customItems": [{ "id": "custom-xxx", "label": "...", "sectionId": "acq" }],
  "notes": "...",
  "signature": "Mario Rossi"
}
```

## Shortcut

| Scorciatoia | Azione |
|---|---|
| `Ctrl + N` | Nuovo report |
| `Ctrl + S` | Salva (trigger del salvataggio automatico) |
| `Ctrl + P` | Stampa / PDF |
| `Esc` | Chiudi modal o form vuoto |

## Limiti e note

- I dati vivono nel **localStorage** del browser usato. In caso di pulizia della cache o cambio browser, esporta un backup `.json`.
- Tutto è offline: nessun cookie, nessun tracking, nessun dato che lascia il PC.
- La fonte è monospace (esemplare terminale), quindi il file funziona al 100% anche con i font del sistema. È consigliato Chrome/Edge/Firefox, ma qualsiasi browser moderno senza rete funziona.

## Estendere / personalizzare

Per aggiungere o rinominare voci della checklist, modifica il blocco `DEFAULT_SECTIONS` nel `<script>` di `index.html`. Gli `id` delle voci (es. `acq-1`) sono stabili: cambiare un `id` invalida i dati memorizzati per quel report; cambiare il `label` è sicuro.
