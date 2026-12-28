// ============================================================================
// Atelier Cinzia Bertolucci — Settings Store (Pinia)
// @author Vasile Chifeac
// ============================================================================

import { computed, ref } from "vue";
import { acceptHMRUpdate, defineStore } from "pinia";
import type { SiteSettings } from "@/types";
import {
  getSettings,
  invalidateSettingsCache,
  saveSettings
} from "@/services/settingsService";
import { useSecureLogger } from "@/composables/useSecureLogger";

const { log, error } = useSecureLogger();

export const useSettingsStore = defineStore("settings", () => {
  const settings = ref<SiteSettings | null>(null);
  const loading = ref(false);
  const saving = ref(false);
  const err = ref<string | null>(null);

  async function loadSettings(): Promise<void> {
    loading.value = true;
    err.value = null;

    try {
      settings.value = await getSettings();
    } catch (e) {
      error("Errore caricamento impostazioni", e);
      err.value = "Impossibile caricare le impostazioni";
    } finally {
      loading.value = false;
    }
  }
  /*end loadSettings*/

  async function updateSettings(
    next: Partial<SiteSettings>
  ): Promise<SiteSettings> {
    saving.value = true;
    err.value = null;
    try {
      const saved = await saveSettings(next);
      settings.value = saved;
      log("SettingsStore: impostazioni aggiornate e cache sincronizzata");
      return saved;
    } catch (e) {
      error("Errore salvataggio impostazioni", e);
      err.value = "Impossibile salvare le impostazioni";
      throw e;
    } finally {
      saving.value = false;
    }
  }
  /*end updateSettings*/

  const isPortfolioPrivate = computed(() => {
    if (!settings.value) return true;
    return settings.value.businessMode === "portfolio_private";
  });

  const showPrices = computed(() => {
    if (!settings.value) return false;
    return (
      settings.value.businessMode === "commercial_vat" &&
      settings.value.showPublicPrices === true
    );
  });

  const showPromotions = computed(() => {
    if (!settings.value) return false;
    return (
      settings.value.businessMode === "commercial_vat" &&
      settings.value.showPublicPromotions === true
    );
  });

  const vatNumber = computed(() => settings.value?.vatNumber ?? "");

  const showAdminFooterLink = computed(
    () => settings.value?.showAdminFooterLink ?? true
  );

  const footerDisclaimer = computed(
    () => settings.value?.footerDisclaimer ?? { it: "", en: "", ru: "" }
  );

  function refreshCache(): void {
    invalidateSettingsCache();
    settings.value = null;
    log("SettingsStore: cache invalidata");
  }
  /*end refreshCache*/

  return {
    settings,
    loading,
    saving,
    err,
    loadSettings,
    updateSettings,
    isPortfolioPrivate,
    showPrices,
    showPromotions,
    vatNumber,
    showAdminFooterLink,
    footerDisclaimer,
    refreshCache
  };
});

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useSettingsStore, import.meta.hot));
}
/*end useSettingsStore*/
