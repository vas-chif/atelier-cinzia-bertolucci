<script setup lang="ts">
// ============================================================================
// Atelier Cinzia Bertolucci — Placeholder Sezioni Admin (Pronte Task 06–07)
// @author Vasile Chifeac
// ============================================================================

import { computed } from "vue";
import { useRoute } from "vue-router";
import { useI18n } from "vue-i18n";

const route = useRoute();
const { t } = useI18n();

const sectionTitle = computed(() => {
  const key =
    typeof route.meta.sectionKey === "string"
      ? route.meta.sectionKey
      : "dashboard";
  return t(`admin.nav.${key}`);
});

const targetTask = computed(() =>
  typeof route.meta.targetTask === "string" ? route.meta.targetTask : "Task 06"
);
</script>

<template>
  <q-page class="admin-placeholder">
    <div class="admin-placeholder__card">
      <span class="admin-placeholder__badge">{{ targetTask }}</span>
      <h1 class="admin-placeholder__title">{{ sectionTitle }}</h1>
      <p class="admin-placeholder__desc">
        {{ $t("admin.placeholder.description", { task: targetTask }) }}
      </p>
      <router-link to="/admin" class="atelier-btn-outline">
        ← {{ $t("admin.placeholder.backToDashboard") }}
      </router-link>
    </div>
  </q-page>
</template>

<style scoped lang="scss">
@import "@/assets/scss/tokens";
@import "@/assets/scss/typography";

.admin-placeholder {
  padding: $spacer-xl;
  max-width: 720px;

  &__card {
    background-color: $atelier-card-white;
    border: 1px solid $atelier-border-color;
    border-radius: $atelier-border-radius-lg;
    padding: $spacer-xl;
  }

  &__badge {
    display: inline-block;
    font-size: 0.72rem;
    text-transform: uppercase;
    letter-spacing: 0.14em;
    color: $atelier-champagne-gold;
    font-weight: 600;
    margin-bottom: 0.4rem;
  }

  &__title {
    font-family: $font-display;
    font-size: 1.9rem;
    margin: 0 0 $spacer-sm;
  }

  &__desc {
    font-size: 0.94rem;
    line-height: 1.65;
    color: rgba(31, 36, 33, 0.76);
    margin: 0 0 $spacer-lg;
  }
}
</style>
