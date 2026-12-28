// ============================================================================
// Atelier Cinzia Bertolucci — Tipi Impostazioni Sito (SiteSettings)
// @author Vasile Chifeac
// ============================================================================

import type { LocalizedText, BaseDocument, BusinessMode } from "./common";

/**
 * Informazioni di contatto pubblico.
 */
export interface ContactInfo {
  email: string;
  phone?: string;
  whatsappNumber?: string; // formato internazionale senza +
  address?: LocalizedText;
}

/**
 * Link social legacy dell'atelier (mantenuto per retrocompatibilità §0.1).
 */
export interface SocialLink {
  platform: "instagram" | "facebook" | "whatsapp" | "email";
  url: string;
  label: LocalizedText;
}

/**
 * Configurazione di un singolo canale dell'atelier con controllo di visibilità.
 */
export interface AtelierChannelConfig {
  enabled: boolean;
  value: string; // email, numero WhatsApp internazionale, o URL social
}

/**
 * Mappa centralizzata dei canali sincronizzati tra Contatti e Footer.
 */
export interface AtelierChannels {
  email: AtelierChannelConfig;
  whatsapp: AtelierChannelConfig;
  instagram: AtelierChannelConfig;
  facebook: AtelierChannelConfig;
  pinterest: AtelierChannelConfig;
}

/**
 * Contenuti editoriali della sezione Hero modificabili da /admin.
 */
export interface AtelierHeroContent {
  title: LocalizedText;
  subtitle: LocalizedText;
  imageUrl?: string;
}

/**
 * Contenuti editoriali della sezione "Chi Sono" modificabili da /admin.
 */
export interface AtelierAboutContent {
  title: LocalizedText;
  body: LocalizedText;
  secondaryBody?: LocalizedText;
  imageUrl?: string;
}

/**
 * Banner promozionale globale (visibile solo in commercial_vat + showPublicPromotions).
 */
export interface PromoBanner {
  enabled: boolean;
  text: LocalizedText;
  link?: string;
  backgroundColor?: string;
  textColor?: string;
}

/**
 * Configurazione globale del sito.
 * Campi opzionali con fallback fail-closed a modalità privata.
 */
export interface SiteSettings extends BaseDocument {
  siteName: string;
  tagline: LocalizedText;
  businessMode: BusinessMode; // default 'portfolio_private'
  vatNumber?: string; // vuoto in portfolio_private
  showPublicPrices: boolean; // default false
  showPublicPromotions: boolean; // default false
  showAdminFooterLink: boolean; // default true
  contact: ContactInfo;
  channels: AtelierChannels;
  social: SocialLink[];
  hero?: AtelierHeroContent;
  about?: AtelierAboutContent;
  promoBanner: PromoBanner;
  footerDisclaimer: LocalizedText; // disclaimer obbligatorio in portfolio_private
  privacyPolicyUrl: string;
  cookiePolicyUrl: string;
  currency: string; // default "EUR"
}

/*end settings.ts*/
