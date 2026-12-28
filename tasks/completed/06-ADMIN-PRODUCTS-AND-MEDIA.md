# 06 — Dashboard Admin: CRUD Prodotti a Card, Galleria Multi-Foto & Predisposizione AI

- **Obiettivo:** Implementare la gestione autonoma completa delle creazioni in `/admin/products` (CRUD a Card, galleria multi-foto con compressione WebP e upload Cloudinary/Mock, toggle _In Evidenza_ e _Promo Interna_ con calcolo `%`, assistente AI locale predisposto per Task 09, guardia legale `portfolio_private` e sync immediato con la vetrina pubblica).
- **File coinvolti:**
  - `src/types/product.ts`, `src/types/index.ts`
  - `src/services/mediaUploadService.ts` (192 righe), `src/composables/useImageUpload.ts` (76 righe), `src/composables/useProductForm.ts` (171 righe)
  - `src/services/aiService.ts` (113 righe)
  - `src/services/productService.ts` (280 righe), `src/stores/useProductStore.ts` (295 righe)
  - `src/components/admin/AdminGalleryManager.vue` (323 righe), `src/components/admin/AdminAiAssistantBox.vue` (223 righe), `src/components/admin/AdminProductFormModal.vue` (324 righe), `src/components/admin/AdminProductCard.vue` (256 righe)
  - `src/pages/admin/AdminProductsPage.vue` (316 righe), `src/router/routes.ts`
  - `src/i18n/locales/{it,en,ru}.json` (191 / 191 / 191 chiavi)
  - `logicFlow/03-admin-auth-and-crud.v1.md`, `logicFlow/04-promotions-engine.v1.md`
- **Test & Quality Gate obbligatori (§0.3):**
  - [x] `yarn type-check` → exit code 0
  - [x] `yarn lint:check` → exit code 0
  - [x] `yarn build` → exit code 0
  - [x] `bash hooks/pre-commit-guard.sh` → exit code 0
  - [x] Parità 100% chiavi `it.json === en.json === ru.json` (191/191/191)
  - [x] Limiti righe §4.4 rispettati su tutti i nuovi file `.vue` e `.ts`

---

## Fasi Operative

- [x] Creati `mediaUploadService.ts` (Canvas WebP/JPEG ≤ 1400px + Cloudinary `fetch` / Mock Data URL) e `useImageUpload.ts`
- [x] Creato `aiService.ts` (`generateProductSheet` IT/EN/RU e `generatePromoText` con fallback Mock _Quiet Luxury_)
- [x] Estesi `productService.ts` e `useProductStore.ts` con CRUD completo, persistenza Mock `atelier_cb_mock_products_v1` e invalidazione cache `atelier_cb_products_v1`
- [x] Realizzati `AdminProductsPage.vue`, `AdminProductCard.vue`, `AdminProductFormModal.vue`, `AdminGalleryManager.vue`, `AdminAiAssistantBox.vue` e `useProductForm.ts` + rotta `/admin/products`
- [x] Aggiornati dizionari `it/en/ru.json` e `logicFlow/03` + `logicFlow/04`
- [x] Superati tutti i Gate Finali (§0.3)
