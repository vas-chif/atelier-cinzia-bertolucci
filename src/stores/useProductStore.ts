// ============================================================================
// Atelier Cinzia Bertolucci — Product Store (Pinia)
// Separa vista pubblica (sanitizzata per businessMode) e CRUD completo /admin
// @author Vasile Chifeac
// ============================================================================

import { computed, ref } from "vue";
import { acceptHMRUpdate, defineStore } from "pinia";
import type { Product, ProductFilter, ProductInput } from "@/types";
import {
  createProductRecord,
  deleteProductRecord,
  getProductById,
  getProducts,
  invalidateProductCache,
  updateProductRecord
} from "@/services/productService";
import { getSettings } from "@/services/settingsService";
import { useSettingsStore } from "@/stores/useSettingsStore";
import { useSecureLogger } from "@/composables/useSecureLogger";

const { log, error } = useSecureLogger();

export const useProductStore = defineStore("products", () => {
  const products = ref<Product[]>([]);
  const adminProducts = ref<Product[]>([]);
  const selected = ref<Product | null>(null);
  const loading = ref(false);
  const saving = ref(false);
  const err = ref<string | null>(null);

  const settingsStore = useSettingsStore();

  /**
   * Sanitizza un prodotto per la vista pubblica rispettando la modalità fiscale.
   */
  function sanitizePublicProduct(
    product: Product,
    allowPrices: boolean,
    allowPromotions: boolean
  ): Product {
    const sanitized: Product = { ...product };
    if (!allowPrices) {
      delete sanitized.price;
    }
    if (!allowPromotions) {
      sanitized.isOnSale = false;
      delete sanitized.salePrice;
    }
    return sanitized;
  }
  /*end sanitizePublicProduct*/

  /**
   * Carica i prodotti pubblici filtrati in base a businessMode.
   */
  async function loadProducts(filters: ProductFilter = {}): Promise<void> {
    loading.value = true;
    err.value = null;

    try {
      const settings = settingsStore.settings ?? (await getSettings());
      const all = await getProducts(filters);
      const allowPrices =
        settings.businessMode === "commercial_vat" &&
        settings.showPublicPrices === true;
      const allowPromotions =
        settings.businessMode === "commercial_vat" &&
        settings.showPublicPromotions === true;

      products.value = all.map(p =>
        sanitizePublicProduct(p, allowPrices, allowPromotions)
      );
    } catch (e) {
      error("Errore caricamento prodotti", e);
      err.value = "Impossibile caricare il catalogo";
    } finally {
      loading.value = false;
    }
  }
  /*end loadProducts*/

  /**
   * Carica i prodotti completi (inclusi campi prezzo/promo interni) per `/admin`.
   */
  async function loadAdminProducts(): Promise<void> {
    loading.value = true;
    err.value = null;
    try {
      adminProducts.value = await getProducts({}, true);
    } catch (e) {
      error("Errore caricamento prodotti admin", e);
      err.value = "Impossibile caricare le creazioni";
    } finally {
      loading.value = false;
    }
  }
  /*end loadAdminProducts*/

  /**
   * Carica un singolo prodotto pubblico per ID.
   */
  async function loadProduct(id: string): Promise<void> {
    loading.value = true;
    err.value = null;

    try {
      const settings = settingsStore.settings ?? (await getSettings());
      const product = await getProductById(id);

      if (!product) {
        err.value = "Prodotto non trovato";
        selected.value = null;
        return;
      }

      const allowPrices =
        settings.businessMode === "commercial_vat" &&
        settings.showPublicPrices === true;
      const allowPromotions =
        settings.businessMode === "commercial_vat" &&
        settings.showPublicPromotions === true;

      selected.value = sanitizePublicProduct(
        product,
        allowPrices,
        allowPromotions
      );
    } catch (e) {
      error("Errore caricamento prodotto", e);
      err.value = "Impossibile caricare il prodotto";
    } finally {
      loading.value = false;
    }
  }
  /*end loadProduct*/

  /**
   * Crea un nuovo prodotto da `/admin` e sincronizza subito la vetrina pubblica.
   */
  async function createProduct(input: ProductInput): Promise<Product> {
    saving.value = true;
    try {
      const created = await createProductRecord(input);
      adminProducts.value.unshift(created);
      await loadProducts();
      log("ProductStore: nuova creazione salvata");
      return created;
    } finally {
      saving.value = false;
    }
  }
  /*end createProduct*/

  /**
   * Aggiorna un prodotto esistente da `/admin` e sincronizza la vetrina.
   */
  async function updateProduct(
    id: string,
    patch: Partial<ProductInput>
  ): Promise<Product | null> {
    saving.value = true;
    try {
      const updated = await updateProductRecord(id, patch);
      if (updated) {
        const idx = adminProducts.value.findIndex(item => item.id === id);
        if (idx !== -1) adminProducts.value[idx] = updated;
        await loadProducts();
      }
      return updated;
    } finally {
      saving.value = false;
    }
  }
  /*end updateProduct*/

  /**
   * Duplica una creazione esistente come nuova bozza/pezzo.
   */
  async function duplicateProduct(source: Product): Promise<Product> {
    const copyInput: ProductInput = {
      title: {
        it: `${source.title.it} (Copia)`,
        en: `${source.title.en} (Copy)`,
        ru: `${source.title.ru} (Копия)`
      },
      slug: `${source.slug}-${Date.now().toString().slice(-4)}`,
      description: { ...source.description },
      shortDescription: { ...source.shortDescription },
      category: source.category,
      status: source.status,
      coverImageUrl: source.coverImageUrl,
      gallery: source.gallery.map(item => ({
        ...item,
        alt: { ...item.alt }
      })),
      materials: { ...source.materials },
      currency: source.currency ?? "EUR",
      featured: false
    };
    if (source.dimensions) copyInput.dimensions = { ...source.dimensions };
    if (typeof source.price === "number") copyInput.price = source.price;
    if (typeof source.isOnSale === "boolean") {
      copyInput.isOnSale = source.isOnSale;
    }
    if (typeof source.salePrice === "number") {
      copyInput.salePrice = source.salePrice;
    }
    if (typeof source.isUniquePiece === "boolean") {
      copyInput.isUniquePiece = source.isUniquePiece;
    }
    if (source.tags) copyInput.tags = [...source.tags];
    return createProduct(copyInput);
  }
  /*end duplicateProduct*/

  /**
   * Elimina una creazione da `/admin` e invalida cache pubblica.
   */
  async function removeProduct(id: string): Promise<void> {
    saving.value = true;
    try {
      await deleteProductRecord(id);
      adminProducts.value = adminProducts.value.filter(item => item.id !== id);
      await loadProducts();
      log("ProductStore: creazione eliminata");
    } finally {
      saving.value = false;
    }
  }
  /*end removeProduct*/

  /**
   * Toggle rapido "In Evidenza in Home".
   */
  async function toggleFeatured(product: Product): Promise<void> {
    await updateProduct(product.id, { featured: !product.featured });
  }
  /*end toggleFeatured*/

  /**
   * Toggle rapido Promo Interna (calcola eventuale prezzo scontato di default -15%).
   */
  async function toggleSale(product: Product): Promise<void> {
    const nextOnSale = !product.isOnSale;
    const patch: Partial<ProductInput> = { isOnSale: nextOnSale };
    if (
      nextOnSale &&
      typeof product.price === "number" &&
      product.price > 0 &&
      (typeof product.salePrice !== "number" ||
        product.salePrice >= product.price)
    ) {
      patch.salePrice = Math.round(product.price * 0.85);
    }
    await updateProduct(product.id, patch);
  }
  /*end toggleSale*/

  const canShowPrices = computed(() => settingsStore.showPrices);
  const canShowPromotions = computed(() => settingsStore.showPromotions);

  function refreshCache(): void {
    invalidateProductCache();
    products.value = [];
    log("ProductStore: cache invalidata");
  }
  /*end refreshCache*/

  return {
    products,
    adminProducts,
    selected,
    loading,
    saving,
    err,
    loadProducts,
    loadAdminProducts,
    loadProduct,
    createProduct,
    updateProduct,
    duplicateProduct,
    removeProduct,
    toggleFeatured,
    toggleSale,
    canShowPrices,
    canShowPromotions,
    refreshCache
  };
});

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useProductStore, import.meta.hot));
}
/*end useProductStore*/
