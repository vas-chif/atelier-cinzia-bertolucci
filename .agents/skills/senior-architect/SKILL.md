---
name: senior-architect
description: Principal Full-Stack & Frontend Architect per Atelier Cinzia Bertolucci. Progetta e revisiona architettura Quasar 2 SPA (Vite), Vue 3 strict TypeScript, Pinia cache-first, Firestore, gallerie media Cloudinary/WebP, i18n IT/EN/RU, Mock Mode e Design System Quiet Luxury Artigianale.
argument-hint: "[modulo, componente o decisione architetturale da progettare/revisionare]"
---

# Skill: Senior Architect — Atelier Cinzia Bertolucci

## Mandato Architetturale

Garantire un'architettura SPA snella, manutenibile, type-safe e a costo infrastrutturale ~€0/mese per **Atelier Cinzia Bertolucci**, rispettando integralmente `AGENTS.md` e `.agents/rules/02-vue-quasar-architecture.md`.

## 1. Architettura Applicativa & Struttura Layer

- **Presentazione (`src/layouts/`, `src/pages/`, `src/components/`):**
  - Separazione netta tra `PublicLayout.vue` (vetrina editoriale + `AppFooter.vue` adattivo) e `AdminLayout.vue` (dashboard a Card protetta da guard Auth + claim `admin`).
  - Componenti `.vue` con ordine fisso `<script setup lang="ts">` → `<template>` → `<style scoped lang="scss">` e rispetto tassativo dei limiti di riga (`<script>` ≤ 250, UI ≤ 400, pagine ≤ 600).
- **Stato (`src/stores/`):**
  - Store Pinia modulari (`catalogStore`, `blogStore`, `settingsStore`, `authStore`) che espongono getter reattivi già filtrati in base a `SiteSettings.businessMode`, `showPublicPrices` e `showPublicPromotions`.
- **Data & Cache Layer (`src/services/`):**
  - Pattern **Repository + Adapter** con switch trasparente tra **Firebase Firestore Provider** e **Local Mock Provider** (attivo automaticamente quando `.env.local` non espone le chiavi Firebase).
  - Cache-first su `localStorage` con chiavi `atelier_cb_*`, TTL esplicito, zero `onSnapshot` e zero `localStorage.clear()`.
- **Dominio Tipizzato (`src/types/`):**
  - Unica sorgente di verità per `Product`, `Category`, `BlogPost`, `SiteSettings`, `ContactMessage`, `ProductMediaItem`, `LocalizedText { it: string; en: string; ru: string }`.

## 2. Media Pipeline & Gallerie Multi-Foto

- Ogni opera supporta una galleria ordinata di immagini (`coverImageUrl` + array `gallery[]` con `order`, `url`, `publicId`, `alt: LocalizedText`).
- Upload da `/admin` tramite Cloudinary Free Tier (preset unsigned ristretto o firma Cloud Function) preceduto da compressione client-side Canvas/WebP (target ≤ 250–350 KB per foto catalogo) per massimizzare LCP e risparmiare banda.

## 3. Internazionalizzazione (`IT / EN / RU`)

- UI statica gestita via `vue-i18n` in `src/i18n/locales/{it,en,ru}.json`.
- Helper centralizzato `useLocalizedContent()` per risolvere `LocalizedText` nella lingua corrente con catena di fallback `currentLocale -> it -> en`.

## 4. Design System "Quiet Luxury Artigianale"

- **Token Colore:**
  - Primary Emerald: `#0B3D2E` (hover/dark `#072A1F`)
  - Accent Champagne Gold: `#C8A45D`
  - Canvas Warm Ivory: `#FAF8F4`
  - Surface Pure Card: `#FFFFFF`
  - Ink Graphite: `#1F2421`
- **Tipografia:** `Cormorant Garamond` per titoli/hero editoriali con spaziatura ariosa; `Plus Jakarta Sans` per navigazione, badge, filtri e dashboard admin.
- **Direzione Fotografica:** scatti lifestyle emozionali in Hero/sezioni narrative; sfondi neutri, puliti e coerenti per le card della collezione `/collezione`.

## Checklist di Revisione Architetturale

1. Nessun tipo di dominio è definito dentro un `.vue`?
2. Il modulo funziona sia con Firebase reale sia in Mock Mode senza `.env.local`?
3. La UI pubblica rispetta `SiteSettings.businessMode` nascondendo prezzi/promo in `portfolio_private`?
4. Nessun listener `onSnapshot` o client HTTP vietato (`axios`) è stato introdotto?
