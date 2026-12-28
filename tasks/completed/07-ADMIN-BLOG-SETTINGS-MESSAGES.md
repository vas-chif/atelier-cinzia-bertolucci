# 07 — Dashboard Admin: CRUD Journal/News, `AdminSettings` & Inbox Messaggi

- **Obiettivo:** Completare le viste operative `/admin/blog` (CRUD articoli IT/EN/RU con copertina WebP/Cloudinary), `/admin/settings` (modifica autonoma Hero & Chi Sono, toggle 1:1 Canali Contatti/Footer, `showAdminFooterLink`, switch legale `portfolio_private` ↔ `commercial_vat` con validazione P.IVA) e `/admin/messages` (inbox richieste con filtri e sync diretto con `useEmailContact` e KPI Dashboard).
- **File coinvolti:**
  - `src/types/{blog,settings,message,index}.ts`
  - `src/services/{blogService,settingsService,messageService}.ts` (259, 179, 180 righe)
  - `src/stores/{useBlogStore,useSettingsStore,useMessagesStore}.ts` (151, 117, 80 righe)
  - `src/composables/useEmailContact.ts` (134 righe)
  - `src/components/admin/{AdminBlogFormModal,AdminSettingsContentSection,AdminSettingsChannelsSection,AdminSettingsLegalSection}.vue` (284, 235, 154, 200 righe)
  - `src/pages/admin/{AdminBlogPage,AdminSettingsPage,AdminMessagesPage,AdminDashboardPage}.vue` (327, 215, 265, 255 righe), `src/pages/HomePage.vue` (461 righe), `src/router/routes.ts`
  - `src/i18n/locales/{it,en,ru}.json` (246 / 246 / 246 chiavi), `logicFlow/{02,03}*.v1.md`, `tasks/active/00-MASTER-CHECKLIST-ADMIN-AND-LAUNCH.md`
- **Test & Quality Gate obbligatori (§0.3):**
  - [x] `yarn type-check` → exit code 0
  - [x] `yarn lint:check` → exit code 0
  - [x] `yarn build` → exit code 0
  - [x] `bash hooks/pre-commit-guard.sh` → exit code 0
  - [x] Parità 100% chiavi `it.json === en.json === ru.json` (246/246/246)
  - [x] Limiti righe §4.4 rispettati su tutti i nuovi/modificati file `.vue` e `.ts`

---

## Fasi Operative

- [x] Estesi `blogService.ts` / `useBlogStore.ts` (CRUD + Mock `atelier_cb_mock_blog_v1` + invalidazione `atelier_cb_blog_v1`) e creati `AdminBlogPage.vue` + `AdminBlogFormModal.vue`
- [x] Estesi `settingsService.ts` / `useSettingsStore.ts` (salvataggio fail-closed + invalidazione `atelier_cb_settings_v1`) e creati `AdminSettingsPage.vue` + 3 sotto-componenti modulari
- [x] Creati `messageService.ts`, `useMessagesStore.ts`, `AdminMessagesPage.vue` e sincronizzati `useEmailContact.ts` (`atelier_cb_mock_messages`) + KPI `AdminDashboardPage.vue`
- [x] Collegati Hero/Chi Sono dinamici in `HomePage.vue`, aggiornate rotte, i18n `IT/EN/RU`, `logicFlow/02` + `03` e Master Checklist Task 09 (`<q-skeleton>` Zero-CLS)
- [x] Superati tutti i Gate Finali (§0.3)
