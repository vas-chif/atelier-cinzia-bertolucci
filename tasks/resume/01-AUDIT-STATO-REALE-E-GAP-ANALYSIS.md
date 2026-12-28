# 01 — Audit Completo Read-Only: Stato Reale, Conformità `AGENTS.md` & Gap Analysis

- **Progetto:** `Atelier Cinzia Bertolucci`
- **Data Audit:** `2026-12-28`
- **Branch Attivo:** `develop` (nessun commit diretto su `main`; modifiche Fasi 1–2 ancora non committate nel working tree)
- **Modalità Audit:** 100% Read-Only (evidenze verificate sul codice reale — Regola 05 _Ground Truth_)

---

## 1. 📌 Stato Attuale del Progetto (Cosa è stato fatto finora)

| Area                                  |    Stato    | Evidenze & File Principali                                                                                                                                                                                                                                                             |
| :------------------------------------ | :---------: | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Governance, Rules, Skills & Hooks** | ✅ Completo | `AGENTS.md`, `.agents/rules/01..05.md`, `.agents/skills/{5 skill}/SKILL.md`, `hooks/{block-main-commit,anti-pii-leak,pre-commit-guard}.sh`, `logicFlow/01..05.v1.md` + `README.md`, `tasks/completed/01..03.md`                                                                        |
| **Design System "Quiet Luxury"**      | ✅ Completo | `src/assets/scss/{_tokens,_typography}.scss`, `src/css/{app,quasar.variables}.scss` (`#0B3D2E`, `#072A1F`, `#C8A45D`, `#FAF8F4`), Google Fonts (`Cormorant Garamond` + `Plus Jakarta Sans`) + CSP in `index.html`                                                                      |
| **Sito Pubblico Vetrina**             | ✅ Completo | `PublicLayout.vue`, `AppHeader.vue`, `PromoBar.vue`, `HomePage.vue`, `CollectionPage.vue`, `ProductCard.vue`, `ProductModal.vue` (galleria + zoom), `BlogPage.vue`, `BlogPostPage.vue`, `PrivacyPage.vue`, `CookiePolicyPage.vue`                                                      |
| **Multilingua `IT / EN / RU`**        | ✅ Completo | `src/i18n/locales/{it,en,ru}.json` (**120 / 120 / 120** chiavi perfettamente allineate, 0 mancanti), `useLocalizedContent.ts` con persistenza `atelier_cb_locale` e `LanguageSwitcher.vue`                                                                                             |
| **Mock Mode & Cache-First**           | ✅ Completo | `src/data/{mockAtelierData,mock-products-a,mock-products-b,mock-blog,mock-settings}.ts` (6 opere, 2 articoli, `SiteSettings`), servizi cache-first `atelier_cb_*` senza `onSnapshot`, store Pinia (`useProductStore`, `useBlogStore`, `useSettingsStore`, `useAuthStore`)              |
| **Canali Atelier & Footer Legale**    | ✅ Completo | `SiteSettings.channels` + `useAtelierChannels.ts` sincronizzati 1:1 tra `ContactFormCard.vue` e `AppFooter.vue`; `useWhatsApp.ts`, `useEmailContact.ts` (`escapeHTML()`); `AppFooter.vue` con disclaimer `portfolio_private` IT/EN/RU e link discreto `/admin` (`showAdminFooterLink`) |
| **Area Admin (`/admin`)**             | 🟡 Parziale | Esistono solo la rotta `/admin` (`/admin/login`), la pagina placeholder `AdminLoginPage.vue` e `useAuthStore.ts` (login Firebase ancora placeholder Fase 1). Mancano Dashboard a Card, Router Guard e CRUD                                                                             |
| **Firebase Backend, Rules & AI**      | ❌ Mancante | `src/services/firebase.ts` è pronto lato client, ma mancano `firestore.rules`, `firebase.json`, `.firebaserc`, `functions/` (Cloud Functions v2 + Gemini Flash) e test Vitest/Emulator                                                                                                 |

---

## 2. 🛡️ Tabella Verifica Regolamento (`AGENTS.md`)

| Regola / Controllo                                                            |    Esito    | Evidenza Reale (`file:riga`)                                                                                                                                                                                                                             |
| :---------------------------------------------------------------------------- | :---------: | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **§1 Branch Governance**                                                      |   ✅ PASS   | Branch attivo `develop`; `main` pulito e protetto da `hooks/block-main-commit.sh`                                                                                                                                                                        |
| **§0.3 / §2 `yarn type-check` & `yarn lint:check`**                           |   ✅ PASS   | `vue-tsc --noEmit` → `0` errori; `oxfmt --check && oxlint` → `0` warning, `0` errori su 96 file                                                                                                                                                          |
| **§3 / §9 Zero `console.log(` fuori `useSecureLogger`**                       |   ✅ PASS   | `0` occorrenze in `src/` (escluso `src/composables/useSecureLogger.ts`)                                                                                                                                                                                  |
| **§3 / §9 Supply Chain (zero `axios`/`got`/`node-fetch`)**                    |   ✅ PASS   | `0` occorrenze in `src/` e `package.json` (solo `firebase`, `@emailjs/browser`)                                                                                                                                                                          |
| **§3 / §9 Zero `v-html` & Zero `onSnapshot`**                                 |   ✅ PASS   | `0` `v-html` in `src/`; `0` chiamate `onSnapshot` (solo 1 commento informativo in `src/stores/useAuthStore.ts:45`)                                                                                                                                       |
| **§5 / §9 Zero `localStorage.clear()`**                                       | ⚠️ PARZIALE | Nessuna chiamata reale, ma il testo `localStorage.clear()` nel commento JSDoc di `src/services/productService.ts:66` verrebbe bloccato da `hooks/anti-pii-leak.sh` al commit                                                                             |
| **§4.1 Ordine blocchi `.vue` & §4.3 Tipi centralizzati**                      | ⚠️ PARZIALE | **100% PASS** su tutti i file creati per l'Atelier; violazioni solo nei file residui inutilizzati dello scaffold Quasar (`src/components/EssentialLink.vue:15`, `src/pages/index.vue`, `src/pages/index/(index).vue`, `src/pages/index/second.vue`)      |
| **§4.4 Limiti righe (`<script>` ≤ 250, UI ≤ 400, pagine ≤ 600, `.ts` ≤ 500)** |   ❌ FAIL   | Tutti i `.ts` e le pagine sono nei limiti (max pagina `HomePage.vue` = 431 righe), ma `src/components/catalog/ProductModal.vue` misura **459 righe** (limite componenti UI: ≤ 400)                                                                       |
| **§6 Ortografia Brand (`Cinzia Bertolucci`, doppia `c`)**                     |   ✅ PASS   | `grep -rni` su singola `c` → **0 occorrenze** nell'intero repository                                                                                                                                                                                     |
| **§6 / `senior-jurist` Compliance `portfolio_private`**                       |   ✅ PASS   | `businessMode: "portfolio_private"`, `showPublicPrices: false`, `showPublicPromotions: false`, `0` occorrenze di diciture fiscali improprie o Codice Fiscale in `src/`, `PromoBar.vue` non renderizzata, disclaimer IT/EN/RU conforme in `AppFooter.vue` |
| **§4.8 `logicFlow/` & §0.2 `tasks/`**                                         | ⚠️ PARZIALE | Tutti i 5 file `logicFlow/01..05.v1.md` esistono con i 4 metadati + `README.md` aggiornato; `tasks/completed/` ha 3 task chiusi, ma `tasks/active/00-ROADMAP-ATELIER-CINZIA-BERTOLUCCI.md` non ha ancora le checkbox di Fase 1–2 spuntate `[x]`          |

---

## 3. 🧩 Cosa Manca Davvero (Gap Analysis)

### P0 — Fix & Allineamenti Immediati (prima della Fase 3)

- **Split di `src/components/catalog/ProductModal.vue` (459 righe → ≤ 400):** estrarre la galleria/zoom lightbox in `src/components/catalog/ProductGalleryLightbox.vue` per rientrare nel limite §4.4.
- **Rimozione commento trappola in `src/services/productService.ts:66`:** riformulare il commento per evitare falsi positivi di `hooks/anti-pii-leak.sh` al prossimo `git commit`.
- **Pulizia file residui dello scaffold Quasar:** rimuovere `src/components/EssentialLink.vue`, `src/pages/index.vue`, `src/pages/index/(index).vue`, `src/pages/index/second.vue`, `src/stores/example-store.ts`, `src/i18n/en-US/index.ts`.
- **Allineamento roadmap:** spuntare `[x]` le voci completate di Fase 1 e Fase 2 in `tasks/active/00-ROADMAP-ATELIER-CINZIA-BERTOLUCCI.md` ed eseguire il primo commit pulito su `develop`.

### P1 — Core Mancante per Consegnare il Sito a Cinzia

- **Autenticazione Admin Reale & Router Guard (`/admin/**`):** completare `useAuthStore.ts` con `signInWithEmailAndPassword` + verifica JWT Custom Claim `admin === true` (mantenendo il login demo in Mock Mode) e guardia di rotta su `/admin/**`.
- **Dashboard Admin a Card (`AdminLayout.vue` + viste gestionali):**
  - CRUD Prodotti a Card (categorie dinamiche, stati `disponibile | su_ordinazione | solo_esposizione | esaurito`, gallerie multi-foto con riordino e copertina, toggle interno `In Promo` con `%` automatica).
  - Pipeline upload immagini con compressione client-side WebP/JPEG verso **Cloudinary Free Tier** (o preview locale in Mock Mode).
  - CRUD Journal / News trilingue (`IT / EN / RU`).
  - Pannello `AdminSettings`: modifica autonoma sezione _Chi Sono_ (`SiteSettings.about`), toggle 1:1 dei Canali (`email`, `whatsapp`, `instagram`, `facebook`, `pinterest`), toggle `showAdminFooterLink`, switch `portfolio_private` ↔ `commercial_vat` con avviso legale P.IVA.
  - Inbox `messages` per leggere/archiviare le richieste ricevute dal modulo contatti.
- **Sicurezza Server Firebase:** creare `firestore.rules` (tramite subagent `firestore-rules-author`) + `firebase.json` e `.firebaserc`.

### P2 — Estensioni & Rifiniture Pre-Lancio

- **Assistente AI (`functions/` — Cloud Functions v2 + Google Gemini Flash):** endpoint autenticati `admin` con Firebase Secret Manager (`defineSecret`) e rate limiting per `✨ Genera scheda & Traduci IT/EN/RU` e `📣 Crea testo Promo` (con fallback simulato in Mock Mode).
- **Suite Test Automatici (Vitest + Firebase Emulator):** unit test su `useSettingsStore` (`portfolio_private` vs `commercial_vat`), `useAtelierChannels`, `escapeHTML`, cache TTL `atelier_cb_*` e test regole `firestore.rules`.
- **SEO, Accessibilità & Deploy:** meta tag dinamici Quasar (`useMeta`) per Home/Collezione/Journal, verifica responsive `320px–1440px` + WCAG AA, foto reali dell'atelier e deploy chirurgico su Firebase Hosting.

---

## 4. 📋 Proposta di Sequenza di Sviluppo (1 Fase = 1 Sessione)

1. **Task `04-P0-CLEANUP-AND-FIRST-COMMIT.md` (Sessione 1 — 30 min):** refactoring `ProductModal.vue` ≤ 400 righe, fix commento `productService.ts:66`, rimozione residui scaffold Quasar, aggiornamento `00-ROADMAP`, primo commit certificato su `develop`.
2. **Task `05-ADMIN-AUTH-AND-LAYOUT.md` (Sessione 2):** `AdminLayout.vue`, login Firebase Auth + JWT Custom Claim `admin` (con fallback Mock), Router Guard `/admin/**` e navigazione Dashboard.
3. **Task `06-ADMIN-PRODUCTS-AND-MEDIA.md` (Sessione 3):** CRUD Prodotti a Card, gestione categorie/stati, gallerie multi-foto con compressione WebP + upload Cloudinary (e Mock fallback) + invalidazione cache `atelier_cb_products_v1`.
4. **Task `07-ADMIN-BLOG-SETTINGS-MESSAGES.md` (Sessione 4):** CRUD Journal/News, pannello `AdminSettings` (_Chi Sono_, Canali sincronizzati, `showAdminFooterLink`, `businessMode` con avviso legale P.IVA) e inbox `messages`.
5. **Task `08-FIRESTORE-RULES-AND-TESTS.md` (Sessione 5):** authoring `firestore.rules` (via `firestore-rules-author`), setup Vitest + test sicurezza/compliance `portfolio_private` e `commercial_vat`.
6. **Task `09-AI-FUNCTIONS-AND-DEPLOY.md` (Sessione 6):** Cloud Functions v2 Gemini Flash (`✨ Genera scheda & Traduci IT/EN/RU`, `📣 Crea testo Promo`), SEO dinamico, audit responsive/Lighthouse e deploy chirurgico Firebase.

---

## 5. ⛔ STOP

Audit completato in modalità **100% read-only** sui file esistenti (nessuna modifica a codice/configurazione e nessun `git commit`). In attesa della tua approvazione per avviare la Sessione 1 (`04-P0-CLEANUP-AND-FIRST-COMMIT.md`).
