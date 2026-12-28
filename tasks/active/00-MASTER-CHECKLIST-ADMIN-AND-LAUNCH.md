# 00 — Master Checklist Operativa: Area Admin, Sicurezza & Lancio (`Atelier Cinzia Bertolucci`)

- **Branch di sviluppo:** `develop`
- **Riferimento Audit:** `tasks/resume/01-AUDIT-STATO-REALE-E-GAP-ANALYSIS.md`
- **Modalità Fiscale Attiva:** `businessMode: 'portfolio_private'` (vetrina senza P.IVA, predisposta allo switch `commercial_vat`)

---

## Task 04 — P0 Cleanup & Allineamento Roadmap

- [x] Split `src/components/catalog/ProductModal.vue` (`459` → `276` righe §4.4) estraendo `src/components/catalog/ProductGalleryLightbox.vue` (`210` righe)
- [x] Rimozione stringa letterale trappola in `src/services/productService.ts:66` (compatibilità `hooks/anti-pii-leak.sh`)
- [x] Pulizia residui scaffold Quasar (`EssentialLink.vue`, `pages/index*`, `example-store.ts`, `i18n/en-US/index.ts`) dopo verifica 0 import
- [x] Spunta `[x]` Fasi 1–2 in `tasks/active/00-ROADMAP-ATELIER-CINZIA-BERTOLUCCI.md`
- [x] Verifica `yarn type-check`, `yarn lint:check`, `bash hooks/anti-pii-leak.sh` (`exit code 0`)

## Task 05 — Area Riservata: Auth, JWT Claims, Router Guard, Auto-Logout 15m & `AdminLayout`

- [x] `src/services/authService.ts` + `src/stores/useAuthStore.ts`: Firebase Auth (`signInWithEmailAndPassword`, `signOut`, `onAuthStateChanged`, `isAuthReady` / `waitUntilReady()`, verifica JWT Custom Claim `admin === true`) + Mock Mode locale persistita su `atelier_cb_mock_admin`
- [x] `src/composables/useAdminAutoLogout.ts`: timer inattività 15 min con reset su eventi utente e cleanup `onUnmounted`
- [x] `src/router/guards.ts` + `src/router/routes.ts`: `requireAdminGuard` su `/admin/**` e rotte figlie (`/admin`, `/admin/products`, `/admin/blog`, `/admin/settings`, `/admin/messages`)
- [x] UI _Quiet Luxury_: `AdminLayout.vue` (sidebar responsive Smeraldo/Oro, badge Demo/Live e `Portfolio Privato`, link sito pubblico, Esci), `AdminLoginPage.vue` (form + accesso demo 1-click in Mock Mode), `AdminDashboardPage.vue` (KPI reali + scorciatoie) + placeholder puliti per Task 06–07
- [x] Chiavi `admin.*` con parità 100% in `src/i18n/locales/{it,en,ru}.json` + aggiornamento `logicFlow/03-admin-auth-and-crud.v1.md`
- [x] Verifica `yarn type-check`, `yarn lint:check`, `yarn build`, `bash hooks/pre-commit-guard.sh` e limiti `§4.4`

## Task 06 — Gestione Prodotti a Card & Media Pipeline

- [x] CRUD completo prodotti a Card in `/admin/products` (categorie dinamiche, stati `disponibile | su_ordinazione | solo_esposizione | esaurito`)
- [x] Gestione gallerie multi-foto con scelta immagine di copertina e riordino
- [x] Compressione client-side WebP/JPEG + upload Cloudinary Free Tier (con preview locale in Mock Mode)
- [x] Toggle interno `In Promo` con calcolo automatico `%` sconto (nascosto in pubblico finché `portfolio_private`)
- [x] Invalidazione selettiva cache `atelier_cb_products_v1`

## Task 07 — Gestione Autonoma Blog/News, `AdminSettings` & Inbox Messaggi

- [x] CRUD completo articoli Journal / News in `IT / EN / RU` (`/admin/blog`) + invalidazione `atelier_cb_blog_v1`
- [x] Pannello `/admin/settings`: modifica autonoma testi/immagine _Chi Sono_ (`SiteSettings.about`), toggle 1:1 Canali Contatti/Footer (`SiteSettings.channels`), toggle `showAdminFooterLink`, switch `portfolio_private` ↔ `commercial_vat` con avviso legale P.IVA
- [x] Inbox `/admin/messages`: lettura, filtro e archiviazione richieste ricevute (Firestore `messages` / Mock `atelier_cb_mock_messages`)

## Task 08 — Sicurezza Server (`firestore.rules`) & Suite Test Vitest/Emulator

- [x] Authoring `firestore.rules` (tramite subagent `firestore-rules-author`), `firestore.indexes.json`, `firebase.json`, `.firebaserc` e `.nvmrc`
- [x] Suite unit test Vitest (12 test verdi): compliance `portfolio_private` vs `commercial_vat`, `useAtelierChannels`, `escapeHTML()`, calcolo sconti e cache selettiva `atelier_cb_*`
- [ ] Test Firebase Emulator su `firestore.rules` (eseguibile dopo installazione/login Firebase CLI sul progetto reale)

## Task 09 — Assistente AI (Cloud Functions v2 Gemini Flash), SEO & Deploy Chirurgico

- [ ] Cloud Functions v2 (`functions/`) con `defineSecret('GEMINI_API_KEY')`, verifica claim `admin` e rate limiting per `✨ Genera scheda & Traduci IT/EN/RU` e `📣 Crea testo Promo` (con fallback Mock)
- [x] `<q-skeleton>` Zero-CLS (`LuxuryGridSkeleton.vue` su Collezione, Home, Blog e Dashboard Admin — completato in Task 08A)
- [x] Meta tag SEO dinamici (`useMeta` Quasar + JSON-LD `portfolio_private`) in `IT / EN / RU`, `robots.txt` e `sitemap.xml` (completato in locale — Task 08A)
- [ ] Audit responsive `320px–1440px`, WCAG 2.1 AA, Lighthouse e deploy chirurgico Firebase Hosting (`--only hosting`, `--only firestore:rules`, `--only functions`)
