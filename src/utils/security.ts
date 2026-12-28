// ============================================================================
// Atelier Cinzia Bertolucci — Utility Sicurezza XSS
// @author Vasile Chifeac
// ============================================================================

/**
 * Esegue l'escaping dei caratteri HTML speciali per prevenire XSS.
 * Obbligatorio su qualsiasi input utente prima di inviarlo a form, EmailJS o Firestore.
 *
 * @param {string} input - Stringa da sanificare
 * @returns {string} Stringa con caratteri HTML escapati
 * @author Vasile Chifeac
 */
export function escapeHTML(input: string): string {
  if (typeof input !== "string") {
    return String(input ?? "");
  }
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
/*end escapeHTML*/

/**
 * Sanitizza un oggetto di messaggio contatto rimuovendo/escapando campi pericolosi.
 * Mantiene solo i campi attesi e applica escapeHTML su campi testuali liberi.
 *
 * @param {Record<string, unknown>} data - Dati raw dal form
 * @returns {Record<string, string>} Dati sanificati
 * @author Vasile Chifeac
 */
export function sanitizeContactMessage(
  data: Record<string, unknown>
): Record<string, string> {
  const allowed: Record<string, string> = {};
  const expectedFields = ["name", "email", "message", "productSlug", "lang"];

  for (const field of expectedFields) {
    const value = data[field];
    if (typeof value === "string" && value.trim().length > 0) {
      allowed[field] = escapeHTML(value.trim());
    }
  }
  return allowed;
}
/*end sanitizeContactMessage*/
