<script setup lang="ts">
// ============================================================================
// Atelier Cinzia Bertolucci — Privacy Policy (Art. 13 GDPR)
// @author Vasile Chifeac
// ============================================================================

import { useI18n } from "vue-i18n";
import { useSeoMeta } from "@/composables/useSeoMeta";

const { t } = useI18n();

useSeoMeta(() => ({
  title: t("seo.privacyTitle"),
  description: t("seo.privacyDescription")
}));
</script>

<template>
  <q-page class="atelier-section">
    <div class="atelier-container legal-doc">
      <h1 class="legal-doc__title">{{ $t("legal.privacyTitle") }}</h1>
      <p class="legal-doc__intro">{{ $t("legal.privacyIntro") }}</p>

      <section class="legal-doc__section">
        <h2>{{ $t("legal.privacyControllerTitle") }}</h2>
        <p>{{ $t("legal.privacyControllerBody") }}</p>
      </section>

      <section class="legal-doc__section">
        <h2>{{ $t("legal.privacyPurposeTitle") }}</h2>
        <p>{{ $t("legal.privacyPurposeBody") }}</p>
      </section>

      <section class="legal-doc__section">
        <h2>{{ $t("legal.privacyRecipientsTitle") }}</h2>
        <p>{{ $t("legal.privacyRecipientsBody") }}</p>
      </section>

      <section class="legal-doc__section">
        <h2>{{ $t("legal.privacyRightsTitle") }}</h2>
        <p>{{ $t("legal.privacyRightsBody") }}</p>
      </section>

      <router-link to="/" class="atelier-btn-outline">
        {{ $t("common.backToHome") }}
      </router-link>
    </div>
  </q-page>
</template>

<style scoped lang="scss">
@import "@/assets/scss/tokens";
@import "@/assets/scss/typography";

.legal-doc {
  max-width: 820px;

  &__title {
    font-family: $font-display;
    font-size: $atelier-display-2;
    margin: 0 0 $spacer-sm;
  }

  &__intro {
    font-size: 1rem;
    color: rgba(31, 36, 33, 0.78);
    margin: 0 0 $spacer-xl;
  }

  &__section {
    background-color: $atelier-card-white;
    border: 1px solid $atelier-border-color;
    border-radius: $atelier-border-radius-md;
    padding: $spacer-lg;
    margin-bottom: $spacer-md;

    h2 {
      font-size: 1.35rem;
      margin: 0 0 0.5rem;
    }

    p {
      margin: 0;
      line-height: 1.75;
    }
  }
}
</style>
