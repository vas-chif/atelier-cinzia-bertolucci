// ============================================================================
// Atelier Cinzia Bertolucci — Auto-Logout per Inattività Admin (15 minuti)
// @author Vasile Chifeac
// ============================================================================

import { onMounted, onUnmounted } from "vue";
import { useRouter } from "vue-router";
import { useAuthStore } from "@/stores/useAuthStore";
import { useSecureLogger } from "@/composables/useSecureLogger";

const DEFAULT_INACTIVITY_MS = 15 * 60 * 1000; // 15 minuti
const ACTIVITY_EVENTS: Array<keyof WindowEventMap> = [
  "mousemove",
  "mousedown",
  "keydown",
  "scroll",
  "touchstart"
];

/**
 * Attiva un timer di inattività nell'Area Admin con reset su interazione utente
 * e pulizia automatica in onUnmounted.
 *
 * @param {number} [timeoutMs=900000] - Durata inattività in millisecondi
 * @author Vasile Chifeac
 */
export function useAdminAutoLogout(timeoutMs: number = DEFAULT_INACTIVITY_MS): {
  resetTimer: () => void;
} {
  const router = useRouter();
  const authStore = useAuthStore();
  const { log } = useSecureLogger();

  let timerId: ReturnType<typeof setTimeout> | null = null;
  let lastResetAt = 0;

  /**
   * Esegue logout automatico e reindirizza alla pagina di login.
   *
   * @author Vasile Chifeac
   */
  async function handleTimeout(): Promise<void> {
    if (!authStore.isAuthenticated) return;
    log("AdminAutoLogout: inattività 15m raggiunta, esecuzione logout");
    await authStore.logout();
    await router.replace({
      path: "/admin/login",
      query: { reason: "timeout" }
    });
  }
  /*end handleTimeout*/

  /**
   * Reimposta il timer di inattività (con throttling minimo di 1s).
   *
   * @author Vasile Chifeac
   */
  function resetTimer(): void {
    const now = Date.now();
    if (now - lastResetAt < 1000 && timerId !== null) {
      return;
    }
    lastResetAt = now;

    if (timerId !== null) {
      clearTimeout(timerId);
    }
    timerId = setTimeout(() => {
      void handleTimeout();
    }, timeoutMs);
  }
  /*end resetTimer*/

  onMounted(() => {
    resetTimer();
    for (const evt of ACTIVITY_EVENTS) {
      window.addEventListener(evt, resetTimer, { passive: true });
    }
  });

  onUnmounted(() => {
    if (timerId !== null) {
      clearTimeout(timerId);
      timerId = null;
    }
    for (const evt of ACTIVITY_EVENTS) {
      window.removeEventListener(evt, resetTimer);
    }
  });

  return { resetTimer };
}
/*end useAdminAutoLogout*/
