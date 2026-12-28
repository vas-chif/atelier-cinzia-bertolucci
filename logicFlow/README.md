# `logicFlow/` — Registro Versionato dei Flussi Applicativi

Questa directory custodisce la documentazione architetturale e comportamentale dei flussi critici di **Atelier Cinzia Bertolucci**, governata dalla regola **AGENTS.md §4.8**.

---

## Regole di Governance (§4.8)

1. **Nomenclatura versionata obbligatoria:**
   `<NN>-<nome-flusso>.v<N>.md` (es. `01-public-catalog-and-i18n.v1.md`).
2. **Header con 4 metadati obbligatori** in cima ad ogni documento:
   - **Versione Flusso:** `v1` (o successiva)
   - **Data Creazione:** `YYYY-MM-DD`
   - **Data Revisione Codice Collegato:** `YYYY-MM-DD`
   - **File chiave implementativi:** elenco dei file reali in `src/` o `functions/`
3. **Divieto di sovrascrittura a freddo (Congelamento):**
   Quando un flusso subisce un cambiamento strutturale che ne altera contratti dati, regole di business o sequenza (`v1` → `v2`), il file `.v1.md` **DEVE essere spostato intatto** in `logicFlow/deprecated/` prima di creare il nuovo `.v2.md`.
   Gli aggiornamenti minori che non cambiano il contratto aggiornano il campo _Data Revisione Codice Collegato_.

---

## Indice dei Flussi Attivi (`v1`)

| ID     | File Versionato                                                                  | Ambito & Responsabilità Principale                                                                                                                                                     | Stato                    |
| :----- | :------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :----------------------- |
| **01** | [01-public-catalog-and-i18n.v1.md](./01-public-catalog-and-i18n.v1.md)           | Caricamento cache-first `atelier_cb_*` (Firestore / Mock fallback), sezioni vetrina, testi autonomi _Chi Sono_, risoluzione trilingue `IT/EN/RU` e regola `portfolio_private`          | Attivo (`v1` — Fase 2)   |
| **02** | [02-whatsapp-email-order-flow.v1.md](./02-whatsapp-email-order-flow.v1.md)       | Canali dell'Atelier sincronizzati 1:1 tra Contatti e Footer (`SiteSettings.channels` / `useAtelierChannels`), WhatsApp localizzato e modulo EmailJS sanitizzato `escapeHTML()`         | Attivo (`v1` — Fase 2)   |
| **03** | [03-admin-auth-and-crud.v1.md](./03-admin-auth-and-crud.v1.md)                   | Ingresso discreto `/admin` (Footer condizionale `showAdminFooterLink`), Firebase Auth + JWT Custom Claim `admin`, Dashboard a Card CRUD, gestione canali/Chi Sono e cache invalidation | Attivo (`v1` — Fase 2/3) |
| **04** | [04-promotions-engine.v1.md](./04-promotions-engine.v1.md)                       | Motore promozioni silente in `portfolio_private`, sblocco controllato in `commercial_vat` + calcolo `%` sconto + predisposizione Stripe Fase 2                                         | Attivo (`v1` — Fase 2/3) |
| **05** | [05-ai-assistant-cloud-functions.v1.md](./05-ai-assistant-cloud-functions.v1.md) | Cloud Functions v2 autenticate (`admin`) verso Gemini Flash (Secret Manager + rate limiting) per schede `IT/EN/RU` e copy social, con fallback Mock Mode                               | Attivo (`v1` — Fase 3)   |
