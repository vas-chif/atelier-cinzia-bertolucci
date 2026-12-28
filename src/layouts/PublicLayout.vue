<script setup lang="ts">
// ============================================================================
// Atelier Cinzia Bertolucci — Layout Pubblico Principale
// @author Vasile Chifeac
// ============================================================================

import { onMounted } from "vue";
import { useSettingsStore } from "@/stores/useSettingsStore";
import { useLocalizedContent } from "@/composables/useLocalizedContent";
import PromoBar from "@/components/layout/PromoBar.vue";
import AppHeader from "@/components/layout/AppHeader.vue";
import AppFooter from "@/components/layout/AppFooter.vue";

const settingsStore = useSettingsStore();
const { restoreLocale } = useLocalizedContent();

onMounted(async () => {
  restoreLocale();
  if (!settingsStore.settings) {
    await settingsStore.loadSettings();
  }
});
</script>

<template>
  <q-layout view="hHh lpR fff" class="public-layout">
    <PromoBar />
    <AppHeader />

    <q-page-container>
      <router-view />
    </q-page-container>

    <AppFooter />
  </q-layout>
</template>

<style scoped lang="scss">
@import "@/assets/scss/tokens";

.public-layout {
  background-color: $atelier-ivory-warm;
  min-height: 100vh;
}
</style>
