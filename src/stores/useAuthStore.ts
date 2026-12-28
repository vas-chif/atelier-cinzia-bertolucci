// ============================================================================
// Atelier Cinzia Bertolucci — Auth Store (Pinia)
// Supporta Firebase Auth + JWT Custom Claim admin e fallback Mock Mode locale
// @author Vasile Chifeac
// ============================================================================

import { computed, ref } from "vue";
import { acceptHMRUpdate, defineStore } from "pinia";
import type { UserProfile } from "@/types";
import { isFirebaseConfigured } from "@/services/firebase";
import {
  loginAdminWithEmail,
  logoutAdmin,
  subscribeAuthState
} from "@/services/authService";
import { useSecureLogger } from "@/composables/useSecureLogger";

const { log, error } = useSecureLogger();

export const useAuthStore = defineStore("auth", () => {
  const user = ref<UserProfile | null>(null);
  const loading = ref(false);
  const errorCode = ref<string | null>(null);
  const isAuthReady = ref(false);

  let initPromise: Promise<void> | null = null;
  let unsubscribeAuth: (() => void) | null = null;

  const isAuthenticated = computed(() => user.value !== null);
  const isAdmin = computed(() => user.value?.isAdmin === true);
  const isMockMode = computed(() => !isFirebaseConfigured());

  /**
   * Inizializza lo stato di autenticazione (idempotente).
   * Risolve al primo callback Firebase Auth o lettura sessione Mock.
   *
   * @returns {Promise<void>}
   * @author Vasile Chifeac
   */
  function init(): Promise<void> {
    if (initPromise) {
      return initPromise;
    }

    initPromise = new Promise<void>(resolve => {
      let resolved = false;
      unsubscribeAuth = subscribeAuthState((profile, unauthorized) => {
        user.value = profile;
        if (unauthorized) {
          errorCode.value = "not_admin";
        }
        isAuthReady.value = true;
        if (!resolved) {
          resolved = true;
          resolve();
        }
      });
    });

    return initPromise;
  }
  /*end init*/

  /**
   * Attende che lo stato di autenticazione iniziale sia pronto (usato dal Router Guard).
   *
   * @returns {Promise<void>}
   * @author Vasile Chifeac
   */
  async function waitUntilReady(): Promise<void> {
    if (isAuthReady.value) return;
    await init();
  }
  /*end waitUntilReady*/

  /**
   * Esegue accesso amministratore con email e password.
   *
   * @param {string} email - Email admin
   * @param {string} password - Password admin
   * @returns {Promise<boolean>} true se autorizzato
   * @author Vasile Chifeac
   */
  async function login(email: string, password: string): Promise<boolean> {
    loading.value = true;
    errorCode.value = null;

    try {
      const result = await loginAdminWithEmail(email, password);
      if (result.errorCode || !result.profile) {
        user.value = null;
        errorCode.value = result.errorCode ?? "invalid_credentials";
        return false;
      }
      user.value = result.profile;
      isAuthReady.value = true;
      log("AuthStore: sessione admin attiva");
      return true;
    } catch (err) {
      error("AuthStore: errore durante il login", err);
      errorCode.value = "invalid_credentials";
      return false;
    } finally {
      loading.value = false;
    }
  }
  /*end login*/

  /**
   * Accesso 1-click consentito solo in Mock Mode locale.
   *
   * @returns {Promise<boolean>}
   * @author Vasile Chifeac
   */
  async function loginDemo(): Promise<boolean> {
    if (!isMockMode.value) {
      errorCode.value = "demo_disabled";
      return false;
    }
    return login("admin@ateliercinziabertolucci.it", "demo");
  }
  /*end loginDemo*/

  /**
   * Esegue logout e pulisce lo stato locale.
   *
   * @author Vasile Chifeac
   */
  async function logout(): Promise<void> {
    loading.value = true;
    try {
      await logoutAdmin();
      user.value = null;
      errorCode.value = null;
    } catch (err) {
      error("AuthStore: errore durante il logout", err);
    } finally {
      loading.value = false;
    }
  }
  /*end logout*/

  /**
   * Rilascia eventuale sottoscrizione auth attiva.
   *
   * @author Vasile Chifeac
   */
  function dispose(): void {
    if (unsubscribeAuth) {
      unsubscribeAuth();
      unsubscribeAuth = null;
    }
  }
  /*end dispose*/

  return {
    user,
    loading,
    errorCode,
    isAuthReady,
    isAuthenticated,
    isAdmin,
    isMockMode,
    init,
    waitUntilReady,
    login,
    loginDemo,
    logout,
    dispose
  };
});

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useAuthStore, import.meta.hot));
}
/*end useAuthStore*/
