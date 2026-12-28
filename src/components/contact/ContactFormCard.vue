<script setup lang="ts">
// ============================================================================
// Atelier Cinzia Bertolucci — Modulo Contatti (EmailJS + WhatsApp + GDPR)
// @author Vasile Chifeac
// ============================================================================

import { computed, reactive, watch } from "vue";
import { useI18n } from "vue-i18n";
import { useLocalizedContent } from "@/composables/useLocalizedContent";
import { useAtelierChannels } from "@/composables/useAtelierChannels";
import { useWhatsApp } from "@/composables/useWhatsApp";
import { useEmailContact } from "@/composables/useEmailContact";

const props = defineProps<{
  initialProductSlug?: string;
}>();

const { t } = useI18n();
const { currentLocale } = useLocalizedContent();
const { activeChannels, hasWhatsApp } = useAtelierChannels();
const { openWhatsApp } = useWhatsApp();
const { sending, sentSuccess, errorMessage, sendContactRequest } =
  useEmailContact();

const form = reactive({
  name: "",
  email: "",
  productSlug: props.initialProductSlug ?? "",
  message: "",
  privacyAccepted: false
});

watch(
  () => props.initialProductSlug,
  val => {
    if (val) {
      form.productSlug = val;
    }
  }
);

const feedbackErrorText = computed(() => {
  if (errorMessage.value === "privacy_required") {
    return t("common.privacyRequired");
  }
  if (errorMessage.value) {
    return t("common.error");
  }
  return "";
});

/**
 * Invia la richiesta di informazioni dopo validazione campi e consenso Privacy.
 *
 * @author Vasile Chifeac
 */
async function handleSubmit(): Promise<void> {
  const ok = await sendContactRequest({
    name: form.name,
    email: form.email,
    message: form.message,
    productSlug: form.productSlug,
    lang: currentLocale.value,
    privacyAccepted: form.privacyAccepted
  });

  if (ok) {
    form.name = "";
    form.email = "";
    form.message = "";
    form.productSlug = "";
    form.privacyAccepted = false;
  }
}
/*end handleSubmit*/
</script>

<template>
  <div class="contact-grid">
    <div class="contact-card">
      <q-form class="contact-form" @submit.prevent="handleSubmit">
        <q-input
          v-model="form.name"
          outlined
          dense
          :label="$t('contact.nameLabel')"
          :rules="[v => !!v?.trim() || $t('common.required')]"
        />

        <q-input
          v-model="form.email"
          outlined
          dense
          type="email"
          :label="$t('contact.emailLabel')"
          :rules="[
            v => !!v?.trim() || $t('common.required'),
            v => /.+@.+\..+/.test(v) || $t('common.invalidEmail')
          ]"
        />

        <q-input
          v-model="form.productSlug"
          outlined
          dense
          :label="$t('contact.productLabel')"
        />

        <q-input
          v-model="form.message"
          outlined
          type="textarea"
          rows="4"
          :label="$t('contact.messageLabel')"
          :rules="[v => !!v?.trim() || $t('common.required')]"
        />

        <div class="contact-form__privacy">
          <q-checkbox v-model="form.privacyAccepted" dense color="primary" />
          <span class="contact-form__privacy-text">
            {{ $t("contact.privacyCheckbox") }}
            (<router-link to="/privacy">{{
              $t("contact.privacyLink")
            }}</router-link>)
          </span>
        </div>

        <q-banner
          v-if="sentSuccess"
          rounded
          class="bg-positive text-white q-mb-sm"
        >
          {{ $t("common.success") }}
        </q-banner>

        <q-banner
          v-if="feedbackErrorText"
          rounded
          class="bg-negative text-white q-mb-sm"
        >
          {{ feedbackErrorText }}
        </q-banner>

        <button type="submit" class="atelier-btn-primary" :disabled="sending">
          {{ sending ? $t("common.sending") : $t("contact.submit") }}
        </button>
      </q-form>
    </div>

    <div class="contact-aside">
      <div v-if="hasWhatsApp" class="contact-aside__box">
        <h3 class="contact-aside__title">{{ $t("contact.whatsappIntro") }}</h3>
        <button
          type="button"
          class="atelier-btn-primary contact-aside__wa-btn"
          @click="openWhatsApp()"
        >
          <q-icon name="chat" size="18px" />
          {{ $t("common.contactViaWhatsApp") }}
        </button>
      </div>

      <div v-if="activeChannels.length > 0" class="contact-aside__box">
        <div class="contact-aside__label">{{ $t("footer.followUs") }}</div>
        <div class="contact-aside__socials">
          <a
            v-for="channel in activeChannels"
            :key="channel.key"
            :href="channel.href"
            :target="channel.external ? '_blank' : undefined"
            :rel="channel.external ? 'noopener noreferrer' : undefined"
            class="contact-aside__social-link"
          >
            {{ channel.label }} <span v-if="channel.external">↗</span>
          </a>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
@import "@/assets/scss/tokens";

.contact-grid {
  display: grid;
  grid-template-columns: 1.35fr 1fr;
  gap: $spacer-xl;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
}

.contact-card,
.contact-aside__box {
  background-color: $atelier-card-white;
  border: 1px solid $atelier-border-color;
  border-radius: $atelier-border-radius-md;
  padding: $spacer-lg;
}

.contact-form {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;

  &__privacy {
    display: flex;
    align-items: flex-start;
    gap: 0.5rem;
    font-size: 0.82rem;
    color: rgba(31, 36, 33, 0.8);
  }

  &__privacy-text a {
    text-decoration: underline;
  }
}

.contact-aside {
  display: flex;
  flex-direction: column;
  gap: $spacer-md;

  &__title {
    font-family: $font-display;
    font-size: 1.45rem;
    margin: 0 0 $spacer-md;
    color: $atelier-emerald-deep;
  }

  &__wa-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    width: 100%;
  }

  &__label {
    font-size: 0.75rem;
    text-transform: uppercase;
    letter-spacing: 0.12em;
    color: $atelier-champagne-gold;
    font-weight: 600;
    margin-bottom: $spacer-sm;
  }

  &__socials {
    display: flex;
    flex-direction: column;
    gap: 0.55rem;
  }

  &__social-link {
    font-size: 0.92rem;
    font-weight: 500;
    color: $atelier-emerald-deep;
  }
}
</style>
