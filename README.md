# Atelier Cinzia Bertolucci

Sito vetrina/portfolio _Quiet Luxury Artigianale_ trilingue (`IT / EN / RU`) + Dashboard Admin autonoma (`/admin`), costruito con **Quasar v2 (Vite)**, **Vue 3**, **TypeScript strict**, **Pinia**, **Firebase** e **Mock Mode locale automatica**.

## Requisiti & Comandi (`yarn`)

```bash
nvm use 22
yarn install --ignore-engines
yarn dev           # Avvio locale (Mock Mode automatica se .env.local è assente)
yarn type-check    # Verifica TypeScript strict (vue-tsc --noEmit)
yarn lint:check    # Verifica formattazione e lint (oxfmt + oxlint)
yarn test          # Suite unit test Vitest
yarn build         # Build SPA di produzione in dist/spa
```

## Flusso Branch & Deploy Automatico da Git

- **`develop`:** branch di sviluppo quotidiano (protetto da `hooks/pre-commit-guard.sh` e `.github/workflows/ci.yml`).
- **`main`:** branch di produzione (riceve solo merge validati da `develop`); ogni push su `main` esegue i Quality Gate e, una volta configurato il secret GitHub `FIREBASE_SERVICE_ACCOUNT_ATELIER`, effettua il deploy automatico su **Firebase Hosting** (`.github/workflows/firebase-deploy.yml`).
