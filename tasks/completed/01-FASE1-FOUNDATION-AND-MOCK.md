# 01 — Fase 1: Fondamenta, Design System, Tipi, Servizi & Mock Mode

- **Obiettivo:** Creare la base tecnica completa del progetto (tipi, utility sicurezza, design system, dati Mock, store Pinia con switch Firebase/Mock, i18n IT/EN/RU) così che `yarn dev` avvii immediatamente il sito in **Mock Mode** senza configurazione Firebase.
- **File coinvolti:**
  - `tasks/completed/01-FASE1-FOUNDATION-AND-MOCK.md` (questo file)
  - `src/assets/scss/_tokens.scss`, `src/assets/scss/_typography.scss`
  - `src/css/app.scss`, `src/css/quasar.variables.scss`
  - `.env.example`
  - `src/types/index.ts`, `src/types/common.ts`, `src/types/product.ts`, `src/types/blog.ts`, `src/types/settings.ts`, `src/types/user.ts`
  - `src/utils/security.ts`, `src/utils/slug.ts`
  - `src/composables/useSecureLogger.ts`
  - `src/data/mockAtelierData.ts`, `src/data/mock-products-a.ts`, `src/data/mock-products-b.ts`, `src/data/mock-blog.ts`, `src/data/mock-settings.ts`
  - `src/services/firebase.ts`, `src/services/productService.ts`, `src/services/blogService.ts`, `src/services/settingsService.ts`
  - `src/stores/useAuthStore.ts`, `src/stores/useProductStore.ts`, `src/stores/useBlogStore.ts`, `src/stores/useSettingsStore.ts`
  - `src/i18n/index.ts`, `src/boot/i18n.ts`, `src/i18n/locales/it.json`, `src/i18n/locales/en.json`, `src/i18n/locales/ru.json`
- **Test & Quality Gate obbligatori (§0.3):**
  - [x] `yarn type-check` → exit code 0
  - [x] `yarn lint` / `yarn lint:check` → exit code 0
  - [x] `yarn pre-commit:check` → exit code 0
  - [x] Verifica Mock Mode: fallback locale attivo automaticamente senza `.env.local`

---

## Fasi Operative

### 1. Dipendenze & Ambiente

- [x] `yarn add firebase @emailjs/browser` (installati in `package.json`)
- [x] Creato `.env.example` con placeholder Firebase ed EmailJS
- [x] Creati design tokens SCSS (`_tokens.scss`, `_typography.scss`) e aggiornati `app.scss` e `quasar.variables.scss`

### 2. Tipi di Dominio (`src/types/`)

- [x] `index.ts`: barrel export centralizzato `@/types`
- [x] `common.ts`: `LocalizedText`, `ProductStatus`, `BusinessMode`, `ID`, `Timestamp`, `BaseDocument`, `ProductMediaItem`
- [x] `product.ts`: `Product`, `ProductFilter`
- [x] `blog.ts`: `BlogPost`, `BlogFilter`
- [x] `settings.ts`: `SiteSettings`, `ContactInfo`, `SocialLink`, `PromoBanner`
- [x] `user.ts`: `UserProfile`, `AuthState`

### 3. Utility & Composable di Sicurezza

- [x] `src/utils/security.ts`: `escapeHTML()` e `sanitizeContactMessage()` + JSDoc + `/*end*/`
- [x] `src/utils/slug.ts`: `slugify()` + JSDoc + `/*end*/`
- [x] `src/composables/useSecureLogger.ts`: logger che sopprime output in produzione e redige PII + JSDoc

### 4. Dati Mock (`src/data/mockAtelierData.ts`)

- [x] Dataset creazioni artigianali firmate _Cinzia Bertolucci_ (IT/EN/RU)
- [x] Post blog demo (IT/EN/RU)
- [x] `SiteSettings` in modalità `portfolio_private` con disclaimer footer trilingue

### 5. Servizi Firebase + Mock Mode (`src/services/`)

- [x] `firebase.ts`: inizializzazione SDK strict, helper `isFirebaseConfigured()`
- [x] `productService.ts`: `getProducts()`, `getProductById()` con Repository + Adapter
- [x] `blogService.ts`: `getBlogPosts()`, `getBlogPostBySlug()`
- [x] `settingsService.ts`: `getSettings()` con normalizzazione fail-closed a `portfolio_private`
- [x] Cache-first `localStorage` namespace `atelier_cb_*` con TTL, zero `localStorage.clear()`

### 6. Store Pinia (`src/stores/`)

- [x] `useAuthStore.ts`: stato autenticazione, login/logout placeholder, Mock Mode
- [x] `useProductStore.ts`: sanitizzazione pubblica per `businessMode`, `showPublicPrices`, `showPublicPromotions`
- [x] `useBlogStore.ts`: lista e dettaglio post
- [x] `useSettingsStore.ts`: getter `isPortfolioPrivate`, `showPrices`, `showPromotions`, `vatNumber`

### 7. i18n Completo (`src/i18n/locales/`)

- [x] `it.json`: dizionario completo IT (incluso footer `portfolio_private`, privacy, cookie)
- [x] `en.json`: dizionario completo EN
- [x] `ru.json`: dizionario completo RU
- [x] Aggiornati `src/i18n/index.ts` e `src/boot/i18n.ts` per caricare i 3 locali

### 8. Quality Gate (§0.3)

- [x] `yarn type-check` exit code 0
- [x] `yarn lint` / `yarn lint:check` exit code 0
- [x] `yarn pre-commit:check` exit code 0
- [x] Mock Mode verificata senza `.env.local`
