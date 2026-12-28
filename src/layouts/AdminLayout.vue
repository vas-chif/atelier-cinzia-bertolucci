<script setup lang="ts">
// ============================================================================
// Atelier Cinzia Bertolucci — Layout Area Riservata /admin (Quiet Luxury)
// Sidebar responsive Smeraldo/Oro + Auto-Logout 15 minuti
// @author Vasile Chifeac
// ============================================================================

import { computed, onMounted, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useI18n } from "vue-i18n";
import { useAuthStore } from "@/stores/useAuthStore";
import { useSettingsStore } from "@/stores/useSettingsStore";
import { useLocalizedContent } from "@/composables/useLocalizedContent";
import { useAdminAutoLogout } from "@/composables/useAdminAutoLogout";
import { useSeoMeta } from "@/composables/useSeoMeta";
import LanguageSwitcher from "@/components/layout/LanguageSwitcher.vue";

const route = useRoute();
const router = useRouter();
const { t } = useI18n();
const authStore = useAuthStore();
const settingsStore = useSettingsStore();
const { restoreLocale } = useLocalizedContent();

useAdminAutoLogout();
useSeoMeta(() => ({
  title: t("seo.adminTitle"),
  description: t("seo.adminDescription"),
  noIndex: true
}));

const drawerOpen = ref(true);

const menuItems = [
  { to: "/admin", icon: "dashboard", labelKey: "admin.nav.dashboard" },
  {
    to: "/admin/products",
    icon: "shopping_bag",
    labelKey: "admin.nav.products"
  },
  { to: "/admin/blog", icon: "article", labelKey: "admin.nav.blog" },
  { to: "/admin/settings", icon: "tune", labelKey: "admin.nav.settings" },
  {
    to: "/admin/messages",
    icon: "mail_outline",
    labelKey: "admin.nav.messages"
  }
];

const legalModeLabelKey = computed(() =>
  settingsStore.isPortfolioPrivate
    ? "admin.badges.portfolioPrivate"
    : "admin.badges.commercialVat"
);

const envModeLabelKey = computed(() =>
  authStore.isMockMode ? "admin.badges.mockMode" : "admin.badges.firebaseLive"
);

/**
 * Esegue logout amministratore e reindirizza a /admin/login.
 *
 * @author Vasile Chifeac
 */
async function handleLogout(): Promise<void> {
  await authStore.logout();
  await router.replace("/admin/login");
}
/*end handleLogout*/

onMounted(async () => {
  restoreLocale();
  if (!settingsStore.settings) {
    await settingsStore.loadSettings();
  }
});
</script>

<template>
  <q-layout view="lHh Lpr lFf" class="admin-layout">
    <q-header class="admin-topbar" bordered>
      <q-toolbar class="admin-topbar__toolbar">
        <q-btn
          flat
          dense
          round
          icon="menu"
          color="primary"
          :aria-label="$t('nav.menu')"
          @click="drawerOpen = !drawerOpen"
        />

        <div class="admin-topbar__badges">
          <span
            class="admin-pill"
            :class="
              authStore.isMockMode ? 'admin-pill--demo' : 'admin-pill--live'
            "
          >
            {{ $t(envModeLabelKey) }}
          </span>
          <span class="admin-pill admin-pill--legal gt-xs">
            {{ $t(legalModeLabelKey) }}
          </span>
        </div>

        <q-space />

        <div class="admin-topbar__actions">
          <LanguageSwitcher />
          <q-btn
            flat
            dense
            no-caps
            icon="open_in_new"
            color="primary"
            :label="$t('admin.actions.goToSite')"
            to="/"
            class="gt-sm"
          />
          <q-btn
            outline
            dense
            no-caps
            icon="logout"
            color="primary"
            :label="$t('nav.logout')"
            @click="handleLogout"
          />
        </div>
      </q-toolbar>
    </q-header>

    <q-drawer
      v-model="drawerOpen"
      show-if-above
      :width="256"
      class="admin-sidebar"
    >
      <div class="admin-sidebar__brand">
        <span class="admin-sidebar__eyebrow">ATELIER ADMIN</span>
        <span class="admin-sidebar__name">Cinzia Bertolucci</span>
      </div>

      <q-list padding class="admin-sidebar__list">
        <q-item
          v-for="item in menuItems"
          :key="item.to"
          :to="item.to"
          exact
          clickable
          class="admin-sidebar__item"
          :class="{ 'admin-sidebar__item--active': route.path === item.to }"
        >
          <q-item-section avatar>
            <q-icon :name="item.icon" size="20px" />
          </q-item-section>
          <q-item-section>{{ $t(item.labelKey) }}</q-item-section>
        </q-item>
      </q-list>

      <div class="admin-sidebar__footer">
        <div class="admin-sidebar__user">
          {{ authStore.user?.displayName ?? authStore.user?.email }}
        </div>
        <router-link to="/" class="admin-sidebar__public-link">
          <q-icon name="storefront" size="16px" />
          <span>{{ $t("admin.actions.goToSite") }}</span>
        </router-link>
      </div>
    </q-drawer>

    <q-page-container class="admin-content">
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<style scoped lang="scss">
@import "@/assets/scss/tokens";

.admin-layout {
  background-color: $atelier-ivory-warm;
}

.admin-topbar {
  background-color: $atelier-card-white;
  color: $atelier-graphite;
  border-bottom-color: $atelier-border-color;

  &__toolbar {
    min-height: 64px;
    gap: $spacer-sm;
  }

  &__badges,
  &__actions {
    display: flex;
    align-items: center;
    gap: 0.6rem;
  }
}

.admin-pill {
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.05em;
  padding: 0.25rem 0.65rem;
  border-radius: $atelier-border-radius-full;

  &--demo {
    background-color: rgba(200, 164, 93, 0.2);
    color: #7c5b1b;
    border: 1px solid rgba(200, 164, 93, 0.55);
  }

  &--live {
    background-color: rgba(11, 61, 46, 0.12);
    color: $atelier-emerald-deep;
  }

  &--legal {
    background-color: $atelier-ivory-warm;
    color: $atelier-emerald-deep;
    border: 1px solid $atelier-border-color;
  }
}

:deep(.admin-sidebar) {
  background-color: $atelier-emerald-deep;
  color: $atelier-ivory-warm;
  display: flex;
  flex-direction: column;
}

.admin-sidebar {
  &__brand {
    padding: 1.5rem 1.25rem 1.15rem;
    border-bottom: 1px solid rgba(200, 164, 93, 0.24);
    display: flex;
    flex-direction: column;
  }

  &__eyebrow {
    font-size: 0.65rem;
    letter-spacing: 0.24em;
    color: $atelier-champagne-gold;
    font-weight: 600;
  }

  &__name {
    font-family: $font-display;
    font-size: 1.45rem;
    color: $atelier-ivory-warm;
  }

  &__list {
    flex: 1;
  }

  &__item {
    color: rgba(250, 248, 244, 0.82);
    margin: 0.2rem 0.65rem;
    border-radius: $atelier-border-radius-md;
    font-size: 0.9rem;

    &:hover {
      background-color: rgba(255, 255, 255, 0.08);
      color: $atelier-card-white;
    }

    &--active {
      background-color: rgba(200, 164, 93, 0.2);
      color: $atelier-champagne-soft;
      font-weight: 600;
    }
  }

  &__footer {
    padding: 1rem 1.25rem;
    border-top: 1px solid rgba(200, 164, 93, 0.22);
    display: flex;
    flex-direction: column;
    gap: 0.6rem;
  }

  &__user {
    font-size: 0.78rem;
    color: rgba(250, 248, 244, 0.7);
    word-break: break-word;
  }

  &__public-link {
    display: inline-flex;
    align-items: center;
    gap: 0.45rem;
    font-size: 0.82rem;
    color: $atelier-champagne-soft;
  }
}
</style>
