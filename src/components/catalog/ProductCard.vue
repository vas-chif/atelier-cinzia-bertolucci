<script setup lang="ts">
// ============================================================================
// Atelier Cinzia Bertolucci — Card Prodotto Catalogo (Quiet Luxury)
// Nessun prezzo/sconto renderizzato in portfolio_private (showPublicPrices=false)
// @author Vasile Chifeac
// ============================================================================

import { computed } from "vue";
import { useI18n } from "vue-i18n";
import type { Product } from "@/types";
import { useSettingsStore } from "@/stores/useSettingsStore";
import { useLocalizedContent } from "@/composables/useLocalizedContent";

const props = defineProps<{
  product: Product;
}>();

const emit = defineEmits<{
  select: [product: Product];
}>();

const { t } = useI18n();
const settingsStore = useSettingsStore();
const { localize } = useLocalizedContent();

const statusLabel = computed(() => {
  const map: Record<Product["status"], string> = {
    disponibile: t("common.available"),
    su_ordinazione: t("common.onOrder"),
    solo_esposizione: t("common.exhibitionOnly"),
    esaurito: t("common.soldOut")
  };
  return map[props.product.status];
});

const statusClass = computed(() => `status-pill--${props.product.status}`);

const showPublicPrice = computed(
  () => settingsStore.showPrices && typeof props.product.price === "number"
);

/**
 * Emette l'apertura della modale dettaglio opera.
 *
 * @author Vasile Chifeac
 */
function handleOpen(): void {
  emit("select", props.product);
}
/*end handleOpen*/
</script>

<template>
  <article
    class="product-card"
    tabindex="0"
    role="button"
    @click="handleOpen"
    @keyup.enter="handleOpen"
  >
    <div class="product-card__media">
      <q-img
        :src="product.coverImageUrl"
        :alt="localize(product.title)"
        :ratio="4 / 5"
        loading="lazy"
        class="product-card__img"
      >
        <template #error>
          <div class="product-card__fallback">
            <span>Atelier Cinzia Bertolucci</span>
          </div>
        </template>
      </q-img>
      <span class="status-pill" :class="statusClass">{{ statusLabel }}</span>
    </div>

    <div class="product-card__body">
      <h3 class="product-card__title">{{ localize(product.title) }}</h3>
      <p class="product-card__desc">{{ localize(product.shortDescription) }}</p>

      <div class="product-card__footer">
        <span v-if="showPublicPrice" class="product-card__price">
          €{{ product.price }}
        </span>
        <span class="product-card__cta">
          {{ $t("common.requestInfo") }} →
        </span>
      </div>
    </div>
  </article>
</template>

<style scoped lang="scss">
@import "@/assets/scss/tokens";

.product-card {
  background-color: $atelier-card-white;
  border: 1px solid $atelier-border-color;
  border-radius: $atelier-border-radius-md;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  cursor: pointer;
  transition:
    transform $atelier-transition-base,
    box-shadow $atelier-transition-base,
    border-color $atelier-transition-base;

  &:hover,
  &:focus-visible {
    transform: translateY(-4px);
    box-shadow: $atelier-shadow-lg;
    border-color: rgba(200, 164, 93, 0.55);
    outline: none;
  }

  &__media {
    position: relative;
    background-color: #f4f1ea;
    overflow: hidden;
  }

  &__img {
    transition: transform $atelier-transition-slow;
  }

  &:hover &__img {
    transform: scale(1.03);
  }

  &__fallback {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 100%;
    background-color: #f1ede4;
    color: $atelier-emerald-deep;
    font-family: $font-display;
    font-size: 1.15rem;
    text-align: center;
    padding: $spacer-md;
  }

  &__body {
    padding: 1.25rem;
    display: flex;
    flex-direction: column;
    flex: 1;
  }

  &__title {
    font-family: $font-display;
    font-size: 1.4rem;
    font-weight: 600;
    color: $atelier-emerald-deep;
    margin: 0 0 0.45rem;
  }

  &__desc {
    font-size: 0.88rem;
    color: rgba(31, 36, 33, 0.78);
    margin: 0 0 1rem;
    line-height: 1.55;
    flex: 1;
  }

  &__footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-top: 0.75rem;
    border-top: 1px solid rgba(11, 61, 46, 0.08);
    gap: $spacer-sm;
  }

  &__price {
    font-family: $font-display;
    font-size: 1.2rem;
    font-weight: 600;
    color: $atelier-emerald-deep;
  }

  &__cta {
    font-size: 0.8rem;
    font-weight: 600;
    letter-spacing: 0.04em;
    color: $atelier-emerald-deep;
    margin-left: auto;
  }
}

.status-pill {
  position: absolute;
  top: 0.75rem;
  left: 0.75rem;
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  padding: 0.28rem 0.7rem;
  border-radius: $atelier-border-radius-full;
  background-color: rgba(250, 248, 244, 0.94);
  color: $atelier-emerald-deep;
  border: 1px solid rgba(11, 61, 46, 0.14);

  &--su_ordinazione {
    color: #7c5b1b;
    border-color: rgba(200, 164, 93, 0.55);
  }

  &--solo_esposizione {
    color: $atelier-graphite;
  }

  &--esaurito {
    color: #7b2d2d;
  }
}
</style>
