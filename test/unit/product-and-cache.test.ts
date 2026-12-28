// ============================================================================
// Atelier Cinzia Bertolucci — Unit Tests: Prodotti, Sconti & Cache Selettiva
// @author Vasile Chifeac
// ============================================================================

import { beforeEach, describe, expect, it } from "vitest";
import { createPinia, setActivePinia } from "pinia";
import { invalidateProductCache } from "@/services/productService";
import { useProductStore } from "@/stores/useProductStore";
import { useSettingsStore } from "@/stores/useSettingsStore";

/**
 * Calcola la percentuale di sconto interno con guardie sui casi limite.
 */
function computeDiscountPercent(
  price?: number,
  salePrice?: number,
  isOnSale?: boolean
): number {
  if (
    !isOnSale ||
    typeof price !== "number" ||
    typeof salePrice !== "number" ||
    price <= 0 ||
    salePrice <= 0 ||
    salePrice >= price
  ) {
    return 0;
  }
  return Math.round(((price - salePrice) / price) * 100);
}
/*end computeDiscountPercent*/

describe("products, discount percentage & selective cache invalidation", () => {
  beforeEach(() => {
    setActivePinia(createPinia());
    localStorage.removeItem("atelier_cb_products_v1");
    localStorage.removeItem("atelier_cb_mock_products_v1");
    localStorage.removeItem("atelier_cb_settings_v1");
    localStorage.removeItem("atelier_cb_mock_settings_v1");
  });

  it("computes rounded discount percentages and guards edge cases", () => {
    expect(computeDiscountPercent(0, 0, true)).toBe(0);
    expect(computeDiscountPercent(200, 200, true)).toBe(0);
    expect(computeDiscountPercent(200, 250, true)).toBe(0);
    expect(computeDiscountPercent(200, 150, false)).toBe(0);
    expect(computeDiscountPercent(480, 408, true)).toBe(15);
    expect(computeDiscountPercent(300, 200, true)).toBe(33);
  });

  it("strips public prices and promotions in portfolio_private mode", async () => {
    const settingsStore = useSettingsStore();
    await settingsStore.loadSettings();
    const productStore = useProductStore();
    await productStore.loadProducts();

    expect(settingsStore.isPortfolioPrivate).toBe(true);
    expect(productStore.products.length).toBeGreaterThan(0);
    for (const item of productStore.products) {
      expect(item.price).toBeUndefined();
      expect(item.salePrice).toBeUndefined();
      expect(item.isOnSale).toBe(false);
    }
  });

  it("invalidates only atelier_cb_products_v1 without touching unrelated localStorage keys", () => {
    localStorage.setItem(
      "atelier_cb_products_v1",
      JSON.stringify({ data: [] })
    );
    localStorage.setItem("unrelated_user_pref", "keep-me");

    invalidateProductCache();

    expect(localStorage.getItem("atelier_cb_products_v1")).toBeNull();
    expect(localStorage.getItem("unrelated_user_pref")).toBe("keep-me");
    localStorage.removeItem("unrelated_user_pref");
  });
});
/*end product-and-cache.test.ts*/
