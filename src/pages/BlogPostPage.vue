<script setup lang="ts">
// ============================================================================
// Atelier Cinzia Bertolucci — Dettaglio Articolo Journal
// @author Vasile Chifeac
// ============================================================================

import { computed, onMounted, watch } from "vue";
import { useRoute } from "vue-router";
import { useI18n } from "vue-i18n";
import { useBlogStore } from "@/stores/useBlogStore";
import { useLocalizedContent } from "@/composables/useLocalizedContent";
import { buildBlogPostingJsonLd, useSeoMeta } from "@/composables/useSeoMeta";
import LuxuryGridSkeleton from "@/components/ui/LuxuryGridSkeleton.vue";

const route = useRoute();
const { t } = useI18n();
const blogStore = useBlogStore();
const { localize, formatDate } = useLocalizedContent();

const currentSlug = computed(() => {
  const params = route.params as Record<string, unknown>;
  return typeof params.slug === "string" ? params.slug : "";
});

/**
 * Carica l'articolo corrispondente allo slug attivo.
 *
 * @author Vasile Chifeac
 */
async function fetchArticle(): Promise<void> {
  if (!currentSlug.value) return;
  await blogStore.loadPost(currentSlug.value);
}
/*end fetchArticle*/

onMounted(fetchArticle);
watch(currentSlug, fetchArticle);

useSeoMeta(() => {
  const post = blogStore.selected;
  const title = post ? localize(post.title) : t("seo.blogTitle");
  const description = post ? localize(post.excerpt) : t("seo.blogDescription");
  return {
    title,
    description,
    ogType: "article",
    ...(post?.coverImageUrl ? { ogImage: post.coverImageUrl } : {}),
    jsonLd: post ? buildBlogPostingJsonLd(post, title, description) : null
  };
});
</script>

<template>
  <q-page class="atelier-section">
    <div class="atelier-container post-wrap">
      <router-link to="/news" class="post-back">
        ← {{ $t("common.backToJournal") }}
      </router-link>

      <LuxuryGridSkeleton
        v-if="blogStore.loading"
        variant="blog-grid"
        :count="1"
      />

      <article v-else-if="blogStore.selected" class="post-article">
        <span class="post-article__date">{{
          formatDate(
            blogStore.selected.publishedAt ?? blogStore.selected.createdAt
          )
        }}</span>
        <h1 class="post-article__title">
          {{ localize(blogStore.selected.title) }}
        </h1>
        <p class="post-article__lead">
          {{ localize(blogStore.selected.excerpt) }}
        </p>

        <q-img
          :src="blogStore.selected.coverImageUrl"
          :alt="localize(blogStore.selected.title)"
          :ratio="16 / 9"
          class="post-article__cover"
        />

        <div class="post-article__content">
          <p>{{ localize(blogStore.selected.content) }}</p>
        </div>
      </article>

      <div v-else class="text-center q-py-xl">
        <p>{{ $t("blog.notFound") }}</p>
        <router-link to="/news" class="atelier-btn-outline">
          {{ $t("common.backToJournal") }}
        </router-link>
      </div>
    </div>
  </q-page>
</template>

<style scoped lang="scss">
@import "@/assets/scss/tokens";
@import "@/assets/scss/typography";

.post-wrap {
  max-width: 820px;
}

.post-back {
  display: inline-block;
  margin-bottom: $spacer-lg;
  font-size: 0.88rem;
  font-weight: 500;
  color: $atelier-emerald-deep;
}

.post-article {
  &__date {
    display: block;
    font-size: 0.76rem;
    text-transform: uppercase;
    letter-spacing: 0.14em;
    color: $atelier-champagne-gold;
    font-weight: 600;
    margin-bottom: 0.5rem;
  }

  &__title {
    font-family: $font-display;
    font-size: $atelier-display-2;
    margin: 0 0 $spacer-sm;
  }

  &__lead {
    font-size: 1.05rem;
    color: rgba(31, 36, 33, 0.76);
    line-height: 1.7;
    margin: 0 0 $spacer-lg;
  }

  &__cover {
    border-radius: $atelier-border-radius-md;
    margin-bottom: $spacer-xl;
    background-color: #f3efe7;
  }

  &__content {
    font-size: 1rem;
    line-height: 1.85;
    color: $atelier-graphite;
  }
}
</style>
