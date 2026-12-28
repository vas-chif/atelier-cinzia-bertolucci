// ============================================================================
// Atelier Cinzia Bertolucci — Composable Deep-Link WhatsApp Localizzato
// @author Vasile Chifeac
// ============================================================================

import { useI18n } from "vue-i18n";
import type { Product } from "@/types";
import { useSettingsStore } from "@/stores/useSettingsStore";
import { useLocalizedContent } from "@/composables/useLocalizedContent";

/**
 * Genera link WhatsApp sicuri con messaggio precompilato nella lingua attiva (IT/EN/RU).
 *
 * @author Vasile Chifeac
 */
export function useWhatsApp() {
  const { t } = useI18n();
  const settingsStore = useSettingsStore();
  const { localize } = useLocalizedContent();

  /**
   * Restituisce il numero WhatsApp normalizzato (solo cifre).
   *
   * @returns {string} Numero internazionale senza '+'
   * @author Vasile Chifeac
   */
  function getCleanNumber(): string {
    const channelCfg = settingsStore.settings?.channels?.whatsapp;
    const raw =
      channelCfg?.enabled && channelCfg.value.trim().length > 0
        ? channelCfg.value
        : (settingsStore.settings?.contact.whatsappNumber ?? "");
    return raw.replace(/\D/g, "");
  }
  /*end getCleanNumber*/

  /**
   * Costruisce URL WhatsApp per richiesta generica o relativa a un'opera specifica.
   *
   * @param {Product} [product] - Opera opzionale per cui chiedere informazioni
   * @returns {string} URL https://wa.me/...
   * @author Vasile Chifeac
   */
  function buildWhatsAppUrl(product?: Product): string {
    const phone = getCleanNumber();
    const message = product
      ? t("contact.whatsappProduct", {
          title: localize(product.title),
          slug: product.slug
        })
      : t("contact.whatsappDefault");

    const encoded = encodeURIComponent(message);
    return phone
      ? `https://wa.me/${phone}?text=${encoded}`
      : `https://wa.me/?text=${encoded}`;
  }
  /*end buildWhatsAppUrl*/

  /**
   * Apre WhatsApp in nuova scheda con protezione rel noopener/noreferrer.
   *
   * @param {Product} [product] - Opera opzionale
   * @author Vasile Chifeac
   */
  function openWhatsApp(product?: Product): void {
    const url = buildWhatsAppUrl(product);
    window.open(url, "_blank", "noopener,noreferrer");
  }
  /*end openWhatsApp*/

  return {
    buildWhatsAppUrl,
    openWhatsApp
  };
}
/*end useWhatsApp*/
