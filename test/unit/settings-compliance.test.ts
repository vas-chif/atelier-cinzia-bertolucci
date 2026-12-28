// ============================================================================
// Atelier Cinzia Bertolucci — Unit Tests: Compliance Fiscale SiteSettings
// Verifica fail-closed portfolio_private vs sblocco commercial_vat con P.IVA
// @author Vasile Chifeac
// ============================================================================

import { beforeEach, describe, expect, it } from "vitest";
import { createPinia, setActivePinia } from "pinia";
import { saveSettings } from "@/services/settingsService";
import { useSettingsStore } from "@/stores/useSettingsStore";

describe("SiteSettings fiscal compliance (portfolio_private vs commercial_vat)", () => {
  beforeEach(() => {
    setActivePinia(createPinia());
    localStorage.removeItem("atelier_cb_settings_v1");
    localStorage.removeItem("atelier_cb_mock_settings_v1");
  });

  it("enforces fail-closed defaults in portfolio_private even if commercial flags are passed", async () => {
    const saved = await saveSettings({
      businessMode: "portfolio_private",
      vatNumber: "IT12345678901",
      showPublicPrices: true,
      showPublicPromotions: true,
      promoBanner: {
        enabled: true,
        text: { it: "Promo", en: "Promo", ru: "Акция" }
      }
    });

    expect(saved.businessMode).toBe("portfolio_private");
    expect(saved.vatNumber).toBeUndefined();
    expect(saved.showPublicPrices).toBe(false);
    expect(saved.showPublicPromotions).toBe(false);
    expect(saved.promoBanner.enabled).toBe(false);
  });

  it("blocks commercial_vat and falls back to portfolio_private when vatNumber is empty", async () => {
    const store = useSettingsStore();
    await store.updateSettings({
      businessMode: "commercial_vat",
      vatNumber: "   ",
      showPublicPrices: true,
      showPublicPromotions: true
    });

    expect(store.isPortfolioPrivate).toBe(true);
    expect(store.showPrices).toBe(false);
    expect(store.showPromotions).toBe(false);
    expect(store.vatNumber).toBe("");
  });

  it("unlocks commercial_vat, public prices, and promotions when vatNumber is valid", async () => {
    const store = useSettingsStore();
    await store.updateSettings({
      businessMode: "commercial_vat",
      vatNumber: "IT01234567890",
      showPublicPrices: true,
      showPublicPromotions: true,
      promoBanner: {
        enabled: true,
        text: { it: "Evento", en: "Event", ru: "Событие" }
      }
    });

    expect(store.isPortfolioPrivate).toBe(false);
    expect(store.vatNumber).toBe("IT01234567890");
    expect(store.showPrices).toBe(true);
    expect(store.showPromotions).toBe(true);
    expect(store.settings?.promoBanner.enabled).toBe(true);
  });
});
/*end settings-compliance.test.ts*/
