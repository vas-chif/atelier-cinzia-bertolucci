<script setup lang="ts">
// ============================================================================
// Atelier Cinzia Bertolucci — Footer Legale a Doppia Modalità Fiscale
// portfolio_private (default): disclaimer espositivo IT/EN/RU, nessun dato fiscale privato
// commercial_vat: P.IVA + sede (solo se vatNumber valorizzata)
// @author Vasile Chifeac
// ============================================================================

import { computed } from "vue";
import { useSettingsStore } from "@/stores/useSettingsStore";
import { useLocalizedContent } from "@/composables/useLocalizedContent";
import { useAtelierChannels } from "@/composables/useAtelierChannels";

const settingsStore = useSettingsStore();
const { localize } = useLocalizedContent();
const { activeChannels } = useAtelierChannels();

const currentYear = new Date().getFullYear();

const isCommercialWithVat = computed(
  () =>
    !settingsStore.isPortfolioPrivate &&
    Boolean(
      settingsStore.vatNumber && settingsStore.vatNumber.trim().length > 0
    )
);

const addressText = computed(() =>
  localize(settingsStore.settings?.contact.address)
);
</script>

<template>
  <footer class="atelier-footer">
    <div class="atelier-container atelier-footer__grid">
      <div class="atelier-footer__brand">
        <div class="atelier-footer__eyebrow">ATELIER</div>
        <div class="atelier-footer__title">Cinzia Bertolucci</div>
        <p class="atelier-footer__tagline">{{ $t("tagline") }}</p>
      </div>

      <div class="atelier-footer__col">
        <div class="atelier-footer__heading">{{ $t("footer.navigation") }}</div>
        <ul class="atelier-footer__list">
          <li>
            <router-link to="/">{{ $t("nav.home") }}</router-link>
          </li>
          <li>
            <router-link to="/collezione">{{
              $t("nav.collection")
            }}</router-link>
          </li>
          <li>
            <router-link to="/news">{{ $t("nav.journal") }}</router-link>
          </li>
          <li>
            <router-link to="/#contatti">{{ $t("nav.contact") }}</router-link>
          </li>
        </ul>
      </div>

      <div v-if="activeChannels.length > 0" class="atelier-footer__col">
        <div class="atelier-footer__heading">{{ $t("footer.followUs") }}</div>
        <ul class="atelier-footer__list">
          <li v-for="channel in activeChannels" :key="channel.key">
            <a
              :href="channel.href"
              :target="channel.external ? '_blank' : undefined"
              :rel="channel.external ? 'noopener noreferrer' : undefined"
            >
              {{ channel.label }}
            </a>
          </li>
        </ul>
      </div>
    </div>

    <div class="atelier-container atelier-footer__legal">
      <p
        v-if="settingsStore.isPortfolioPrivate"
        class="atelier-footer__disclaimer"
      >
        {{ $t("footer.disclaimer") }}
      </p>

      <p v-else-if="isCommercialWithVat" class="atelier-footer__disclaimer">
        Atelier Cinzia Bertolucci — {{ $t("common.vatLabel") }}:
        {{ settingsStore.vatNumber }}
        <span v-if="addressText"> · {{ addressText }}</span>
      </p>

      <div class="atelier-footer__bottom">
        <span>{{ $t("footer.copyright", { year: currentYear }) }}</span>
        <div class="atelier-footer__links">
          <router-link to="/privacy">{{
            $t("footer.privacyPolicy")
          }}</router-link>
          <span aria-hidden="true">·</span>
          <router-link to="/cookie-policy">{{
            $t("footer.cookiePolicy")
          }}</router-link>
          <template v-if="settingsStore.showAdminFooterLink">
            <span aria-hidden="true">·</span>
            <router-link to="/admin" class="atelier-footer__admin-link">
              <q-icon name="lock_outline" size="13px" />
              <span>{{ $t("footer.adminArea") }}</span>
            </router-link>
          </template>
        </div>
      </div>
    </div>
  </footer>
</template>

<style scoped lang="scss">
@import "@/assets/scss/tokens";

.atelier-footer {
  background-color: $atelier-emerald-dark;
  color: rgba(250, 248, 244, 0.86);
  padding: $spacer-2xl 0 $spacer-xl;
  margin-top: $spacer-2xl;

  &__grid {
    display: grid;
    grid-template-columns: 2fr 1fr 1fr;
    gap: $spacer-xl;
    padding-bottom: $spacer-xl;
    border-bottom: 1px solid rgba(200, 164, 93, 0.22);

    @media (max-width: 768px) {
      grid-template-columns: 1fr;
      gap: $spacer-lg;
    }
  }

  &__eyebrow {
    font-size: 0.7rem;
    letter-spacing: 0.28em;
    color: $atelier-champagne-gold;
    font-weight: 600;
  }

  &__title {
    font-family: $font-display;
    font-size: 1.9rem;
    color: $atelier-ivory-warm;
    margin-bottom: $spacer-xs;
  }

  &__tagline {
    font-size: 0.9rem;
    color: rgba(250, 248, 244, 0.72);
    max-width: 380px;
    margin: 0;
  }

  &__heading {
    font-size: 0.75rem;
    text-transform: uppercase;
    letter-spacing: 0.14em;
    color: $atelier-champagne-soft;
    margin-bottom: $spacer-sm;
    font-weight: 600;
  }

  &__list {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    flex-direction: column;
    gap: 0.45rem;

    a {
      color: rgba(250, 248, 244, 0.82);
      font-size: 0.9rem;

      &:hover {
        color: $atelier-champagne-soft;
      }
    }
  }

  &__legal {
    padding-top: $spacer-lg;
  }

  &__disclaimer {
    font-size: 0.82rem;
    line-height: 1.65;
    color: rgba(250, 248, 244, 0.76);
    margin: 0 0 $spacer-md;
  }

  &__bottom {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: $spacer-sm;
    font-size: 0.82rem;
    color: rgba(250, 248, 244, 0.68);
  }

  &__links {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.6rem;

    a {
      color: rgba(250, 248, 244, 0.82);

      &:hover {
        color: $atelier-champagne-soft;
      }
    }
  }

  &__admin-link {
    display: inline-flex;
    align-items: center;
    gap: 0.25rem;
    opacity: 0.68;
    font-size: 0.78rem;
    letter-spacing: 0.04em;
    transition:
      opacity $atelier-transition-fast,
      color $atelier-transition-fast;

    &:hover {
      opacity: 1;
      color: $atelier-champagne-soft;
    }
  }
}
</style>
