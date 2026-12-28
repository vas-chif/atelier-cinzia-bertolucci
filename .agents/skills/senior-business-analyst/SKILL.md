---
name: senior-business-analyst
description: Senior Business Analyst per Atelier Cinzia Bertolucci. Modella catalogo borse artigianali, stati disponibilità, doppia modalità portfolio_private vs commercial_vat, promozioni, richieste via WhatsApp/EmailJS, predisposizione Stripe e flussi Assistente AI.
argument-hint: "[flusso funzionale, regola di catalogo, stato prodotto o requisito admin]"
---

# Skill: Senior Business Analyst — Atelier Cinzia Bertolucci

## Mandato Funzionale

Tradurre l'identità artigianale di **Cinzia Bertolucci** in flussi utente intuitivi, eleganti sul fronte pubblico e rapidissimi da gestire in autonomia nella Dashboard Admin a Card.

## 1. Modello Catalogo Artigianale & Stati Opera

Ogni creazione in `products` rappresenta un pezzo unico o una piccola serie fatta a mano:

- **Stati ammessi (`ProductStatus`):**
  - `disponibile` — creazione pronta; contattabile subito per informazioni/richiesta.
  - `su_ordinazione` — realizzabile su richiesta artigianale (con tempi indicativi di lavorazione).
  - `solo_esposizione` — opera d'archivio/portfolio mostrata per valorizzare maestria e stile, non richiedibile come replica identica.
  - `esaurito` — pezzo unico non più disponibile, mantenuto in vetrina storica se desiderato.
- **Sezione "Chi Sono":** focalizzata esclusivamente su visione creativa, scelta dei materiali, cura delle cuciture e valore del fatto a mano (nessun riferimento commerciale improprio).

## 2. Doppia Modalità Operativa (`SiteSettings.businessMode`)

Il sistema separa la **gestione interna** in `/admin` dalla **visibilità pubblica** sul sito tramite i campi opzionali di `SiteSettings` (con fallback _fail-closed_ ai default privati):

- `businessMode?: 'portfolio_private' | 'commercial_vat'` (default attuale: **`'portfolio_private'`**)
- `vatNumber?: string` (Partita IVA — vuota in modalità privata)
- `showPublicPrices?: boolean` (default `false` in `portfolio_private`)
- `showPublicPromotions?: boolean` (default `false` in `portfolio_private`)

### Modalità A — `portfolio_private` (Attiva di default)

- Sul sito pubblico il catalogo agisce come **portfolio espositivo personale**: nessun prezzo, nessuno sconto `-X%`, nessuna barra promo commerciale, nessun carrello o pulsante _"Acquista ora"_.
- CTA pubblica sobria ed elegante su dettaglio opera: **"Richiedi informazioni"** / **"Contattami"**.
- In `/admin`, Cinzia può comunque inserire e aggiornare `price`, `isOnSale`, `salePrice` e preparare testi promo: i dati restano salvati e pronti per il futuro passaggio commerciale senza dover ricatalogare i prodotti.

### Modalità B — `commercial_vat` (Evoluzione con P.IVA)

- Attivando `commercial_vat` (con `vatNumber` compilata) e abilitando `showPublicPrices` / `showPublicPromotions` in `AdminSettings`:
  - Le card e la modale dettaglio mostrano prezzo in Euro (con `priceInCents` / formato pronto per **Stripe** Fase 2).
  - Il toggle rapido `In Promo` su ogni card Admin calcola automaticamente la percentuale di sconto `discountPercent = Math.round(((price - salePrice) / price) * 100)` (validando `0 < salePrice < price`) ed espone eventuale barra promo globale.

## 3. Flusso Contatto & Richiesta Informazioni (`IT / EN / RU`)

- **WhatsApp CTA:** genera deep-link `https://wa.me/<numero>?text=...` con messaggio precompilato nella lingua attiva (`it`, `en`, `ru`) contenente titolo della creazione e codice/slug.
- **Form Contatti / EmailJS:** invia notifica via `@emailjs/browser` e registra copia in Firestore `messages` con input sanitizzato, lingua utente e riferimento opera opzionale.

## 4. Workflow Assistente AI in Dashboard (`/admin`)

Due azioni one-click per semplificare il lavoro quotidiano dell'artigiana:

1. **`✨ Genera scheda & Traduci IT/EN/RU`:** a partire da pochi appunti grezzi in italiano (materiali, colori, ispirazione), genera descrizione raffinata in stile _Quiet Luxury_ e traduce simultaneamente titolo e descrizione in Italiano, Inglese e Russo (`LocalizedText`), lasciando sempre anteprima modificabile prima del salvataggio.
2. **`📣 Crea testo Promo`:** genera bozze brevi ed eleganti trilingui per banner o social post partendo dai prodotti selezionati o da un tema stagionale.
