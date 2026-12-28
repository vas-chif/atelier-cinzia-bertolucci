<script setup lang="ts">
// ============================================================================
// Atelier Cinzia Bertolucci — Box Assistente AI nella Modale Prodotto
// Genera scheda IT/EN/RU e testo Promo/Social (Mock-ready per Task 09)
// @author Vasile Chifeac
// ============================================================================

import { ref } from "vue";
import { useQuasar } from "quasar";
import { useI18n } from "vue-i18n";
import type {
  GeneratedProductSheet,
  LocalizedText,
  PromoCopyResult
} from "@/types";
import { generateProductSheet, generatePromoText } from "@/services/aiService";

const props = defineProps<{
  currentTitle: LocalizedText;
  currentShortDescription: LocalizedText;
  currentSlug: string;
}>();

const emit = defineEmits<{
  applySheet: [sheet: GeneratedProductSheet];
}>();

const $q = useQuasar();
const { t } = useI18n();

const notes = ref("");
const generatingSheet = ref(false);
const generatingPromo = ref(false);
const promoPreview = ref<PromoCopyResult | null>(null);

/**
 * Invoca aiService per generare scheda completa IT/EN/RU dagli appunti.
 *
 * @author Vasile Chifeac
 */
async function handleGenerateSheet(): Promise<void> {
  generatingSheet.value = true;
  try {
    const sheet = await generateProductSheet(notes.value);
    emit("applySheet", sheet);
    $q.notify({ type: "positive", message: t("admin.products.ai.sheetReady") });
  } finally {
    generatingSheet.value = false;
  }
}
/*end handleGenerateSheet*/

/**
 * Invoca aiService per creare bozze social/WhatsApp.
 *
 * @author Vasile Chifeac
 */
async function handleGeneratePromo(): Promise<void> {
  generatingPromo.value = true;
  try {
    promoPreview.value = await generatePromoText({
      title: props.currentTitle,
      shortDescription: props.currentShortDescription,
      slug: props.currentSlug
    });
  } finally {
    generatingPromo.value = false;
  }
}
/*end handleGeneratePromo*/

/**
 * Copia negli appunti il testo generato.
 *
 * @param {string} text - Testo da copiare
 * @author Vasile Chifeac
 */
async function copyText(text: string): Promise<void> {
  try {
    await navigator.clipboard.writeText(text);
    $q.notify({ type: "positive", message: t("admin.products.ai.copied") });
  } catch {
    $q.notify({ type: "warning", message: t("common.error") });
  }
}
/*end copyText*/
</script>

<template>
  <div class="ai-box">
    <div class="ai-box__header">
      <span class="ai-box__title">{{ $t("admin.products.ai.title") }}</span>
      <q-badge color="secondary" text-color="dark">
        {{ $t("admin.products.ai.demoBadge") }}
      </q-badge>
    </div>

    <q-input
      v-model="notes"
      outlined
      dense
      type="textarea"
      rows="2"
      :label="$t('admin.products.ai.notesLabel')"
      :placeholder="$t('admin.products.ai.notesPlaceholder')"
      class="q-mt-sm"
    />

    <div class="ai-box__actions">
      <q-btn
        unelevated
        dense
        no-caps
        color="primary"
        :loading="generatingSheet"
        :label="$t('admin.products.ai.generateSheetCta')"
        @click="handleGenerateSheet"
      />
      <q-btn
        outline
        dense
        no-caps
        color="primary"
        :loading="generatingPromo"
        :label="$t('admin.products.ai.generatePromoCta')"
        @click="handleGeneratePromo"
      />
    </div>

    <div v-if="promoPreview" class="ai-box__preview">
      <div class="ai-box__preview-block">
        <div class="ai-box__preview-head">
          <span>Instagram (IT)</span>
          <q-btn
            flat
            dense
            no-caps
            size="sm"
            icon="content_copy"
            :label="$t('admin.products.ai.copy')"
            @click="copyText(promoPreview.instagram.it)"
          />
        </div>
        <p class="ai-box__preview-text">{{ promoPreview.instagram.it }}</p>
      </div>

      <div class="ai-box__preview-block">
        <div class="ai-box__preview-head">
          <span>WhatsApp (IT)</span>
          <q-btn
            flat
            dense
            no-caps
            size="sm"
            icon="content_copy"
            :label="$t('admin.products.ai.copy')"
            @click="copyText(promoPreview.whatsapp.it)"
          />
        </div>
        <p class="ai-box__preview-text">{{ promoPreview.whatsapp.it }}</p>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
@import "@/assets/scss/tokens";

.ai-box {
  background-color: #f6f2e8;
  border: 1px solid rgba(200, 164, 93, 0.55);
  border-radius: $atelier-border-radius-md;
  padding: $spacer-md;

  &__header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: $spacer-sm;
  }

  &__title {
    font-weight: 600;
    color: $atelier-emerald-deep;
  }

  &__actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin-top: $spacer-sm;
  }

  &__preview {
    margin-top: $spacer-md;
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  &__preview-block {
    background-color: $atelier-card-white;
    border: 1px solid $atelier-border-color;
    border-radius: $atelier-border-radius-sm;
    padding: 0.6rem 0.75rem;
  }

  &__preview-head {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 0.75rem;
    font-weight: 600;
    color: $atelier-champagne-gold;
  }

  &__preview-text {
    font-size: 0.84rem;
    margin: 0.25rem 0 0;
    line-height: 1.5;
  }
}
</style>
