// ============================================================================
// Atelier Cinzia Bertolucci — Utility Slug
// @author Vasile Chifeac
// ============================================================================

/**
 * Converte una stringa in slug URL-safe (minuscolo, alfanumerico, trattini).
 * Usato per slug di prodotti e post blog.
 *
 * @param {string} text - Testo da convertire
 * @returns {string} Slug generato
 * @author Vasile Chifeac
 */
export function slugify(text: string): string {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/&/g, "-and-")
    .replace(/[\s\W-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
/*end slugify*/
