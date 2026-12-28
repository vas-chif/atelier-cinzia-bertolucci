<script setup lang="ts">
// ============================================================================
// Atelier Cinzia Bertolucci — Pagina Journal / News (IT / EN / RU)
// @author Vasile Chifeac
// ============================================================================

import { onMounted } from "vue";
import { useI18n } from "vue-i18n";
import { useBlogStore } from "@/stores/useBlogStore";
import { useLocalizedContent } from "@/composables/useLocalizedContent";
import { useSeoMeta } from "@/composables/useSeoMeta";
import LuxuryGridSkeleton from "@/components/ui/LuxuryGridSkeleton.vue";

const { t } = useI18n();
const blogStore = useBlogStore();
const { localize, formatDate } = useLocalizedContent();

useSeoMeta(() => ({
  title: t("seo.blogTitle"),
  description: t("seo.blogDescription")
}));

onMounted(async () => {
  await blogStore.loadPosts();
});
</script>

<template>
  <q-page class="atelier-section">
    <div class="atelier-container">
      <header class="blog-header">
        <h1 class="blog-header__title">{{ $t("blog.title") }}</h1>
        <p class="blog-header__sub">{{ $t("blog.subtitle") }}</p>
      </header>

      <LuxuryGridSkeleton
        v-if="blogStore.loading"
        variant="blog-grid"
        :count="2"
      />

      <div v-else-if="blogStore.posts.length === 0" class="text-center q-py-xl">
        {{ $t("blog.noPosts") }}
      </div>

      <div v-else class="blog-grid">
        <article
          v-for="post in blogStore.posts"
          :key="post.id"
          class="blog-card"
        >
          <q-img
            :src="post.coverImageUrl"
            :alt="localize(post.title)"
            :ratio="16 / 10"
            loading="lazy"
            class="blog-card__img"
          />
          <div class="blog-card__body">
            <span class="blog-card__date">{{
              formatDate(post.publishedAt ?? post.createdAt)
            }}</span>
            <h2 class="blog-card__title">{{ localize(post.title) }}</h2>
            <p class="blog-card__excerpt">{{ localize(post.excerpt) }}</p>
            <router-link :to="`/news/${post.slug}`" class="blog-card__link">
              {{ $t("blog.readMore") }} →
            </router-link>
          </div>
        </article>
      </div>
    </div>
  </q-page>
</template>

<style scoped lang="scss">
@import "@/assets/scss/tokens";
@import "@/assets/scss/typography";

.blog-header {
  text-align: center;
  margin-bottom: $spacer-xl;

  &__title {
    font-family: $font-display;
    font-size: $atelier-display-2;
    margin: 0 0 0.5rem;
  }

  &__sub {
    color: rgba(31, 36, 33, 0.75);
    margin: 0;
  }
}

.blog-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: $spacer-xl;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
}

.blog-card {
  background-color: $atelier-card-white;
  border: 1px solid $atelier-border-color;
  border-radius: $atelier-border-radius-md;
  overflow: hidden;
  display: flex;
  flex-direction: column;

  &__img {
    background-color: #f3efe7;
  }

  &__body {
    padding: $spacer-lg;
    display: flex;
    flex-direction: column;
    gap: 0.65rem;
    flex: 1;
  }

  &__date {
    font-size: 0.75rem;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: $atelier-champagne-gold;
    font-weight: 600;
  }

  &__title {
    font-family: $font-display;
    font-size: 1.65rem;
    margin: 0;
  }

  &__excerpt {
    font-size: 0.94rem;
    line-height: 1.7;
    color: rgba(31, 36, 33, 0.8);
    margin: 0;
    flex: 1;
  }

  &__link {
    font-size: 0.88rem;
    font-weight: 600;
    color: $atelier-emerald-deep;
  }
}
</style>
