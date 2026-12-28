<script setup lang="ts">
// ============================================================================
// Atelier Cinzia Bertolucci — Login Area Riservata /admin/login
// Supporta Firebase Auth + JWT Custom Claim admin e accesso 1-click Mock Mode
// @author Vasile Chifeac
// ============================================================================

import { computed, onMounted, reactive, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useI18n } from "vue-i18n";
import { useAuthStore } from "@/stores/useAuthStore";
import { useLocalizedContent } from "@/composables/useLocalizedContent";
import { useSeoMeta } from "@/composables/useSeoMeta";
import LanguageSwitcher from "@/components/layout/LanguageSwitcher.vue";

const route = useRoute();
const router = useRouter();
const { t } = useI18n();
const authStore = useAuthStore();
const { restoreLocale } = useLocalizedContent();

const showPassword = ref(false);
const form = reactive({
  email: "",
  password: ""
});

const timeoutReason = computed(() => route.query.reason === "timeout");

const errorBannerText = computed(() => {
  if (authStore.errorCode === "not_admin") {
    return t("admin.login.errors.notAdmin");
  }
  if (authStore.errorCode === "invalid_credentials") {
    return t("admin.login.errors.invalidCredentials");
  }
  if (authStore.errorCode) {
    return t("common.error");
  }
  return "";
});

/**
 * Calcola la rotta admin di destinazione post-login.
 *
 * @returns {string}
 * @author Vasile Chifeac
 */
function resolveRedirectTarget(): string {
  const target = route.query.redirect;
  if (typeof target === "string" && target.startsWith("/admin")) {
    return target;
  }
  return "/admin";
}
/*end resolveRedirectTarget*/

/**
 * Invia le credenziali di accesso amministratore.
 *
 * @author Vasile Chifeac
 */
async function handleSubmit(): Promise<void> {
  const ok = await authStore.login(form.email, form.password);
  if (ok) {
    await router.replace(resolveRedirectTarget());
  }
}
/*end handleSubmit*/

/**
 * Accesso rapido 1-click disponibile esclusivamente in Mock Mode locale.
 *
 * @author Vasile Chifeac
 */
async function handleDemoLogin(): Promise<void> {
  const ok = await authStore.loginDemo();
  if (ok) {
    await router.replace(resolveRedirectTarget());
  }
}
/*end handleDemoLogin*/

onMounted(() => {
  restoreLocale();
});

useSeoMeta(() => ({
  title: t("seo.adminTitle"),
  description: t("seo.adminDescription"),
  noIndex: true
}));
</script>

<template>
  <div class="admin-login-shell">
    <div class="admin-login-shell__top">
      <router-link to="/" class="admin-login-shell__back">
        ← {{ $t("adminLogin.backToSite") }}
      </router-link>
      <LanguageSwitcher />
    </div>

    <div class="admin-login-card">
      <div class="admin-login-card__icon">
        <q-icon name="lock_outline" size="26px" />
      </div>
      <span class="admin-login-card__eyebrow">{{
        $t("adminLogin.eyebrow")
      }}</span>
      <h1 class="admin-login-card__title">{{ $t("adminLogin.title") }}</h1>
      <p class="admin-login-card__subtitle">{{ $t("adminLogin.subtitle") }}</p>

      <q-banner
        v-if="timeoutReason"
        rounded
        dense
        class="bg-warning text-dark q-mb-md text-left"
      >
        {{ $t("admin.login.timeoutNotice") }}
      </q-banner>

      <q-banner
        v-if="errorBannerText"
        rounded
        dense
        class="bg-negative text-white q-mb-md text-left"
      >
        {{ errorBannerText }}
      </q-banner>

      <div v-if="authStore.isMockMode" class="demo-box">
        <p class="demo-box__text">{{ $t("admin.login.demoBanner") }}</p>
        <button
          type="button"
          class="atelier-btn-outline demo-box__btn"
          :disabled="authStore.loading"
          @click="handleDemoLogin"
        >
          {{ $t("admin.login.demoCta") }}
        </button>
      </div>

      <q-form class="admin-login-form" @submit.prevent="handleSubmit">
        <q-input
          v-model="form.email"
          outlined
          dense
          type="email"
          autocomplete="username"
          :label="$t('contact.emailLabel')"
          :rules="[
            v => !!v?.trim() || $t('common.required'),
            v => /.+@.+\..+/.test(v) || $t('common.invalidEmail')
          ]"
        />

        <q-input
          v-model="form.password"
          outlined
          dense
          :type="showPassword ? 'text' : 'password'"
          autocomplete="current-password"
          :label="$t('admin.login.passwordLabel')"
          :rules="[v => !!v || $t('common.required')]"
        >
          <template #append>
            <q-icon
              :name="showPassword ? 'visibility_off' : 'visibility'"
              class="cursor-pointer"
              @click="showPassword = !showPassword"
            />
          </template>
        </q-input>

        <button
          type="submit"
          class="atelier-btn-primary admin-login-form__submit"
          :disabled="authStore.loading"
        >
          {{ authStore.loading ? $t("common.sending") : $t("nav.login") }}
        </button>
      </q-form>
    </div>
  </div>
</template>

<style scoped lang="scss">
@import "@/assets/scss/tokens";
@import "@/assets/scss/typography";

.admin-login-shell {
  min-height: 100vh;
  background-color: $atelier-ivory-warm;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: $spacer-lg;

  &__top {
    width: 100%;
    max-width: 460px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: $spacer-md;
  }

  &__back {
    font-size: 0.85rem;
    font-weight: 500;
    color: $atelier-emerald-deep;
  }
}

.admin-login-card {
  width: 100%;
  max-width: 460px;
  background-color: $atelier-card-white;
  border: 1px solid $atelier-border-color;
  border-radius: $atelier-border-radius-lg;
  padding: $spacer-xl;
  text-align: center;
  box-shadow: $atelier-shadow-md;

  &__icon {
    width: 52px;
    height: 52px;
    border-radius: $atelier-border-radius-full;
    background-color: rgba(11, 61, 46, 0.08);
    color: $atelier-emerald-deep;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    margin-bottom: $spacer-sm;
  }

  &__eyebrow {
    display: block;
    font-size: 0.7rem;
    text-transform: uppercase;
    letter-spacing: 0.2em;
    color: $atelier-champagne-gold;
    font-weight: 600;
  }

  &__title {
    font-family: $font-display;
    font-size: 1.95rem;
    margin: 0.25rem 0 $spacer-xs;
  }

  &__subtitle {
    font-size: 0.88rem;
    line-height: 1.6;
    color: rgba(31, 36, 33, 0.74);
    margin: 0 0 $spacer-lg;
  }
}

.demo-box {
  background-color: $atelier-ivory-warm;
  border: 1px solid rgba(200, 164, 93, 0.5);
  border-radius: $atelier-border-radius-md;
  padding: $spacer-md;
  margin-bottom: $spacer-lg;

  &__text {
    font-size: 0.82rem;
    margin: 0 0 $spacer-sm;
    color: $atelier-graphite;
  }

  &__btn {
    width: 100%;
  }
}

.admin-login-form {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  text-align: left;

  &__submit {
    width: 100%;
    margin-top: 0.25rem;
  }
}
</style>
