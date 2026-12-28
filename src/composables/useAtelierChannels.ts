// ============================================================================
// Atelier Cinzia Bertolucci — Composable Canali Atelier Sincronizzati (1:1)
// Unica sorgente filtrata condivisa tra Sezione Contatti e Footer
// @author Vasile Chifeac
// ============================================================================

import { computed } from "vue";
import { useI18n } from "vue-i18n";
import type { AtelierChannels } from "@/types";
import { useSettingsStore } from "@/stores/useSettingsStore";

export type AtelierChannelKey = keyof AtelierChannels;

export interface ActiveAtelierChannel {
  key: AtelierChannelKey;
  label: string;
  href: string;
  icon: string;
  external: boolean;
}

/**
 * Restituisce i canali dell'atelier realmente attivi (`enabled === true && value.trim().length > 0`).
 * Condiviso 1:1 tra Sezione Contatti e AppFooter.vue.
 *
 * @author Vasile Chifeac
 */
export function useAtelierChannels() {
  const { t } = useI18n();
  const settingsStore = useSettingsStore();

  /**
   * Normalizza un canale attivo nel relativo link sicuro.
   *
   * @param {AtelierChannelKey} key - Identificativo canale
   * @param {string} rawValue - Valore grezzo configurato
   * @returns {ActiveAtelierChannel | null}
   * @author Vasile Chifeac
   */
  function buildChannelItem(
    key: AtelierChannelKey,
    rawValue: string
  ): ActiveAtelierChannel | null {
    const clean = rawValue.trim();
    if (!clean) return null;

    if (key === "email") {
      return {
        key,
        label: t("channels.email"),
        href: clean.startsWith("mailto:") ? clean : `mailto:${clean}`,
        icon: "mail_outline",
        external: false
      };
    }

    if (key === "whatsapp") {
      const digits = clean.replace(/\D/g, "");
      if (!digits) return null;
      const defaultMsg = encodeURIComponent(t("contact.whatsappDefault"));
      return {
        key,
        label: "WhatsApp",
        href: `https://wa.me/${digits}?text=${defaultMsg}`,
        icon: "chat",
        external: true
      };
    }

    const meta: Record<
      "instagram" | "facebook" | "pinterest",
      { label: string; icon: string }
    > = {
      instagram: { label: "Instagram", icon: "photo_camera" },
      facebook: { label: "Facebook", icon: "public" },
      pinterest: { label: "Pinterest", icon: "push_pin" }
    };

    return {
      key,
      label: meta[key].label,
      href: clean,
      icon: meta[key].icon,
      external: true
    };
  }
  /*end buildChannelItem*/

  const activeChannels = computed<ActiveAtelierChannel[]>(() => {
    const channels = settingsStore.settings?.channels;
    if (!channels) return [];

    const order: AtelierChannelKey[] = [
      "instagram",
      "facebook",
      "pinterest",
      "whatsapp",
      "email"
    ];

    const list: ActiveAtelierChannel[] = [];
    for (const key of order) {
      const cfg = channels[key];
      if (cfg?.enabled && cfg.value.trim().length > 0) {
        const item = buildChannelItem(key, cfg.value);
        if (item) {
          list.push(item);
        }
      }
    }
    return list;
  });

  const hasWhatsApp = computed(() =>
    activeChannels.value.some(item => item.key === "whatsapp")
  );

  const hasEmail = computed(() =>
    activeChannels.value.some(item => item.key === "email")
  );

  return {
    activeChannels,
    hasWhatsApp,
    hasEmail
  };
}
/*end useAtelierChannels*/
