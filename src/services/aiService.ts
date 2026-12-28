// ============================================================================
// Atelier Cinzia Bertolucci — Servizio Assistente AI (Mock-Ready per Task 09)
// ZERO API key nel client (§6): in produzione invocherà Cloud Functions v2
// @author Vasile Chifeac
// ============================================================================

import type { GeneratedProductSheet, Product, PromoCopyResult } from "@/types";
import { escapeHTML } from "@/utils/security";
import { useSecureLogger } from "@/composables/useSecureLogger";

const { log } = useSecureLogger();

/**
 * Estrae parole chiave pulite dagli appunti dell'artigiana.
 *
 * @param {string} notes - Appunti grezzi in italiano
 * @returns {string[]} Tag sintetici
 * @author Vasile Chifeac
 */
function extractTagsFromNotes(notes: string): string[] {
  const base = ["fatto-a-mano", "atelier-cinzia-bertolucci", "artigianale"];
  const lower = notes.toLowerCase();
  if (lower.includes("pelle")) base.push("pelle-vegetale");
  if (lower.includes("seta")) base.push("seta");
  if (lower.includes("verde") || lower.includes("smeraldo")) {
    base.push("verde-smeraldo");
  }
  if (lower.includes("clutch") || lower.includes("sera")) base.push("sera");
  if (lower.includes("tracolla") || lower.includes("borsa")) base.push("borsa");
  return Array.from(new Set(base)).slice(0, 6);
}
/*end extractTagsFromNotes*/

/**
 * Genera una scheda creazione raffinata in stile Quiet Luxury in IT / EN / RU
 * a partire dagli appunti in italiano di Cinzia.
 * In Modalità Demo/Locale utilizza un generatore deterministico locale (zero chiamate esterne).
 *
 * @param {string} rawNotes - Appunti grezzi in italiano
 * @returns {Promise<GeneratedProductSheet>}
 * @author Vasile Chifeac
 */
export async function generateProductSheet(
  rawNotes: string
): Promise<GeneratedProductSheet> {
  const cleanNotes = escapeHTML(rawNotes.trim());
  const summary =
    cleanNotes ||
    "Borsa artigianale in pelle vegetale con cuciture eseguite a mano";
  const firstPhrase = summary.split(/[.,;\n]/)[0]?.trim() || "Creazione Unica";
  const shortTitle =
    firstPhrase.length > 42 ? `${firstPhrase.slice(0, 39)}...` : firstPhrase;

  await new Promise(resolve => setTimeout(resolve, 350));
  log("AIService: scheda generata in modalità locale Quiet Luxury");

  return {
    name: {
      it: `Creazione "${shortTitle}"`,
      en: `"${shortTitle}" Artisan Piece`,
      ru: `Авторское изделие «${shortTitle}»`
    },
    shortDescription: {
      it: `${shortTitle} — lavorazione artigianale firmata Atelier Cinzia Bertolucci.`,
      en: `${shortTitle} — handcrafted creation signed by Atelier Cinzia Bertolucci.`,
      ru: `${shortTitle} — ручная работа от Atelier Cinzia Bertolucci.`
    },
    description: {
      it: `Nata nel silenzio del laboratorio di Cinzia Bertolucci, questa creazione valorizza l'essenza del fatto a mano: ${summary}. Ogni dettaglio, dal taglio alla rifinitura dei bordi, è pensato per durare nel tempo con eleganza discreta.`,
      en: `Born in Cinzia Bertolucci's atelier, this piece celebrates unhurried Italian craftsmanship: ${summary}. Every detail, from hand-cut lines to edge finishing, is conceived for timeless, quiet elegance.`,
      ru: `Созданное в мастерской Cinzia Bertolucci, это изделие раскрывает красоту неспешной ручной работы: ${summary}. Каждая деталь продумана ради сдержанной элегантности вне времени.`
    },
    materials: {
      it: "Materiali selezionati a mano, finiture in ottone satinato, cucitura artigianale.",
      en: "Hand-selected materials, satin brass hardware, artisanal hand stitching.",
      ru: "Отобранные вручную материалы, фурнитура из сатинированной латуни, ручная прошивка."
    },
    tags: extractTagsFromNotes(cleanNotes)
  };
}
/*end generateProductSheet*/

/**
 * Genera bozze brevi per Instagram e WhatsApp in IT / EN / RU per una creazione.
 *
 * @param {Pick<Product, "title" | "shortDescription" | "slug">} product - Dati opera
 * @returns {Promise<PromoCopyResult>}
 * @author Vasile Chifeac
 */
export async function generatePromoText(
  product: Pick<Product, "title" | "shortDescription" | "slug">
): Promise<PromoCopyResult> {
  const titleIt = product.title.it || "Nuova Creazione";
  const titleEn = product.title.en || titleIt;
  const titleRu = product.title.ru || titleIt;

  await new Promise(resolve => setTimeout(resolve, 250));
  log("AIService: testo social/promo generato in modalità locale");

  return {
    instagram: {
      it: `✨ Dall'atelier di Cinzia Bertolucci: ${titleIt}. ${product.shortDescription.it} Scrivimi in DM o su WhatsApp per ricevere maggiori informazioni. #AtelierCinziaBertolucci #FattoAMano`,
      en: `✨ From Cinzia Bertolucci's atelier: ${titleEn}. ${product.shortDescription.en} Message me on Instagram or WhatsApp for further details. #AtelierCinziaBertolucci #HandmadeInItaly`,
      ru: `✨ Из ателье Cinzia Bertolucci: ${titleRu}. ${product.shortDescription.ru} Напишите мне в Direct или WhatsApp для подробной информации. #AtelierCinziaBertolucci #РучнаяРабота`
    },
    whatsapp: {
      it: `Ciao! Ti presento "${titleIt}" di Atelier Cinzia Bertolucci: ${product.shortDescription.it} Se desideri vederla meglio o ricevere informazioni, rispondi pure qui.`,
      en: `Hello! Discover "${titleEn}" by Atelier Cinzia Bertolucci: ${product.shortDescription.en} Feel free to reply here for more details.`,
      ru: `Здравствуйте! Представляю «${titleRu}» от Atelier Cinzia Bertolucci: ${product.shortDescription.ru} Буду рада рассказать подробнее.`
    }
  };
}
/*end generatePromoText*/
