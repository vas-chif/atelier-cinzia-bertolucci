# 03 — Flussi `logicFlow/*.v1.md`, Canali Sincronizzati & Accesso Discreto `/admin`

- **Obiettivo:** Documentare i 5 flussi applicativi reali in `logicFlow/*.v1.md` (§4.8), introdurre la gestione centralizzata dei canali dell'atelier sincronizzati 1:1 tra Contatti e Footer (`useAtelierChannels.ts`) e predisporre l'accesso discreto `/admin` dal Footer verso `AdminLoginPage.vue`.
- **File coinvolti:**
  - `logicFlow/01-public-catalog-and-i18n.v1.md` .. `logicFlow/05-ai-assistant-cloud-functions.v1.md`, `logicFlow/README.md`
  - `src/types/settings.ts`, `src/types/index.ts`, `src/data/mock-settings.ts`, `src/services/settingsService.ts`, `src/stores/useSettingsStore.ts`
  - `src/composables/useAtelierChannels.ts`, `src/composables/useWhatsApp.ts`
  - `src/components/layout/AppFooter.vue`, `src/components/contact/ContactFormCard.vue`, `src/pages/HomePage.vue`, `src/pages/AdminLoginPage.vue`, `src/router/routes.ts`
  - `src/i18n/locales/it.json`, `src/i18n/locales/en.json`, `src/i18n/locales/ru.json`
- **Test & Quality Gate obbligatori (§0.3):**
  - [x] `yarn type-check` → exit code 0
  - [x] `yarn lint` / `yarn lint:check` → exit code 0
  - [x] `yarn build` → exit code 0

---

## Fasi Operative

- [x] Creati i 5 file versionati `logicFlow/*.v1.md` con i 4 metadati §4.8 e aggiornato `logicFlow/README.md`
- [x] Esteso `SiteSettings` (`AtelierChannelConfig`, `channels`, `showAdminFooterLink`, `about`) e aggiornati mock data + store/servizio
- [x] Creato `src/composables/useAtelierChannels.ts` e sincronizzati 1:1 `AppFooter.vue` e `ContactFormCard.vue`
- [x] Aggiunto link discreto `/admin` nel Footer (controllato da `showAdminFooterLink`) + pagina `AdminLoginPage.vue` + rotta `/admin`
- [x] Superati `yarn type-check`, `yarn lint`, `yarn build`
