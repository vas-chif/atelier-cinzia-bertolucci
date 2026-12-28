<script setup lang="ts">
// ============================================================================
// Atelier Cinzia Bertolucci — Modale Dettaglio Opera
// @author Vasile Chifeac
// ============================================================================

import { computed } from "vue";
import { useRouter } from "vue-router";
import { useI18n } from "vue-i18n";
import type { Product, ProductMediaItem } from "@/types";
import { useSettingsStore } from "@/stores/useSettingsStore";
import { useLocalizedContent } from "@/composables/useLocalizedContent";
import { useWhatsApp } from "@/composables/useWhatsApp";
import ProductGalleryLightbox from "@/components/catalog/ProductGalleryLightbox.vue";

const props = defineProps<{
  modelValue: boolean;
  product: Product | null;
}>();

const emit = defineEmits<{
  "update:modelValue": [value: boolean];
}>();

const router = useRouter();
const { t } = useI18n();
const settingsStore = useSettingsStore();
const { localize } = useLocalizedContent();
const { openWhatsApp } = useWhatsApp();

const dialogModel = computed({
  get: () => props.modelValue,
  set: (val: boolean) => emit("update:modelValue", val)
});

const galleryItems = computed<ProductMediaItem[]>(() => {
  if (!props.product) return [];
  if (props.product.gallery && props.product.gallery.length > 0) {
    return [...props.product.gallery].sort((a, b) => a.order - b.order);
  }
  return [
    {
      id: "cover",
      url: props.product.coverImageUrl,
      alt: props.product.title,
      order: 1,
      isCover: true
    }
  ];
});

const statusLabel = computed(() => {
  if (!props.product) return "";
  const map: Record<Product["status"], string> = {
    disponibile: t("common.available"),
    su_ordinazione: t("common.onOrder"),
    solo_esposizione: t("common.exhibitionOnly"),
    esaurito: t("common.soldOut")
  };
  return map[props.product.status];
});

const showPublicPrice = computed(
  () =>
    settingsStore.showPrices &&
    props.product !== null &&
    typeof props.product.price === "number"
);

/**
 * Apre WhatsApp con messaggio precompilato per l'opera corrente.
 *
 * @author Vasile Chifeac
 */
function handleWhatsApp(): void {
  if (!props.product) return;
  openWhatsApp(props.product);
}
/*end handleWhatsApp*/

/**
 * Porta l'utente alla sezione Contatti precompilando il riferimento dell'opera.
 *
 * @author Vasile Chifeac
 */
async function handleEmailRequest(): Promise<void> {
  if (!props.product) return;
  const slug = props.product.slug;
  dialogModel.value = false;
  await router.push({ path: "/", query: { opera: slug }, hash: "#contatti" });
}
/*end handleEmailRequest*/
</script>

<template>
  <q-dialog v-model="dialogModel" maximized-mobile>
    <q-card v-if="product" class="product-modal">
      <q-btn
        flat
        round
        dense
        icon="close"
        class="product-modal__close"
        :aria-label="$t('common.close')"
        @click="dialogModel = false"
      />

      <div class="product-modal__grid">
        <ProductGalleryLightbox :items="galleryItems" :reset-key="product.id" />

        <div class="product-modal__details">
          <span class="product-modal__status">{{ statusLabel }}</span>
          <h2 class="product-modal__title">{{ localize(product.title) }}</h2>

          <p v-if="showPublicPrice" class="product-modal__price">
            €{{ product.price }}
          </p>

          <p class="product-modal__desc">{{ localize(product.description) }}</p>

          <div class="product-modal__specs">
            <div class="product-modal__spec">
              <span class="product-modal__spec-label">{{
                $t("common.materials")
              }}</span>
              <span class="product-modal__spec-val">{{
                localize(product.materials)
              }}</span>
            </div>
            <div v-if="product.dimensions" class="product-modal__spec">
              <span class="product-modal__spec-label">{{
                $t("common.dimensions")
              }}</span>
              <span class="product-modal__spec-val">{{
                localize(product.dimensions)
              }}</span>
            </div>
          </div>

          <div class="product-modal__actions">
            <button
              type="button"
              class="atelier-btn-primary product-modal__cta-btn"
              @click="handleWhatsApp"
            >
              <q-icon name="chat" size="18px" />
              {{ $t("common.contactViaWhatsApp") }}
            </button>

            <button
              type="button"
              class="atelier-btn-outline product-modal__cta-btn"
              @click="handleEmailRequest"
            >
              <q-icon name="mail_outline" size="18px" />
              {{ $t("common.contactViaEmail") }}
            </button>
          </div>
        </div>
      </div>
    </q-card>
  </q-dialog>
</template>

<style scoped lang="scss">
@import "@/assets/scss/tokens";

.product-modal {
  width: 100%;
  max-width: 960px;
  background-color: $atelier-ivory-warm;
  border-radius: $atelier-border-radius-lg;
  position: relative;
  overflow: hidden;

  &__close {
    position: absolute;
    top: 0.75rem;
    right: 0.75rem;
    z-index: 5;
    background-color: rgba(250, 248, 244, 0.9);
    color: $atelier-emerald-deep;
  }

  &__grid {
    display: grid;
    grid-template-columns: 1.05fr 1fr;

    @media (max-width: 768px) {
      grid-template-columns: 1fr;
    }
  }

  &__details {
    padding: 2rem;
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  &__status {
    align-self: flex-start;
    font-size: 0.72rem;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: $atelier-champagne-gold;
    font-weight: 600;
  }

  &__title {
    font-family: $font-display;
    font-size: 2rem;
    margin: 0;
    color: $atelier-emerald-deep;
  }

  &__price {
    font-family: $font-display;
    font-size: 1.5rem;
    font-weight: 600;
    color: $atelier-emerald-deep;
    margin: 0;
  }

  &__desc {
    font-size: 0.95rem;
    line-height: 1.7;
    color: $atelier-graphite;
    margin: 0;
  }

  &__specs {
    border-top: 1px solid $atelier-border-color;
    border-bottom: 1px solid $atelier-border-color;
    padding: 0.9rem 0;
    display: flex;
    flex-direction: column;
    gap: 0.65rem;
  }

  &__spec {
    display: flex;
    flex-direction: column;
    gap: 0.15rem;
  }

  &__spec-label {
    font-size: 0.72rem;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: $atelier-champagne-gold;
    font-weight: 600;
  }

  &__spec-val {
    font-size: 0.88rem;
    color: $atelier-graphite;
  }

  &__actions {
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    margin-top: auto;
    padding-top: 0.5rem;
  }

  &__cta-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.55rem;
    width: 100%;
  }
}
</style>
