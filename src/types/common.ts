// ============================================================================
// Atelier Cinzia Bertolucci — Tipi Comuni di Dominio
// @author Vasile Chifeac
// ============================================================================

/**
 * Testo localizzato in Italiano, Inglese e Russo.
 * Ogni campo è obbligatorio per garantire parità strutturale tra i locali.
 */
export interface LocalizedText {
  it: string;
  en: string;
  ru: string;
}

/**
 * Identificatore univoco generico (Firestore document id o slug).
 */
export type ID = string;

/**
 * Stati ammessi per una creazione artigianale (prodotto).
 */
export type ProductStatus =
  | "disponibile"
  | "su_ordinazione"
  | "solo_esposizione"
  | "esaurito";

/**
 * Modalità operativa del sito (doppia modalità fiscale).
 * Default: 'portfolio_private' (vetrina senza P.IVA).
 */
export type BusinessMode = "portfolio_private" | "commercial_vat";

/**
 * Timestamp ISO 8601 restituito da Firestore / mock.
 */
export type Timestamp = string;

/**
 * Metadati base di un documento (id + timestamps).
 */
export interface BaseDocument {
  id: ID;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}

/**
 * Oggetto immagine della galleria prodotto.
 */
export interface ProductMediaItem {
  id: ID;
  url: string;
  alt: LocalizedText;
  order: number;
  isCover: boolean;
}

/**
 * Filtri generici per liste pubbliche.
 */
export interface PublicListFilters {
  search?: string;
  category?: ID;
  status?: ProductStatus;
  limit?: number;
}

/*end common.ts*/
