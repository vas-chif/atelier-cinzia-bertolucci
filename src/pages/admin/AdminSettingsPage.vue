<script setup lang="ts">
// ============================================================================
// Atelier Cinzia Bertolucci — Pagina Impostazioni Atelier (/admin/settings)
// @author Vasile Chifeac
// ============================================================================

import { onMounted, ref } from "vue";
import { useQuasar } from "quasar";
import { useI18n } from "vue-i18n";
import type {
  AtelierAboutContent,
  AtelierChannels,
  AtelierHeroContent,
  BusinessMode,
  PromoBanner,
  SiteSettings
} from "@/types";
import { useSettingsStore } from "@/stores/useSettingsStore";
import { useProductStore } from "@/stores/useProductStore";
import AdminSettingsContentSection from "@/components/admin/AdminSettingsContentSection.vue";
import AdminSettingsChannelsSection from "@/components/admin/AdminSettingsChannelsSection.vue";
import AdminSettingsLegalSection from "@/components/admin/AdminSettingsLegalSection.vue";

const $q = useQuasar();
const { t } = useI18n();
const settingsStore = useSettingsStore();
const productStore = useProductStore();

const hero = ref<AtelierHeroContent>({
  title: { it: "", en: "", ru: "" },
  subtitle: { it: "", en: "", ru: "" }
});
const about = ref<AtelierAboutContent>({
  title: { it: "", en: "", ru: "" },
  body: { it: "", en: "", ru: "" }
});
const channels = ref<AtelierChannels>({
  email: { enabled: true, value: "" },
  whatsapp: { enabled: true, value: "" },
  instagram: { enabled: true, value: "" },
  facebook: { enabled: true, value: "" },
  pinterest: { enabled: false, value: "" }
});
const showAdminFooterLink = ref(true);
const businessMode = ref<BusinessMode>("portfolio_private");
const vatNumber = ref("");
const showPublicPrices = ref(false);
const showPublicPromotions = ref(false);
const promoBanner = ref<PromoBanner>({
  enabled: false,
  text: { it: "", en: "", ru: "" },
  link: "/collezione"
});

function hydrateFromStore(s: SiteSettings): void {
  hero.value = {
    title: {
      it: s.hero?.title.it || t("home.heroTitle"),
      en: s.hero?.title.en || t("home.heroTitle"),
      ru: s.hero?.title.ru || t("home.heroTitle")
    },
    subtitle: {
      it: s.hero?.subtitle.it || t("home.heroSubtitle"),
      en: s.hero?.subtitle.en || t("home.heroSubtitle"),
      ru: s.hero?.subtitle.ru || t("home.heroSubtitle")
    },
    ...(s.hero?.imageUrl ? { imageUrl: s.hero.imageUrl } : {})
  };
  about.value = {
    title: {
      it: s.about?.title.it || t("home.aboutTitle"),
      en: s.about?.title.en || t("home.aboutTitle"),
      ru: s.about?.title.ru || t("home.aboutTitle")
    },
    body: {
      it: s.about?.body.it || t("home.aboutText"),
      en: s.about?.body.en || t("home.aboutText"),
      ru: s.about?.body.ru || t("home.aboutText")
    },
    ...(s.about?.secondaryBody
      ? { secondaryBody: { ...s.about.secondaryBody } }
      : {}),
    ...(s.about?.imageUrl ? { imageUrl: s.about.imageUrl } : {})
  };
  channels.value = {
    email: { ...s.channels.email },
    whatsapp: { ...s.channels.whatsapp },
    instagram: { ...s.channels.instagram },
    facebook: { ...s.channels.facebook },
    pinterest: { ...s.channels.pinterest }
  };
  showAdminFooterLink.value = s.showAdminFooterLink;
  businessMode.value = s.businessMode;
  vatNumber.value = s.vatNumber ?? "";
  showPublicPrices.value = s.showPublicPrices;
  showPublicPromotions.value = s.showPublicPromotions;
  promoBanner.value = {
    ...s.promoBanner,
    text: { ...s.promoBanner.text }
  };
}
/*end hydrateFromStore*/

async function handleSave(): Promise<void> {
  const payload: Partial<SiteSettings> = {
    hero: hero.value,
    about: about.value,
    channels: channels.value,
    showAdminFooterLink: showAdminFooterLink.value,
    businessMode: businessMode.value,
    showPublicPrices: showPublicPrices.value,
    showPublicPromotions: showPublicPromotions.value,
    promoBanner: promoBanner.value
  };
  if (businessMode.value === "commercial_vat" && vatNumber.value.trim()) {
    payload.vatNumber = vatNumber.value.trim();
  }

  const saved = await settingsStore.updateSettings(payload);
  hydrateFromStore(saved);
  await productStore.loadProducts();
  $q.notify({ type: "positive", message: t("admin.settings.notifySaved") });
}
/*end handleSave*/

onMounted(async () => {
  if (!settingsStore.settings) {
    await settingsStore.loadSettings();
  }
  if (settingsStore.settings) {
    hydrateFromStore(settingsStore.settings);
  }
});
</script>

<template>
  <q-page class="admin-settings">
    <header class="admin-settings__head">
      <div>
        <span class="admin-settings__eyebrow">{{
          $t("admin.dashboard.eyebrow")
        }}</span>
        <h1 class="admin-settings__title">{{ $t("admin.nav.settings") }}</h1>
      </div>
      <q-btn
        unelevated
        no-caps
        color="primary"
        icon="save"
        :loading="settingsStore.saving"
        :label="$t('admin.settings.saveCta')"
        @click="handleSave"
      />
    </header>

    <div class="admin-settings__stack">
      <AdminSettingsContentSection v-model:hero="hero" v-model:about="about" />

      <AdminSettingsChannelsSection
        v-model:channels="channels"
        v-model:show-admin-footer-link="showAdminFooterLink"
      />

      <AdminSettingsLegalSection
        v-model:business-mode="businessMode"
        v-model:vat-number="vatNumber"
        v-model:show-public-prices="showPublicPrices"
        v-model:show-public-promotions="showPublicPromotions"
        v-model:promo-banner="promoBanner"
      />
    </div>
  </q-page>
</template>

<style scoped lang="scss">
@import "@/assets/scss/tokens";

.admin-settings {
  padding: $spacer-xl;
  max-width: 980px;

  @media (max-width: 600px) {
    padding: $spacer-md;
  }

  &__head {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: $spacer-md;
    margin-bottom: $spacer-lg;
  }

  &__eyebrow {
    font-size: 0.72rem;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: $atelier-champagne-gold;
    font-weight: 600;
  }

  &__title {
    font-family: $font-display;
    font-size: 2rem;
    margin: 0.15rem 0 0;
  }

  &__stack {
    display: flex;
    flex-direction: column;
    gap: $spacer-lg;
  }
}
</style>
