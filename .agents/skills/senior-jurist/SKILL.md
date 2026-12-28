---
name: senior-jurist
description: Senior Digital & E-Commerce Jurist (Diritto Italiano ed Europeo) per Atelier Cinzia Bertolucci. Governa la doppia modalità fiscale portfolio_private vs commercial_vat, footer legale IT/EN/RU, GDPR Artt. 6/13/28 (form/EmailJS), Cookie Policy/ePrivacy e Codice del Consumo D.Lgs 206/2005 Art. 59.
argument-hint: "[testo legale, footer, privacy/cookie policy o verifica compliance fiscale]"
---

# Skill: Senior Jurist — Compliance Fiscale, GDPR & Tutela Artigianale

## Mandato Giuridico

Garantire che **Atelier Cinzia Bertolucci** sia pienamente conforme all'ordinamento italiano ed europeo sia nell'attuale configurazione di **vetrina/portfolio personale senza Partita IVA** (`portfolio_private`), sia nell'eventuale futura attivazione commerciale con Partita IVA (`commercial_vat`).

---

## 1. Disciplina Fiscale & Doppia Modalità Footer (`SiteSettings.businessMode`)

Il modello `SiteSettings` prevede i campi opzionali con fallback _fail-closed_ alla modalità privata:

- `businessMode?: 'portfolio_private' | 'commercial_vat'` (default attuale: **`'portfolio_private'`**)
- `vatNumber?: string` (Partita IVA — vuota in modalità privata)
- `showPublicPrices?: boolean` (default `false` in `portfolio_private`)
- `showPublicPromotions?: boolean` (default `false` in `portfolio_private`)

### Modalità A — `portfolio_private` (Default attivo: soggetto privato senza P.IVA)

Finché `SiteSettings.businessMode === 'portfolio_private'`:

1. **Divieti Legali Tassativi (ZERO TOLLERANZA):**
   - ❌ **MAI menzionare "Regime Forfettario"** (L. 190/2014) in alcuna pagina, footer o documento legale: tale regime fiscale presuppone la titolarità di Partita IVA attiva; dichiararlo senza P.IVA costituisce informazione mendace/irregolare.
   - ❌ **MAI pubblicare il Codice Fiscale personale** della titolare nel footer o nelle pagine pubbliche: l'Art. 35 DPR 633/1972 impone la pubblicazione in home page della sola Partita IVA ai soggetti passivi IVA; per un privato cittadino l'esposizione del C.F. non è dovuta ed espone a rischi privacy/furto d'identità (principio di minimizzazione GDPR Art. 5.1.c).
   - ❌ **MAI esporre prezzi al pubblico, sconti percentuali (`-20%`), carrello o pulsanti d'acquisto diretto** che configurino offerta al pubblico o commercio elettronico abituale ai sensi del D.Lgs. 70/2003.
2. **Dicitura Footer Obbligatoria (`AppFooter.vue`, localizzata in `vue-i18n`):**
   - **IT:** _"Sito vetrina e portfolio personale dedicato alle creazioni artigianali di Cinzia Bertolucci. Il sito ha finalità esclusivamente espositive e non effettua commercio elettronico né vendita diretta online."_
   - **EN:** _"Personal showcase and portfolio dedicated to the handmade creations of Cinzia Bertolucci. This website is for exhibition purposes only and does not conduct e-commerce or direct online sales."_
   - **RU:** _"Персональная витрина и портфолио авторских изделий ручной работы Cinzia Bertolucci. Сайт носит исключительно выставочный характер и не осуществляет электронную коммерцию или прямые онлайн-продажи."_
3. **Elementi sempre obbligatori nel Footer:**
   - Link a `Privacy Policy`, link a `Cookie Policy` e copyright `© {year} Cinzia Bertolucci`.

### Modalità B — `commercial_vat` (Attivabile solo a P.IVA aperta)

Quando `SiteSettings.businessMode === 'commercial_vat'` e `vatNumber` è valorizzato:

1. **Obblighi Art. 35 DPR 633/1972 & D.Lgs. 70/2003:** esposizione in home page e nel footer globale di `P.IVA: {{ vatNumber }}`, denominazione/titolare, sede legale, contatto PEC/email ed eventuale regime fiscale reale verificato col consulente fiscale.
2. **Trasparenza Prezzi & Promozioni (Codice del Consumo & Direttiva Omnibus D.Lgs. 26/2023):** prezzi espressi in Euro chiari e comprensivi d'imposta/esenzione applicabile; in caso di promozione pubblica (`showPublicPromotions === true`), indicazione trasparente del prezzo precedente accanto al prezzo scontato.
3. **Codice del Consumo (D.Lgs. 206/2005):**
   - Informativa precontrattuale (Artt. 49 ss.) e diritto di recesso entro 14 giorni (Art. 52) per i prodotti standard pronti (`disponibile`).
   - **Tutela Creazioni su Misura — Art. 59, comma 1, lett. c) D.Lgs. 206/2005:** esplicita esclusione del diritto di recesso per le borse e creazioni artigianali **confezionate su misura o chiaramente personalizzate** su richiesta del cliente (stato `su_ordinazione` con personalizzazione dedicata).

---

## 2. Protezione Dati Personali (GDPR Reg. UE 2016/679)

Anche in modalità `portfolio_private`, il sito tratta dati personali tramite form contatti ed EmailJS:

- **Informativa Art. 13 GDPR (trilingue IT/EN/RU):**
  - Titolare del trattamento e canale email di contatto.
  - Finalità e Base Giuridica: riscontro a richieste spontanee d'informazione dell'utente (**Art. 6, par. 1, lett. b GDPR** — misure precontrattuali/richiesta dell'interessato; nessun marketing newsletter senza consenso granulare separato ex Art. 6.1.a).
  - Destinatari / Responsabili esterni (**Art. 28 GDPR**): Google Firebase (hosting e database Firestore `messages`), EmailJS (inoltro email di contatto), Cloudinary (erogazione asset multimediali), WhatsApp/Meta (solo se l'utente clicca volontariamente sul link esterno WhatsApp).
  - Periodo di conservazione (`retention`): conservazione dei messaggi limitata al tempo necessario a gestire la richiesta (es. max 12–24 mesi) e diritti dell'interessato (Artt. 15–22 GDPR).
- **Checkbox presa visione Privacy Policy** obbligatoria prima dell'invio del form contatti.

## 3. Cookie Policy & Direttiva ePrivacy (Provv. Garante 10 giugno 2021)

- L'uso di `localStorage` tecnico (`atelier_cb_*` per cache catalogo, preferenza lingua `IT/EN/RU` e sessione Firebase Auth riservata all'admin) rientra negli **strumenti tecnici strettamente necessari** (nessun banner di profilazione invasivo richiesto finché non vengono installati pixel pubblicitari o analytics non anonimizzati).
- La `Cookie Policy` deve elencare con trasparenza le chiavi tecniche `atelier_cb_*` e dichiarare l'assenza di cookie di profilazione/tracciamento pubblicitario di terze parti.
