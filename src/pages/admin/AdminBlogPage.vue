<script setup lang="ts">
// ============================================================================
// Atelier Cinzia Bertolucci — Gestione Articoli Journal (/admin/blog)
// @author Vasile Chifeac
// ============================================================================

import { computed, onMounted, ref } from "vue";
import { useQuasar } from "quasar";
import { useI18n } from "vue-i18n";
import type { BlogPost, BlogPostInput } from "@/types";
import { useBlogStore } from "@/stores/useBlogStore";
import { useLocalizedContent } from "@/composables/useLocalizedContent";
import AdminBlogFormModal from "@/components/admin/AdminBlogFormModal.vue";
import LuxuryGridSkeleton from "@/components/ui/LuxuryGridSkeleton.vue";

const $q = useQuasar();
const { t } = useI18n();
const blogStore = useBlogStore();
const { localize, formatDate } = useLocalizedContent();

const filterStatus = ref<"all" | "published" | "draft">("all");
const searchQuery = ref("");
const modalOpen = ref(false);
const editingPost = ref<BlogPost | null>(null);

const statusOptions = computed(() => [
  { value: "all", label: t("collection.filterAll") },
  { value: "published", label: t("admin.blog.filterPublished") },
  { value: "draft", label: t("admin.blog.filterDrafts") }
]);

const filteredPosts = computed(() => {
  const term = searchQuery.value.trim().toLowerCase();
  return blogStore.adminPosts.filter(item => {
    if (filterStatus.value === "published" && !item.published) return false;
    if (filterStatus.value === "draft" && item.published) return false;
    if (term) {
      const hay =
        `${localize(item.title)} ${localize(item.excerpt)}`.toLowerCase();
      if (!hay.includes(term)) return false;
    }
    return true;
  });
});

function openCreate(): void {
  editingPost.value = null;
  modalOpen.value = true;
}
/*end openCreate*/

function openEdit(post: BlogPost): void {
  editingPost.value = post;
  modalOpen.value = true;
}
/*end openEdit*/

async function handleSave(payload: BlogPostInput): Promise<void> {
  if (editingPost.value) {
    await blogStore.updatePost(editingPost.value.id, payload);
    $q.notify({ type: "positive", message: t("admin.blog.notifyUpdated") });
  } else {
    await blogStore.createPost(payload);
    $q.notify({ type: "positive", message: t("admin.blog.notifyCreated") });
  }
  modalOpen.value = false;
}
/*end handleSave*/

function confirmDelete(post: BlogPost): void {
  $q.dialog({
    title: t("admin.blog.deleteConfirmTitle"),
    message: t("admin.blog.deleteConfirmMessage", {
      title: localize(post.title)
    }),
    cancel: true,
    persistent: true
  }).onOk(async () => {
    await blogStore.removePost(post.id);
    $q.notify({ type: "positive", message: t("admin.blog.notifyDeleted") });
  });
}
/*end confirmDelete*/

onMounted(async () => {
  await blogStore.loadAdminPosts();
});
</script>

<template>
  <q-page class="admin-blog">
    <header class="admin-blog__head">
      <div>
        <span class="admin-blog__eyebrow">{{
          $t("admin.dashboard.eyebrow")
        }}</span>
        <h1 class="admin-blog__title">{{ $t("admin.nav.blog") }}</h1>
      </div>
      <q-btn
        unelevated
        no-caps
        color="primary"
        icon="add"
        :label="$t('admin.blog.newArticle')"
        @click="openCreate"
      />
    </header>

    <div class="admin-blog__toolbar q-mb-lg">
      <q-input
        v-model="searchQuery"
        outlined
        dense
        clearable
        :placeholder="$t('admin.blog.searchPlaceholder')"
        class="admin-blog__search"
      >
        <template #prepend><q-icon name="search" /></template>
      </q-input>

      <q-select
        v-model="filterStatus"
        outlined
        dense
        emit-value
        map-options
        :options="statusOptions"
        :label="$t('common.status')"
        class="admin-blog__select"
      />
    </div>

    <LuxuryGridSkeleton
      v-if="blogStore.loading"
      variant="blog-grid"
      :count="2"
    />

    <div v-else-if="filteredPosts.length === 0" class="admin-blog__empty">
      {{ $t("blog.noPosts") }}
    </div>

    <div v-else class="admin-blog__grid">
      <article v-for="post in filteredPosts" :key="post.id" class="post-card">
        <q-img
          :src="post.coverImageUrl"
          :alt="localize(post.title)"
          :ratio="16 / 9"
          loading="lazy"
        />
        <div class="post-card__body">
          <div class="post-card__meta">
            <span>{{ formatDate(post.publishedAt ?? post.createdAt) }}</span>
            <q-badge :color="post.published ? 'positive' : 'grey-7'">
              {{
                post.published
                  ? $t("admin.blog.statusPublished")
                  : $t("admin.blog.statusDraft")
              }}
            </q-badge>
          </div>

          <h3 class="post-card__title">{{ localize(post.title) }}</h3>
          <p class="post-card__excerpt">{{ localize(post.excerpt) }}</p>

          <div class="post-card__footer">
            <q-toggle
              :model-value="post.published"
              dense
              color="primary"
              :label="$t('admin.blog.statusPublished')"
              @update:model-value="blogStore.togglePublish(post)"
            />
            <div class="post-card__actions">
              <q-btn
                flat
                dense
                no-caps
                color="primary"
                icon="edit"
                :label="$t('admin.products.card.edit')"
                @click="openEdit(post)"
              />
              <q-btn
                flat
                dense
                no-caps
                color="negative"
                icon="delete_outline"
                :label="$t('admin.products.card.delete')"
                @click="confirmDelete(post)"
              />
            </div>
          </div>
        </div>
      </article>
    </div>

    <AdminBlogFormModal
      v-model="modalOpen"
      :post="editingPost"
      :saving="blogStore.saving"
      @save="handleSave"
    />
  </q-page>
</template>

<style scoped lang="scss">
@import "@/assets/scss/tokens";

.admin-blog {
  padding: $spacer-xl;
  max-width: 1180px;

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

  &__toolbar {
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem;
    background-color: $atelier-card-white;
    border: 1px solid $atelier-border-color;
    border-radius: $atelier-border-radius-md;
    padding: $spacer-md;
  }

  &__search {
    flex: 1;
    min-width: 220px;
  }

  &__select {
    min-width: 180px;
  }

  &__grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: $spacer-lg;

    @media (max-width: 768px) {
      grid-template-columns: 1fr;
    }
  }

  &__empty {
    text-align: center;
    padding: $spacer-2xl;
    color: rgba(31, 36, 33, 0.7);
  }
}

.post-card {
  background-color: $atelier-card-white;
  border: 1px solid $atelier-border-color;
  border-radius: $atelier-border-radius-md;
  overflow: hidden;
  display: flex;
  flex-direction: column;

  &__body {
    padding: $spacer-md;
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    flex: 1;
  }

  &__meta {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 0.78rem;
    color: rgba(31, 36, 33, 0.65);
  }

  &__title {
    font-family: $font-display;
    font-size: 1.45rem;
    margin: 0;
  }

  &__excerpt {
    font-size: 0.88rem;
    color: rgba(31, 36, 33, 0.78);
    margin: 0;
    flex: 1;
  }

  &__footer {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: 0.5rem;
    padding-top: 0.65rem;
    border-top: 1px solid $atelier-border-color;
  }

  &__actions {
    display: flex;
    gap: 0.25rem;
  }
}
</style>
