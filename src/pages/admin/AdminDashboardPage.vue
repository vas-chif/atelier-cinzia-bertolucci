<script setup lang="ts">
// ============================================================================
// Atelier Cinzia Bertolucci — Dashboard Riepilogo Admin (/admin)
// KPI reali da store esistenti + conteggio sicuro messaggi locali
// @author Vasile Chifeac
// ============================================================================

import { computed, onMounted } from "vue";
import { useProductStore } from "@/stores/useProductStore";
import { useBlogStore } from "@/stores/useBlogStore";
import { useSettingsStore } from "@/stores/useSettingsStore";
import { useMessagesStore } from "@/stores/useMessagesStore";

const productStore = useProductStore();
const blogStore = useBlogStore();
const settingsStore = useSettingsStore();
const messagesStore = useMessagesStore();

const kpiCards = computed(() => [
  {
    key: "products",
    icon: "shopping_bag",
    value: productStore.products.length,
    labelKey: "admin.dashboard.kpiProducts",
    to: "/admin/products"
  },
  {
    key: "blog",
    icon: "article",
    value: blogStore.posts.length,
    labelKey: "admin.dashboard.kpiBlog",
    to: "/admin/blog"
  },
  {
    key: "messages",
    icon: "mail_outline",
    value: messagesStore.messages.length,
    labelKey: "admin.dashboard.kpiMessages",
    to: "/admin/messages"
  }
]);

const legalModeTextKey = computed(() =>
  settingsStore.isPortfolioPrivate
    ? "admin.badges.portfolioPrivate"
    : "admin.badges.commercialVat"
);

onMounted(async () => {
  await Promise.all([
    productStore.loadProducts(),
    blogStore.loadPosts(),
    messagesStore.loadMessages(),
    settingsStore.settings ? Promise.resolve() : settingsStore.loadSettings()
  ]);
});
</script>

<template>
  <q-page class="admin-dashboard">
    <div class="admin-dashboard__header">
      <div>
        <span class="admin-dashboard__eyebrow">{{
          $t("admin.dashboard.eyebrow")
        }}</span>
        <h1 class="admin-dashboard__title">
          {{ $t("admin.dashboard.title") }}
        </h1>
      </div>
    </div>

    <div class="kpi-grid">
      <router-link
        v-for="card in kpiCards"
        :key="card.key"
        :to="card.to"
        class="kpi-card"
      >
        <div class="kpi-card__icon">
          <q-icon :name="card.icon" size="22px" />
        </div>
        <div class="kpi-card__value">{{ card.value }}</div>
        <div class="kpi-card__label">{{ $t(card.labelKey) }}</div>
      </router-link>

      <router-link to="/admin/settings" class="kpi-card kpi-card--mode">
        <div class="kpi-card__icon">
          <q-icon name="verified_user" size="22px" />
        </div>
        <div class="kpi-card__mode-val">{{ $t(legalModeTextKey) }}</div>
        <div class="kpi-card__label">
          {{ $t("admin.dashboard.kpiBusinessMode") }}
        </div>
      </router-link>
    </div>

    <section class="shortcuts-panel">
      <h2 class="shortcuts-panel__title">
        {{ $t("admin.dashboard.quickActionsTitle") }}
      </h2>
      <div class="shortcuts-grid">
        <router-link to="/admin/products" class="shortcut-card">
          <q-icon name="shopping_bag" size="20px" />
          <span>{{ $t("admin.nav.products") }}</span>
        </router-link>
        <router-link to="/admin/blog" class="shortcut-card">
          <q-icon name="article" size="20px" />
          <span>{{ $t("admin.nav.blog") }}</span>
        </router-link>
        <router-link to="/admin/settings" class="shortcut-card">
          <q-icon name="tune" size="20px" />
          <span>{{ $t("admin.nav.settings") }}</span>
        </router-link>
        <router-link to="/admin/messages" class="shortcut-card">
          <q-icon name="mail_outline" size="20px" />
          <span>{{ $t("admin.nav.messages") }}</span>
        </router-link>
      </div>
    </section>
  </q-page>
</template>

<style scoped lang="scss">
@import "@/assets/scss/tokens";
@import "@/assets/scss/typography";

.admin-dashboard {
  padding: $spacer-xl;
  max-width: 1120px;

  @media (max-width: 600px) {
    padding: $spacer-md;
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
    font-size: 2.1rem;
    margin: 0.2rem 0 $spacer-lg;
  }
}

.kpi-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: $spacer-md;
  margin-bottom: $spacer-xl;

  @media (max-width: 1024px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 540px) {
    grid-template-columns: 1fr;
  }
}

.kpi-card {
  background-color: $atelier-card-white;
  border: 1px solid $atelier-border-color;
  border-radius: $atelier-border-radius-md;
  padding: $spacer-lg;
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  transition:
    transform $atelier-transition-fast,
    box-shadow $atelier-transition-fast;

  &:hover {
    transform: translateY(-2px);
    box-shadow: $atelier-shadow-md;
  }

  &__icon {
    width: 40px;
    height: 40px;
    border-radius: $atelier-border-radius-full;
    background-color: rgba(11, 61, 46, 0.08);
    color: $atelier-emerald-deep;
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }

  &__value {
    font-family: $font-display;
    font-size: 2.2rem;
    font-weight: 600;
    color: $atelier-emerald-deep;
    line-height: 1.1;
  }

  &__mode-val {
    font-family: $font-display;
    font-size: 1.25rem;
    font-weight: 600;
    color: $atelier-emerald-deep;
    line-height: 1.25;
  }

  &__label {
    font-size: 0.82rem;
    color: rgba(31, 36, 33, 0.72);
  }
}

.shortcuts-panel {
  background-color: $atelier-card-white;
  border: 1px solid $atelier-border-color;
  border-radius: $atelier-border-radius-md;
  padding: $spacer-lg;

  &__title {
    font-family: $font-display;
    font-size: 1.45rem;
    margin: 0 0 $spacer-md;
  }
}

.shortcuts-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: $spacer-sm;

  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }
}

.shortcut-card {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.85rem 1rem;
  border-radius: $atelier-border-radius-md;
  background-color: $atelier-ivory-warm;
  border: 1px solid $atelier-border-color;
  color: $atelier-emerald-deep;
  font-size: 0.88rem;
  font-weight: 500;
  transition: border-color $atelier-transition-fast;

  &:hover {
    border-color: $atelier-champagne-gold;
  }
}
</style>
