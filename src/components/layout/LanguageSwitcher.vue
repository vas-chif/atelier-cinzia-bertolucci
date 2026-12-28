<script setup lang="ts">
// ============================================================================
// Atelier Cinzia Bertolucci — Selettore Lingua IT / EN / RU
// @author Vasile Chifeac
// ============================================================================

import {
  useLocalizedContent,
  type SupportedLocale
} from "@/composables/useLocalizedContent";

const { currentLocale, setLocale } = useLocalizedContent();

const locales: Array<{ code: SupportedLocale; label: string }> = [
  { code: "it", label: "IT" },
  { code: "en", label: "EN" },
  { code: "ru", label: "RU" }
];

/**
 * Cambia la lingua attiva dell'applicazione.
 *
 * @param {SupportedLocale} code - Codice lingua
 * @author Vasile Chifeac
 */
function handleSelect(code: SupportedLocale): void {
  setLocale(code);
}
/*end handleSelect*/
</script>

<template>
  <div class="lang-switcher" role="group" :aria-label="$t('common.language')">
    <button
      v-for="item in locales"
      :key="item.code"
      type="button"
      class="lang-btn"
      :class="{ 'lang-btn--active': currentLocale === item.code }"
      :aria-pressed="currentLocale === item.code"
      @click="handleSelect(item.code)"
    >
      {{ item.label }}
    </button>
  </div>
</template>

<style scoped lang="scss">
@import "@/assets/scss/tokens";

.lang-switcher {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  border: 1px solid rgba(11, 61, 46, 0.18);
  border-radius: $atelier-border-radius-full;
  padding: 0.15rem;
  background-color: rgba(255, 255, 255, 0.75);
}

.lang-btn {
  border: none;
  background: transparent;
  color: $atelier-graphite;
  font-family: $font-body;
  font-size: 0.75rem;
  font-weight: 500;
  letter-spacing: 0.06em;
  padding: 0.25rem 0.55rem;
  border-radius: $atelier-border-radius-full;
  cursor: pointer;
  transition: all $atelier-transition-fast;

  &:hover {
    color: $atelier-emerald-deep;
  }

  &--active {
    background-color: $atelier-emerald-deep;
    color: $atelier-card-white;

    &:hover {
      color: $atelier-card-white;
    }
  }
}
</style>
