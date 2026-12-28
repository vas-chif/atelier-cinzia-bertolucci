// ============================================================================
// Atelier Cinzia Bertolucci — Unit Tests: Canali Sincronizzati 1:1
// Verifica che useAtelierChannels restituisca solo enabled === true && value non vuoto
// @author Vasile Chifeac
// ============================================================================

import { beforeEach, describe, expect, it, vi } from "vitest";
import { createPinia, setActivePinia } from "pinia";
import { MOCK_SETTINGS } from "@/data/mockAtelierData";
import { useSettingsStore } from "@/stores/useSettingsStore";
import { useAtelierChannels } from "@/composables/useAtelierChannels";

vi.mock("vue-i18n", () => ({
  useI18n: () => ({
    t: (key: string) => key
  })
}));

describe("useAtelierChannels (1:1 Contact & Footer synchronization)", () => {
  beforeEach(() => {
    setActivePinia(createPinia());
  });

  it("returns only enabled channels with non-empty values", () => {
    const settingsStore = useSettingsStore();
    settingsStore.settings = {
      ...MOCK_SETTINGS,
      channels: {
        email: { enabled: true, value: "info@ateliercinziabertolucci.it" },
        whatsapp: { enabled: false, value: "393000000000" },
        instagram: { enabled: true, value: "https://instagram.com/atelier" },
        facebook: { enabled: true, value: "   " },
        pinterest: { enabled: true, value: "https://pinterest.com/atelier" }
      }
    };

    const { activeChannels, hasWhatsApp, hasEmail } = useAtelierChannels();
    const keys = activeChannels.value.map(item => item.key);

    expect(keys).toEqual(["instagram", "pinterest", "email"]);
    expect(hasWhatsApp.value).toBe(false);
    expect(hasEmail.value).toBe(true);
  });

  it("hides all channels when settings are disabled or empty", () => {
    const settingsStore = useSettingsStore();
    settingsStore.settings = {
      ...MOCK_SETTINGS,
      channels: {
        email: { enabled: false, value: "" },
        whatsapp: { enabled: false, value: "" },
        instagram: { enabled: false, value: "" },
        facebook: { enabled: false, value: "" },
        pinterest: { enabled: false, value: "" }
      }
    };

    const { activeChannels, hasWhatsApp, hasEmail } = useAtelierChannels();
    expect(activeChannels.value).toHaveLength(0);
    expect(hasWhatsApp.value).toBe(false);
    expect(hasEmail.value).toBe(false);
  });
});
/*end atelier-channels.test.ts*/
