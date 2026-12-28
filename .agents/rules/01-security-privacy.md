---
paths:
  - "src/services/**"
  - "src/stores/**"
  - "src/utils/**"
  - "functions/**"
  - "firestore.rules"
---

# Rule 01 — Security, Auth & Privacy Governance

Regola vincolante per servizi dati, store Pinia, utility, Cloud Functions v2 e `firestore.rules` di **Atelier Cinzia Bertolucci**.

## 1. Autenticazione Admin & Controllo Accessi

- La dashboard `/admin` utilizza **Firebase Authentication** combinata con **JWT Custom Claims** (`token.admin === true`).
- La sola autenticazione client non basta mai: ogni scrittura su `products`, `categories`, `blogPosts`, `settings` e ogni lettura/modifica su `messages` **DEVE** essere validata in `firestore.rules` tramite `request.auth != null && request.auth.token.admin == true`.
- Ogni Cloud Function AI in `functions/` deve verificare `request.auth?.token?.admin === true` all'ingresso prima di invocare Google Gemini Flash, applicando timeout, validazione input e rate limiting.

## 2. Prevenzione XSS & Sanitizzazione Input

- Qualsiasi dato testuale proveniente da utenti pubblici (form contatti, EmailJS, collezione `messages`, parametri URL) deve passare per `escapeHTML()` in `src/utils/`.
- È vietato l'uso di `v-html` su contenuti dinamici non sanitizzati. Preferire interpolazione Mustache `{{ ... }}` e paragrafi strutturati.

## 3. Logging Sicuro & Prevenzione PII Leak

- Vietato usare `console.log`, `console.info` o `console.debug` direttamente nei moduli applicativi (bloccato da `hooks/anti-pii-leak.sh`).
- Tutto il logging passa per `src/utils/useSecureLogger.ts`, che disabilita i log verbosi in produzione e maschera email, telefoni, token JWT e payload utente.

## 4. Supply Chain & Segreti

- **Vietati** pacchetti HTTP superflui: `axios`, `got`, `node-fetch`, `superagent`. Usare esclusivamente Firebase SDK, `@emailjs/browser` e `fetch` nativo dove indispensabile.
- Nessuna chiave privata o API key Gemini può essere prefissata con `VITE_`. In `.env.local` risiedono solo configurazioni pubbliche client Firebase/EmailJS/Cloudinary unsigned preset; i segreti Gemini vivono in Firebase Secret Manager (`defineSecret`).
