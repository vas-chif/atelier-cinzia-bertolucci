---
paths:
  - "**"
---

# Rule 04 — Git, Branch, Task Checklist & LogicFlow Governance

Regola globale di ciclo di vita del codice per **Atelier Cinzia Bertolucci**.

## 1. Disciplina dei Branch & Commit

- Sviluppare **esclusivamente** su `develop` o su branch `feat/*`, `fix/*`, `chore/*` derivati da `develop`.
- **Vietato** committare direttamente su `main` (`hooks/block-main-commit.sh`).
- Formato messaggi: **Conventional Commits** (`feat(catalog): ...`, `fix(admin): ...`, `docs(governance): ...`).
- Vietati `git push --force`, `git reset --hard` e riscritture distruttive della history condivisa.

## 2. Quality Gate Pre-Commit Obbligatorio

- Ogni modifica viene verificata esclusivamente tramite **`yarn`** (mai `npm` o `pnpm`):
  1. `yarn type-check` (`vue-tsc --noEmit`) → `0` errori.
  2. `yarn lint` / `yarn lint:check` (`oxfmt` + `oxlint`) → `0` errori.
  3. Scansione `hooks/anti-pii-leak.sh` → `0` violazioni (`console.log`, `axios`, `localStorage.clear()`, `v-html` non sanitizzato).

## 3. Tracciamento in `tasks/` e `logicFlow/`

- Nessuna feature applicativa inizia senza checklist attiva in `tasks/active/<NN>-<nome-task>.md`. Le voci vengono spuntate `[x]` solo dopo test superati; a fine lavoro il file migra in `tasks/completed/`.
- Qualsiasi modifica strutturale ai flussi documentati in `logicFlow/<NN>-<nome>.v<N>.md` richiede l'aggiornamento della _Data Revisione Codice Collegato_ o, in caso di breaking change del flusso, l'archiviazione della versione precedente in `logicFlow/deprecated/` prima di generare `.v<N+1>.md`.
