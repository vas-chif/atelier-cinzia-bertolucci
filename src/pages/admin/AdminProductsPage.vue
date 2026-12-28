<script setup lang="ts">
// ============================================================================
// Atelier Cinzia Bertolucci — Gestione Prodotti a Card (/admin/products)
// @author Vasile Chifeac
// ============================================================================

import { computed, onMounted, ref } from "vue";
import { useQuasar } from "quasar";
import { useI18n } from "vue-i18n";
import type { Product, ProductInput, ProductStatus } from "@/types";
import { useProductStore } from "@/stores/useProductStore";
import { useSettingsStore } from "@/stores/useSettingsStore";
import { useLocalizedContent } from "@/composables/useLocalizedContent";
import AdminProductCard from "@/components/admin/AdminProductCard.vue";
import AdminProductFormModal from "@/components/admin/AdminProductFormModal.vue";
import LuxuryGridSkeleton from "@/components/ui/LuxuryGridSkeleton.vue";

const $q = useQuasar();
const { t } = useI18n();
const productStore = useProductStore();
const settingsStore = useSettingsStore();
const { localize } = useLocalizedContent();

const searchQuery = ref("");
const selectedCategory = ref("all");
const selectedStatus = ref<ProductStatus | "all">("all");
const modalOpen = ref(false);
const editingProduct = ref<Product | null>(null);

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
  { value: "solo_esposizione", label: t("common.exhibitionOnly") },
  { value: "esaurito", label: t("common.soldOut") }
]);

const filteredProducts = computed(() => {
  const term = searchQuery.value.trim().toLowerCase();
  return productStore.adminProducts.filter(item => {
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
    if (term) {
      const hay =
        `${localize(item.title)} ${localize(item.shortDescription)}`.toLowerCase();
      if (!hay.includes(term)) return false;
    }
    return true;
  });
});

/**
 * Apre la modale per creare una nuova creazione.
 */
function openCreateModal(): void {
  editingProduct.value = null;
  modalOpen.value = true;
}
/*end openCreateModal*/

/**
 * Apre la modale per modificare una creazione esistente.
 */
function openEditModal(product: Product): void {
  editingProduct.value = product;
  modalOpen.value = true;
}
/*end openEditModal*/

/**
 * Salva creazione nuova o aggiornata e mostra notifica.
 */
async function handleSave(payload: ProductInput): Promise<void> {
  if (editingProduct.value) {
    await productStore.updateProduct(editingProduct.value.id, payload);
    $q.notify({ type: "positive", message: t("admin.products.notifyUpdated") });
  } else {
    await productStore.createProduct(payload);
    $q.notify({ type: "positive", message: t("admin.products.notifyCreated") });
  }
  modalOpen.value = false;
}
/*end handleSave*/

/**
 * Duplica una creazione.
 */
async function handleDuplicate(product: Product): Promise<void> {
  await productStore.duplicateProduct(product);
  $q.notify({
    type: "positive",
    message: t("admin.products.notifyDuplicated")
  });
}
/*end handleDuplicate*/

/**
 * Richiede conferma prima di eliminare definitivamente una creazione.
 */
function confirmDelete(product: Product): void {
  $q.dialog({
    title: t("admin.products.deleteConfirmTitle"),
    message: t("admin.products.deleteConfirmMessage", {
      title: localize(product.title)
    }),
    cancel: true,
    persistent: true
  }).onOk(async () => {
    await productStore.removeProduct(product.id);
    $q.notify({ type: "positive", message: t("admin.products.notifyDeleted") });
  });
}
/*end confirmDelete*/

onMounted(async () => {
  await Promise.all([
    productStore.loadAdminProducts(),
    settingsStore.settings ? Promise.resolve() : settingsStore.loadSettings()
  ]);
});
</script>

<template>
  <q-page class="admin-products">
    <header class="admin-products__head">
      <div>
        <span class="admin-products__eyebrow">{{
          $t("admin.dashboard.eyebrow")
        }}</span>
        <h1 class="admin-products__title">{{ $t("admin.nav.products") }}</h1>
      </div>
      <q-btn
        unelevated
        no-caps
        color="primary"
        icon="add"
        :label="$t('admin.products.newCreation')"
        @click="openCreateModal"
      />
    </header>

    <q-banner
      v-if="settingsStore.isPortfolioPrivate"
      rounded
      dense
      class="legal-notice q-mb-md"
    >
      <template #avatar>
        <q-icon name="verified_user" color="primary" />
      </template>
      {{ $t("admin.products.privateLegalNotice") }}
    </q-banner>

    <div class="admin-toolbar q-mb-lg">
      <q-input
        v-model="searchQuery"
        outlined
        dense
        clearable
        :placeholder="$t('collection.searchPlaceholder')"
        class="admin-toolbar__search"
      >
        <template #prepend><q-icon name="search" /></template>
      </q-input>

      <q-select
        v-model="selectedCategory"
        outlined
        dense
        emit-value
        map-options
        :options="categoryOptions"
        :label="$t('admin.products.form.categoryLabel')"
        class="admin-toolbar__select"
      />

      <q-select
        v-model="selectedStatus"
        outlined
        dense
        emit-value
        map-options
        :options="statusOptions"
        :label="$t('common.status')"
        class="admin-toolbar__select"
      />
    </div>

    <LuxuryGridSkeleton
      v-if="productStore.loading"
      variant="admin-cards"
      :count="6"
    />

    <div v-else-if="filteredProducts.length === 0" class="admin-empty">
      {{ $t("collection.noResults") }}
    </div>

    <div v-else class="admin-grid">
      <AdminProductCard
        v-for="item in filteredProducts"
        :key="item.id"
        :product="item"
        :is-portfolio-private="settingsStore.isPortfolioPrivate"
        @edit="openEditModal"
        @duplicate="handleDuplicate"
        @remove="confirmDelete"
        @toggle-featured="productStore.toggleFeatured"
        @toggle-sale="productStore.toggleSale"
      />
    </div>

    <AdminProductFormModal
      v-model="modalOpen"
      :product="editingProduct"
      :saving="productStore.saving"
      @save="handleSave"
    />
  </q-page>
</template>

<style scoped lang="scss">
@import "@/assets/scss/tokens";

.admin-products {
  padding: $spacer-xl;
  max-width: 1200px;

  @media (max-width: 600px) {
    padding: $spacer-md;
  }

  &__head {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: $spacer-md;
    margin-bottom: $spacer-md;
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
    font-size: 2rem;
    margin: 0.15rem 0 0;
  }
}

.legal-notice {
  background-color: rgba(11, 61, 46, 0.06);
  border: 1px solid rgba(11, 61, 46, 0.16);
  color: $atelier-emerald-deep;
  font-size: 0.85rem;
}

.admin-toolbar {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  background-color: $atelier-card-white;
  border: 1px solid $atelier-border-color;
  border-radius: $atelier-border-radius-md;
  padding: $spacer-md;

  &__search {
    flex: 1;
    min-width: 220px;
  }

  &__select {
    min-width: 180px;
  }
}

.admin-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: $spacer-lg;

  @media (max-width: 1024px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 640px) {
    grid-template-columns: 1fr;
  }
}

.admin-empty {
  text-align: center;
  padding: $spacer-2xl;
  color: rgba(31, 36, 33, 0.7);
}
</style>
