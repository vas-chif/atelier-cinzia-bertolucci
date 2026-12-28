<script setup lang="ts">
// ============================================================================
// Atelier Cinzia Bertolucci — Impostazioni Canali 1:1 (Contatti ↔ Footer)
// @author Vasile Chifeac
// ============================================================================

import type { AtelierChannels } from "@/types";

const props = defineProps<{
  channels: AtelierChannels;
  showAdminFooterLink: boolean;
}>();

const emit = defineEmits<{
  "update:channels": [value: AtelierChannels];
  "update:showAdminFooterLink": [value: boolean];
}>();

const channelRows: Array<{
  key: keyof AtelierChannels;
  label: string;
  placeholder: string;
}> = [
  {
    key: "email",
    label: "Email",
    placeholder: "info@ateliercinziabertolucci.it"
  },
  {
    key: "whatsapp",
    label: "WhatsApp",
    placeholder: "393000000000"
  },
  {
    key: "instagram",
    label: "Instagram",
    placeholder: "https://instagram.com/..."
  },
  {
    key: "facebook",
    label: "Facebook",
    placeholder: "https://facebook.com/..."
  },
  {
    key: "pinterest",
    label: "Pinterest",
    placeholder: "https://pinterest.com/..."
  }
];

function toggleChannel(key: keyof AtelierChannels, enabled: boolean): void {
  emit("update:channels", {
    ...props.channels,
    [key]: { ...props.channels[key], enabled }
  });
}
/*end toggleChannel*/

function updateValue(key: keyof AtelierChannels, value: string): void {
  emit("update:channels", {
    ...props.channels,
    [key]: { ...props.channels[key], value }
  });
}
/*end updateValue*/
</script>

<template>
  <section class="settings-card">
    <h2 class="settings-card__title">
      {{ $t("admin.settings.channels.title") }}
    </h2>
    <p class="settings-card__sub">
      {{ $t("admin.settings.channels.subtitle") }}
    </p>

    <div class="channels-list">
      <div v-for="row in channelRows" :key="row.key" class="channel-row">
        <q-toggle
          :model-value="channels[row.key].enabled"
          color="primary"
          :label="row.label"
          class="channel-row__toggle"
          @update:model-value="val => toggleChannel(row.key, Boolean(val))"
        />
        <q-input
          :model-value="channels[row.key].value"
          outlined
          dense
          :placeholder="row.placeholder"
          :disable="!channels[row.key].enabled"
          class="channel-row__input"
          @update:model-value="val => updateValue(row.key, String(val ?? ''))"
        />
      </div>
    </div>

    <q-separator class="q-my-md" />

    <q-toggle
      :model-value="showAdminFooterLink"
      color="primary"
      :label="$t('admin.settings.channels.showAdminFooterLink')"
      @update:model-value="
        val => emit('update:showAdminFooterLink', Boolean(val))
      "
    />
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

.channels-list {
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

.channel-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: $spacer-sm;

  &__toggle {
    min-width: 145px;
  }

  &__input {
    flex: 1;
    min-width: 220px;
  }
}
</style>
