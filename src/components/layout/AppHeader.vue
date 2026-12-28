<script setup lang="ts">
// ============================================================================
// Atelier Cinzia Bertolucci — Header Pubblico Quiet Luxury
// @author Vasile Chifeac
// ============================================================================

import { ref } from "vue";
import { useRoute } from "vue-router";
import LanguageSwitcher from "@/components/layout/LanguageSwitcher.vue";

const route = useRoute();
const mobileMenuOpen = ref(false);

const navItems = [
  { to: "/", labelKey: "nav.home" },
  { to: "/collezione", labelKey: "nav.collection" },
  { to: "/news", labelKey: "nav.journal" },
  { to: "/#chi-sono", labelKey: "nav.about" },
  { to: "/#contatti", labelKey: "nav.contact" }
];

/**
 * Chiude il menu mobile dopo la navigazione.
 *
 * @author Vasile Chifeac
 */
function closeMenu(): void {
  mobileMenuOpen.value = false;
}
/*end closeMenu*/
</script>

<template>
  <q-header class="atelier-header" bordered>
    <div class="atelier-container atelier-header__bar">
      <router-link to="/" class="atelier-brand" @click="closeMenu">
        <span class="atelier-brand__eyebrow">ATELIER</span>
        <span class="atelier-brand__name">Cinzia Bertolucci</span>
      </router-link>

      <nav class="atelier-nav gt-sm" aria-label="Main navigation">
        <router-link
          v-for="item in navItems"
          :key="item.to"
          :to="item.to"
          class="atelier-nav__link"
          :class="{ 'atelier-nav__link--active': route.path === item.to }"
        >
          {{ $t(item.labelKey) }}
        </router-link>
      </nav>

      <div class="atelier-header__actions">
        <LanguageSwitcher />
        <q-btn
          flat
          dense
          round
          icon="menu"
          class="lt-md text-primary"
          :aria-label="$t('nav.menu')"
          @click="mobileMenuOpen = !mobileMenuOpen"
        />
      </div>
    </div>

    <q-slide-transition>
      <div v-if="mobileMenuOpen" class="atelier-mobile-nav lt-md">
        <div class="atelier-container atelier-mobile-nav__list">
          <router-link
            v-for="item in navItems"
            :key="item.to"
            :to="item.to"
            class="atelier-mobile-nav__link"
            @click="closeMenu"
          >
            {{ $t(item.labelKey) }}
          </router-link>
        </div>
      </div>
    </q-slide-transition>
  </q-header>
</template>

<style scoped lang="scss">
@import "@/assets/scss/tokens";

.atelier-header {
  background-color: rgba(250, 248, 244, 0.94);
  backdrop-filter: blur(10px);
  color: $atelier-graphite;
  border-bottom-color: $atelier-border-color;

  &__bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    min-height: 76px;
    gap: $spacer-md;
  }

  &__actions {
    display: flex;
    align-items: center;
    gap: $spacer-sm;
  }
}

.atelier-brand {
  display: flex;
  flex-direction: column;
  line-height: 1.05;
  text-decoration: none;

  &__eyebrow {
    font-family: $font-body;
    font-size: 0.65rem;
    letter-spacing: 0.28em;
    color: $atelier-champagne-gold;
    font-weight: 600;
  }

  &__name {
    font-family: $font-display;
    font-size: 1.55rem;
    font-weight: 600;
    color: $atelier-emerald-deep;
    letter-spacing: 0.02em;
  }
}

.atelier-nav {
  display: flex;
  align-items: center;
  gap: 1.75rem;

  &__link {
    font-family: $font-body;
    font-size: 0.88rem;
    font-weight: 500;
    letter-spacing: 0.04em;
    color: $atelier-graphite;
    padding-bottom: 0.2rem;
    border-bottom: 1.5px solid transparent;
    transition: all $atelier-transition-fast;

    &:hover,
    &--active {
      color: $atelier-emerald-deep;
      border-bottom-color: $atelier-champagne-gold;
    }
  }
}

.atelier-mobile-nav {
  background-color: $atelier-ivory-warm;
  border-top: 1px solid $atelier-border-color;

  &__list {
    display: flex;
    flex-direction: column;
    padding-top: $spacer-sm;
    padding-bottom: $spacer-md;
    gap: 0.75rem;
  }

  &__link {
    font-family: $font-display;
    font-size: 1.3rem;
    color: $atelier-emerald-deep;
    padding: 0.25rem 0;
  }
}
</style>
