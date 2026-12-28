# 04 — P0 Cleanup & Allineamento Roadmap

- **Obiettivo:** Risolvere tutti i gap P0 rilevati dall'audit `tasks/resume/01-AUDIT-STATO-REALE-E-GAP-ANALYSIS.md` riportando il codebase al 100% di conformità con `AGENTS.md` prima di avviare la Fase 3 Admin.
- **File coinvolti:**
  - `src/components/catalog/ProductGalleryLightbox.vue` (creato, 210 righe)
  - `src/components/catalog/ProductModal.vue` (ridotto a 276 righe ≤ 400)
  - `src/services/productService.ts` (fix commento riga 66)
  - Rimossi residui scaffold: `src/components/EssentialLink.vue`, `src/pages/index.vue`, `src/pages/index/(index).vue`, `src/pages/index/second.vue`, `src/stores/example-store.ts`, `src/i18n/en-US/index.ts`
  - `tasks/active/00-ROADMAP-ATELIER-CINZIA-BERTOLUCCI.md`
- **Test & Quality Gate obbligatori (§0.3):**
  - [x] `yarn type-check` → exit code 0
  - [x] `yarn lint:check` → exit code 0
  - [x] `bash hooks/anti-pii-leak.sh` → exit code 0
  - [x] `ProductModal.vue` (276 righe) e `ProductGalleryLightbox.vue` (210 righe) entro limite ≤ 400

---

## Fasi Operative

- [x] Estratto `src/components/catalog/ProductGalleryLightbox.vue` da `ProductModal.vue`
- [x] Riformulato commento in `src/services/productService.ts:66`
- [x] Verificati 0 import attivi e rimossi i 6 file residui dello scaffold Quasar
- [x] Spuntate `[x]` Fasi 1–2 in `tasks/active/00-ROADMAP-ATELIER-CINZIA-BERTOLUCCI.md` e linkata la Master Checklist
- [x] Superato Gate Blocco A (`type-check`, `lint:check`, `anti-pii-leak.sh`)
