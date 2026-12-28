# 08A — SEO Multilingua (`IT/EN/RU`), JSON-LD `portfolio_private` & `<q-skeleton>` Zero-CLS

- **Obiettivo:** Dotare _Atelier Cinzia Bertolucci_ di meta tag dinamici trilingui, protezione `noindex, nofollow` su `/admin/**`, dati strutturati JSON-LD conformi alla modalità `portfolio_private` (nessun `Offer`/`price`), file SEO statici (`robots.txt`, `sitemap.xml`) e caricamenti Zero-CLS con `LuxuryGridSkeleton.vue`.
- **File coinvolti:**
  - `quasar.config.ts`, `.env.example`, `public/robots.txt`, `public/sitemap.xml`
  - `src/composables/useSeoMeta.ts` (219 righe), `src/components/ui/LuxuryGridSkeleton.vue` (115 righe)
  - `src/pages/{HomePage,CollectionPage,BlogPage,BlogPostPage,PrivacyPage,CookiePolicyPage,AdminLoginPage}.vue`
  - `src/layouts/AdminLayout.vue`, `src/pages/admin/{AdminProductsPage,AdminBlogPage,AdminMessagesPage}.vue`
  - `src/i18n/locales/{it,en,ru}.json` (258 / 258 / 258 chiavi), `tasks/active/00-MASTER-CHECKLIST-ADMIN-AND-LAUNCH.md`
- **Test & Quality Gate obbligatori (§0.3):**
  - [x] `yarn type-check` → exit code 0
  - [x] `yarn lint:check` → exit code 0
  - [x] `yarn build` → exit code 0
  - [x] `bash hooks/pre-commit-guard.sh` → exit code 0
  - [x] Parità 100% chiavi `it.json === en.json === ru.json` (258/258/258)
  - [x] Limiti righe §4.4 rispettati su tutti i file nuovi/modificati

---

## Fasi Operative

- [x] Abilitato plugin Quasar `Meta` in `quasar.config.ts` e aggiunto `VITE_SITE_URL` in `.env.example`
- [x] Creato `src/composables/useSeoMeta.ts` (meta OG/Twitter/canonical/`htmlAttr.lang`, `noindex` su `/admin/**`, JSON-LD safe)
- [x] Creati `public/robots.txt` e `public/sitemap.xml`
- [x] Creato `src/components/ui/LuxuryGridSkeleton.vue` (`product-grid | blog-grid | admin-cards | messages-list`)
- [x] Integrati `useSeoMeta` e `LuxuryGridSkeleton` su pagine pubbliche e admin
- [x] Aggiunte chiavi `seo.*` in `it/en/ru.json`, aggiornata Master Checklist e superati i Gate Finali (§0.3)
