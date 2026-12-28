# 00 — Roadmap Generale: Atelier Cinzia Bertolucci

- **Stato:** Attivo (`develop`) — Fasi 1–2 completate; vedi piano operativo dettagliato in `tasks/active/00-MASTER-CHECKLIST-ADMIN-AND-LAUNCH.md`
- **Owner:** `Vasile Chifeac`
- **Modalità Fiscale Iniziale (`SiteSettings.businessMode`):** `'portfolio_private'` (vetrina/portfolio personale senza P.IVA, con predisposizione completa allo switch `'commercial_vat'`)

---

## Obiettivo

Realizzare la piattaforma web **Atelier Cinzia Bertolucci** (vetrina editoriale trilingue `IT / EN / RU` in stile _Quiet Luxury Artigianale_ + Dashboard Admin autonoma a Card con Assistente AI su Cloud Functions v2), garantendo costo infrastrutturale ~€0/mese, funzionamento immediato in Mock Mode locale e piena conformità legale/fiscale.

## File & Aree Coinvolte (Macro-Perimetro)

- `src/types/**`, `src/utils/**`, `src/services/**`, `src/stores/**`, `src/composables/**`
- `src/i18n/**` (`it`, `en`, `ru`), `src/css/**`
- `src/layouts/**`, `src/pages/**`, `src/components/**`, `src/router/**`
- `firestore.rules`, `functions/**`, `logicFlow/*.v1.md`

---

## Fase 1 — Fondamenta, Tipi, Design System, Sicurezza & Mock Mode

- [x] **1.1 Dominio Tipizzato (`src/types/`):** definire `LocalizedText { it, en, ru }`, `Product` (con stati `disponibile | su_ordinazione | solo_esposizione | esaurito`, galleria multi-foto e campi prezzo/promo interni), `Category`, `BlogPost`, `ContactMessage` e `SiteSettings` con campi opzionali fail-safe `businessMode?: 'portfolio_private' | 'commercial_vat'` (default `'portfolio_private'`), `vatNumber?: string`, `showPublicPrices?: boolean` (default `false`) e `showPublicPromotions?: boolean` (default `false`).
- [x] **1.2 Core Security & Cache Utilities (`src/utils/`):** implementare `useSecureLogger.ts`, `escapeHTML.ts` e gestore cache `localStorage` namespaced `atelier_cb_*` con TTL (zero `localStorage.clear()`).
- [x] **1.3 Data Layer Firebase + Mock Mode Automatico (`src/services/`):** configurare bootstrap Firebase SDK (zero `onSnapshot`, solo `getDocs`/`getDoc` con `limit()`) e fallback automatico trasparente a dataset Mock _Atelier Cinzia Bertolucci_ quando `.env.local` non è presente.
- [x] **1.4 Design System "Quiet Luxury Artigianale" & i18n (`src/css/`, `src/i18n/`):** configurare palette (`#0B3D2E`, `#072A1F`, `#C8A45D`, `#FAF8F4`, `#FFFFFF`, `#1F2421`), font `Cormorant Garamond` + `Plus Jakarta Sans` e dizionari completi `src/i18n/locales/{it,en,ru}.json`.
- [ ] **1.5 Regole Firestore (`firestore.rules`):** codificare read pubblico su catalogo/blog/settings, create pubblico validato su `messages` e write riservato a `request.auth.token.admin == true` (tramite subagent dedicato `firestore-rules-author`).

## Fase 2 — Sito Pubblico Vetrina, Trilinguismo `IT/EN/RU` & Footer Fiscale Adattivo

- [x] **2.1 Layout Pubblico & `AppFooter.vue` Doppia Modalità:**
  - Barra promo globale visibile **solo** se `businessMode === 'commercial_vat' && showPublicPromotions === true`.
  - In modalità default `portfolio_private`: renderizzare in `AppFooter.vue` l'esatto disclaimer espositivo obbligatorio in `IT / EN / RU`, link `Privacy Policy`, `Cookie Policy` e `© {year} Cinzia Bertolucci` (verificando **zero** occorrenze di _"Regime Forfettario"_ e **zero** Codice Fiscale esposto).
  - In modalità `commercial_vat` (con `vatNumber` valorizzata): renderizzare `P.IVA`, sede e riferimenti fiscali/Codice del Consumo.
- [x] **2.2 Home Vetrina (`/`):** Hero editoriale lifestyle, creazioni _In Evidenza / Ultimi Lavori_, sezione _Chi Sono_ dedicata esclusivamente a creatività e maestria artigianale, anteprima _Blog/News_ e sezione _Contatti_.
- [x] **2.3 Catalogo Collezione (`/collezione`) & Modale Opera:** filtri per categoria, stato disponibilità, ricerca testuale (e filtro promo attivo solo se `showPublicPromotions`), card su sfondo neutro, modale dettaglio con galleria multi-foto navigabile e CTA discreta _"Richiedi informazioni"_ / _"Contattami"_ (prezzi nascosti finché `showPublicPrices === false`).
- [x] **2.4 Contatti WhatsApp & EmailJS:** deep-link WhatsApp precompilato nella lingua attiva (`IT/EN/RU`), form contatti via `@emailjs/browser` + persistenza sanitizzata in `messages` con checkbox GDPR Art. 13.
- [x] **2.5 Blog (`/news`) & Pagine Legali:** lista e lettura articoli localizzati + pagine `Privacy Policy` (GDPR Artt. 6/13/28) e `Cookie Policy` (storage tecnico `atelier_cb_*`; informativa Codice del Consumo D.Lgs 206/2005 Art. 59 pronta per `commercial_vat`).
- [x] **2.6 Documentazione `logicFlow/` Pubblica:** redigere `01-public-catalog-and-i18n.v1.md` e `02-whatsapp-email-order-flow.v1.md`.

## Fase 3 — Dashboard Admin a Card (`/admin`), `SiteSettings` & Assistente AI

- [ ] **3.1 Auth Admin & Router Guard:** login Firebase Auth, verifica JWT Custom Claim `admin === true` e protezione rotte `/admin/**`.
- [ ] **3.2 Gestione Visuale Catalogo a Card:** CRUD creazioni, upload gallerie multi-foto compresse WebP/Cloudinary (scelta cover e riordino), gestione categorie dinamiche, stati opera e toggle interno `In Promo` con calcolo automatico `%` sconto (salvato internamente anche in `portfolio_private`).
- [ ] **3.3 Gestione Blog, Messaggi & `AdminSettings`:** CRUD articoli `/news`, consultazione richieste `messages` e pannello `SiteSettings` (contatti, social, banner promo, switch controllato `portfolio_private` ↔ `commercial_vat` con validazione `vatNumber` prima di abilitare `showPublicPrices` / `showPublicPromotions`).
- [ ] **3.4 Assistente AI in Cloud Functions v2 (`functions/`):** endpoint autenticati (`admin`) su Google Gemini Flash con Secret Manager e rate limiting per `✨ Genera scheda & Traduci IT/EN/RU` e `📣 Crea testo Promo`.
- [ ] **3.5 Documentazione `logicFlow/` Admin & AI:** redigere `03-admin-auth-and-crud.v1.md`, `04-promotions-engine.v1.md` e `05-ai-assistant-cloud-functions.v1.md`.

---

## Test & Quality Gate Obbligatori (§0.3)

- [ ] `yarn type-check` (`exit code 0`)
- [ ] `yarn lint` / `yarn lint:check` (`exit code 0`)
- [ ] Test Vitest su `SiteSettings.businessMode` (`portfolio_private` vs `commercial_vat`), calcolo sconti, fallback `LocalizedText`, `escapeHTML()` e cache TTL `atelier_cb_*`
- [ ] Test Emulator `firestore.rules` (anonimo vs autenticato non-admin vs claim `admin`)
- [ ] Audit responsive `320px–1440px`, WCAG 2.1 AA, zero `onSnapshot` e ortografia invariante `"Cinzia Bertolucci"` (doppia `c`)
