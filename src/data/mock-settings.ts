// ============================================================================
// Atelier Cinzia Bertolucci — SiteSettings Mock (portfolio_private, NO P.IVA)
// @author Vasile Chifeac
// ============================================================================

import type { SiteSettings } from "@/types";

const NOW = "2026-12-28T10:00:00Z";

const lt = (it: string, en: string, ru: string) => ({ it, en, ru });

export const MOCK_SETTINGS: SiteSettings = {
  id: "settings-001",
  createdAt: NOW,
  updatedAt: NOW,
  siteName: "Atelier Cinzia Bertolucci",
  tagline: lt(
    "Creazioni artigianali fatte a mano — Vetrina e portfolio personale",
    "Handmade artisan creations — Showcase and personal portfolio",
    "Авторские изделия ручной работы — Витрина и личное портфолио"
  ),
  businessMode: "portfolio_private",
  showPublicPrices: false,
  showPublicPromotions: false,
  showAdminFooterLink: true,
  contact: {
    email: "info@ateliercinziabertolucci.it",
    phone: "+39 02 000 0000",
    whatsappNumber: "393000000000",
    address: lt("Milano, Italia", "Milan, Italy", "Милан, Италия")
  },
  channels: {
    email: {
      enabled: true,
      value: "info@ateliercinziabertolucci.it"
    },
    whatsapp: {
      enabled: true,
      value: "393000000000"
    },
    instagram: {
      enabled: true,
      value: "https://instagram.com/ateliercinziabertolucci"
    },
    facebook: {
      enabled: true,
      value: "https://facebook.com/ateliercinziabertolucci"
    },
    pinterest: {
      enabled: false,
      value: ""
    }
  },
  social: [
    {
      platform: "instagram",
      url: "https://instagram.com/ateliercinziabertolucci",
      label: lt("Instagram", "Instagram", "Instagram")
    },
    {
      platform: "facebook",
      url: "https://facebook.com/ateliercinziabertolucci",
      label: lt("Facebook", "Facebook", "Facebook")
    },
    {
      platform: "whatsapp",
      url: "https://wa.me/393000000000",
      label: lt("WhatsApp", "WhatsApp", "WhatsApp")
    },
    {
      platform: "email",
      url: "mailto:info@ateliercinziabertolucci.it",
      label: lt("Scrivici", "Write to us", "Напишите нам")
    }
  ],
  about: {
    title: lt("Chi Sono", "About", "Обо мне"),
    body: lt(
      "Ogni creazione nasce dalla scelta silenziosa della materia e dal rispetto del lavoro fatto a mano. Pelle conciata al vegetale, filati naturali cerati e cuciture eseguite con pazienza danno vita a borse ed oggetti pensati per accompagnare il tempo senza seguire mode passeggere.",
      "Every creation begins with the quiet selection of materials and deep respect for handmade craft. Vegetable-tanned leather, natural waxed threads, and patient stitches give life to bags and objects designed to age gracefully beyond fleeting trends.",
      "Каждое изделие начинается с вдумчивого выбора материала и глубокого уважения к ручному труду. Кожа растительного дубления, натуральные вощеные нити и терпеливые ручные швы рождают вещи, которые красиво живут во времени вне мимолетных трендов."
    ),
    secondaryBody: lt(
      "L'atelier è uno spazio di ricerca creativa personale: ogni pezzo porta la firma di un gesto unico, dall'idea iniziale sul tavolo da taglio fino all'ultima rifinitura dei bordi.",
      "The atelier is a personal creative studio: each piece carries the signature of a singular gesture, from the first cut on the workbench to the final hand-finished edge.",
      "Ателье — это личная творческая мастерская: каждое изделие хранит отпечаток уникального жеста, от первого раскроя до финальной обработки краев."
    )
  },
  promoBanner: {
    enabled: false,
    text: lt(
      "Sconto -20% su tutta la collezione",
      "-20% off entire collection",
      "-20% на всю коллекцию"
    ),
    link: "/collezione",
    backgroundColor: "#0B3D2E",
    textColor: "#FFFFFF"
  },
  footerDisclaimer: lt(
    "Sito vetrina e portfolio personale dedicato alle creazioni artigianali di Cinzia Bertolucci. Il sito ha finalità esclusivamente espositive e non effettua commercio elettronico né vendita diretta online.",
    "Personal showcase and portfolio dedicated to the handmade creations of Cinzia Bertolucci. This website is for exhibition purposes only and does not conduct e-commerce or direct online sales.",
    "Персональная витрина и портфолио авторских изделий ручной работы Cinzia Bertolucci. Сайт носит исключительно выставочный характер и не осуществляет электронную коммерцию или прямые онлайн-продажи."
  ),
  privacyPolicyUrl: "/privacy",
  cookiePolicyUrl: "/cookie-policy",
  currency: "EUR"
};
/*end MOCK_SETTINGS*/
