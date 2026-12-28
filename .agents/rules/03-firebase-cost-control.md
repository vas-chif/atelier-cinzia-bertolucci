---
paths:
  - "src/services/**"
  - "src/stores/**"
  - "src/composables/**"
  - "functions/**"
---

# Rule 03 — Firebase Cost Control & Cache-First Data Layer

Regola vincolante per mantenere i costi operativi di **Atelier Cinzia Bertolucci** prossimi a **~€0/mese** (entro le soglie gratuite Firebase/Cloudinary).

## 1. Divieto Assoluto di Realtime Listeners (`onSnapshot`)

- **VIETATO** utilizzare `onSnapshot` in qualsiasi servizio pubblico o amministrativo.
- Tutte le letture Firestore devono avvenire tramite chiamate one-shot `getDocs` o `getDoc`.

## 2. Architettura Cache-First in `localStorage`

- Le collezioni a lettura frequente (`products`, `categories`, `blogPosts`, `settings`) devono essere cachate in `localStorage` con prefisso obbligatorio `atelier_cb_*` (es. `atelier_cb_products_v1`, `atelier_cb_settings_v1`) e timestamp `expiresAt` (TTL).
- **VIETATO** invocare `localStorage.clear()`: l'invalidazione cache deve rimuovere selettivamente solo le chiavi `atelier_cb_*` interessate.
- Ogni operazione di scrittura riuscita in `/admin` (creazione/modifica/eliminazione prodotto, post, categoria o `SiteSettings`) aggiorna lo store Pinia e invalida immediatamente la relativa chiave `atelier_cb_*`.

## 3. Query Disciplinate & Modalità Mock

- Ogni query `getDocs` su `products`, `blogPosts` e `messages` deve specificare un `limit(N)` esplicito e ordinamento deterministico.
- Se le variabili Firebase in `.env.local` non sono configurate, il data layer attiva automaticamente il **Mock Provider locale** senza errori di rete né tentativi ripetuti verso Firebase.

## 4. Ottimizzazione Media & Cloud Functions AI

- Le immagini caricate da `/admin` devono essere compresse/ridimensionate in WebP/JPEG ottimizzato prima dell'upload (Cloudinary Free Tier) con lazy loading (`loading="lazy"`) nelle griglie catalogo.
- Le chiamate a Google Gemini Flash partono solo su azione esplicita dell'admin (click pulsante AI), mai in background o ad ogni keystroke.
