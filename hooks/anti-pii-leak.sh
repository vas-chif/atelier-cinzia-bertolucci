#!/usr/bin/env bash
# ==============================================================================
# Guardia Sicurezza & Anti-PII Leak sui file .ts e .vue in staging
# Blocca: import axios, localStorage.clear(), console.log() (escluso useSecureLogger.ts)
#         e direttive v-html prive di escapeHTML/sanitize.
# Progetto: Atelier Cinzia Bertolucci
# Autore: Vasile Chifeac
# ==============================================================================
set -euo pipefail

STAGED_FILES="$(git diff --cached --name-only --diff-filter=ACM | grep -E '\.(ts|vue)$' || true)"

if [[ -z "${STAGED_FILES}" ]]; then
  echo "✅ [SECURITY GUARD] Nessun file .ts/.vue in staging da scansionare."
  exit 0
fi

VIOLATIONS=0

while IFS= read -r FILE; do
  [[ -z "${FILE}" || ! -f "${FILE}" ]] && continue

  # 1. Divieto Supply Chain: import axios
  if grep -nE "(import[[:space:]].*from[[:space:]]+['\"]axios['\"]|import[[:space:]]+['\"]axios['\"]|require\(['\"]axios['\"]\))" "${FILE}"; then
    echo "❌ [SUPPLY CHAIN] Trovato import vietato 'axios' in: ${FILE} (AGENTS.md §3)"
    VIOLATIONS=$((VIOLATIONS + 1))
  fi

  # 2. Divieto localStorage.clear()
  if grep -nF "localStorage.clear(" "${FILE}"; then
    echo "❌ [CACHE SAFETY] Trovato 'localStorage.clear()' vietato in: ${FILE} (usare solo chiavi atelier_cb_*)"
    VIOLATIONS=$((VIOLATIONS + 1))
  fi

  # 3. Divieto console.log( fuori da useSecureLogger.ts
  if [[ "$(basename "${FILE}")" != "useSecureLogger.ts" ]]; then
    if grep -nF "console.log(" "${FILE}"; then
      echo "❌ [PII / LOGGING] Trovato 'console.log(' vietato in: ${FILE} (usare useSecureLogger)"
      VIOLATIONS=$((VIOLATIONS + 1))
    fi
  fi

  # 4. Divieto v-html non sanitizzato con escapeHTML / sanitize
  if grep -nF "v-html=" "${FILE}" | grep -vE "(escapeHTML|sanitize)" >/dev/null 2>&1; then
    grep -nF "v-html=" "${FILE}" | grep -vE "(escapeHTML|sanitize)" || true
    echo "❌ [XSS GUARD] Trovato 'v-html' non sanitizzato con escapeHTML() in: ${FILE} (AGENTS.md §3)"
    VIOLATIONS=$((VIOLATIONS + 1))
  fi
done <<< "${STAGED_FILES}"

if [[ "${VIOLATIONS}" -gt 0 ]]; then
  echo "⛔ [SECURITY GUARD] Rilevate ${VIOLATIONS} violazioni bloccanti. Correggi prima del commit."
  exit 1
fi

echo "✅ [SECURITY GUARD] Controllo anti-PII, XSS e Supply Chain superato."
exit 0
