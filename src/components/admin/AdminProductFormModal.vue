<script setup lang="ts">
// ============================================================================
// Atelier Cinzia Bertolucci — Modale Form Creazione/Modifica Prodotto Admin
// Tab lingua IT | EN | RU, Galleria Multi-Foto, Assistente AI, Prezzi Interni
// @author Vasile Chifeac
// ============================================================================

import { computed, watch } from "vue";
import { useI18n } from "vue-i18n";
import type { Product, ProductInput } from "@/types";
import { useSettingsStore } from "@/stores/useSettingsStore";
import { useProductForm } from "@/composables/useProductForm";
import AdminGalleryManager from "@/components/admin/AdminGalleryManager.vue";
import AdminAiAssistantBox from "@/components/admin/AdminAiAssistantBox.vue";

const props = defineProps<{
  modelValue: boolean;
  product: Product | null;
  saving?: boolean;
}>();

const emit = defineEmits<{
  "update:modelValue": [value: boolean];
  save: [payload: ProductInput];
}>();

const { t } = useI18n();
const settingsStore = useSettingsStore();
const {
  activeLang,
  tagsInput,
  form,
  computedSlug,
  hydrate,
  applyAiSheet,
  buildPayload
} = useProductForm();

const dialogModel = computed({
  get: () => props.modelValue,
  set: (val: boolean) => emit("update:modelValue", val)
});

const categoryOptions = computed(() => [
  { value: "cat-borse", label: t("collection.filterBags") },
  { value: "cat-accessori", label: t("collection.filterAccessories") },
  { value: "cat-altro", label: t("collection.filterOther") }
]);

const statusOptions = computed(() => [
  { value: "disponibile", label: t("common.available") },
  { value: "su_ordinazione", label: t("common.onOrder") },
  { value: "solo_esposizione", label: t("common.exhibitionOnly") },
  { value: "esaurito", label: t("common.soldOut") }
]);

watch(
  () => [props.modelValue, props.product] as const,
  ([open, prod]) => {
    if (open) hydrate(prod);
  },
  { immediate: true }
);

/**
 * Emette il payload validato verso la pagina orchestratrice.
 */
function handleSubmit(): void {
  emit("save", buildPayload(props.product?.slug));
}
/*end handleSubmit*/
</script>

<template>
  <q-dialog v-model="dialogModel" persistent maximized-mobile>
    <q-card class="form-modal">
      <q-card-section class="form-modal__head">
        <h2 class="form-modal__title">
          {{
            product
              ? $t("admin.products.form.editTitle")
              : $t("admin.products.form.createTitle")
          }}
        </h2>
        <q-btn flat round dense icon="close" @click="dialogModel = false" />
      </q-card-section>

      <q-separator />

      <q-card-section class="form-modal__body">
        <q-form id="admin-product-form" @submit.prevent="handleSubmit">
          <AdminAiAssistantBox
            :current-title="form.title"
            :current-short-description="form.shortDescription"
            :current-slug="product?.slug || computedSlug"
            class="q-mb-md"
            @apply-sheet="applyAiSheet"
          />

          <q-tabs
            v-model="activeLang"
            dense
            align="left"
            active-color="primary"
            indicator-color="secondary"
            class="q-mb-sm"
          >
            <q-tab name="it" label="Italiano (IT)" />
            <q-tab name="en" label="English (EN)" />
            <q-tab name="ru" label="Русский (RU)" />
          </q-tabs>

          <div class="form-grid q-mb-md">
            <q-input
              v-model="form.title[activeLang]"
              outlined
              dense
              :label="$t('admin.products.form.nameLabel')"
              :rules="[
                v => activeLang !== 'it' || !!v?.trim() || $t('common.required')
              ]"
            />
            <q-input
              v-model="form.shortDescription[activeLang]"
              outlined
              dense
              :label="$t('admin.products.form.shortDescLabel')"
            />
            <q-input
              v-model="form.description[activeLang]"
              outlined
              dense
              type="textarea"
              rows="3"
              class="form-grid__full"
              :label="$t('admin.products.form.descLabel')"
            />
            <q-input
              v-model="form.materials[activeLang]"
              outlined
              dense
              class="form-grid__full"
              :label="$t('common.materials')"
            />
          </div>

          <div class="form-grid q-mb-md">
            <q-select
              v-model="form.category"
              outlined
              dense
              emit-value
              map-options
              :options="categoryOptions"
              :label="$t('admin.products.form.categoryLabel')"
            />
            <q-select
              v-model="form.status"
              outlined
              dense
              emit-value
              map-options
              :options="statusOptions"
              :label="$t('common.status')"
            />
            <q-input
              v-model="form.dimensions"
              outlined
              dense
              :label="$t('common.dimensions')"
            />
            <q-input
              v-model="tagsInput"
              outlined
              dense
              :label="$t('admin.products.form.tagsLabel')"
            />
          </div>

          <div class="form-flags q-mb-md">
            <q-toggle
              v-model="form.featured"
              color="primary"
              :label="$t('admin.products.card.featured')"
            />
            <q-toggle
              v-model="form.isUniquePiece"
              color="secondary"
              :label="$t('admin.products.card.uniquePiece')"
            />
            <q-toggle
              v-model="form.isOnSale"
              color="secondary"
              :label="$t('admin.products.card.internalPromo')"
            />
          </div>

          <div class="internal-prices q-mb-md">
            <div class="internal-prices__note">
              <q-icon name="info_outline" size="16px" />
              <span>
                {{
                  settingsStore.isPortfolioPrivate
                    ? $t("admin.products.form.internalPricesHint")
                    : $t("admin.products.form.publicPricesHint")
                }}
              </span>
            </div>
            <div class="form-grid q-mt-sm">
              <q-input
                v-model.number="form.price"
                outlined
                dense
                type="number"
                min="0"
                prefix="€"
                :label="$t('admin.products.form.priceLabel')"
              />
              <q-input
                v-model.number="form.salePrice"
                outlined
                dense
                type="number"
                min="0"
                prefix="€"
                :disable="!form.isOnSale"
                :label="$t('admin.products.form.salePriceLabel')"
              />
            </div>
          </div>

          <AdminGalleryManager
            v-model="form.gallery"
            :default-alt="form.title.it"
          />
        </q-form>
      </q-card-section>

      <q-separator />

      <q-card-actions align="right" class="q-pa-md">
        <q-btn
          flat
          no-caps
          :label="$t('common.close')"
          @click="dialogModel = false"
        />
        <q-btn
          unelevated
          no-caps
          color="primary"
          type="submit"
          form="admin-product-form"
          :loading="saving"
          :label="$t('admin.products.form.saveCta')"
        />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<style scoped lang="scss">
@import "@/assets/scss/tokens";

.form-modal {
  width: 100%;
  max-width: 820px;
  max-height: 92vh;
  display: flex;
  flex-direction: column;

  &__head {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  &__title {
    font-family: $font-display;
    font-size: 1.7rem;
    margin: 0;
  }

  &__body {
    overflow-y: auto;
    flex: 1;
  }
}

.form-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0.75rem;

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }

  &__full {
    grid-column: 1 / -1;
  }
}

.form-flags {
  display: flex;
  flex-wrap: wrap;
  gap: $spacer-md;
}

.internal-prices {
  border: 1px dashed rgba(11, 61, 46, 0.25);
  border-radius: $atelier-border-radius-md;
  padding: $spacer-md;
  background-color: rgba(250, 248, 244, 0.7);

  &__note {
    display: flex;
    align-items: center;
    gap: 0.45rem;
    font-size: 0.8rem;
    color: $atelier-emerald-deep;
  }
}
</style>
