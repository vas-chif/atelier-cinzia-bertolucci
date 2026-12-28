<script setup lang="ts">
// ============================================================================
// Atelier Cinzia Bertolucci — Modale Form Articolo Journal (IT / EN / RU)
// @author Vasile Chifeac
// ============================================================================

import { computed, reactive, ref, watch } from "vue";
import type { BlogPost, BlogPostInput } from "@/types";
import { slugify } from "@/utils/slug";
import { useImageUpload } from "@/composables/useImageUpload";

const FALLBACK_COVER =
  "https://images.unsplash.com/photo-1544006343-5c4c4f6e7f6a?w=800&h=800&fit=crop&q=80";

const props = defineProps<{
  modelValue: boolean;
  post: BlogPost | null;
  saving?: boolean;
}>();

const emit = defineEmits<{
  "update:modelValue": [value: boolean];
  save: [payload: BlogPostInput];
}>();

const { uploading, uploadFiles } = useImageUpload();
const activeLang = ref<"it" | "en" | "ru">("it");
const fileInputRef = ref<HTMLInputElement | null>(null);
const tagsInput = ref("");

const form = reactive({
  title: { it: "", en: "", ru: "" },
  excerpt: { it: "", en: "", ru: "" },
  content: { it: "", en: "", ru: "" },
  coverImageUrl: FALLBACK_COVER,
  published: true
});

const dialogModel = computed({
  get: () => props.modelValue,
  set: (val: boolean) => emit("update:modelValue", val)
});

function hydrate(item: BlogPost | null): void {
  activeLang.value = "it";
  if (!item) {
    form.title = { it: "", en: "", ru: "" };
    form.excerpt = { it: "", en: "", ru: "" };
    form.content = { it: "", en: "", ru: "" };
    form.coverImageUrl = FALLBACK_COVER;
    form.published = true;
    tagsInput.value = "";
    return;
  }
  form.title = { ...item.title };
  form.excerpt = { ...item.excerpt };
  form.content = { ...item.content };
  form.coverImageUrl = item.coverImageUrl || FALLBACK_COVER;
  form.published = item.published;
  tagsInput.value = (item.tags ?? []).join(", ");
}
/*end hydrate*/

watch(
  () => [props.modelValue, props.post] as const,
  ([open, post]) => {
    if (open) hydrate(post);
  },
  { immediate: true }
);

async function handleCoverUpload(event: Event): Promise<void> {
  const target = event.target as HTMLInputElement;
  const file = target.files?.[0];
  if (!file) return;
  const urls = await uploadFiles([file]);
  if (urls[0]) form.coverImageUrl = urls[0];
  target.value = "";
}
/*end handleCoverUpload*/

function handleSubmit(): void {
  const tags = tagsInput.value
    .split(",")
    .map(tag => tag.trim())
    .filter(Boolean);

  const payload: BlogPostInput = {
    title: {
      it: form.title.it.trim(),
      en: form.title.en.trim() || form.title.it.trim(),
      ru: form.title.ru.trim() || form.title.it.trim()
    },
    slug: props.post?.slug || slugify(form.title.it || "nuovo-articolo"),
    excerpt: {
      it: form.excerpt.it.trim(),
      en: form.excerpt.en.trim() || form.excerpt.it.trim(),
      ru: form.excerpt.ru.trim() || form.excerpt.it.trim()
    },
    content: {
      it: form.content.it.trim(),
      en: form.content.en.trim() || form.content.it.trim(),
      ru: form.content.ru.trim() || form.content.it.trim()
    },
    coverImageUrl: form.coverImageUrl || FALLBACK_COVER,
    published: form.published,
    tags
  };
  emit("save", payload);
}
/*end handleSubmit*/
</script>

<template>
  <q-dialog v-model="dialogModel" persistent maximized-mobile>
    <q-card class="blog-modal">
      <q-card-section class="blog-modal__head">
        <h2 class="blog-modal__title">
          {{
            post
              ? $t("admin.blog.form.editTitle")
              : $t("admin.blog.form.createTitle")
          }}
        </h2>
        <q-btn flat round dense icon="close" @click="dialogModel = false" />
      </q-card-section>

      <q-separator />

      <q-card-section class="blog-modal__body">
        <q-form id="admin-blog-form" @submit.prevent="handleSubmit">
          <div class="cover-box q-mb-md">
            <q-img
              :src="form.coverImageUrl"
              :ratio="16 / 9"
              class="cover-img"
            />
            <input
              ref="fileInputRef"
              type="file"
              accept="image/jpeg,image/png,image/webp"
              class="hidden-input"
              @change="handleCoverUpload"
            />
            <q-btn
              outline
              dense
              no-caps
              color="primary"
              icon="add_photo_alternate"
              :loading="uploading"
              :label="$t('admin.blog.form.uploadCover')"
              class="q-mt-sm"
              @click="fileInputRef?.click()"
            />
          </div>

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

          <div class="blog-fields">
            <q-input
              v-model="form.title[activeLang]"
              outlined
              dense
              :label="$t('admin.blog.form.titleLabel')"
              :rules="[
                v => activeLang !== 'it' || !!v?.trim() || $t('common.required')
              ]"
            />
            <q-input
              v-model="form.excerpt[activeLang]"
              outlined
              dense
              type="textarea"
              rows="2"
              :label="$t('admin.blog.form.excerptLabel')"
            />
            <q-input
              v-model="form.content[activeLang]"
              outlined
              dense
              type="textarea"
              rows="5"
              :label="$t('admin.blog.form.contentLabel')"
            />
            <q-input
              v-model="tagsInput"
              outlined
              dense
              :label="$t('admin.products.form.tagsLabel')"
            />
            <q-toggle
              v-model="form.published"
              color="primary"
              :label="$t('admin.blog.statusPublished')"
            />
          </div>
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
          form="admin-blog-form"
          :loading="saving"
          :label="$t('admin.blog.form.saveCta')"
        />
      </q-card-actions>
    </q-card>
  </q-dialog>
</template>

<style scoped lang="scss">
@import "@/assets/scss/tokens";

.blog-modal {
  width: 100%;
  max-width: 760px;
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

.cover-box {
  background-color: $atelier-ivory-warm;
  border: 1px solid $atelier-border-color;
  border-radius: $atelier-border-radius-md;
  padding: $spacer-sm;
}

.cover-img {
  border-radius: $atelier-border-radius-sm;
  max-height: 200px;
}

.hidden-input {
  display: none;
}

.blog-fields {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}
</style>
