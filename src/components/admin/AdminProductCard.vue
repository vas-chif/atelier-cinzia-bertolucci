<script setup lang="ts">
// ============================================================================
// Atelier Cinzia Bertolucci — Card Prodotto Admin (CRUD Rapido & Toggle Promo)
// @author Vasile Chifeac
// ============================================================================

import { computed } from "vue";
import { useI18n } from "vue-i18n";
import type { Product } from "@/types";
import { useLocalizedContent } from "@/composables/useLocalizedContent";

const props = defineProps<{
  product: Product;
  isPortfolioPrivate: boolean;
}>();

const emit = defineEmits<{
  edit: [product: Product];
  duplicate: [product: Product];
  remove: [product: Product];
  toggleFeatured: [product: Product];
  toggleSale: [product: Product];
}>();

const { t } = useI18n();
const { localize } = useLocalizedContent();

const categoryLabel = computed(() => {
  const map: Record<string, string> = {
    "cat-borse": t("collection.filterBags"),
    "cat-accessori": t("collection.filterAccessories"),
    "cat-altro": t("collection.filterOther")
  };
  return map[props.product.category] ?? props.product.category;
});

const statusLabel = computed(() => {
  const map: Record<Product["status"], string> = {
    disponibile: t("common.available"),
    su_ordinazione: t("common.onOrder"),
    solo_esposizione: t("common.exhibitionOnly"),
    esaurito: t("common.soldOut")
  };
  return map[props.product.status];
});

const discountPercent = computed(() => {
  const { price, salePrice, isOnSale } = props.product;
  if (
    !isOnSale ||
    typeof price !== "number" ||
    typeof salePrice !== "number" ||
    price <= 0 ||
    salePrice <= 0 ||
    salePrice >= price
  ) {
    return 0;
  }
  return Math.round(((price - salePrice) / price) * 100);
});
</script>

<template>
  <article class="admin-card">
    <div class="admin-card__media">
      <q-img
        :src="product.coverImageUrl"
        :alt="localize(product.title)"
        :ratio="4 / 3"
        loading="lazy"
      />
      <div class="admin-card__top-badges">
        <q-badge color="primary">{{ categoryLabel }}</q-badge>
        <q-badge color="white" text-color="dark">{{ statusLabel }}</q-badge>
      </div>
      <q-badge
        v-if="product.isUniquePiece"
        color="secondary"
        text-color="dark"
        class="admin-card__unique"
      >
        {{ $t("admin.products.card.uniquePiece") }}
      </q-badge>
    </div>

    <div class="admin-card__body">
      <h3 class="admin-card__title">{{ localize(product.title) }}</h3>
      <p class="admin-card__sub">{{ localize(product.shortDescription) }}</p>

      <div class="admin-card__pricing">
        <span v-if="typeof product.price === 'number'" class="admin-card__val">
          €{{ product.price }}
        </span>
        <span
          v-if="product.isOnSale && typeof product.salePrice === 'number'"
          class="admin-card__sale"
        >
          → €{{ product.salePrice }}
          <q-badge
            v-if="discountPercent > 0"
            color="secondary"
            text-color="dark"
          >
            -{{ discountPercent }}%
          </q-badge>
        </span>
        <span v-if="isPortfolioPrivate" class="admin-card__internal-tag">
          {{ $t("admin.products.card.internalOnly") }}
        </span>
      </div>

      <div class="admin-card__toggles">
        <q-toggle
          :model-value="product.featured === true"
          dense
          color="primary"
          :label="$t('admin.products.card.featured')"
          @update:model-value="emit('toggleFeatured', product)"
        />
        <q-toggle
          :model-value="product.isOnSale === true"
          dense
          color="secondary"
          :label="$t('admin.products.card.internalPromo')"
          @update:model-value="emit('toggleSale', product)"
        />
      </div>

      <div class="admin-card__actions">
        <q-btn
          flat
          dense
          no-caps
          color="primary"
          icon="edit"
          :label="$t('admin.products.card.edit')"
          @click="emit('edit', product)"
        />
        <q-btn
          flat
          dense
          no-caps
          color="grey-8"
          icon="content_copy"
          :label="$t('admin.products.card.duplicate')"
          @click="emit('duplicate', product)"
        />
        <q-btn
          flat
          dense
          no-caps
          color="negative"
          icon="delete_outline"
          :label="$t('admin.products.card.delete')"
          @click="emit('remove', product)"
        />
      </div>
    </div>
  </article>
</template>

<style scoped lang="scss">
@import "@/assets/scss/tokens";

.admin-card {
  background-color: $atelier-card-white;
  border: 1px solid $atelier-border-color;
  border-radius: $atelier-border-radius-md;
  overflow: hidden;
  display: flex;
  flex-direction: column;

  &__media {
    position: relative;
    background-color: #f3efe7;
  }

  &__top-badges {
    position: absolute;
    top: 0.6rem;
    left: 0.6rem;
    display: flex;
    gap: 0.35rem;
  }

  &__unique {
    position: absolute;
    bottom: 0.6rem;
    left: 0.6rem;
  }

  &__body {
    padding: 1rem;
    display: flex;
    flex-direction: column;
    gap: 0.6rem;
    flex: 1;
  }

  &__title {
    font-family: $font-display;
    font-size: 1.35rem;
    margin: 0;
    color: $atelier-emerald-deep;
  }

  &__sub {
    font-size: 0.84rem;
    color: rgba(31, 36, 33, 0.74);
    margin: 0;
    flex: 1;
  }

  &__pricing {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.45rem;
    font-size: 0.86rem;
  }

  &__val {
    font-weight: 600;
    color: $atelier-emerald-deep;
  }

  &__sale {
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    font-weight: 600;
    color: #7c5b1b;
  }

  &__internal-tag {
    font-size: 0.72rem;
    color: rgba(31, 36, 33, 0.6);
    margin-left: auto;
  }

  &__toggles {
    display: flex;
    flex-direction: column;
    gap: 0.35rem;
    padding: 0.5rem 0;
    border-top: 1px solid $atelier-border-color;
    border-bottom: 1px solid $atelier-border-color;
  }

  &__actions {
    display: flex;
    justify-content: space-between;
    gap: 0.25rem;
  }
}
</style>
