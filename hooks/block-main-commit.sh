#!/usr/bin/env bash
# ==============================================================================
# Guardia Git: blocca commit diretti sul branch 'main' (o 'master')
# Progetto: Atelier Cinzia Bertolucci
# Autore: Vasile Chifeac
# ==============================================================================
set -euo pipefail

CURRENT_BRANCH="$(git symbolic-ref --short HEAD 2>/dev/null || echo 'detached')"

if [[ "${CURRENT_BRANCH}" == "main" || "${CURRENT_BRANCH}" == "master" ]]; then
  echo "❌ [GOVERNANCE BLOCK] Commit diretto su '${CURRENT_BRANCH}' VIETATO (AGENTS.md §1)."
  echo "👉 Passa al branch di sviluppo con: git checkout develop"
  exit 1
fi

echo "✅ [BRANCH GUARD] Branch attivo consentito: '${CURRENT_BRANCH}'"
exit 0
