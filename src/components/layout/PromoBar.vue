<script setup lang="ts">
// ============================================================================
// Atelier Cinzia Bertolucci — Barra Promozionale Condizionale
// Renderizzata SOLO in commercial_vat + showPublicPromotions + promoBanner.enabled
// @author Vasile Chifeac
// ============================================================================

import { computed } from "vue";
import { useSettingsStore } from "@/stores/useSettingsStore";
import { useLocalizedContent } from "@/composables/useLocalizedContent";

const settingsStore = useSettingsStore();
const { localize } = useLocalizedContent();

const isVisible = computed(() => {
  const settings = settingsStore.settings;
  if (!settings) return false;
  return (
    settings.businessMode === "commercial_vat" &&
    settings.showPublicPromotions === true &&
    settings.promoBanner?.enabled === true
  );
});

const bannerText = computed(() =>
  localize(settingsStore.settings?.promoBanner?.text)
);
const bannerLink = computed(
  () => settingsStore.settings?.promoBanner?.link ?? "/collezione"
);
</script>

<template>
  <div v-if="isVisible" class="promo-bar" role="region">
    <div class="atelier-container promo-bar__inner">
      <router-link :to="bannerLink" class="promo-bar__link">
        {{ bannerText }}
      </router-link>
    </div>
  </div>
</template>

<style scoped lang="scss">
@import "@/assets/scss/tokens";

.promo-bar {
  background-color: $atelier-emerald-dark;
  color: $atelier-champagne-soft;
  font-family: $font-body;
  font-size: 0.8rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  padding: 0.45rem 0;
  text-align: center;

  &__link {
    color: $atelier-champagne-soft;
    transition: opacity $atelier-transition-fast;

    &:hover {
      color: $atelier-card-white;
    }
  }
}
</style>
