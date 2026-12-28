// ============================================================================
// Atelier Cinzia Bertolucci — Composable SEO Dinamico & JSON-LD (Quasar useMeta)
// Conforme portfolio_private: ZERO Offer/price nei dati strutturati pubblici
// Applica noindex, nofollow su tutte le rotte /admin/**
// @author Vasile Chifeac
// ============================================================================

import { type MaybeRefOrGetter, toValue } from "vue";
import { useRoute } from "vue-router";
import { useMeta } from "quasar";
import type { BlogPost, Product } from "@/types";
import {
  useLocalizedContent,
  type SupportedLocale
} from "@/composables/useLocalizedContent";

export interface SeoMetaOptions {
  title: string;
  description: string;
  ogType?: "website" | "article";
  ogImage?: string;
  noIndex?: boolean;
  jsonLd?: Record<string, unknown> | null;
}

const DEFAULT_SITE_URL = "https://atelier-cinzia-bertolucci.web.app";
const BRAND_NAME = "Atelier Cinzia Bertolucci";

const OG_LOCALE_MAP: Record<SupportedLocale, string> = {
  it: "it_IT",
  en: "en_GB",
  ru: "ru_RU"
};

/**
 * Restituisce l'URL base del sito da VITE_SITE_URL con fallback sicuro.
 *
 * @returns {string}
 * @author Vasile Chifeac
 */
export function resolveSiteOrigin(): string {
  const envUrl = import.meta.env.VITE_SITE_URL as string | undefined;
  if (envUrl && envUrl.trim().length > 0) {
    return envUrl.trim().replace(/\/+$/, "");
  }
  if (typeof window !== "undefined" && window.location?.origin) {
    return window.location.origin.replace(/\/+$/, "");
  }
  return DEFAULT_SITE_URL;
}
/*end resolveSiteOrigin*/

/**
 * Costruisce lo schema JSON-LD Person/Brand per la Home Page.
 *
 * @param {string} description - Descrizione localizzata dell'atelier
 * @returns {Record<string, unknown>}
 * @author Vasile Chifeac
 */
export function buildAtelierBrandJsonLd(
  description: string
): Record<string, unknown> {
  const origin = resolveSiteOrigin();
  return {
    "@context": "https://schema.org",
    "@type": "Brand",
    name: BRAND_NAME,
    url: origin,
    description,
    founder: {
      "@type": "Person",
      name: "Cinzia Bertolucci"
    }
  };
}
/*end buildAtelierBrandJsonLd*/

/**
 * Costruisce lo schema JSON-LD CreativeWork per un'opera artigianale.
 * Conforme portfolio_private: non emette mai Offer o price.
 *
 * @param {Product} product - Creazione artigianale
 * @param {string} title - Titolo localizzato
 * @param {string} description - Descrizione localizzata
 * @returns {Record<string, unknown>}
 * @author Vasile Chifeac
 */
export function buildCreativeWorkJsonLd(
  product: Product,
  title: string,
  description: string
): Record<string, unknown> {
  const origin = resolveSiteOrigin();
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: title,
    description,
    image: product.coverImageUrl,
    url: `${origin}/collezione`,
    creator: {
      "@type": "Person",
      name: "Cinzia Bertolucci"
    },
    brand: {
      "@type": "Brand",
      name: BRAND_NAME
    }
  };
}
/*end buildCreativeWorkJsonLd*/

/**
 * Costruisce lo schema JSON-LD BlogPosting per un articolo del Journal.
 *
 * @param {BlogPost} post - Articolo Journal
 * @param {string} title - Titolo localizzato
 * @param {string} description - Estratto localizzato
 * @returns {Record<string, unknown>}
 * @author Vasile Chifeac
 */
export function buildBlogPostingJsonLd(
  post: BlogPost,
  title: string,
  description: string
): Record<string, unknown> {
  const origin = resolveSiteOrigin();
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    description,
    image: post.coverImageUrl,
    datePublished: post.publishedAt ?? post.createdAt,
    dateModified: post.updatedAt,
    url: `${origin}/news/${post.slug}`,
    author: {
      "@type": "Person",
      name: "Cinzia Bertolucci"
    },
    publisher: {
      "@type": "Organization",
      name: BRAND_NAME
    }
  };
}
/*end buildBlogPostingJsonLd*/

/**
 * Serializza un oggetto JSON-LD prevenendo script breakout XSS (`<` -> `\u003c`).
 */
function safeJsonLdString(data: Record<string, unknown>): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
/*end safeJsonLdString*/

/**
 * Applica meta tag SEO dinamici, canonical, OpenGraph, htmlAttr.lang e JSON-LD
 * tramite il plugin Quasar `useMeta` (serializzazione sicura senza HTML raw).
 *
 * @param {MaybeRefOrGetter<SeoMetaOptions>} source - Configurazione reattiva SEO
 * @author Vasile Chifeac
 */
export function useSeoMeta(source: MaybeRefOrGetter<SeoMetaOptions>): void {
  const route = useRoute();
  const { currentLocale } = useLocalizedContent();

  useMeta(() => {
    const opts = toValue(source);
    const origin = resolveSiteOrigin();
    const isAdminPath = route.path.startsWith("/admin");
    const shouldNoIndex = opts.noIndex === true || isAdminPath;
    const fullTitle = opts.title ? `${opts.title} | ${BRAND_NAME}` : BRAND_NAME;
    const canonicalUrl = `${origin}${route.path === "/" ? "/" : route.path}`;
    const ogLocale = OG_LOCALE_MAP[currentLocale.value];

    const meta: Record<string, Record<string, string>> = {
      description: { name: "description", content: opts.description },
      robots: {
        name: "robots",
        content: shouldNoIndex ? "noindex, nofollow" : "index, follow"
      },
      ogTitle: { property: "og:title", content: fullTitle },
      ogDescription: { property: "og:description", content: opts.description },
      ogType: { property: "og:type", content: opts.ogType ?? "website" },
      ogLocale: { property: "og:locale", content: ogLocale },
      ogUrl: { property: "og:url", content: canonicalUrl },
      twitterCard: { name: "twitter:card", content: "summary_large_image" },
      twitterTitle: { name: "twitter:title", content: fullTitle },
      twitterDescription: {
        name: "twitter:description",
        content: opts.description
      }
    };

    if (opts.ogImage) {
      meta.ogImage = { property: "og:image", content: opts.ogImage };
    }

    const script: Record<string, Record<string, string>> = {};
    if (!shouldNoIndex && opts.jsonLd) {
      script.jsonLd = {
        type: "application/ld+json",
        innerHTML: safeJsonLdString(opts.jsonLd)
      };
    }

    return {
      title: fullTitle,
      htmlAttr: { lang: currentLocale.value },
      meta,
      link: {
        canonical: { rel: "canonical", href: canonicalUrl }
      },
      script
    };
  });
}
/*end useSeoMeta*/
