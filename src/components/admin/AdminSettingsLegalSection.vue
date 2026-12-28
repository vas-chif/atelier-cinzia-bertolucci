<script setup lang="ts">
// ============================================================================
// Atelier Cinzia Bertolucci — Impostazioni Regime & Modalità Legale (senior-jurist)
// Default fail-closed: portfolio_private (NO prezzi/sconti pubblici, NO P.IVA)
// @author Vasile Chifeac
// ============================================================================

import { computed, ref } from "vue";
import type { BusinessMode, PromoBanner } from "@/types";

const props = defineProps<{
  businessMode: BusinessMode;
  vatNumber: string;
  showPublicPrices: boolean;
  showPublicPromotions: boolean;
  promoBanner: PromoBanner;
}>();

const emit = defineEmits<{
  "update:businessMode": [value: BusinessMode];
  "update:vatNumber": [value: string];
  "update:showPublicPrices": [value: boolean];
  "update:showPublicPromotions": [value: boolean];
  "update:promoBanner": [value: PromoBanner];
}>();

const bannerLang = ref<"it" | "en" | "ru">("it");

const isCommercial = computed(() => props.businessMode === "commercial_vat");
const hasValidVat = computed(() => props.vatNumber.trim().length >= 8);

function handleModeChange(mode: BusinessMode): void {
  emit("update:businessMode", mode);
  if (mode === "portfolio_private") {
    emit("update:showPublicPrices", false);
    emit("update:showPublicPromotions", false);
    emit("update:promoBanner", { ...props.promoBanner, enabled: false });
  }
}
/*end handleModeChange*/

function updateBannerText(value: string): void {
  emit("update:promoBanner", {
    ...props.promoBanner,
    text: { ...props.promoBanner.text, [bannerLang.value]: value }
  });
}
/*end updateBannerText*/
</script>

<template>
  <section class="settings-card">
    <h2 class="settings-card__title">
      {{ $t("admin.settings.legal.title") }}
    </h2>
    <p class="settings-card__sub">{{ $t("admin.settings.legal.subtitle") }}</p>

    <q-btn-toggle
      :model-value="businessMode"
      unelevated
      no-caps
      toggle-color="primary"
      color="grey-2"
      text-color="primary"
      class="q-mb-md"
      :options="[
        {
          value: 'portfolio_private',
          label: $t('admin.badges.portfolioPrivate')
        },
        { value: 'commercial_vat', label: $t('admin.badges.commercialVat') }
      ]"
      @update:model-value="val => handleModeChange(val as BusinessMode)"
    />

    <q-banner
      v-if="!isCommercial"
      rounded
      dense
      class="legal-banner legal-banner--private q-mb-md"
    >
      <template #avatar>
        <q-icon name="verified_user" color="primary" />
      </template>
      {{ $t("admin.settings.legal.privateNotice") }}
    </q-banner>

    <div v-else class="commercial-box">
      <q-input
        :model-value="vatNumber"
        outlined
        dense
        :label="$t('admin.settings.legal.vatLabel')"
        :hint="$t('admin.settings.legal.vatHint')"
        @update:model-value="val => emit('update:vatNumber', String(val ?? ''))"
      />

      <q-banner
        v-if="!hasValidVat"
        rounded
        dense
        class="bg-warning text-dark q-mt-sm"
      >
        {{ $t("admin.settings.legal.vatRequiredWarning") }}
      </q-banner>

      <div class="commercial-toggles q-mt-md">
        <q-toggle
          :model-value="showPublicPrices"
          color="primary"
          :disable="!hasValidVat"
          :label="$t('admin.settings.legal.showPrices')"
          @update:model-value="
            val => emit('update:showPublicPrices', Boolean(val))
          "
        />
        <q-toggle
          :model-value="showPublicPromotions"
          color="primary"
          :disable="!hasValidVat"
          :label="$t('admin.settings.legal.showPromotions')"
          @update:model-value="
            val => emit('update:showPublicPromotions', Boolean(val))
          "
        />
        <q-toggle
          :model-value="promoBanner.enabled"
          color="secondary"
          :disable="!hasValidVat || !showPublicPromotions"
          :label="$t('admin.settings.legal.enableBanner')"
          @update:model-value="
            val =>
              emit('update:promoBanner', {
                ...promoBanner,
                enabled: Boolean(val)
              })
          "
        />
      </div>

      <div v-if="hasValidVat && showPublicPromotions" class="q-mt-md">
        <q-tabs
          v-model="bannerLang"
          dense
          align="left"
          active-color="primary"
          indicator-color="secondary"
          class="q-mb-xs"
        >
          <q-tab name="it" label="IT" />
          <q-tab name="en" label="EN" />
          <q-tab name="ru" label="RU" />
        </q-tabs>
        <q-input
          :model-value="promoBanner.text[bannerLang]"
          outlined
          dense
          :label="$t('admin.settings.legal.bannerTextLabel')"
          @update:model-value="val => updateBannerText(String(val ?? ''))"
        />
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
@import "@/assets/scss/tokens";

.settings-card {
  background-color: $atelier-card-white;
  border: 1px solid $atelier-border-color;
  border-radius: $atelier-border-radius-md;
  padding: $spacer-lg;

  &__title {
    font-family: $font-display;
    font-size: 1.5rem;
    margin: 0 0 0.25rem;
  }

  &__sub {
    font-size: 0.85rem;
    color: rgba(31, 36, 33, 0.72);
    margin: 0 0 $spacer-md;
  }
}

.legal-banner--private {
  background-color: rgba(11, 61, 46, 0.06);
  border: 1px solid rgba(11, 61, 46, 0.16);
  color: $atelier-emerald-deep;
  font-size: 0.85rem;
}

.commercial-toggles {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
}
</style>
