// ============================================================================
// Atelier Cinzia Bertolucci — Tipi Blog (Journal)
// @author Vasile Chifeac
// ============================================================================

import type {
  LocalizedText,
  ID,
  BaseDocument,
  ProductMediaItem,
  Timestamp
} from "./common";

/**
 * Articolo del Journal / News dell'atelier.
 */
export interface BlogPost extends BaseDocument {
  title: LocalizedText;
  slug: ID;
  excerpt: LocalizedText;
  content: LocalizedText;
  coverImageUrl: string;
  gallery?: ProductMediaItem[];
  tags?: string[];
  published: boolean;
  publishedAt?: Timestamp;
  author?: ID;
}

/**
 * Payload di creazione/modifica articolo Journal dalla Dashboard Admin.
 */
export type BlogPostInput = Omit<BlogPost, "id" | "createdAt" | "updatedAt">;

/**
 * Filtri per la lista blog pubblica.
 */
export interface BlogFilter {
  search?: string;
  published?: boolean;
  limit?: number;
}

/*end blog.ts*/
