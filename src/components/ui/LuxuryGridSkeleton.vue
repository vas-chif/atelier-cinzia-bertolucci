<script setup lang="ts">
// ============================================================================
// Atelier Cinzia Bertolucci — Skeleton Riutilizzabile Zero-CLS (Quiet Luxury)
// @author Vasile Chifeac
// ============================================================================

withDefaults(
  defineProps<{
    variant?: "product-grid" | "blog-grid" | "admin-cards" | "messages-list";
    count?: number;
  }>(),
  {
    variant: "product-grid",
    count: 3
  }
);
</script>

<template>
  <div
    class="luxury-skeleton"
    :class="`luxury-skeleton--${variant}`"
    aria-busy="true"
  >
    <div v-for="n in count" :key="n" class="luxury-skeleton__card">
      <template v-if="variant === 'messages-list'">
        <div class="luxury-skeleton__row">
          <q-skeleton type="text" width="32%" class="luxury-skeleton__tone" />
          <q-skeleton type="text" width="18%" class="luxury-skeleton__tone" />
        </div>
        <q-skeleton type="text" width="94%" class="luxury-skeleton__tone" />
        <q-skeleton type="text" width="70%" class="luxury-skeleton__tone" />
      </template>

      <template v-else>
        <q-skeleton
          type="rect"
          :height="variant === 'blog-grid' ? '210px' : '280px'"
          class="luxury-skeleton__media luxury-skeleton__tone"
        />
        <div class="luxury-skeleton__body">
          <q-skeleton type="text" width="68%" class="luxury-skeleton__tone" />
          <q-skeleton type="text" width="92%" class="luxury-skeleton__tone" />
          <q-skeleton type="text" width="46%" class="luxury-skeleton__tone" />
        </div>
      </template>
    </div>
  </div>
</template>

<style scoped lang="scss">
@import "@/assets/scss/tokens";

.luxury-skeleton {
  display: grid;
  gap: $spacer-lg;

  &--product-grid,
  &--admin-cards {
    grid-template-columns: repeat(3, 1fr);

    @media (max-width: 960px) {
      grid-template-columns: repeat(2, 1fr);
    }

    @media (max-width: 600px) {
      grid-template-columns: 1fr;
    }
  }

  &--blog-grid {
    grid-template-columns: repeat(2, 1fr);

    @media (max-width: 768px) {
      grid-template-columns: 1fr;
    }
  }

  &--messages-list {
    grid-template-columns: 1fr;
    gap: $spacer-md;
  }

  &__card {
    background-color: $atelier-card-white;
    border: 1px solid $atelier-border-color;
    border-radius: $atelier-border-radius-md;
    overflow: hidden;
  }

  &--messages-list &__card {
    padding: $spacer-lg;
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  &__row {
    display: flex;
    justify-content: space-between;
    gap: $spacer-md;
  }

  &__body {
    padding: 1.15rem;
    display: flex;
    flex-direction: column;
    gap: 0.45rem;
  }

  &__tone {
    background-color: #ece6da;
  }
}
</style>
