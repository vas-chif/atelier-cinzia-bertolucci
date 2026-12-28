# 08B — `firestore.rules`, `firebase.json`, `.nvmrc` & Suite Test Automatici Vitest

- **Obiettivo:** Completare la configurazione infrastrutturale Firebase pronta per il deploy (`firestore.rules`, `firestore.indexes.json`, `firebase.json`, `.firebaserc`), fissare Node 22 via `.nvmrc` e attivare la suite di test automatici Vitest in `test/unit/`.
- **File coinvolti:**
  - `.nvmrc`, `firestore.rules` (167 righe), `firestore.indexes.json` (45 righe), `firebase.json` (73 righe), `.firebaserc` (5 righe)
  - `package.json`, `vitest.config.ts` (22 righe)
  - `test/unit/security.test.ts` (49 righe), `test/unit/settings-compliance.test.ts` (73 righe), `test/unit/atelier-channels.test.ts` (64 righe), `test/unit/product-and-cache.test.ts` (81 righe)
- **Test & Quality Gate obbligatori (§0.3):**
  - [x] `yarn test` → exit code 0 (**4 file / 12 test passati, 0 falliti, 0 skipped**)
  - [x] `yarn type-check` → exit code 0
  - [x] `yarn lint:check` → exit code 0
  - [x] `yarn build` → exit code 0
  - [x] `bash hooks/pre-commit-guard.sh` → exit code 0
  - [x] Limiti righe §4.4 rispettati su tutti i file creati/modificati

---

## Fasi Operative

- [x] Creato `.nvmrc` (`22`)
- [x] Generati `firestore.rules` (tramite `firestore-rules-author`), `firestore.indexes.json`, `firebase.json` e `.firebaserc`
- [x] Installati `vitest` e `happy-dom` con `yarn add -D`, creati `vitest.config.ts` e script `test`/`test:watch` in `package.json`
- [x] Scritte le 4 suite unitarie in `test/unit/` (`security`, `settings-compliance`, `atelier-channels`, `product-and-cache`)
- [x] Superati tutti i Gate Finali (§0.3)
