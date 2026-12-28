# 05 — Area Riservata: Auth, JWT Claims, Router Guard, Auto-Logout 15m & `AdminLayout`

- **Obiettivo:** Costruire l'infrastruttura di sicurezza, autenticazione (Firebase Auth + JWT Custom Claim `admin` con fallback Mock Mode persistito su `atelier_cb_mock_admin`), auto-logout per inattività 15 min, Router Guard `/admin/**` e layout/dashboard _Quiet Luxury_ per l'Area Riservata `/admin`.
- **File coinvolti:**
  - `src/services/authService.ts`
  - `src/stores/useAuthStore.ts`
  - `src/composables/useAdminAutoLogout.ts`
  - `src/router/guards.ts`, `src/router/routes.ts`, `src/router/index.ts`
  - `src/layouts/AdminLayout.vue` (293 righe)
  - `src/pages/AdminLoginPage.vue` (284 righe), `src/pages/admin/AdminDashboardPage.vue` (275 righe), `src/pages/admin/AdminSectionPlaceholderPage.vue` (80 righe)
  - `src/i18n/locales/{it,en,ru}.json` (145 / 145 / 145 chiavi)
  - `logicFlow/03-admin-auth-and-crud.v1.md`
- **Test & Quality Gate obbligatori (§0.3):**
  - [x] `yarn type-check` → exit code 0
  - [x] `yarn lint:check` → exit code 0
  - [x] `yarn build` → exit code 0
  - [x] `bash hooks/pre-commit-guard.sh` → exit code 0
  - [x] Limiti righe §4.4 rispettati su tutti i componenti/pagine

---

## Fasi Operative

- [x] Implementati `src/services/authService.ts` e `src/stores/useAuthStore.ts` (Firebase Auth + JWT Custom Claim `admin === true`, `isAuthReady` / `waitUntilReady()`, Mock Mode `atelier_cb_mock_admin`)
- [x] Implementato `src/composables/useAdminAutoLogout.ts` (15 minuti, reset su interazione, cleanup `onUnmounted`)
- [x] Implementato `src/router/guards.ts` (`requireAdminGuard`) e configurate rotte `/admin/**`
- [x] Realizzati `AdminLayout.vue`, `AdminLoginPage.vue`, `AdminDashboardPage.vue` e placeholder puliti per Task 06–07
- [x] Aggiunte chiavi `admin.*` con parità 100% (145/145/145) in `it.json`, `en.json`, `ru.json` e aggiornato `logicFlow/03-admin-auth-and-crud.v1.md`
- [x] Superati tutti i Gate Finali (§0.3)
