# 02 — Flusso Canali dell'Atelier, Richieste WhatsApp & Modulo EmailJS

- **Versione Flusso:** `v1`
- **Data Creazione:** `2026-12-28`
- **Data Revisione Codice Collegato:** `2026-12-28`
- **File chiave implementativi:**
  - `src/types/settings.ts`
  - `src/data/mock-settings.ts`
  - `src/composables/useAtelierChannels.ts`
  - `src/composables/useWhatsApp.ts`
  - `src/composables/useEmailContact.ts`
  - `src/services/messageService.ts`
  - `src/stores/useMessagesStore.ts`
  - `src/pages/admin/AdminMessagesPage.vue`
  - `src/components/admin/AdminSettingsChannelsSection.vue`
  - `src/utils/security.ts`
  - `src/components/contact/ContactFormCard.vue`
  - `src/components/layout/AppFooter.vue`
  - `src/components/catalog/ProductModal.vue`

---

## 1. Sorgente Unica dei Canali dell'Atelier (`SiteSettings.channels`)

Tutti i punti di contatto e i canali social sono centralizzati in `SiteSettings.channels` con schema uniforme:

```ts
export interface AtelierChannelConfig {
  enabled: boolean;
  value: string; // email, numero WhatsApp internazionale, o URL social
}
```

Canali supportati: `email`, `whatsapp`, `instagram`, `facebook`, `pinterest`.

## 2. Sincronizzazione 1:1 tra Sezione Contatti e Footer

- Il composable `useAtelierChannels()` è l'**unica sorgente computata** per l'interfaccia pubblica.
- Filtra rigorosamente i canali con condizione `enabled === true && value.trim().length > 0`.
- Sia `ContactFormCard.vue` (sezione **Contatti**) sia `AppFooter.vue` (**Footer**) consumano `activeChannels` dallo stesso composable:
  - Disattivare o svuotare un canale (es. `facebook.enabled = false` o `pinterest.value = ""`) lo rimuove simultaneamente da Contatti e Footer.
  - Se `whatsapp` è disabilitato o vuoto, anche la CTA rapida WhatsApp nella sezione Contatti viene nascosta automaticamente.

## 3. Flusso Richiesta Informazioni via WhatsApp

1. L'utente clicca _"Richiedi informazioni su WhatsApp"_ da `ProductModal.vue` o da `ContactFormCard.vue`.
2. `useWhatsApp().buildWhatsAppUrl(product?)` legge il numero normalizzato (solo cifre) da `SiteSettings.channels.whatsapp.value` (con fallback a `contact.whatsappNumber`).
3. Precompila il testo nella lingua attiva (`it`, `en` o `ru`) includendo titolo localizzato e slug dell'opera quando invocato dalla modale prodotto, aprendo `https://wa.me/<numero>?text=...` con `noopener,noreferrer`.

## 4. Flusso Richiesta Informazioni via EmailJS & Firestore `messages`

1. Il form in `ContactFormCard.vue` valida i campi obbligatori (`name`, `email`, `message`) e la checkbox di presa visione della `Privacy Policy` (GDPR Art. 13).
2. `useEmailContact().sendContactRequest()` sanitizza integralmente ogni campo testuale tramite `sanitizeContactMessage()` / `escapeHTML()` (`src/utils/security.ts`) per prevenire XSS.
3. **Recapito:**
   - Se le variabili `VITE_EMAILJS_*` sono configurate, invia l'email tramite `@emailjs/browser`.
   - Se Firebase è configurato, salva copia in Firestore `messages` (`create` pubblico validato).
   - In **Mock Mode locale**, registra la richiesta in `localStorage` sotto chiave `atelier_cb_mock_messages` (max 100 record, consultabili subito in `/admin/messages`, mai `localStorage.clear()`).
