# 01 — Flusso Catalogo Pubblico, Sezioni Vetrina & Trilinguismo (`IT / EN / RU`)

- **Versione Flusso:** `v1`
- **Data Creazione:** `2026-12-28`
- **Data Revisione Codice Collegato:** `2026-12-28`
- **File chiave implementativi:**
  - `src/layouts/PublicLayout.vue`
  - `src/pages/HomePage.vue`
  - `src/pages/CollectionPage.vue`
  - `src/pages/BlogPage.vue`
  - `src/pages/BlogPostPage.vue`
  - `src/components/catalog/ProductCard.vue`
  - `src/components/catalog/ProductModal.vue`
  - `src/composables/useLocalizedContent.ts`
  - `src/services/productService.ts`
  - `src/services/blogService.ts`
  - `src/services/settingsService.ts`
  - `src/stores/useProductStore.ts`
  - `src/stores/useSettingsStore.ts`
  - `src/data/mockAtelierData.ts`

---

## 1. Obiettivo del Flusso

Garantire il caricamento rapido, trilingue (`IT / EN / RU`) e a costo ~€0/mese di tutte le sezioni pubbliche di **Atelier Cinzia Bertolucci** (`Home`, `Collezione`, `Journal/News`, `Chi Sono`, `Contatti`, `Privacy Policy`, `Cookie Policy`), rispettando la doppia modalità fiscale `SiteSettings.businessMode` (`portfolio_private` attiva di default senza P.IVA).

## 2. Sequenza di Caricamento Cache-First & Mock Mode

1. **Bootstrap Layout (`PublicLayout.vue`):**
   - Ripristina la lingua utente salvata in `localStorage` (`atelier_cb_locale`, fallback `it`).
   - Invoca `settingsStore.loadSettings()` una sola volta per sessione.
2. **Strategia Dati (`settingsService`, `productService`, `blogService`):**
   - **Zero `onSnapshot`:** solo letture one-shot `getDocs`/`getDoc` con `limit(...)`.
   - **Cache-First:** le risposte vengono salvate in `localStorage` con prefisso `atelier_cb_*` e TTL (`5` min prodotti, `10` min blog, `15` min impostazioni).
   - **Mock Mode automatica:** se `VITE_FIREBASE_API_KEY` o `VITE_FIREBASE_PROJECT_ID` non sono presenti in `.env.local`, i servizi restituiscono il dataset locale `mockAtelierData.ts` con la stessa interfaccia tipizzata.

## 3. Risoluzione Trilingue (`IT / EN / RU`) & Contenuti Autonomi

- **Stringhe UI statiche:** gestite via `vue-i18n` in `src/i18n/locales/{it,en,ru}.json`, commutabili in tempo reale da `LanguageSwitcher.vue`.
- **Contenuti dinamici Firestore/Mock (`LocalizedText { it, en, ru }`):** risolti da `useLocalizedContent().localize()` con catena di fallback deterministica `currentLocale -> it -> en`.
- **Sezioni modificabili in autonomia da `/admin`:** `SiteSettings.tagline`, `SiteSettings.about` (titolo, testo creativo/artigianale, testo secondario e immagine opzionale) e `SiteSettings.footerDisclaimer` aggiornano dinamicamente Hero, _Chi Sono_ e Footer senza nuovo deploy.

## 4. Invariante Fiscale Pubblica (`portfolio_private`)

- `settingsService.getSettings()` applica normalizzazione _fail-closed_: se `businessMode` manca o è `'portfolio_private'`, forza `showPublicPrices = false`, `showPublicPromotions = false` e rimuove `vatNumber`.
- `useProductStore` rimuove `price`, `isOnSale` e `salePrice` prima di esporre le opere a `ProductCard.vue` e `ProductModal.vue`.
- `PromoBar.vue` non viene montata nel DOM finché `businessMode !== 'commercial_vat' || !showPublicPromotions || !promoBanner.enabled`.
- `AppFooter.vue` renderizza obbligatoriamente il disclaimer espositivo trilingue `IT/EN/RU`, i link legali e `© {year} Cinzia Bertolucci` (zero Codice Fiscale, zero diciture fiscali improprie).
