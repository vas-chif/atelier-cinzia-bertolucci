<script setup lang="ts">
// ============================================================================
// Atelier Cinzia Bertolucci — Pagina Collezione Filtrabile
// @author Vasile Chifeac
// ============================================================================

import { computed, onMounted, ref } from "vue";
import { useI18n } from "vue-i18n";
import type { Product, ProductStatus } from "@/types";
import { useProductStore } from "@/stores/useProductStore";
import { useLocalizedContent } from "@/composables/useLocalizedContent";
import { buildCreativeWorkJsonLd, useSeoMeta } from "@/composables/useSeoMeta";
import ProductCard from "@/components/catalog/ProductCard.vue";
import ProductModal from "@/components/catalog/ProductModal.vue";
import LuxuryGridSkeleton from "@/components/ui/LuxuryGridSkeleton.vue";

const { t } = useI18n();
const productStore = useProductStore();
const { localize } = useLocalizedContent();

const selectedCategory = ref<string>("all");
const selectedStatus = ref<ProductStatus | "all">("all");
const searchQuery = ref("");
const activeProduct = ref<Product | null>(null);
const modalOpen = ref(false);

const categoryOptions = computed(() => [
  { value: "all", label: t("collection.filterAll") },
  { value: "cat-borse", label: t("collection.filterBags") },
  { value: "cat-accessori", label: t("collection.filterAccessories") },
  { value: "cat-altro", label: t("collection.filterOther") }
]);

const statusOptions = computed(() => [
  { value: "all", label: t("common.allStatuses") },
  { value: "disponibile", label: t("common.available") },
  { value: "su_ordinazione", label: t("common.onOrder") },
  { value: "solo_esposizione", label: t("common.exhibitionOnly") }
]);

const filteredProducts = computed(() => {
  const term = searchQuery.value.trim().toLowerCase();

  return productStore.products.filter(item => {
    if (
      selectedCategory.value !== "all" &&
      item.category !== selectedCategory.value
    ) {
      return false;
    }

    if (
      selectedStatus.value !== "all" &&
      item.status !== selectedStatus.value
    ) {
      return false;
    }

    if (term.length > 0) {
      const haystack = [
        localize(item.title),
        localize(item.shortDescription),
        localize(item.materials)
      ]
        .join(" ")
        .toLowerCase();
      if (!haystack.includes(term)) {
        return false;
      }
    }

    return true;
  });
});

/**
 * Apre la modale dettaglio dell'opera scelta.
 *
 * @param {Product} product - Opera selezionata
 * @author Vasile Chifeac
 */
function openDetail(product: Product): void {
  activeProduct.value = product;
  modalOpen.value = true;
}
/*end openDetail*/

/**
 * Ripristina tutti i filtri della collezione.
 *
 * @author Vasile Chifeac
 */
function resetFilters(): void {
  selectedCategory.value = "all";
  selectedStatus.value = "all";
  searchQuery.value = "";
}
/*end resetFilters*/

onMounted(async () => {
  await productStore.loadProducts();
});

useSeoMeta(() => {
  const focus = activeProduct.value ?? filteredProducts.value[0] ?? null;
  return {
    title: activeProduct.value
      ? localize(activeProduct.value.title)
      : t("seo.collectionTitle"),
    description: activeProduct.value
      ? localize(activeProduct.value.shortDescription)
      : t("seo.collectionDescription"),
    ...(focus?.coverImageUrl ? { ogImage: focus.coverImageUrl } : {}),
    jsonLd: focus
      ? buildCreativeWorkJsonLd(
          focus,
          localize(focus.title),
          localize(focus.shortDescription)
        )
      : null
  };
});
</script>

<template>
  <q-page class="atelier-section">
    <div class="atelier-container">
      <header class="collection-header">
        <h1 class="collection-header__title">{{ $t("collection.title") }}</h1>
        <p class="collection-header__sub">{{ $t("collection.subtitle") }}</p>
      </header>

      <div class="filters-bar">
        <div class="filters-bar__chips" role="tablist">
          <button
            v-for="cat in categoryOptions"
            :key="cat.value"
            type="button"
            class="filter-chip"
            :class="{ 'filter-chip--active': selectedCategory === cat.value }"
            @click="selectedCategory = cat.value"
          >
            {{ cat.label }}
          </button>
        </div>

        <div class="filters-bar__controls">
          <q-select
            v-model="selectedStatus"
            outlined
            dense
            emit-value
            map-options
            :options="statusOptions"
            :label="$t('common.status')"
            class="filters-bar__select"
          />

          <q-input
            v-model="searchQuery"
            outlined
            dense
            clearable
            :placeholder="$t('collection.searchPlaceholder')"
            class="filters-bar__search"
          >
            <template #prepend>
              <q-icon name="search" />
            </template>
          </q-input>
        </div>
      </div>

      <LuxuryGridSkeleton
        v-if="productStore.loading"
        variant="product-grid"
        :count="6"
      />

      <div v-else-if="filteredProducts.length === 0" class="empty-state">
        <p>{{ $t("collection.noResults") }}</p>
        <button type="button" class="atelier-btn-outline" @click="resetFilters">
          {{ $t("collection.resetFilters") }}
        </button>
      </div>

      <div v-else class="collection-grid">
        <ProductCard
          v-for="item in filteredProducts"
          :key="item.id"
          :product="item"
          @select="openDetail"
        />
      </div>
    </div>

    <ProductModal v-model="modalOpen" :product="activeProduct" />
  </q-page>
</template>

<style scoped lang="scss">
@import "@/assets/scss/tokens";
@import "@/assets/scss/typography";

.collection-header {
  text-align: center;
  margin-bottom: $spacer-xl;

  &__title {
    font-family: $font-display;
    font-size: $atelier-display-2;
    margin: 0 0 0.5rem;
  }

  &__sub {
    color: rgba(31, 36, 33, 0.75);
    margin: 0;
  }
}

.filters-bar {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: $spacer-md;
  margin-bottom: $spacer-xl;
  padding: $spacer-md;
  background-color: $atelier-card-white;
  border: 1px solid $atelier-border-color;
  border-radius: $atelier-border-radius-md;

  &__chips {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
  }

  &__controls {
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem;
    flex: 1;
    justify-content: flex-end;
  }

  &__select {
    min-width: 190px;
  }

  &__search {
    min-width: 220px;
  }
}

.filter-chip {
  border: 1px solid $atelier-border-color;
  background-color: transparent;
  color: $atelier-graphite;
  border-radius: $atelier-border-radius-full;
  padding: 0.42rem 1rem;
  font-size: 0.84rem;
  font-weight: 500;
  cursor: pointer;
  transition: all $atelier-transition-fast;

  &:hover {
    border-color: $atelier-champagne-gold;
    color: $atelier-emerald-deep;
  }

  &--active {
    background-color: $atelier-emerald-deep;
    border-color: $atelier-emerald-deep;
    color: $atelier-card-white;

    &:hover {
      color: $atelier-card-white;
    }
  }
}

.collection-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: $spacer-lg;

  @media (max-width: 960px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
}

.empty-state {
  text-align: center;
  padding: $spacer-2xl $spacer-md;
  color: rgba(31, 36, 33, 0.75);
}
</style>
