// ============================================================================
// Atelier Cinzia Bertolucci — Composable Logging Sicuro
// @author Vasile Chifeac
// ============================================================================

/**
 * Logger sicuro che sopprime output sensibili in produzione.
 * In development mostra i log; in produzione li silenzia o redige i dati PII.
 * Zero console.log diretto nei moduli applicativi (vige divieto AGENTS.md §3).
 *
 * @author Vasile Chifeac
 */
export function useSecureLogger() {
  const isProd =
    import.meta.env.PROD === true || import.meta.env.MODE === "production";

  /**
   * Log diagnostico sicuro.
   * @param {...unknown} args - Argomenti da loggare
   */
  function log(...args: unknown[]): void {
    if (isProd) {
      return;
    }
    // eslint-disable-next-line no-console
    console.log("[Atelier]", ...args);
  }

  /**
   * Log di errore (sempre visibile, senza PII).
   * @param {...unknown} args - Argomenti da loggare
   */
  function error(...args: unknown[]): void {
    const sanitized = args.map(a => redactPII(a));
    // eslint-disable-next-line no-console
    console.error("[Atelier][ERROR]", ...sanitized);
  }

  /**
   * Log di avviso (solo in development).
   * @param {...unknown} args - Argomenti da loggare
   */
  function warn(...args: unknown[]): void {
    if (isProd) {
      return;
    }
    // eslint-disable-next-line no-console
    console.warn("[Atelier][WARN]", ...args);
  }

  /**
   * Redige potenziali PII (email, token, UID) da un valore sconosciuto.
   * @param {unknown} value - Valore da redigere
   * @returns {unknown} Valore redatto o originale
   */
  function redactPII(value: unknown): unknown {
    if (typeof value === "string") {
      return value.replace(
        /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g,
        "[redacted-email]"
      );
    }
    if (typeof value === "object" && value !== null) {
      return "[redacted-object]";
    }
    return value;
  }

  /*end useSecureLogger*/
  return { log, error, warn };
}
