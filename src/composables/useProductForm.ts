// ============================================================================
// Atelier Cinzia Bertolucci — Composable Stato & Payload Form Prodotto Admin
// @author Vasile Chifeac
// ============================================================================

import { computed, reactive, ref } from "vue";
import type {
  GeneratedProductSheet,
  Product,
  ProductInput,
  ProductMediaItem,
  ProductStatus
} from "@/types";
import { slugify } from "@/utils/slug";

const FALLBACK_COVER =
  "https://images.unsplash.com/photo-1553055626-4c04d5a1b7a8?w=800&h=1000&fit=crop&q=80";

/**
 * Gestisce stato reattivo, idratazione e costruzione del payload ProductInput.
 *
 * @author Vasile Chifeac
 */
export function useProductForm() {
  const activeLang = ref<"it" | "en" | "ru">("it");
  const tagsInput = ref("");

  const form = reactive({
    title: { it: "", en: "", ru: "" },
    shortDescription: { it: "", en: "", ru: "" },
    description: { it: "", en: "", ru: "" },
    materials: { it: "", en: "", ru: "" },
    dimensions: "",
    category: "cat-borse",
    status: "disponibile" as ProductStatus,
    featured: false,
    isUniquePiece: true,
    price: null as number | null,
    isOnSale: false,
    salePrice: null as number | null,
    gallery: [] as ProductMediaItem[]
  });

  /**
   * Popola il form da un prodotto esistente o lo azzera per nuova creazione.
   */
  function hydrate(item: Product | null): void {
    activeLang.value = "it";
    if (!item) {
      form.title = { it: "", en: "", ru: "" };
      form.shortDescription = { it: "", en: "", ru: "" };
      form.description = { it: "", en: "", ru: "" };
      form.materials = { it: "", en: "", ru: "" };
      form.dimensions = "";
      form.category = "cat-borse";
      form.status = "disponibile";
      form.featured = false;
      form.isUniquePiece = true;
      form.price = null;
      form.isOnSale = false;
      form.salePrice = null;
      form.gallery = [];
      tagsInput.value = "";
      return;
    }

    form.title = { ...item.title };
    form.shortDescription = { ...item.shortDescription };
    form.description = { ...item.description };
    form.materials = { ...item.materials };
    form.dimensions = item.dimensions?.it ?? "";
    form.category = item.category;
    form.status = item.status;
    form.featured = item.featured === true;
    form.isUniquePiece = item.isUniquePiece === true;
    form.price = typeof item.price === "number" ? item.price : null;
    form.isOnSale = item.isOnSale === true;
    form.salePrice = typeof item.salePrice === "number" ? item.salePrice : null;
    form.gallery = item.gallery.map(m => ({ ...m, alt: { ...m.alt } }));
    tagsInput.value = (item.tags ?? []).join(", ");
  }
  /*end hydrate*/

  /**
   * Applica nei 3 tab lingua la scheda generata dall'Assistente AI.
   */
  function applyAiSheet(sheet: GeneratedProductSheet): void {
    form.title = { ...sheet.name };
    form.shortDescription = { ...sheet.shortDescription };
    form.description = { ...sheet.description };
    form.materials = { ...sheet.materials };
    tagsInput.value = sheet.tags.join(", ");
  }
  /*end applyAiSheet*/

  const computedSlug = computed(() =>
    slugify(form.title.it || "nuova-creazione")
  );

  /**
   * Costruisce il payload ProductInput validato pronto per il salvataggio.
   */
  function buildPayload(existingSlug?: string): ProductInput {
    const cover =
      form.gallery.find(g => g.isCover)?.url ??
      form.gallery[0]?.url ??
      FALLBACK_COVER;

    const tags = tagsInput.value
      .split(",")
      .map(tag => tag.trim())
      .filter(Boolean);

    const payload: ProductInput = {
      title: {
        it: form.title.it.trim(),
        en: form.title.en.trim() || form.title.it.trim(),
        ru: form.title.ru.trim() || form.title.it.trim()
      },
      slug: existingSlug || computedSlug.value,
      shortDescription: {
        it: form.shortDescription.it.trim(),
        en: form.shortDescription.en.trim() || form.shortDescription.it.trim(),
        ru: form.shortDescription.ru.trim() || form.shortDescription.it.trim()
      },
      description: {
        it: form.description.it.trim(),
        en: form.description.en.trim() || form.description.it.trim(),
        ru: form.description.ru.trim() || form.description.it.trim()
      },
      materials: {
        it: form.materials.it.trim(),
        en: form.materials.en.trim() || form.materials.it.trim(),
        ru: form.materials.ru.trim() || form.materials.it.trim()
      },
      category: form.category,
      status: form.status,
      coverImageUrl: cover,
      gallery: form.gallery,
      featured: form.featured,
      isUniquePiece: form.isUniquePiece,
      isOnSale: form.isOnSale,
      currency: "EUR",
      tags
    };

    if (form.dimensions.trim()) {
      const dim = form.dimensions.trim();
      payload.dimensions = { it: dim, en: dim, ru: dim };
    }
    if (typeof form.price === "number" && !Number.isNaN(form.price)) {
      payload.price = form.price;
    }
    if (typeof form.salePrice === "number" && !Number.isNaN(form.salePrice)) {
      payload.salePrice = form.salePrice;
    }
    return payload;
  }
  /*end buildPayload*/

  return {
    activeLang,
    tagsInput,
    form,
    computedSlug,
    hydrate,
    applyAiSheet,
    buildPayload
  };
}
/*end useProductForm*/
