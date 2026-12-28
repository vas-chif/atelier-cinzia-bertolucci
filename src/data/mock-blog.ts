// ============================================================================
// Atelier Cinzia Bertolucci — Post Blog Mock (Journal)
// @author Vasile Chifeac
// ============================================================================

import type { BlogPost } from "@/types";

const NOW = "2026-12-28T10:00:00Z";

const lt = (it: string, en: string, ru: string) => ({ it, en, ru });

const IMG_ABOUT =
  "https://images.unsplash.com/photo-1544006343-5c4c4f6e7f6a?w=800&h=800&fit=crop&q=80";

export const MOCK_BLOG_POSTS: BlogPost[] = [
  {
    id: "post-001",
    createdAt: NOW,
    updatedAt: NOW,
    title: lt(
      "La scelta dei materiali: pelle vegetale e filati naturali",
      "Material Selection: Vegetable Leather and Natural Threads",
      "Выбор материалов: растительная кожа и натуральные нити"
    ),
    slug: "scelta-materiali-pelle-vegetale",
    excerpt: lt(
      "Perché scegliamo solo pelle conciata al vegetale e filati di cotone cerato per le nostre creazioni.",
      "Why we choose only vegetable-tanned leather and waxed cotton threads for our creations.",
      "Почему мы выбираем только кожу растительного дубления и вощеные нити из хлопка для наших изделий."
    ),
    content: lt(
      "Ogni creazione di Atelier Cinzia Bertolucci inizia dalla scelta della materia. La pelle vegetale, conciata con tannini naturali, invecchia con eleganza sviluppando una patina unica. I filati di cotone cerato garantiscono cuciture resistenti e durature nel tempo.",
      "Every creation by Atelier Cinzia Bertolucci begins with material selection. Vegetable leather, tanned with natural tannins, ages elegantly developing a unique patina. Waxed cotton threads ensure strong and durable seams over time.",
      "Каждое изделие Atelier Cinzia Bertolucci начинается с выбора материала. Кожа растительного дубления, дубленная натуральными дубильными веществами, стареет элегантно, формируя уникальную патину. Вощеные нити из хлопка гарантируют прочные и долговечные швы со временем."
    ),
    coverImageUrl: IMG_ABOUT,
    published: true,
    publishedAt: "2026-11-15T09:00:00Z",
    author: "admin-001"
  },
  {
    id: "post-002",
    createdAt: NOW,
    updatedAt: NOW,
    title: lt(
      "Dietro le quinte: una giornata nell'atelier di Cinzia Bertolucci",
      "Behind the Scenes: A Day in Cinzia Bertolucci's Atelier",
      "За кулисами: день в ателье Cinzia Bertolucci"
    ),
    slug: "dietro-le-quinte-giornata-atelier",
    excerpt: lt(
      "Dalla scelta del cuoio all'ultima cucitura: il ritmo lento e rispettoso del fatto a mano.",
      "From leather selection to the final stitch: the slow and respectful rhythm of handmade work.",
      "От выбора кожи до последнего стежка: медленный и бережный ритм ручной работы."
    ),
    content: lt(
      "Nella quiete dell'atelier, ogni giorno segue il ritmo delle mani che creano. Taglio, assottigliamento, cucitura, rifinitura: gesti ripetuti con cura e pazienza, senza fretta, nel rispetto della materia e di chi indosserà l'opera.",
      "In the quiet of the atelier, every day follows the rhythm of hands that create. Cutting, skiving, stitching, finishing: gestures repeated with care and patience, without haste, respecting the material and whoever will wear the piece.",
      "В тишине ателье каждый день следует ритму рук, которые создают. Резка, скаливание, шитье, отделка: жесты, повторяемые с заботой и терпением, без спешки, с уважением к материалу и тому, кто будет носить изделие."
    ),
    coverImageUrl: IMG_ABOUT,
    published: true,
    publishedAt: "2026-10-20T10:30:00Z",
    author: "admin-001"
  }
];
/*end MOCK_BLOG_POSTS*/
