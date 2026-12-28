<script setup lang="ts">
// ============================================================================
// Atelier Cinzia Bertolucci — Impostazioni Hero & Chi Sono (IT / EN / RU)
// @author Vasile Chifeac
// ============================================================================

import { ref } from "vue";
import type { AtelierAboutContent, AtelierHeroContent } from "@/types";
import { useImageUpload } from "@/composables/useImageUpload";

const props = defineProps<{
  hero: AtelierHeroContent;
  about: AtelierAboutContent;
}>();

const emit = defineEmits<{
  "update:hero": [value: AtelierHeroContent];
  "update:about": [value: AtelierAboutContent];
}>();

const { uploading, uploadFiles } = useImageUpload();
const activeLang = ref<"it" | "en" | "ru">("it");
const heroInputRef = ref<HTMLInputElement | null>(null);
const aboutInputRef = ref<HTMLInputElement | null>(null);

function updateHeroText(field: "title" | "subtitle", value: string): void {
  emit("update:hero", {
    ...props.hero,
    [field]: { ...props.hero[field], [activeLang.value]: value }
  });
}
/*end updateHeroText*/

function updateAboutText(field: "title" | "body", value: string): void {
  emit("update:about", {
    ...props.about,
    [field]: { ...props.about[field], [activeLang.value]: value }
  });
}
/*end updateAboutText*/

async function handleImagePick(
  targetKind: "hero" | "about",
  event: Event
): Promise<void> {
  const target = event.target as HTMLInputElement;
  const file = target.files?.[0];
  if (!file) return;
  const urls = await uploadFiles([file]);
  if (urls[0]) {
    if (targetKind === "hero") {
      emit("update:hero", { ...props.hero, imageUrl: urls[0] });
    } else {
      emit("update:about", { ...props.about, imageUrl: urls[0] });
    }
  }
  target.value = "";
}
/*end handleImagePick*/

function clearImage(targetKind: "hero" | "about"): void {
  if (targetKind === "hero") {
    const next = { ...props.hero };
    delete next.imageUrl;
    emit("update:hero", next);
  } else {
    const next = { ...props.about };
    delete next.imageUrl;
    emit("update:about", next);
  }
}
/*end clearImage*/
</script>

<template>
  <section class="settings-card">
    <h2 class="settings-card__title">
      {{ $t("admin.settings.content.title") }}
    </h2>
    <p class="settings-card__sub">{{
      $t("admin.settings.content.subtitle")
    }}</p>

    <q-tabs
      v-model="activeLang"
      dense
      align="left"
      active-color="primary"
      indicator-color="secondary"
      class="q-mb-md"
    >
      <q-tab name="it" label="Italiano (IT)" />
      <q-tab name="en" label="English (EN)" />
      <q-tab name="ru" label="Русский (RU)" />
    </q-tabs>

    <div class="settings-fields">
      <q-input
        :model-value="hero.title[activeLang]"
        outlined
        dense
        :label="$t('admin.settings.content.heroTitle')"
        @update:model-value="val => updateHeroText('title', String(val ?? ''))"
      />
      <q-input
        :model-value="hero.subtitle[activeLang]"
        outlined
        dense
        type="textarea"
        rows="2"
        :label="$t('admin.settings.content.heroSubtitle')"
        @update:model-value="
          val => updateHeroText('subtitle', String(val ?? ''))
        "
      />

      <div class="img-row">
        <input
          ref="heroInputRef"
          type="file"
          accept="image/jpeg,image/png,image/webp"
          class="hidden-input"
          @change="e => handleImagePick('hero', e)"
        />
        <q-btn
          outline
          dense
          no-caps
          color="primary"
          icon="image"
          :loading="uploading"
          :label="$t('admin.settings.content.heroImageCta')"
          @click="heroInputRef?.click()"
        />
        <q-btn
          v-if="hero.imageUrl"
          flat
          dense
          no-caps
          color="negative"
          :label="$t('admin.settings.content.removeImage')"
          @click="clearImage('hero')"
        />
      </div>

      <q-separator class="q-my-sm" />

      <q-input
        :model-value="about.title[activeLang]"
        outlined
        dense
        :label="$t('admin.settings.content.aboutTitle')"
        @update:model-value="val => updateAboutText('title', String(val ?? ''))"
      />
      <q-input
        :model-value="about.body[activeLang]"
        outlined
        dense
        type="textarea"
        rows="4"
        :label="$t('admin.settings.content.aboutBody')"
        @update:model-value="val => updateAboutText('body', String(val ?? ''))"
      />

      <div class="img-row">
        <input
          ref="aboutInputRef"
          type="file"
          accept="image/jpeg,image/png,image/webp"
          class="hidden-input"
          @change="e => handleImagePick('about', e)"
        />
        <q-btn
          outline
          dense
          no-caps
          color="primary"
          icon="portrait"
          :loading="uploading"
          :label="$t('admin.settings.content.aboutImageCta')"
          @click="aboutInputRef?.click()"
        />
        <q-btn
          v-if="about.imageUrl"
          flat
          dense
          no-caps
          color="negative"
          :label="$t('admin.settings.content.removeImage')"
          @click="clearImage('about')"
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

.settings-fields {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.img-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
}

.hidden-input {
  display: none;
}
</style>
