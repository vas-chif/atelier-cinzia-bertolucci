// ============================================================================
// Atelier Cinzia Bertolucci — Tipi Prodotto (Catalogo & AI Admin)
// @author Vasile Chifeac
// ============================================================================

import type {
  LocalizedText,
  ID,
  ProductStatus,
  BaseDocument,
  ProductMediaItem
} from "./common";

/**
 * Creazione artigianale firmata Cinzia Bertolucci.
 * I campi prezzo/promo sono interni: visibili in pubblico solo se
 * SiteSettings.showPublicPrices / showPublicPromotions sono true.
 */
export interface Product extends BaseDocument {
  title: LocalizedText;
  slug: ID;
  description: LocalizedText;
  shortDescription: LocalizedText;
  category: ID; // riferimento a Category.id
  status: ProductStatus;
  coverImageUrl: string;
  gallery: ProductMediaItem[];
  materials: LocalizedText;
  dimensions?: LocalizedText;
  price?: number; // interno, nascosto in portfolio_private
  isOnSale?: boolean; // interno
  salePrice?: number; // interno
  currency?: string; // default "EUR"
  inStock?: boolean;
  featured?: boolean;
  isUniquePiece?: boolean;
  tags?: string[];
  isOnSaleInternal?: boolean; // alias interno admin
  createdBy?: ID; // uid admin che ha creato
}

/**
 * Filtri specifici per la collezione pubblica.
 */
export interface ProductFilter {
  search?: string;
  category?: ID;
  status?: ProductStatus;
  limit?: number;
  showPrices?: boolean; // derivato da SiteSettings
  showPromotions?: boolean; // derivato da SiteSettings
}

/**
 * Payload di creazione/modifica prodotto dalla Dashboard Admin.
 */
export type ProductInput = Omit<Product, "id" | "createdAt" | "updatedAt">;

/**
 * Output strutturato dell'Assistente AI per una scheda creazione IT/EN/RU.
 */
export interface GeneratedProductSheet {
  name: LocalizedText;
  shortDescription: LocalizedText;
  description: LocalizedText;
  materials: LocalizedText;
  tags: string[];
}

/**
 * Output strutturato dell'Assistente AI per testi promozionali / social.
 */
export interface PromoCopyResult {
  instagram: LocalizedText;
  whatsapp: LocalizedText;
}

/*end product.ts*/
