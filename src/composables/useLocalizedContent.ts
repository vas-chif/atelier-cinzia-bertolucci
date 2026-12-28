// ============================================================================
// Atelier Cinzia Bertolucci — Composable Risoluzione Contenuti Localizzati
// @author Vasile Chifeac
// ============================================================================

import { computed } from "vue";
import { useI18n } from "vue-i18n";
import type { LocalizedText } from "@/types";

export type SupportedLocale = "it" | "en" | "ru";

const LOCALE_STORAGE_KEY = "atelier_cb_locale";

/**
 * Risolve testi dinamici LocalizedText { it, en, ru } e date nella lingua attiva.
 * Applica fallback deterministico a 'it' se una traduzione risultasse vuota.
 *
 * @author Vasile Chifeac
 */
export function useLocalizedContent() {
  const { locale } = useI18n();

  const currentLocale = computed<SupportedLocale>(() => {
    const val = locale.value;
    if (val === "en" || val === "ru") {
      return val;
    }
    return "it";
  });

  /**
   * Estrae la stringa nella lingua attiva con fallback a 'it'.
   *
   * @param {LocalizedText | undefined} text - Oggetto multilingua
   * @returns {string} Testo localizzato
   * @author Vasile Chifeac
   */
  function localize(text?: LocalizedText): string {
    if (!text) return "";
    const active = currentLocale.value;
    return text[active]?.trim() || text.it?.trim() || text.en?.trim() || "";
  }
  /*end localize*/

  /**
   * Formatta una data ISO secondo la lingua attiva.
   *
   * @param {string | undefined} isoDate - Data ISO 8601
   * @returns {string} Data formattata
   * @author Vasile Chifeac
   */
  function formatDate(isoDate?: string): string {
    if (!isoDate) return "";
    const parsed = new Date(isoDate);
    if (Number.isNaN(parsed.getTime())) return "";
    const map: Record<SupportedLocale, string> = {
      it: "it-IT",
      en: "en-GB",
      ru: "ru-RU"
    };
    return new Intl.DateTimeFormat(map[currentLocale.value], {
      day: "numeric",
      month: "long",
      year: "numeric"
    }).format(parsed);
  }
  /*end formatDate*/

  /**
   * Imposta e salva in localStorage (chiave atelier_cb_locale) la lingua scelta.
   *
   * @param {SupportedLocale} next - Nuova lingua
   * @author Vasile Chifeac
   */
  function setLocale(next: SupportedLocale): void {
    locale.value = next;
    try {
      localStorage.setItem(LOCALE_STORAGE_KEY, next);
    } catch {
      // Storage non disponibile
    }
  }
  /*end setLocale*/

  /**
   * Ripristina la lingua salvata in localStorage se valida.
   *
   * @author Vasile Chifeac
   */
  function restoreLocale(): void {
    try {
      const saved = localStorage.getItem(LOCALE_STORAGE_KEY);
      if (saved === "it" || saved === "en" || saved === "ru") {
        locale.value = saved;
      }
    } catch {
      // Storage non disponibile
    }
  }
  /*end restoreLocale*/

  return {
    currentLocale,
    localize,
    formatDate,
    setLocale,
    restoreLocale
  };
}
/*end useLocalizedContent*/
