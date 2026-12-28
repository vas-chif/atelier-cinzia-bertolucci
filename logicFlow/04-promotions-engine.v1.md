# 04 — Flusso Motore Promozioni & Predisposizione Commerciale / Stripe

- **Versione Flusso:** `v1`
- **Data Creazione:** `2026-12-28`
- **Data Revisione Codice Collegato:** `2026-12-28`
- **File chiave implementativi:**
  - `src/types/product.ts`
  - `src/types/settings.ts`
  - `src/stores/useSettingsStore.ts`
  - `src/stores/useProductStore.ts`
  - `src/services/aiService.ts`
  - `src/pages/admin/AdminProductsPage.vue`
  - `src/components/admin/AdminProductCard.vue`
  - `src/components/admin/AdminProductFormModal.vue`
  - `src/components/admin/AdminAiAssistantBox.vue`
  - `src/components/layout/PromoBar.vue`
  - `src/components/catalog/ProductCard.vue`
  - `src/components/catalog/ProductModal.vue`

---

## 1. Principio Architetturale: Gestione Interna vs Visibilità Pubblica

Il modello dati separa nettamente la **preparazione commerciale interna** in `/admin` dalla **resa pubblica** sul sito, governata dai flag di `SiteSettings`:

- `businessMode: 'portfolio_private' | 'commercial_vat'` (default `'portfolio_private'`)
- `vatNumber?: string`
- `showPublicPrices: boolean` (default `false`)
- `showPublicPromotions: boolean` (default `false`)

## 2. Comportamento in Modalità `portfolio_private` (Default Attivo)

- **Lato Admin (`/admin`):** Cinzia può comunque salvare internamente `price`, `isOnSale`, `salePrice` e preparare bozze `promoBanner` come archivio di valutazione interna.
- **Lato Pubblico:** `useSettingsStore.showPrices` e `useSettingsStore.showPromotions` restituiscono sempre `false`; `useProductStore` elimina i campi prezzo/sconto dai record pubblici e `PromoBar.vue` non viene renderizzata.

## 3. Sblocco Controllato in Modalità `commercial_vat` (Fase Futura con P.IVA)

Solo quando `businessMode === 'commercial_vat'` e `vatNumber` è valorizzata:

1. Attivando `showPublicPrices = true`: card e modale mostrano il prezzo in Euro (`currency: "EUR"`).
2. Attivando `showPublicPromotions = true`:
   - Il calcolo della percentuale di sconto usa la formula deterministica `Math.round(((price - salePrice) / price) * 100)` con validazione `0 < salePrice < price`.
   - `PromoBar.vue` diventa visibile se `promoBanner.enabled === true`.
   - Compliance Direttiva Omnibus (D.Lgs 26/2023) e Codice del Consumo (D.Lgs 206/2005, Art. 59 esclusione recesso per creazioni su misura/personalizzate).
3. **Predisposizione Stripe (Fase 2 Commerciale):** lo schema `Product` (`id`, `slug`, `price`, `currency`, `status`) è già pronto per generare sessioni Stripe Checkout lato Cloud Function senza migrazioni distruttive del catalogo.
