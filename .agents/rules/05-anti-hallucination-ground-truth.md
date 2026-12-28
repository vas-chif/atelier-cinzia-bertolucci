---
paths:
  - "**"
---

# Rule 05 — Anti-Hallucination & Ground Truth ("Il Prompt Propone, il Codice Decide")

Regola globale epistemica per prevenire allucinazioni tecniche, regressioni e disallineamenti di schema in **Atelier Cinzia Bertolucci**.

## 1. Principio "Il Prompt Propone, il Codice Decide"

- Prima di importare un tipo, invocare un composable, leggere una chiave i18n o riferirsi a uno script, l'agente **DEVE** ispezionare i file reali presenti nel repository (`package.json`, `quasar.config.ts`, `src/types/*.ts`, `src/i18n/**`, `firestore.rules`).
- Se un prompt ipotizza un nome di funzione, campo o script che differisce dall'implementazione reale già presente nel codebase, fa fede il codice reale: l'agente segnala la discrepanza nel blocco **§0 Explain-Before-Doing** prima di procedere.

## 2. Zero Invenzione di Schemi, API o Dipendenze

- **Vietato** inventare campi Firestore non dichiarati in `src/types/` o collezioni fuori dalla whitelist (`products`, `categories`, `blogPosts`, `settings`, `messages`).
- **Vietato** importare pacchetti non presenti in `package.json` senza averne prima motivato e verificato l'installazione con `yarn add`.
- **Vietato** assumere variabili d'ambiente non verificate: prevedere sempre validazione runtime e fallback sicuro alla modalità Mock locale quando `.env.local` è incompleto.

## 3. Coerenza Ortografica e Legale Invariante

- Verificare sempre l'esatta grafia del brand **Atelier Cinzia Bertolucci** (doppia `cc` obbligatoria ovunque: codice, i18n, metadati SEO, footer, mock data).
- Verificare sempre lo stato di `SiteSettings.businessMode` prima di esporre qualsiasi dato economico o fiscale sul frontend pubblico.
