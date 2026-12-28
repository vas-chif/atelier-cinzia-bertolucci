# 02 — Fase 2: Sito Pubblico Completo & Anteprima Immediata (`yarn dev`)

- **Obiettivo:** Realizzare il sito pubblico completo _Atelier Cinzia Bertolucci_ in stile **Quiet Luxury Artigianale**, trilingue (`IT / EN / RU`), pienamente conforme alla modalità predefinita `portfolio_private` (senza P.IVA, senza prezzi/sconti pubblici, senza Codice Fiscale né diciture fiscali improprie) e immediatamente esplorabile con `yarn dev` in Mock Mode.
- **File coinvolti:**
  - `tasks/completed/02-FASE2-PUBLIC-SHOWCASE.md` (questo file)
  - `index.html`, `quasar.config.ts`, `src/router/routes.ts`, `src/router/index.ts`
  - `src/composables/useLocalizedContent.ts`, `src/composables/useWhatsApp.ts`, `src/composables/useEmailContact.ts`
  - `src/layouts/PublicLayout.vue`
  - `src/components/layout/AppHeader.vue`, `src/components/layout/LanguageSwitcher.vue`, `src/components/layout/PromoBar.vue`, `src/components/layout/AppFooter.vue`
  - `src/components/catalog/ProductCard.vue`, `src/components/catalog/ProductModal.vue`
  - `src/components/contact/ContactFormCard.vue`
  - `src/pages/HomePage.vue`, `src/pages/CollectionPage.vue`, `src/pages/BlogPage.vue`, `src/pages/BlogPostPage.vue`, `src/pages/PrivacyPage.vue`, `src/pages/CookiePolicyPage.vue`
  - `src/i18n/locales/it.json`, `src/i18n/locales/en.json`, `src/i18n/locales/ru.json`
- **Test & Quality Gate obbligatori (§0.3):**
  - [x] `yarn type-check` → exit code 0
  - [x] `yarn lint` / `yarn lint:check` → exit code 0
  - [x] `yarn build` → exit code 0 (SPA compilata in `dist/spa`)
  - [x] `yarn pre-commit:check` → exit code 0
  - [x] Verifica 0 occorrenze singola `c`, 0 prezzi/sconti/C.F./diciture improprie in pubblico

---

## Fasi Operative

### 1. Infrastruttura Pubblica, Font & Routing

- [x] Aggiornato `index.html` con Google Fonts (`Cormorant Garamond`, `Plus Jakarta Sans`) e CSP sicura
- [x] Configurato routing pubblico pulito in `quasar.config.ts`, `src/router/routes.ts` e `src/router/index.ts`
- [x] Creati `src/composables/useLocalizedContent.ts`, `useWhatsApp.ts` e `useEmailContact.ts` (con `escapeHTML()`)
- [x] Completati `it.json`, `en.json`, `ru.json` per tutte le sezioni pubbliche, modale e pagine legali

### 2. Layout & Navigazione

- [x] `PublicLayout.vue` (bootstrap settings + ripristino lingua `atelier_cb_locale`)
- [x] `PromoBar.vue` (renderizzata SOLO se `businessMode === 'commercial_vat' && showPublicPromotions && promoBanner.enabled`)
- [x] `AppHeader.vue` + `LanguageSwitcher.vue` (IT / EN / RU con persistenza `atelier_cb_locale`)
- [x] `AppFooter.vue` (doppia modalità legale `portfolio_private` / `commercial_vat`, disclaimer obbligatorio IT/EN/RU, Privacy/Cookie, `© {year} Cinzia Bertolucci`)

### 3. Pagine & Componenti Pubblici

- [x] `ProductCard.vue` (sfondo neutro, badge stato, zero prezzi se `showPublicPrices === false`)
- [x] `ProductModal.vue` (galleria multi-foto con zoom lightbox, materiali/dimensioni, CTA WhatsApp & Email)
- [x] `HomePage.vue` (Hero emozionale, In Evidenza, Chi Sono creativo/artigianale, anteprima Journal, Contatti EmailJS + WhatsApp + Social)
- [x] `CollectionPage.vue` (filtri categoria `Borse`/`Accessori`/`Altro`, stato, ricerca)
- [x] `BlogPage.vue` & `BlogPostPage.vue` (IT / EN / RU)
- [x] `PrivacyPage.vue` (GDPR Art. 13) & `CookiePolicyPage.vue` (storage tecnico `atelier_cb_*`)

### 4. Quality Gate & Stop di Verifica Visiva

- [x] `yarn type-check` → exit code 0
- [x] `yarn lint` / `yarn lint:check` → exit code 0
- [x] `yarn build` → exit code 0
- [x] `yarn pre-commit:check` → exit code 0
