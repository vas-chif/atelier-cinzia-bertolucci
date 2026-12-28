# AGENTS.md — Costituzione AI & Governance Tecnica

- **Progetto:** `Atelier Cinzia Bertolucci` — Sito vetrina/portfolio artigianale di lusso + Dashboard Admin autonoma con predisposizione commerciale ed e-commerce
- **Autore & Owner Tecnico:** `Vasile Chifeac`
- **Brand:** **Atelier Cinzia Bertolucci** (ortografia invariante con doppia **`cc`**)
- **Stack Frontend:** Quasar Framework v2 (Vite), Vue 3 (`<script setup lang="ts">`), TypeScript strict, Pinia 4, Vue Router 5, SCSS, `vue-i18n` (**IT / EN / RU**)
- **Qualità & Tooling:** `yarn` (esclusivo), `oxlint` + `oxfmt`, `vue-tsc`
- **Backend & Cloud:** Firebase Auth (JWT Custom Claims `admin === true`), Cloud Firestore, Cloud Functions v2 (`functions/`) + Google Gemini Flash
- **Media & Contatti:** Cloudinary (Free Tier) / compressione WebP-JPEG, EmailJS (`@emailjs/browser`), WhatsApp CTA localizzata, modello dati pronto per checkout Stripe (Fase futura)
- **Design System ("Quiet Luxury Artigianale"):**
  - Palette: Verde Smeraldo profondo `#0B3D2E` (`#072A1F` dark), Oro Champagne satinato `#C8A45D`, Avorio caldo `#FAF8F4`, Card `#FFFFFF`, Testo Grafite `#1F2421`
  - Tipografia: `Cormorant Garamond` (titoli editoriali) + `Plus Jakarta Sans` (corpo testo e UI)
  - Fotografia: lifestyle editoriale in Hero/banner; sfondi neutri e coerenti nelle card catalogo

---

## Indice Regole Modulari (`.agents/rules/`)

| Modulo | File                                                  | Path di Attivazione (`paths`)                                                         | Scopo                                                                |
| :----- | :---------------------------------------------------- | :------------------------------------------------------------------------------------ | :------------------------------------------------------------------- |
| **01** | `.agents/rules/01-security-privacy.md`                | `src/services/**`, `src/stores/**`, `src/utils/**`, `functions/**`, `firestore.rules` | Sicurezza web, XSS, Auth Admin, Supply Chain, Privacy GDPR           |
| **02** | `.agents/rules/02-vue-quasar-architecture.md`         | `src/components/**`, `src/pages/**`, `src/layouts/**`, `src/composables/**`           | Standard Vue 3/Quasar 2, limiti righe, tipi, i18n, Quiet Luxury UI   |
| **03** | `.agents/rules/03-firebase-cost-control.md`           | `src/services/**`, `src/stores/**`, `src/composables/**`, `functions/**`              | Cache-first `localStorage`, zero `onSnapshot`, target costo ~€0/mese |
| **04** | `.agents/rules/04-git-branch-governance.md`           | `**`                                                                                  | Branch `develop`, Conventional Commits, guardie pre-commit           |
| **05** | `.agents/rules/05-anti-hallucination-ground-truth.md` | `**`                                                                                  | Ground Truth sul codice reale, verifica tipi/file prima di scrivere  |

---

## §0 Explain-Before-Doing (Obbligatorio)

Prima di eseguire qualsiasi modifica a codice, regole, configurazioni o infrastruttura, l'agente **DEVE** esporre un blocco sintetico strutturato in 4 punti:

- **Cosa:** file e funzionalità oggetto dell'intervento.
- **Come:** approccio architetturale/tecnico adottato.
- **Perché:** motivazione funzionale, di sicurezza o di business.
- **Impatto:** effetti su componenti esistenti, tipi, Firestore, i18n o test.

### §0.1 Conservazione della Logica Preesistente

È **vietato** rimuovere, semplificare arbitrariamente o stravolgere logica, tipi, stili o flussi preesistenti senza esplicito consenso dell'utente, salvo bug fix comprovati e documentati nel blocco §0.

### §0.2 Piano Checklist in `tasks/`

Ogni nuova feature o task operativo parte da un file Markdown checklist (`- [ ]`) in `tasks/active/<NN>-<nome-task>.md` contenente:

1. Obiettivo misurabile del task.
2. Elenco dei file coinvolti (creati o modificati).
3. Fasi operative puntate con checkbox `- [ ]`.
4. Sezione **Test & Quality Gate obbligatori**.

Ogni voce viene marcata `[x]` **solo dopo** verifica reale superata. Quando il file raggiunge il **100% di completamento**, viene spostato in `tasks/completed/`.

### §0.3 Test-Before-Approval Gate

Nessun task o modifica può essere dichiarato concluso senza aver eseguito con `exit code 0`:

1. `yarn type-check` (`vue-tsc --noEmit`)
2. `yarn lint` / `yarn lint:check` (`oxfmt` + `oxlint`)
3. Test unitari/integrazione pertinenti al modulo toccato.

---

## §1 Git & Branch Governance

- **Branch di sviluppo:** lavorare **SEMPRE** su `develop` (o feature branch derivati da `develop`).
- **Protezione `main`:** vietato qualsiasi commit diretto su `main` (bloccato da `hooks/block-main-commit.sh`). `main` riceve solo merge/release validati.
- **Conventional Commits obbligatori:** `feat(scope): ...`, `fix(scope): ...`, `refactor(scope): ...`, `docs(scope): ...`, `test(scope): ...`, `chore(scope): ...`.
- **Comandi distruttivi vietati:** mai eseguire `git push --force`, `git reset --hard` o `git clean -fd` senza ordine esplicito dell'utente.

---

## §2 Package Manager & Quality Gate

- **Package Manager esclusivo:** usare **SEMPRE `yarn`**. Vietati `npm`, `npx` per installazioni persistenti e `pnpm`.
- **Comandi ufficiali (`package.json`):**
  - `yarn dev` — Avvio dev server Quasar Vite (con fallback Mock automatico se `.env.local` è assente).
  - `yarn type-check` (alias di `yarn typecheck`) — Verifica TypeScript strict via `vue-tsc --noEmit`.
  - `yarn lint` — Formattazione e fix statico (`oxfmt && oxlint --fix`).
  - `yarn lint:check` — Verifica sola lettura (`oxfmt --check && oxlint`).
  - `yarn build` — Build SPA di produzione Quasar.
  - `yarn setup:hooks` — Installazione deterministica delle guardie in `.git/hooks/pre-commit`.
  - `yarn pre-commit:check` — Esecuzione manuale dell'intera catena pre-commit.

---

## §3 Sicurezza Web & Privacy

1. **Zero `console.log` applicativi:** vietato `console.log` in codice di produzione; utilizzare esclusivamente il composable/utility `useSecureLogger` (che sopprime o redige output sensibili in prod).
2. **Prevenzione XSS (`escapeHTML`):** obbligatoria la sanitizzazione tramite `escapeHTML()` su qualsiasi input utente inviato a form/EmailJS/Firestore `messages` e divieto di `v-html` su stringhe non sanitizzate esplicitamente.
3. **Supply Chain Security:** **VIETATI** client HTTP terzi ridondanti (`axios`, `got`, `node-fetch`, `superagent`). Sono ammessi unicamente **Firebase SDK ufficiale**, **`@emailjs/browser`** e `fetch` nativo browser/Node 22+ dove strettamente necessario (es. upload firmato/preset Cloudinary).
4. **Protezione Dashboard `/admin`:** accesso protetto da **Firebase Authentication** + **JWT Custom Claims** (`request.auth.token.admin == true`) verificati sia nelle navigation guard Vue Router sia lato server in `firestore.rules` e Cloud Functions v2.

---

## §4 Standard Vue 3 / Quasar 2

1. **Ordine blocchi `.vue` obbligatorio:**
   1. `<script setup lang="ts">`
   2. `<template>`
   3. `<style scoped lang="scss">`
2. **Ordine Import Groups standardizzato:**
   1. Core Vue / Vue Router / Pinia / `vue-i18n`
   2. Quasar (`quasar`, `@quasar/extras`)
   3. SDK esterni ammessi (`firebase/*`, `@emailjs/browser`)
   4. Tipi TypeScript (`import type { ... } from 'src/types/...'`)
   5. Store (`src/stores/*`), Servizi (`src/services/*`), Composables (`src/composables/*`), Utils (`src/utils/*`)
   6. Componenti Vue (`src/components/*`) e asset statici
3. **Centralizzazione Tipi:** tutte le interfacce di dominio e i modelli Firestore risiedono in `src/types/*.ts`. Vietato dichiarare interfacce dati inline nei componenti `.vue`.
4. **Limiti dimensionali rigidi:**
   - Blocco `<script setup>` nei `.vue`: **≤ 250 righe** (estrarre logica in `src/composables/` o `src/services/`).
   - Componenti UI (`src/components/**`): **≤ 400 righe** totali.
   - Pagine orchestratrici (`src/pages/**`): **≤ 600 righe** totali.
   - Pagine legali/statiche (Privacy/Cookie/Termini): **≤ 1.200 righe** totali con `<script setup>` **< 80 righe**.
   - Moduli TypeScript (`.ts`): **≤ 500 righe**.
5. **Documentazione codice:** header JSDoc obbligatorio su ogni file e funzione esportata con `@author Vasile Chifeac`; marcatore di chiusura `/*end functionName*/` al termine di ogni funzione nominata o arrow function complessa.
6. **Convenzioni linguistiche:**
   - Codice sorgente (identificatori, tipi, funzioni, commenti tecnici): **Inglese**.
   - Comunicazione con lo sviluppatore e governance: **Italiano**.
   - Stringhe UI statiche: `src/i18n/locales/{it,en,ru}.json` (nessuna stringa hardcoded nei template).
   - Contenuti dinamici Firestore: oggetto tipizzato `LocalizedText { it: string; en: string; ru: string }`.

### §4.8 Governance `logicFlow/`

Ogni flusso applicativo critico è documentato in `logicFlow/` con nomenclatura versionata `<NN>-<nome-flusso>.v<N>.md` e deve esporre in testa 4 metadati obbligatori:

- **Versione Flusso:** `v<N>`
- **Data Creazione:** `YYYY-MM-DD`
- **Data Revisione Codice Collegato:** `YYYY-MM-DD`
- **File chiave implementativi:** lista path reali in `src/` o `functions/`

**Regola di congelamento:** quando un flusso subisce una modifica architetturale incompatibile (`v1` → `v2`), il file precedente **non va mai sovrascritto a freddo**, ma spostato intatto in `logicFlow/deprecated/<NN>-<nome-flusso>.v1.md` prima di creare il nuovo `.v2.md`.

---

## §5 Firebase Cost Control (Target ~€0/mese)

1. **Strategia Cache-First (`localStorage`):** letture pubbliche (`products`, `categories`, `blogPosts`, `settings`) servite con cache `localStorage` namespaced `atelier_cb_*` e TTL configurabile, con invalidazione esplicita da `/admin` dopo mutazioni CRUD.
2. **Divieto `localStorage.clear()`:** rimuovere sempre e solo chiavi con prefisso `atelier_cb_*`.
3. **Zero `onSnapshot`:** **VIETATO** aprire listener realtime `onSnapshot` sul sito pubblico o in dashboard; usare esclusivamente `getDocs` / `getDoc` one-shot.
4. **Query limitate:** ogni query su collezioni potenzialmente crescenti (`products`, `blogPosts`, `messages`) deve includere `limit(...)` esplicito.
5. **Media ottimizzati:** immagini servite via Cloudinary Free Tier o compresse client-side in WebP/JPEG ottimizzato prima dell'upload, con cover + galleria ordinata.

---

## §6 Invarianti Critiche di Dominio, Sicurezza e Fiscalità

1. **Collezioni Firestore ammesse (whitelist chiusa):**
   - `products` — creazioni artigianali (stati: `disponibile | su_ordinazione | solo_esposizione | esaurito`, galleria foto, campi prezzo/promo interni).
   - `categories` — categorie dinamiche localizzate `IT/EN/RU`.
   - `blogPosts` — articoli e novità dell'atelier localizzati `IT/EN/RU`.
   - `settings` — configurazione globale sito, contatti, banner e regime espositivo/fiscale (`SiteSettings`).
   - `messages` — richieste informazioni inviate dal pubblico.
2. **Regole `firestore.rules`:**
   - `read` pubblico consentito su `products`, `categories`, `blogPosts`, `settings`.
   - `create` pubblico validato (schema, lunghezza campi, anti-spam) solo su `messages`.
   - `write` (`create`, `update`, `delete`) su catalogo/blog/settings e `read/update/delete` su `messages` riservati esclusivamente a `request.auth != null && request.auth.token.admin == true`.
3. **Segreti AI Server-Only:** nessuna API key di Google Gemini può mai esistere nel bundle frontend (`VITE_*`). L'Assistente AI (`✨ Genera scheda & Traduci IT/EN/RU`, `📣 Crea testo Promo`) invoca esclusivamente Cloud Functions v2 autenticate con verifica claim `admin`.
4. **Modalità Demo/Mock automatica:** se `.env.local` non contiene le credenziali Firebase, l'app si avvia senza crash caricando un dataset Mock realistico _Atelier Cinzia Bertolucci_ in sola lettura/simulazione locale.
5. **Invariante Legale & Fiscale — Doppia Modalità `SiteSettings` (`businessMode`):**
   Il modello `SiteSettings` **DEVE** prevedere i campi opzionali (con fallback runtime _fail-closed_ ai default privati se assenti sul documento Firestore):
   - `businessMode?: 'portfolio_private' | 'commercial_vat'` (default attivo: **`'portfolio_private'`**)
   - `vatNumber?: string` (Partita IVA — vuota in modalità privata)
   - `showPublicPrices?: boolean` (default `false` in `portfolio_private`)
   - `showPublicPromotions?: boolean` (default `false` in `portfolio_private`)

   - **Modalità A — `portfolio_private` (Default attivo: privata senza Partita IVA):**
     - **Divieti assoluti (ZERO TOLLERANZA):**
       - ❌ **MAI** scrivere _"Regime Forfettario"_ nel sito, nei testi legali o nel footer (il regime forfettario presuppone P.IVA attiva).
       - ❌ **MAI** esporre il Codice Fiscale personale nel footer o nelle pagine pubbliche (non richiesto dall'Art. 35 DPR 633/72 per soggetti privati e rischioso per la privacy).
       - ❌ Nessun carrello, checkout diretto o badge/banner di sconto aggressivi in pubblico (`-20%`, `Acquista ora`).
     - **Comportamento UI pubblico:** sito vetrina e portfolio creativo personale; CTA discreta _"Richiedi informazioni"_ / _"Contattami"_ (WhatsApp localizzato o EmailJS). I campi `price`, `isOnSale`, `salePrice` restano gestibili internamente in `/admin`, ma invisibili al pubblico finché `showPublicPrices` e `showPublicPromotions` sono `false`.
     - **Disclaimer obbligatorio `AppFooter.vue` (via `vue-i18n`):**
       - **IT:** _"Sito vetrina e portfolio personale dedicato alle creazioni artigianali di Cinzia Bertolucci. Il sito ha finalità esclusivamente espositive e non effettua commercio elettronico né vendita diretta online."_
       - **EN:** _"Personal showcase and portfolio dedicated to the handmade creations of Cinzia Bertolucci. This website is for exhibition purposes only and does not conduct e-commerce or direct online sales."_
       - **RU:** _"Персональная витрина и портфолио авторских изделий ручной работы Cinzia Bertolucci. Сайт носит исключительно выставочный характер и не осуществляет электронную коммерцию или прямые онлайн-продажи."_
     - **Link footer sempre presenti:** `Privacy Policy` (informativa GDPR Art. 13 per form contatti/EmailJS), `Cookie Policy` e `© {year} Cinzia Bertolucci`.

   - **Modalità B — `commercial_vat` (Attivabile da `/admin` all'apertura di P.IVA):**
     - Quando `businessMode === 'commercial_vat'` e `vatNumber` è valorizzato: il footer espone automaticamente `P.IVA: {{ vatNumber }}`, sede legale e diciture fiscali pertinenti; diventano attivabili in pubblico prezzi, promozioni (`-X%`) e informativa Codice del Consumo (D.Lgs 206/2005, incluso Art. 59 esclusione recesso per beni confezionati su misura o chiaramente personalizzati).

---

## §7 Deploy Chirurgico Firebase

1. Verificare sempre il progetto attivo con `firebase use` prima di qualsiasi comando remoto.
2. Eseguire deploy granulari mirati:
   - `firebase deploy --only hosting`
   - `firebase deploy --only firestore:rules`
   - `firebase deploy --only functions:<functionName>`
3. Richiedere **conferma esplicita dell'utente** prima di ogni deploy verso l'ambiente di produzione.

---

## §8 Mappa delle 5 Skills Specialistiche (`.agents/skills/`)

| Skill                         | Path                                                  | Dominio di Attivazione                                                                                                                     |
| :---------------------------- | :---------------------------------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------- |
| `senior-architect`            | `.agents/skills/senior-architect/SKILL.md`            | Architettura Quasar 2 SPA, Pinia, Firestore cache-first, media gallery, i18n `IT/EN/RU`, Design System Quiet Luxury                        |
| `senior-business-analyst`     | `.agents/skills/senior-business-analyst/SKILL.md`     | Catalogo artigianale, stati opera, doppia modalità `portfolio_private`/`commercial_vat`, flusso WhatsApp/EmailJS, Assistente AI            |
| `senior-cybersecurity-expert` | `.agents/skills/senior-cybersecurity-expert/SKILL.md` | OWASP Top 10, Auth + JWT Custom Claims, `firestore.rules`, `escapeHTML()`, Supply Chain, rate limiting Cloud Functions AI                  |
| `senior-jurist`               | `.agents/skills/senior-jurist/SKILL.md`               | Compliance fiscale doppia modalità footer, divieto C.F./Forfettario senza P.IVA, GDPR Artt. 6/13/28, Cookie Policy, D.Lgs 206/2005 Art. 59 |
| `senior-qa-engineer`          | `.agents/skills/senior-qa-engineer/SKILL.md`          | Vitest, test Emulator `firestore.rules`, `yarn type-check`, `oxlint`, responsive `320px–1440px`, WCAG AA, audit letture Firestore          |

---

## §9 Anti-Pattern Assoluti (Zero Tolleranza)

- ❌ Commit diretti sul branch `main` o uso di `npm` / `pnpm` al posto di `yarn`.
- ❌ Scrivere il cognome del brand con una sola `c` (deve essere **sempre** `Cinzia Bertolucci`).
- ❌ Esporre _"Regime Forfettario"_, Codice Fiscale personale, prezzi o sconti pubblici quando `businessMode === 'portfolio_private'`.
- ❌ Installare o importare `axios`, `got`, `node-fetch`, `superagent`.
- ❌ Usare `onSnapshot` su Firestore o invocare `localStorage.clear()`.
- ❌ Lasciare `console.log(...)` fuori da `useSecureLogger.ts` o usare `v-html` senza `escapeHTML()`.
- ❌ Esporre API key di Gemini nel client (`VITE_*`) o dichiarare tipi Firestore inline nei `.vue`.
- ❌ Sovrascrivere file in `logicFlow/` senza congelare la versione precedente in `logicFlow/deprecated/`.
