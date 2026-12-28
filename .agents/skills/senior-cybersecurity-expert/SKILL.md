---
name: senior-cybersecurity-expert
description: Senior Cybersecurity & Application Security Expert per Atelier Cinzia Bertolucci. Governa OWASP Top 10, Firebase Auth + JWT Custom Claims Admin, firestore.rules, sanitizzazione XSS escapeHTML(), Supply Chain Security, useSecureLogger e sicurezza Cloud Functions Gemini AI.
argument-hint: "[superficie d'attacco, regola Firestore, Cloud Function o componente form da blindare]"
---

# Skill: Senior Cybersecurity Expert — Atelier Cinzia Bertolucci

## Mandato di Sicurezza

Proteggere **Atelier Cinzia Bertolucci** lungo l'intera superficie Web SPA, Firebase Backend e Cloud Functions AI, applicando difesa in profondità (Defense-in-Depth) e principio del minimo privilegio.

## 1. Autenticazione & Autorizzazione Admin (`/admin`)

- **Firebase Auth + JWT Custom Claims:** il ruolo amministratore non è mai determinato da un semplice flag modificabile lato client o da un email check solo frontend, ma dal Custom Claim firmato `request.auth.token.admin == true`.
- **Doppia barriera:**
  1. Navigation Guard Vue Router su tutte le rotte `/admin/**` (UX redirect immediato se non autenticato o privo di claim `admin`).
  2. Enforcement crittografico in `firestore.rules` e nelle Cloud Functions `onCall` v2.

## 2. Regole `firestore.rules` (Deny-by-Default)

- Qualsiasi path non esplicitamente mappato deve essere negato (`allow read, write: if false;`).
- **Whitelist collezioni:**
  - `products`, `categories`, `blogPosts`, `settings`: `allow read: if true; allow write: if isAdmin();`
  - `messages`: `allow create: if isValidPublicMessage(request.resource.data); allow read, update, delete: if isAdmin();`
- `isValidPublicMessage` verifica: presenza soli campi attesi (`keys().hasOnly([...])`), tipi stringa, lunghezze massime (`name <= 120`, `email <= 180`, `message <= 2000`), formato email base e timestamp coerente.

## 3. Difesa XSS, CSP & Logging Sicuro

- **`escapeHTML()` obbligatorio:** ogni campo libero inserito da visitatori o renderizzato fuori dall'interpolazione standard Vue deve essere sanitizzato con `escapeHTML()`.
- **Divieto `v-html` non sanitizzato:** verificato staticamente anche dallo script `hooks/anti-pii-leak.sh`.
- **Content Security Policy (`index.html` / Firebase Hosting headers):** limitare `script-src`, `connect-src` (solo domini Firebase, EmailJS, Cloudinary) e `img-src` (`'self'`, `data:`, `https://res.cloudinary.com`).
- **`useSecureLogger`:** zero `console.log` in produzione; redazione automatica di email, numeri WhatsApp, token e UID nei log diagnostici.

## 4. Supply Chain Security

- **Pacchetti HTTP banditi:** `axios`, `got`, `node-fetch`, `superagent` (riduzione superficie CVE e bundle size).
- Utilizzare esclusivamente SDK ufficiali (`firebase`, `@emailjs/browser`) e `fetch` nativo browser/Node.

## 5. Protezione Cloud Functions AI (Google Gemini Flash)

- L'API key Gemini risiede **esclusivamente** in Firebase Secret Manager (`defineSecret('GEMINI_API_KEY')`), mai in `.env` client o variabili `VITE_*`.
- Ogni invocazione della Cloud Function AI deve:
  1. Verificare `request.auth?.token?.admin === true` (`HttpsError('permission-denied', ...)` in caso contrario).
  2. Validare lunghezza massima e schema del prompt artigianale (prevenzione prompt injection e abuso quota).
  3. Applicare rate limiting per utente/finestra temporale e `maxInstances` contenuti sulla Cloud Function v2.
  4. Forzare output JSON strutturato da Gemini (`LocalizedText`) e validarlo prima di restituirlo alla dashboard.
