# `tasks/` — Gestione Operativa a Checklist (§0.2)

Questa directory governa la pianificazione ed esecuzione deterministica delle feature di **Atelier Cinzia Bertolucci** secondo **AGENTS.md §0.2** e **§0.3**.

---

## Ciclo di Vita di un Task

1. **Creazione (`tasks/active/<NN>-<nome-task>.md`):**
   Prima di scrivere codice applicativo in `src/` o `functions/`, si crea (o aggiorna) il file checklist del task attivo con:
   - **Obiettivo** chiaro e verificabile.
   - **File coinvolti** (da creare o modificare).
   - **Fasi operative** con checkbox `- [ ]`.
   - **Sezione Test & Quality Gate obbligatori** (`yarn type-check`, `yarn lint`, test unitari/funzionali).
2. **Esecuzione & Verifica (`[ ]` → `[x]`):**
   Una voce può essere spuntata `[x]` **esclusivamente** dopo che l'implementazione è stata verificata con successo.
3. **Archiviazione (`tasks/completed/`):**
   Solo quando **tutte** le checkbox (inclusi i Quality Gate §0.3) sono `[x]` al 100%, il file viene spostato da `tasks/active/` a `tasks/completed/`.

---

## Struttura Directory

- `tasks/active/` — Roadmap generale e task in corso di lavorazione.
- `tasks/completed/` — Storico immutabile dei task completati e certificati al 100%.
