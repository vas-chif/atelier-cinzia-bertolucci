---
paths:
  - "src/components/**"
  - "src/pages/**"
  - "src/layouts/**"
  - "src/composables/**"
---

# Rule 02 — Vue 3, Quasar 2 & Quiet Luxury Architecture

Regola vincolante per layout, pagine, componenti UI e composables di **Atelier Cinzia Bertolucci**.

## 1. Struttura Rigida dei File `.vue`

1. Ordine blocchi invariabile: `<script setup lang="ts">` → `<template>` → `<style scoped lang="scss">`.
2. Ordine gruppi di `import`:
   - Vue / Router / Pinia / `vue-i18n`
   - Quasar
   - SDK ammessi (`firebase/*`, `@emailjs/browser`)
   - `import type` da `src/types/*`
   - Store / Services / Composables / Utils
   - Componenti `.vue` / Asset
3. Header JSDoc con `@author Vasile Chifeac` e commento di chiusura `/*end functionName*/` su ogni funzione.

## 2. Limiti Dimensionali & Separazione Responsabilità

- `<script setup>`: **≤ 250 righe** (`< 80` nelle pagine legali/statiche).
- Componenti UI (`src/components/**`): **≤ 400 righe**.
- Pagine orchestratrici (`src/pages/**`): **≤ 600 righe**.
- Pagine legali/statiche: **≤ 1.200 righe**.
- Composables/moduli `.ts`: **≤ 500 righe**.
- Zero tipi Firestore/dominio dichiarati inline nei componenti: importare sempre da `src/types/*.ts`.

## 3. Internazionalizzazione Trilingue (`IT / EN / RU`)

- Nessun testo statico hardcoded nei template: usare `$t('...')` / `t('...')` con chiavi speculari in `src/i18n/locales/{it,en,ru}.json`.
- Per i campi dinamici Firestore (`LocalizedText { it, en, ru }`), risolvere la lingua attiva con fallback deterministico a `it` se una traduzione è vuota.
- Le CTA WhatsApp ed EmailJS devono precompilare il messaggio nella lingua attiva dell'utente (`it`, `en` o `ru`).

## 4. Design System "Quiet Luxury Artigianale" & Visibilità Fiscale

- Palette ufficiale: Verde Smeraldo `#0B3D2E` (`#072A1F` dark), Oro Champagne `#C8A45D`, Sfondo Avorio `#FAF8F4`, Superficie Card `#FFFFFF`, Testo Grafite `#1F2421`.
- Font: `Cormorant Garamond` per heading editoriali, `Plus Jakarta Sans` per body, filtri e controlli dashboard.
- Rispettare sempre `SiteSettings.businessMode`: in modalità default `'portfolio_private'` (o quando `showPublicPrices` / `showPublicPromotions` sono `false`), i componenti pubblici **non devono mai renderizzare prezzi, percentuali di sconto, banner promo commerciali, Codice Fiscale o diciture "Regime Forfettario"**, mostrando solo CTA informative discrete.
