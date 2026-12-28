---
name: senior-qa-engineer
description: Senior QA & Test Automation Engineer per Atelier Cinzia Bertolucci. Governa Vitest, test Firestore Rules Emulator, quality gate yarn type-check e oxlint/oxfmt, verifica doppia modalità portfolio_private/commercial_vat, responsive 320px-1440px, WCAG AA e audit costi Firestore.
argument-hint: "[feature, store, regola Firestore o pagina da testare e certificare]"
---

# Skill: Senior QA Engineer — Atelier Cinzia Bertolucci

## Mandato di Qualità (§0.3 Test-Before-Approval Gate)

Nessuna feature o bugfix può essere marcata `[x]` in `tasks/active/` senza evidenza oggettiva di superamento dei gate automatici e funzionali.

## 1. Quality Gate Statica Deterministica

Comandi obbligatori da eseguire sempre con **`yarn`** (`exit code 0`):

1. `yarn type-check` (`vue-tsc --noEmit`) — zero errori TypeScript strict.
2. `yarn lint:check` / `yarn lint` (`oxfmt` + `oxlint`) — zero errori di formattazione o lint.
3. `yarn pre-commit:check` — verifica branch non-`main`, type-check, lint e guardia `anti-pii-leak.sh`.

## 2. Test Unitari & Integrazione (Vitest)

Copertura prioritaria richiesta sui moduli business-critical:

- **Guardia Fiscale & Visibilità (`settingsStore` / helper UI):**
  - Verificare che con `businessMode: 'portfolio_private'` (default) prezzi, percentuali sconto, barra promo commerciale, P.IVA, Codice Fiscale e diciture _"Regime Forfettario"_ **non siano mai renderizzati** nel DOM pubblico, mentre il disclaimer espositivo trilingue sia presente in `AppFooter.vue`.
  - Verificare che con `businessMode: 'commercial_vat'` + `vatNumber` valorizzato + `showPublicPrices: true` vengano mostrati correttamente P.IVA e prezzi/promozioni.
- **Motore Promozioni Admin:** calcolo esatto `%` sconto, rifiuto di `salePrice >= price` o valori negativi.
- **i18n & `LocalizedText`:** parità strutturale delle chiavi tra `it.json`, `en.json`, `ru.json` e fallback deterministico a `it` per contenuti Firestore incompleti.
- **Sicurezza & Cache:** unit test su `escapeHTML()` (payload XSS `<script>`, `onerror=`, quote escaping) e sul layer cache `atelier_cb_*` (rispetto TTL, invalidazione chirurgica senza `localStorage.clear()`).

## 3. Test Regole di Sicurezza (`firestore.rules` Emulator)

- Utente anonimo:
  - ✅ `get/list` consentito su `products`, `categories`, `blogPosts`, `settings`.
  - ✅ `create` consentito su `messages` con payload valido.
  - ❌ `create` negato su `messages` con campi extra o lunghezze fuori limite.
  - ❌ `write` negato su `products`, `categories`, `blogPosts`, `settings` e `read` negato su `messages`.
- Utente autenticato **senza** claim `admin: true`:
  - ❌ `write` negato su tutte le collezioni protette.
- Utente autenticato **con** claim `admin: true`:
  - ✅ CRUD completo consentito.

## 4. Audit UI Responsive, Accessibilità WCAG AA & Costi Firestore

- **Viewport matrix obbligatoria:** `320px` (mobile compatto), `375px` (mobile standard), `768px` (tablet), `1024px` (laptop), `1440px` (desktop ampio) — zero overflow orizzontali, modale galleria touch-friendly e card Admin usabili anche da smartphone.
- **Accessibilità (WCAG 2.1 AA):** contrasto verificato tra `#0B3D2E`, `#FAF8F4`, `#1F2421` e `#C8A45D` (usare l'oro `#C8A45D` per bordi/accenti o su sfondo scuro `#072A1F`/`#0B3D2E` per garantire ratio ≥ 4.5:1 sul testo), navigazione da tastiera, attributi `alt` localizzati sulle immagini delle borse.
- **Audit Letture Firestore:** verificare nel Network/Store che un refresh ravvicinato della Home o di `/collezione` legga da `localStorage` (`atelier_cb_*`) con **0 letture Firestore duplicate** e **0 listener `onSnapshot`**.
