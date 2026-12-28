#!/usr/bin/env bash
# ==============================================================================
# Pre-Commit Orchestrator Deterministico
# Sequenza: block-main-commit -> type-check -> lint -> anti-pii-leak
# Progetto: Atelier Cinzia Bertolucci
# Autore: Vasile Chifeac
# ==============================================================================
set -euo pipefail

ROOT_DIR="$(git rev-parse --show-toplevel)"
cd "${ROOT_DIR}"

# Carica NVM in shell non-interattive (IDE / Git hooks) per garantire Node >= 22.12
export NVM_DIR="${NVM_DIR:-$HOME/.nvm}"
if [[ -s "${NVM_DIR}/nvm.sh" ]]; then
  # shellcheck disable=SC1091
  . "${NVM_DIR}/nvm.sh"
fi

echo "🔒 [PRE-COMMIT] Avvio Quality & Security Gate — Atelier Cinzia Bertolucci (Node $(node -v))..."

# 1. Verifica branch (blocca main)
bash "${ROOT_DIR}/hooks/block-main-commit.sh"

# 2. TypeScript strict check
if node --input-type=module -e "import fs from 'node:fs'; const p = JSON.parse(fs.readFileSync('./package.json', 'utf8')); process.exit(p.scripts?.['type-check'] ? 0 : 1)"; then
  echo "🔎 [TYPE-CHECK] Esecuzione yarn type-check..."
  yarn type-check
else
  echo "🔎 [TYPE-CHECK] Esecuzione vue-tsc --noEmit..."
  yarn vue-tsc --noEmit
fi

# 3. Linter & Formatter (oxfmt + oxlint)
echo "🧹 [LINT] Esecuzione yarn lint..."
yarn lint

# 4. Scansione sicurezza file in staging
bash "${ROOT_DIR}/hooks/anti-pii-leak.sh"

echo "✅ [PRE-COMMIT] Tutte le guardie superate con successo."
exit 0
