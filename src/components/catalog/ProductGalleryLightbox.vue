<script setup lang="ts">
// ============================================================================
// Atelier Cinzia Bertolucci — Galleria Multi-Foto con Zoom Lightbox
// Estratto da ProductModal.vue per conformità §4.4 (≤ 400 righe)
// @author Vasile Chifeac
// ============================================================================

import { computed, ref, watch } from "vue";
import type { ProductMediaItem } from "@/types";
import { useLocalizedContent } from "@/composables/useLocalizedContent";

const props = defineProps<{
  items: ProductMediaItem[];
  resetKey?: string;
}>();

const { localize } = useLocalizedContent();

const activeIndex = ref(0);
const zoomOpen = ref(false);

const activeMedia = computed<ProductMediaItem | undefined>(
  () => props.items[activeIndex.value] ?? props.items[0]
);

watch(
  () => props.resetKey,
  () => {
    activeIndex.value = 0;
    zoomOpen.value = false;
  }
);

/**
 * Sposta la galleria all'immagine precedente o successiva.
 *
 * @param {number} step - Offset (-1 o +1)
 * @author Vasile Chifeac
 */
function stepImage(step: number): void {
  const total = props.items.length;
  if (total <= 1) return;
  activeIndex.value = (activeIndex.value + step + total) % total;
}
/*end stepImage*/
</script>

<template>
  <div class="gallery-box">
    <div class="gallery-box__stage" @click="zoomOpen = true">
      <q-img
        v-if="activeMedia"
        :src="activeMedia.url"
        :alt="localize(activeMedia.alt)"
        :ratio="4 / 5"
        class="gallery-box__main-img"
      />
      <span class="gallery-box__zoom-hint">
        <q-icon name="zoom_in" size="16px" />
        {{ $t("common.zoomHint") }}
      </span>

      <template v-if="items.length > 1">
        <q-btn
          round
          dense
          flat
          icon="chevron_left"
          class="gallery-box__nav gallery-box__nav--prev"
          @click.stop="stepImage(-1)"
        />
        <q-btn
          round
          dense
          flat
          icon="chevron_right"
          class="gallery-box__nav gallery-box__nav--next"
          @click.stop="stepImage(1)"
        />
      </template>
    </div>

    <div v-if="items.length > 1" class="gallery-box__thumbs">
      <button
        v-for="(item, idx) in items"
        :key="item.id"
        type="button"
        class="gallery-box__thumb"
        :class="{ 'gallery-box__thumb--active': idx === activeIndex }"
        @click="activeIndex = idx"
      >
        <q-img
          :src="item.url"
          :alt="localize(item.alt)"
          :ratio="1"
          loading="lazy"
        />
      </button>
    </div>

    <q-dialog v-model="zoomOpen" maximized>
      <div class="zoom-lightbox" @click="zoomOpen = false">
        <q-btn
          flat
          round
          icon="close"
          color="white"
          class="zoom-lightbox__close"
          :aria-label="$t('common.zoomClose')"
          @click.stop="zoomOpen = false"
        />
        <img
          v-if="activeMedia"
          :src="activeMedia.url"
          :alt="localize(activeMedia.alt)"
          class="zoom-lightbox__img"
          @click.stop
        />
      </div>
    </q-dialog>
  </div>
</template>

<style scoped lang="scss">
@import "@/assets/scss/tokens";

.gallery-box {
  background-color: #f3efe7;
  padding: 1.25rem;

  &__stage {
    position: relative;
    cursor: zoom-in;
    border-radius: $atelier-border-radius-md;
    overflow: hidden;
  }

  &__zoom-hint {
    position: absolute;
    bottom: 0.65rem;
    right: 0.65rem;
    background-color: rgba(7, 42, 31, 0.78);
    color: $atelier-ivory-warm;
    font-size: 0.72rem;
    padding: 0.25rem 0.6rem;
    border-radius: $atelier-border-radius-full;
    display: inline-flex;
    align-items: center;
    gap: 0.3rem;
  }

  &__nav {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    background-color: rgba(255, 255, 255, 0.85);
    color: $atelier-emerald-deep;

    &--prev {
      left: 0.5rem;
    }

    &--next {
      right: 0.5rem;
    }
  }

  &__thumbs {
    display: flex;
    gap: 0.5rem;
    margin-top: 0.75rem;
  }

  &__thumb {
    width: 64px;
    padding: 0;
    border: 2px solid transparent;
    border-radius: $atelier-border-radius-sm;
    overflow: hidden;
    cursor: pointer;
    background: transparent;

    &--active {
      border-color: $atelier-champagne-gold;
    }
  }
}

.zoom-lightbox {
  background-color: rgba(7, 42, 31, 0.94);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  position: relative;

  &__close {
    position: absolute;
    top: 1rem;
    right: 1rem;
  }

  &__img {
    max-width: 92vw;
    max-height: 88vh;
    object-fit: contain;
    border-radius: $atelier-border-radius-md;
  }
}
</style>
