# 03 — Flusso Accesso Admin, Autenticazione & Gestione Autonoma CRUD

- **Versione Flusso:** `v1`
- **Data Creazione:** `2026-12-28`
- **Data Revisione Codice Collegato:** `2026-12-28`
- **File chiave implementativi:**
  - `src/components/layout/AppFooter.vue`
  - `src/services/authService.ts`
  - `src/stores/useAuthStore.ts`
  - `src/composables/useAdminAutoLogout.ts`
  - `src/router/guards.ts`
  - `src/router/routes.ts`
  - `src/router/index.ts`
  - `src/layouts/AdminLayout.vue`
  - `src/pages/AdminLoginPage.vue`
  - `src/pages/admin/AdminDashboardPage.vue`
  - `src/pages/admin/AdminProductsPage.vue`
  - `src/pages/admin/AdminBlogPage.vue`
  - `src/pages/admin/AdminSettingsPage.vue`
  - `src/pages/admin/AdminMessagesPage.vue`
  - `src/components/admin/AdminProductCard.vue`
  - `src/components/admin/AdminProductFormModal.vue`
  - `src/components/admin/AdminGalleryManager.vue`
  - `src/components/admin/AdminAiAssistantBox.vue`
  - `src/components/admin/AdminBlogFormModal.vue`
  - `src/components/admin/AdminSettingsContentSection.vue`
  - `src/components/admin/AdminSettingsChannelsSection.vue`
  - `src/components/admin/AdminSettingsLegalSection.vue`
  - `src/services/mediaUploadService.ts`
  - `src/composables/useImageUpload.ts`
  - `src/services/aiService.ts`
  - `src/services/productService.ts`
  - `src/services/blogService.ts`
  - `src/services/settingsService.ts`
  - `src/services/messageService.ts`
  - `src/stores/useProductStore.ts`
  - `src/stores/useBlogStore.ts`
  - `src/stores/useMessagesStore.ts`
  - `src/stores/useSettingsStore.ts`
  - `src/services/firebase.ts`
  - `firestore.rules` (Task 08)

---

## 1. Ingresso Discreto all'Area Riservata

- **URL diretto:** `/admin` (con alias `/admin/login`).
- **Link discreto nel Footer (`AppFooter.vue`):** posizionato nella barra inferiore lato destro con stile _Quiet Luxury_ (piccola icona lucchetto `lock_outline` + label localizzata `IT: "Area Riservata"`, `EN: "Admin"`, `RU: "Вход"`).
- **Controllo visibilità:** il link viene renderizzato solo se `SiteSettings.showAdminFooterLink === true` (default `true`, disattivabile da Cinzia nelle impostazioni per rendere l'accesso raggiungibile solo tramite URL diretto).

## 2. Protezione Accesso & Autenticazione

1. **Navigation Guard Vue Router (Fase 3):** ogni rotta protetta `/admin/**` verifica `authStore.isAuthenticated && authStore.isAdmin`; in assenza di sessione valida reindirizza a `/admin/login`.
2. **Firebase Auth + JWT Custom Claims (Produzione):**
   - Login tramite email/password Firebase Auth.
   - Verifica lato client del claim `getIdTokenResult().claims.admin === true` e enforcement crittografico lato server in `firestore.rules` (`request.auth != null && request.auth.token.admin == true`) e Cloud Functions v2.
3. **Mock Mode Locale:** se `.env.local` non espone credenziali Firebase, `useAuthStore` consente accesso demo simulato locale per testare l'intera UX di gestione senza toccare dati remoti.

## 3. Gestione Autonoma da Dashboard a Card (Fase 3)

Dalla dashboard `/admin` Cinzia gestisce in autonomia ogni contenuto del sito:

- **Catalogo Prodotti a Card:** CRUD creazioni, upload/riordino gallerie multi-foto (Cloudinary/WebP) con scelta copertina, gestione categorie e stati (`disponibile | su_ordinazione | solo_esposizione | esaurito`).
- **Journal / News:** CRUD articoli trilingui `IT/EN/RU` con pubblicazione bozza/pubblico.
- **Sezione _Chi Sono_ & Identità:** modifica diretta di `SiteSettings.about` (titolo, testo narrativo, immagine) e `tagline` in `IT/EN/RU`.
- **Canali & Contatti:** attivazione/disattivazione istantanea di `email`, `whatsapp`, `instagram`, `facebook`, `pinterest` (`SiteSettings.channels`) e del link `showAdminFooterLink`.
- **Regime Fiscale (`SiteSettings.businessMode`):** switch controllato `portfolio_private` ↔ `commercial_vat` con avviso legale esplicito.
- **Invalidazione Cache:** ogni mutazione CRUD invalida selettivamente solo la chiave `atelier_cb_*` coinvolta (`invalidateProductCache`, `invalidateBlogCache`, `invalidateSettingsCache`), mai `localStorage.clear()`.
