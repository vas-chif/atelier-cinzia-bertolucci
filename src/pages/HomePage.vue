<script setup lang="ts">
// ============================================================================
// Atelier Cinzia Bertolucci — Home Page Vetrina Quiet Luxury
// @author Vasile Chifeac
// ============================================================================

import { computed, onMounted, ref } from "vue";
import { useRoute } from "vue-router";
import { useI18n } from "vue-i18n";
import type { Product } from "@/types";
import { useProductStore } from "@/stores/useProductStore";
import { useBlogStore } from "@/stores/useBlogStore";
import { useSettingsStore } from "@/stores/useSettingsStore";
import { useLocalizedContent } from "@/composables/useLocalizedContent";
import { buildAtelierBrandJsonLd, useSeoMeta } from "@/composables/useSeoMeta";
import ProductCard from "@/components/catalog/ProductCard.vue";
import ProductModal from "@/components/catalog/ProductModal.vue";
import ContactFormCard from "@/components/contact/ContactFormCard.vue";
import LuxuryGridSkeleton from "@/components/ui/LuxuryGridSkeleton.vue";

const route = useRoute();
const { t } = useI18n();
const productStore = useProductStore();
const blogStore = useBlogStore();
const settingsStore = useSettingsStore();
const { localize, formatDate } = useLocalizedContent();

const heroTitle = computed(
  () => localize(settingsStore.settings?.hero?.title) || t("home.heroTitle")
);
const heroSubtitle = computed(
  () =>
    localize(settingsStore.settings?.hero?.subtitle) || t("home.heroSubtitle")
);
const heroImageUrl = computed(
  () => settingsStore.settings?.hero?.imageUrl || ""
);
const aboutImageUrl = computed(
  () => settingsStore.settings?.about?.imageUrl || ""
);
const aboutTitle = computed(
  () => localize(settingsStore.settings?.about?.title) || t("home.aboutTitle")
);
const aboutBody = computed(
  () => localize(settingsStore.settings?.about?.body) || t("home.aboutText")
);
const aboutSecondaryBody = computed(
  () =>
    localize(settingsStore.settings?.about?.secondaryBody) ||
    t("home.aboutTextSecondary")
);

const selectedProduct = ref<Product | null>(null);
const modalOpen = ref(false);

const featuredProducts = computed(() => {
  const featured = productStore.products.filter(p => p.featured);
  return (featured.length > 0 ? featured : productStore.products).slice(0, 3);
});

const latestPosts = computed(() => blogStore.posts.slice(0, 2));

const prefilledOperaSlug = computed(() =>
  typeof route.query.opera === "string" ? route.query.opera : ""
);

/**
 * Apre la modale dettaglio per una creazione selezionata.
 *
 * @param {Product} product - Creazione selezionata
 * @author Vasile Chifeac
 */
function openProductDetail(product: Product): void {
  selectedProduct.value = product;
  modalOpen.value = true;
}
/*end openProductDetail*/

onMounted(async () => {
  await Promise.all([productStore.loadProducts(), blogStore.loadPosts()]);
});

useSeoMeta(() => ({
  title: t("seo.homeTitle"),
  description: t("seo.homeDescription"),
  ...(heroImageUrl.value ? { ogImage: heroImageUrl.value } : {}),
  jsonLd: buildAtelierBrandJsonLd(t("seo.homeDescription"))
}));
</script>

<template>
  <q-page class="home-page">
    <section
      class="hero"
      :style="
        heroImageUrl
          ? {
              backgroundImage: `linear-gradient(135deg, rgba(7, 42, 31, 0.84), rgba(11, 61, 46, 0.72)), url(${heroImageUrl})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }
          : undefined
      "
    >
      <div class="atelier-container hero__inner">
        <span class="hero__eyebrow">{{ $t("home.heroEyebrow") }}</span>
        <h1 class="hero__title">{{ heroTitle }}</h1>
        <p class="hero__subtitle">{{ heroSubtitle }}</p>
        <div class="hero__actions">
          <router-link to="/collezione" class="atelier-btn-primary">
            {{ $t("home.heroCta") }}
          </router-link>
          <router-link to="/#contatti" class="hero__secondary-btn">
            {{ $t("home.heroSecondaryCta") }}
          </router-link>
        </div>
      </div>
    </section>

    <section class="atelier-section">
      <div class="atelier-container">
        <div class="section-head">
          <span class="section-head__eyebrow">{{
            $t("home.featuredEyebrow")
          }}</span>
          <h2 class="section-head__title">{{ $t("home.featuredTitle") }}</h2>
          <p class="section-head__sub">{{ $t("home.featuredSubtitle") }}</p>
        </div>

        <LuxuryGridSkeleton
          v-if="productStore.loading"
          variant="product-grid"
          :count="3"
        />

        <div v-else class="cards-grid cards-grid--3">
          <ProductCard
            v-for="item in featuredProducts"
            :key="item.id"
            :product="item"
            @select="openProductDetail"
          />
        </div>

        <div class="section-cta">
          <router-link to="/collezione" class="atelier-btn-outline">
            {{ $t("common.viewCollection") }}
          </router-link>
        </div>
      </div>
    </section>

    <section id="chi-sono" class="about-band">
      <div class="atelier-container about-band__grid">
        <div class="about-band__visual">
          <q-img
            v-if="aboutImageUrl"
            :src="aboutImageUrl"
            :alt="aboutTitle"
            :ratio="4 / 5"
            class="about-band__photo"
          />
          <div v-else class="about-band__frame">
            <span class="about-band__monogram">CB</span>
            <span class="about-band__caption">Atelier Cinzia Bertolucci</span>
          </div>
        </div>

        <div class="about-band__copy">
          <span class="section-head__eyebrow">{{
            $t("home.aboutEyebrow")
          }}</span>
          <h2 class="section-head__title">{{ aboutTitle }}</h2>
          <p class="about-band__text">{{ aboutBody }}</p>
          <p class="about-band__text">{{ aboutSecondaryBody }}</p>

          <ul class="about-band__pillars">
            <li>{{ $t("home.aboutPillar1") }}</li>
            <li>{{ $t("home.aboutPillar2") }}</li>
            <li>{{ $t("home.aboutPillar3") }}</li>
          </ul>
        </div>
      </div>
    </section>

    <section class="atelier-section">
      <div class="atelier-container">
        <div class="section-head">
          <span class="section-head__eyebrow">{{
            $t("home.journalEyebrow")
          }}</span>
          <h2 class="section-head__title">{{ $t("home.journalTitle") }}</h2>
          <p class="section-head__sub">{{ $t("home.journalSubtitle") }}</p>
        </div>

        <div class="cards-grid cards-grid--2">
          <article
            v-for="post in latestPosts"
            :key="post.id"
            class="journal-card"
          >
            <span class="journal-card__date">{{
              formatDate(post.publishedAt ?? post.createdAt)
            }}</span>
            <h3 class="journal-card__title">{{ localize(post.title) }}</h3>
            <p class="journal-card__excerpt">{{ localize(post.excerpt) }}</p>
            <router-link :to="`/news/${post.slug}`" class="journal-card__link">
              {{ $t("blog.readMore") }} →
            </router-link>
          </article>
        </div>

        <div class="section-cta">
          <router-link to="/news" class="atelier-btn-outline">
            {{ $t("common.viewAllArticles") }}
          </router-link>
        </div>
      </div>
    </section>

    <section id="contatti" class="atelier-section contact-section">
      <div class="atelier-container">
        <div class="section-head">
          <span class="section-head__eyebrow">{{
            $t("home.contactEyebrow")
          }}</span>
          <h2 class="section-head__title">{{ $t("home.contactTitle") }}</h2>
          <p class="section-head__sub">{{ $t("home.contactText") }}</p>
        </div>

        <ContactFormCard :initial-product-slug="prefilledOperaSlug" />
      </div>
    </section>

    <ProductModal v-model="modalOpen" :product="selectedProduct" />
  </q-page>
</template>

<style scoped lang="scss">
@import "@/assets/scss/tokens";
@import "@/assets/scss/typography";

.hero {
  background: linear-gradient(
    135deg,
    $atelier-emerald-dark 0%,
    $atelier-emerald-deep 60%,
    #134e3c 100%
  );
  color: $atelier-ivory-warm;
  padding: 5.5rem 0 5rem;
  border-bottom: 2px solid rgba(200, 164, 93, 0.35);

  &__inner {
    max-width: 780px;
    text-align: center;
  }

  &__eyebrow {
    display: inline-block;
    font-size: 0.78rem;
    letter-spacing: 0.28em;
    text-transform: uppercase;
    color: $atelier-champagne-soft;
    margin-bottom: $spacer-md;
  }

  &__title {
    font-family: $font-display;
    font-size: $atelier-display-1;
    color: $atelier-ivory-warm;
    margin: 0 0 $spacer-md;
    font-weight: 500;
  }

  &__subtitle {
    font-size: 1.08rem;
    line-height: 1.75;
    color: rgba(250, 248, 244, 0.86);
    margin: 0 auto $spacer-xl;
    max-width: 620px;
  }

  &__actions {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: $spacer-md;
  }

  &__secondary-btn {
    border: 1px solid $atelier-champagne-soft;
    color: $atelier-ivory-warm;
    border-radius: $atelier-border-radius-full;
    padding: $spacer-sm $spacer-lg;
    font-size: 0.95rem;
    transition: all $atelier-transition-base;

    &:hover {
      background-color: $atelier-champagne-gold;
      color: $atelier-emerald-dark;
    }
  }
}

.section-head {
  text-align: center;
  max-width: 640px;
  margin: 0 auto $spacer-xl;

  &__eyebrow {
    display: block;
    font-size: 0.74rem;
    text-transform: uppercase;
    letter-spacing: 0.22em;
    color: $atelier-champagne-gold;
    font-weight: 600;
    margin-bottom: 0.4rem;
  }

  &__title {
    font-family: $font-display;
    font-size: $atelier-display-2;
    margin: 0 0 0.5rem;
  }

  &__sub {
    color: rgba(31, 36, 33, 0.76);
    margin: 0;
  }
}

.cards-grid {
  display: grid;
  gap: $spacer-lg;

  &--3 {
    grid-template-columns: repeat(3, 1fr);
    @media (max-width: 960px) {
      grid-template-columns: repeat(2, 1fr);
    }
    @media (max-width: 600px) {
      grid-template-columns: 1fr;
    }
  }

  &--2 {
    grid-template-columns: repeat(2, 1fr);
    @media (max-width: 768px) {
      grid-template-columns: 1fr;
    }
  }
}

.section-cta {
  text-align: center;
  margin-top: $spacer-xl;
}

.about-band {
  background-color: #f3efe6;
  padding: $spacer-2xl 0;
  border-top: 1px solid $atelier-border-color;
  border-bottom: 1px solid $atelier-border-color;

  &__grid {
    display: grid;
    grid-template-columns: 0.85fr 1.15fr;
    gap: $spacer-2xl;
    align-items: center;

    @media (max-width: 768px) {
      grid-template-columns: 1fr;
    }
  }

  &__frame {
    background: linear-gradient(
      145deg,
      $atelier-emerald-deep,
      $atelier-emerald-dark
    );
    border: 1px solid rgba(200, 164, 93, 0.5);
    border-radius: $atelier-border-radius-lg;
    aspect-ratio: 4 / 5;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: $spacer-sm;
    padding: $spacer-xl;
  }

  &__monogram {
    font-family: $font-display;
    font-size: 5rem;
    color: $atelier-champagne-soft;
    letter-spacing: 0.14em;
    line-height: 1;
  }

  &__caption {
    font-size: 0.75rem;
    letter-spacing: 0.24em;
    text-transform: uppercase;
    color: rgba(250, 248, 244, 0.76);
  }

  &__text {
    line-height: 1.8;
    color: $atelier-graphite;
    margin: 0 0 $spacer-md;
  }

  &__pillars {
    list-style: none;
    padding: 0;
    margin: $spacer-md 0 0;
    display: flex;
    flex-wrap: wrap;
    gap: 0.65rem;

    li {
      background-color: $atelier-card-white;
      border: 1px solid rgba(200, 164, 93, 0.45);
      border-radius: $atelier-border-radius-full;
      padding: 0.35rem 0.9rem;
      font-size: 0.82rem;
      color: $atelier-emerald-deep;
      font-weight: 500;
    }
  }
}

.journal-card {
  background-color: $atelier-card-white;
  border: 1px solid $atelier-border-color;
  border-radius: $atelier-border-radius-md;
  padding: $spacer-lg;
  display: flex;
  flex-direction: column;
  gap: 0.65rem;

  &__date {
    font-size: 0.75rem;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: $atelier-champagne-gold;
    font-weight: 600;
  }

  &__title {
    font-family: $font-display;
    font-size: 1.55rem;
    margin: 0;
  }

  &__excerpt {
    font-size: 0.92rem;
    line-height: 1.65;
    color: rgba(31, 36, 33, 0.8);
    margin: 0;
    flex: 1;
  }

  &__link {
    font-size: 0.86rem;
    font-weight: 600;
    color: $atelier-emerald-deep;
  }
}
</style>
