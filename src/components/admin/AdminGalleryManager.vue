<script setup lang="ts">
// ============================================================================
// Atelier Cinzia Bertolucci — Gestore Galleria Multi-Foto Admin
// Upload WebP/JPEG via useImageUpload, scelta copertina, riordino ↑/↓, alt text
// @author Vasile Chifeac
// ============================================================================

import { computed, ref } from "vue";
import { useI18n } from "vue-i18n";
import type { ProductMediaItem } from "@/types";
import { useImageUpload } from "@/composables/useImageUpload";

const props = defineProps<{
  modelValue: ProductMediaItem[];
  defaultAlt?: string;
}>();

const emit = defineEmits<{
  "update:modelValue": [items: ProductMediaItem[]];
}>();

const { t } = useI18n();
const { uploading, progress, errorCode, uploadFiles, clearError } =
  useImageUpload();

const fileInputRef = ref<HTMLInputElement | null>(null);

const uploadErrorText = computed(() => {
  if (errorCode.value === "invalid_mime") {
    return t("admin.products.gallery.errMime");
  }
  if (errorCode.value === "file_too_large") {
    return t("admin.products.gallery.errSize");
  }
  if (errorCode.value) {
    return t("admin.products.gallery.errGeneric");
  }
  return "";
});

/**
 * Normalizza ordine e garantisce sempre una sola foto di copertina.
 *
 * @param {ProductMediaItem[]} items - Elenco immagini
 * @author Vasile Chifeac
 */
function emitNormalized(items: ProductMediaItem[]): void {
  const hasCover = items.some(item => item.isCover);
  const next = items.map((item, idx) => ({
    ...item,
    order: idx + 1,
    isCover: hasCover ? item.isCover : idx === 0
  }));
  emit("update:modelValue", next);
}
/*end emitNormalized*/

/**
 * Gestisce la selezione multipla di file immagine.
 *
 * @param {Event} event - Evento change input file
 * @author Vasile Chifeac
 */
async function handleFileChange(event: Event): Promise<void> {
  clearError();
  const target = event.target as HTMLInputElement;
  const files = target.files ? Array.from(target.files) : [];
  if (files.length === 0) return;

  const urls = await uploadFiles(files);
  const altBase = props.defaultAlt?.trim() || "Atelier Cinzia Bertolucci";
  const appended: ProductMediaItem[] = urls.map((url, idx) => ({
    id: `media-${Date.now()}-${idx}`,
    url,
    alt: { it: altBase, en: altBase, ru: altBase },
    order: props.modelValue.length + idx + 1,
    isCover: props.modelValue.length === 0 && idx === 0
  }));

  emitNormalized([...props.modelValue, ...appended]);
  target.value = "";
}
/*end handleFileChange*/

/**
 * Imposta l'immagine selezionata come copertina.
 */
function setCover(id: string): void {
  emitNormalized(
    props.modelValue.map(item => ({ ...item, isCover: item.id === id }))
  );
}
/*end setCover*/

/**
 * Sposta una foto verso l'alto o verso il basso.
 */
function moveItem(index: number, delta: number): void {
  const targetIndex = index + delta;
  if (targetIndex < 0 || targetIndex >= props.modelValue.length) return;
  const copy = [...props.modelValue];
  const current = copy[index];
  const swapped = copy[targetIndex];
  if (!current || !swapped) return;
  copy[index] = swapped;
  copy[targetIndex] = current;
  emitNormalized(copy);
}
/*end moveItem*/

/**
 * Aggiorna l'alt text base della foto.
 */
function updateAlt(id: string, value: string): void {
  emitNormalized(
    props.modelValue.map(item =>
      item.id === id
        ? { ...item, alt: { it: value, en: value, ru: value } }
        : item
    )
  );
}
/*end updateAlt*/

/**
 * Rimuove una foto dalla galleria.
 */
function removeItem(id: string): void {
  emitNormalized(props.modelValue.filter(item => item.id !== id));
}
/*end removeItem*/
</script>

<template>
  <div class="gallery-mgr">
    <div class="gallery-mgr__head">
      <div>
        <div class="gallery-mgr__title">
          {{ $t("admin.products.gallery.title") }}
        </div>
        <div class="gallery-mgr__hint">
          {{ $t("admin.products.gallery.hint") }}
        </div>
      </div>

      <input
        ref="fileInputRef"
        type="file"
        multiple
        accept="image/jpeg,image/png,image/webp"
        class="gallery-mgr__input"
        @change="handleFileChange"
      />
      <q-btn
        outline
        dense
        no-caps
        color="primary"
        icon="add_photo_alternate"
        :loading="uploading"
        :label="$t('admin.products.gallery.addPhotos')"
        @click="fileInputRef?.click()"
      />
    </div>

    <q-linear-progress
      v-if="uploading"
      :value="progress / 100"
      color="primary"
      class="q-mt-sm"
    />

    <q-banner
      v-if="uploadErrorText"
      dense
      rounded
      class="bg-negative text-white q-mt-sm"
    >
      {{ uploadErrorText }}
    </q-banner>

    <div v-if="modelValue.length === 0" class="gallery-mgr__empty">
      {{ $t("admin.products.gallery.empty") }}
    </div>

    <div v-else class="gallery-mgr__list">
      <div
        v-for="(item, idx) in modelValue"
        :key="item.id"
        class="gallery-mgr__row"
      >
        <q-img :src="item.url" :ratio="1" class="gallery-mgr__thumb" />

        <div class="gallery-mgr__meta">
          <div class="gallery-mgr__badges">
            <q-badge v-if="item.isCover" color="secondary" text-color="dark">
              {{ $t("admin.products.gallery.coverBadge") }}
            </q-badge>
            <q-btn
              v-else
              flat
              dense
              no-caps
              size="sm"
              color="primary"
              :label="$t('admin.products.gallery.setCover')"
              @click="setCover(item.id)"
            />
          </div>
          <q-input
            :model-value="item.alt.it"
            outlined
            dense
            :label="$t('admin.products.gallery.altLabel')"
            @update:model-value="val => updateAlt(item.id, String(val ?? ''))"
          />
        </div>

        <div class="gallery-mgr__actions">
          <q-btn
            flat
            round
            dense
            icon="arrow_upward"
            :disable="idx === 0"
            @click="moveItem(idx, -1)"
          />
          <q-btn
            flat
            round
            dense
            icon="arrow_downward"
            :disable="idx === modelValue.length - 1"
            @click="moveItem(idx, 1)"
          />
          <q-btn
            flat
            round
            dense
            icon="delete_outline"
            color="negative"
            @click="removeItem(item.id)"
          />
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
@import "@/assets/scss/tokens";

.gallery-mgr {
  border: 1px solid $atelier-border-color;
  border-radius: $atelier-border-radius-md;
  padding: $spacer-md;
  background-color: $atelier-ivory-warm;

  &__head {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: $spacer-sm;
  }

  &__title {
    font-weight: 600;
    color: $atelier-emerald-deep;
  }

  &__hint {
    font-size: 0.78rem;
    color: rgba(31, 36, 33, 0.7);
  }

  &__input {
    display: none;
  }

  &__empty {
    font-size: 0.84rem;
    color: rgba(31, 36, 33, 0.65);
    padding: $spacer-md 0 0;
  }

  &__list {
    display: flex;
    flex-direction: column;
    gap: 0.65rem;
    margin-top: $spacer-md;
  }

  &__row {
    display: flex;
    align-items: center;
    gap: $spacer-sm;
    background-color: $atelier-card-white;
    border: 1px solid $atelier-border-color;
    border-radius: $atelier-border-radius-sm;
    padding: 0.5rem;
  }

  &__thumb {
    width: 64px;
    height: 64px;
    border-radius: $atelier-border-radius-sm;
    flex-shrink: 0;
  }

  &__meta {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 0.35rem;
  }

  &__actions {
    display: flex;
    flex-direction: column;
  }
}
</style>
