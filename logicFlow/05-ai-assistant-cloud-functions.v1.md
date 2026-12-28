# 05 — Flusso Assistente AI in Dashboard (Cloud Functions v2 + Gemini Flash)

- **Versione Flusso:** `v1`
- **Data Creazione:** `2026-12-28`
- **Data Revisione Codice Collegato:** `2026-12-28`
- **File chiave implementativi:**
  - `src/services/firebase.ts`
  - `src/stores/useAuthStore.ts`
  - `functions/` (Cloud Functions v2 — implementazione Fase 3)

---

## 1. Obiettivo & Perimetro di Sicurezza

Offrire in `/admin` due azioni AI one-click per ridurre drasticamente il tempo di pubblicazione multilingue:

1. **`✨ Genera scheda & Traduci IT/EN/RU`:** trasforma appunti sintetici in italiano (materiali, colori, stile) in titolo, descrizione breve, descrizione editoriale _Quiet Luxury_ e lista materiali tradotti in `LocalizedText { it, en, ru }`.
2. **`📣 Crea testo Promo / Social`:** genera bozze brevi trilingui per post social o (in modalità `commercial_vat`) per `PromoBanner`.

## 2. Architettura Server-Only (Zero Segreti nel Client)

- **Divieto segreti client:** nessuna API key Gemini può essere definita in `.env.local` o con prefisso `VITE_*`.
- **Firebase Secret Manager:** la chiave `GEMINI_API_KEY` è montata esclusivamente lato server via `defineSecret` nelle Cloud Functions v2.
- **Autenticazione & Rate Limiting:**
  1. Le funzioni `onCall` v2 verificano `request.auth?.token?.admin === true` all'ingresso (`permission-denied` altrimenti).
  2. Validazione lunghezza massima degli input (anti prompt-injection e abuso token).
  3. Invocazione esplicita su click utente (mai in background o su keystroke) con `maxInstances` limitato e rate limit per finestra temporale.
  4. Risposta JSON strutturata (`LocalizedText`) validata prima di restituirla alla UI, sempre presentata in anteprima modificabile prima del salvataggio su Firestore.

## 3. Fallback Locale in Mock Mode

Quando l'applicazione gira in locale senza configurazione Firebase/Functions (`!isFirebaseConfigured()`), il client AI espone una risposta simulata deterministica in stile _Quiet Luxury_ (`IT/EN/RU`) così da permettere il collaudo completo dell'interfaccia Admin senza costi né chiamate di rete.
