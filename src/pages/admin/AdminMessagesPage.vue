<script setup lang="ts">
// ============================================================================
// Atelier Cinzia Bertolucci — Inbox Messaggi Admin (/admin/messages)
// @author Vasile Chifeac
// ============================================================================

import { computed, onMounted, ref } from "vue";
import { useQuasar } from "quasar";
import { useI18n } from "vue-i18n";
import type { ContactMessage } from "@/types";
import { useMessagesStore } from "@/stores/useMessagesStore";
import { useLocalizedContent } from "@/composables/useLocalizedContent";
import LuxuryGridSkeleton from "@/components/ui/LuxuryGridSkeleton.vue";

const $q = useQuasar();
const { t } = useI18n();
const messagesStore = useMessagesStore();
const { formatDate } = useLocalizedContent();

const filterTab = ref<"all" | "unread" | "archived">("all");

const filteredMessages = computed(() =>
  messagesStore.messages.filter(item => {
    if (filterTab.value === "unread") return !item.read && !item.archived;
    if (filterTab.value === "archived") return item.archived;
    return !item.archived;
  })
);

function buildReplyMailto(msg: ContactMessage): string {
  const subject = encodeURIComponent(
    `Re: Atelier Cinzia Bertolucci${msg.productSlug ? ` (${msg.productSlug})` : ""}`
  );
  return `mailto:${msg.email}?subject=${subject}`;
}
/*end buildReplyMailto*/

function confirmRemove(msg: ContactMessage): void {
  $q.dialog({
    title: t("admin.messages.deleteTitle"),
    message: t("admin.messages.deleteConfirm", { name: msg.name }),
    cancel: true,
    persistent: true
  }).onOk(async () => {
    await messagesStore.removeMessage(msg.id);
    $q.notify({
      type: "positive",
      message: t("admin.messages.notifyDeleted")
    });
  });
}
/*end confirmRemove*/

onMounted(async () => {
  await messagesStore.loadMessages();
});
</script>

<template>
  <q-page class="admin-messages">
    <header class="admin-messages__head">
      <div>
        <span class="admin-messages__eyebrow">{{
          $t("admin.dashboard.eyebrow")
        }}</span>
        <h1 class="admin-messages__title">{{ $t("admin.nav.messages") }}</h1>
      </div>

      <q-btn-toggle
        v-model="filterTab"
        unelevated
        no-caps
        toggle-color="primary"
        color="white"
        text-color="primary"
        :options="[
          { value: 'all', label: $t('admin.messages.filterAll') },
          { value: 'unread', label: $t('admin.messages.filterUnread') },
          { value: 'archived', label: $t('admin.messages.filterArchived') }
        ]"
      />
    </header>

    <LuxuryGridSkeleton
      v-if="messagesStore.loading"
      variant="messages-list"
      :count="3"
    />

    <div
      v-else-if="filteredMessages.length === 0"
      class="admin-messages__empty"
    >
      {{ $t("admin.messages.empty") }}
    </div>

    <div v-else class="messages-list">
      <article
        v-for="msg in filteredMessages"
        :key="msg.id"
        class="msg-card"
        :class="{ 'msg-card--unread': !msg.read }"
      >
        <div class="msg-card__top">
          <div class="msg-card__sender">
            <strong>{{ msg.name }}</strong>
            <span class="msg-card__email">{{ msg.email }}</span>
            <q-badge v-if="!msg.read" color="secondary" text-color="dark">
              {{ $t("admin.messages.badgeUnread") }}
            </q-badge>
            <q-badge v-if="msg.productSlug" color="primary">
              {{ msg.productSlug }}
            </q-badge>
          </div>
          <span class="msg-card__date">
            {{ formatDate(msg.sentAt) }} · {{ msg.lang.toUpperCase() }}
          </span>
        </div>

        <p class="msg-card__body">{{ msg.message }}</p>

        <div class="msg-card__actions">
          <q-btn
            unelevated
            dense
            no-caps
            color="primary"
            icon="reply"
            :label="$t('admin.messages.replyEmail')"
            :href="buildReplyMailto(msg)"
          />
          <q-btn
            flat
            dense
            no-caps
            color="primary"
            :icon="msg.read ? 'mark_email_unread' : 'mark_email_read'"
            :label="
              msg.read
                ? $t('admin.messages.markUnread')
                : $t('admin.messages.markRead')
            "
            @click="messagesStore.markAsRead(msg.id, !msg.read)"
          />
          <q-btn
            flat
            dense
            no-caps
            color="grey-8"
            :icon="msg.archived ? 'unarchive' : 'archive'"
            :label="
              msg.archived
                ? $t('admin.messages.unarchive')
                : $t('admin.messages.archive')
            "
            @click="messagesStore.toggleArchive(msg.id)"
          />
          <q-btn
            flat
            dense
            no-caps
            color="negative"
            icon="delete_outline"
            :label="$t('admin.products.card.delete')"
            @click="confirmRemove(msg)"
          />
        </div>
      </article>
    </div>
  </q-page>
</template>

<style scoped lang="scss">
@import "@/assets/scss/tokens";

.admin-messages {
  padding: $spacer-xl;
  max-width: 1080px;

  @media (max-width: 600px) {
    padding: $spacer-md;
  }

  &__head {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: $spacer-md;
    margin-bottom: $spacer-lg;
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

  &__empty {
    text-align: center;
    padding: $spacer-2xl;
    color: rgba(31, 36, 33, 0.7);
  }
}

.messages-list {
  display: flex;
  flex-direction: column;
  gap: $spacer-md;
}

.msg-card {
  background-color: $atelier-card-white;
  border: 1px solid $atelier-border-color;
  border-radius: $atelier-border-radius-md;
  padding: $spacer-lg;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;

  &--unread {
    border-left: 4px solid $atelier-champagne-gold;
  }

  &__top {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: center;
    gap: 0.5rem;
  }

  &__sender {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 0.5rem;
  }

  &__email,
  &__date {
    font-size: 0.82rem;
    color: rgba(31, 36, 33, 0.68);
  }

  &__body {
    margin: 0;
    line-height: 1.65;
    color: $atelier-graphite;
  }

  &__actions {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    padding-top: 0.5rem;
    border-top: 1px solid $atelier-border-color;
  }
}
</style>
