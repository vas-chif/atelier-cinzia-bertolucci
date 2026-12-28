// ============================================================================
// Atelier Cinzia Bertolucci — Prodotti Mock (parte B)
// @author Vasile Chifeac
// ============================================================================

import type { Product, ProductStatus } from "@/types";

const NOW = "2026-12-28T10:00:00Z";

const lt = (it: string, en: string, ru: string) => ({ it, en, ru });

const PLACEHOLDER = (w: number, h: number, seed: string) =>
  `https://images.unsplash.com/photo-${seed}?w=${w}&h=${h}&fit=crop&q=80`;

const IMG_BAG_4 = PLACEHOLDER(800, 1000, "1584488402279-05b7e2e4a8c1");
const IMG_BAG_5 = PLACEHOLDER(800, 1000, "1600596553827-4e36f7a2d1c0");
const IMG_BAG_6 = PLACEHOLDER(800, 1000, "1579586337278-3befd40fd17a");

export const MOCK_PRODUCTS_B: Product[] = [
  {
    id: "prod-004",
    createdAt: NOW,
    updatedAt: NOW,
    title: lt(
      "Marsupio 'Luce d'Autunno'",
      "'Autumn Light' Belt Bag",
      "Сумка через плечо 'Свет Осени'"
    ),
    slug: "marsupio-luce-d-autunno",
    description: lt(
      "Marsupio in pelle conciata al vegetale color miele, fibbia in ottone. Regolabile, indossabile a vita o a tracolla. Unisex.",
      "Vegetable-tanned honey leather belt bag, brass buckle. Adjustable, wearable at waist or crossbody. Unisex.",
      "Сумка-карман из кожи растительного дубления оттенка меда, латунная пряжка. Регулируемая, носится на талии или через плечо. Унисекс."
    ),
    shortDescription: lt(
      "Pelle miele, fibbia ottone, regolabile unisex.",
      "Honey leather, brass buckle, adjustable unisex.",
      "Кожа мед, латунная пряжка, регулируемая унисекс."
    ),
    category: "cat-accessori",
    status: "solo_esposizione" as ProductStatus,
    coverImageUrl: IMG_BAG_4,
    gallery: [
      {
        id: "m4-1",
        url: IMG_BAG_4,
        alt: lt(
          "Marsupio Luce d'Autunno - vista frontale",
          "Autumn Light Belt Bag - front view",
          "Сумка Свет Осени - вид спереди"
        ),
        order: 1,
        isCover: true
      }
    ],
    materials: lt(
      "Pelle conciata al vegetale miele, ottone, fodera cotone.",
      "Vegetable-tanned honey leather, brass, cotton lining.",
      "Кожа растительного дубления мед, латунь, подкладка из хлопка."
    ),
    price: 180,
    isOnSale: false,
    currency: "EUR",
    inStock: false,
    featured: false,
    createdBy: "admin-001"
  },
  {
    id: "prod-005",
    createdAt: NOW,
    updatedAt: NOW,
    title: lt(
      "Borsa 'Sussurro di Bosco'",
      "'Forest Whisper' Satchel",
      "Сумка 'Шепот Леса'"
    ),
    slug: "borsa-sussurro-di-bosco",
    description: lt(
      "Satchel struttura rigida in pelle pieno fiore verde bosco, chiusura a calamita nascosta, manico superiore e tracolla staccabile. Opera d'archivio.",
      "Structured full-grain forest green satchel, hidden magnetic clasp, top handle and detachable shoulder strap. Archive piece.",
      "Сумка-сэтчл с жесткой конструкцией из цельнозеренной кожи цвета зеленого леса, скрытая магнитная застежка, верхняя ручка и съемный ремень через плечо. Архивное изделие."
    ),
    shortDescription: lt(
      "Pelle pieno fiore verde bosco, calamita nascorsa, tracolla staccabile.",
      "Full-grain forest green leather, hidden magnet, detachable strap.",
      "Цельнозереная кожа зеленого леса, скрытый магнит, съемный ремень."
    ),
    category: "cat-borse",
    status: "esaurito" as ProductStatus,
    coverImageUrl: IMG_BAG_5,
    gallery: [
      {
        id: "m5-1",
        url: IMG_BAG_5,
        alt: lt(
          "Borsa Sussurro di Bosco - vista frontale",
          "Forest Whisper Satchel - front view",
          "Сумка Шепот Леса - вид спереди"
        ),
        order: 1,
        isCover: true
      }
    ],
    materials: lt(
      "Pelle pieno fiore italiana, ottone, fodera cotone organico.",
      "Italian full-grain leather, brass, organic cotton lining.",
      "Итальянская цельнозереная кожа, латунь, подкладка из органического хлопка."
    ),
    dimensions: lt("30 x 22 x 14 cm", "30 x 22 x 14 cm", "30 x 22 x 14 см"),
    price: 560,
    isOnSale: false,
    currency: "EUR",
    inStock: false,
    featured: false,
    createdBy: "admin-001"
  },
  {
    id: "prod-006",
    createdAt: NOW,
    updatedAt: NOW,
    title: lt(
      "Portafoglio 'Pietra di Luna'",
      "'Moonstone' Wallet",
      "Кошелек 'Луни'"
    ),
    slug: "portafoglio-pietra-di-luna",
    description: lt(
      "Portafoglio compatto in pelle color perla con 6 fessure carte, tasca monete e finestra documenti. Chiusura a bottone a pressione.",
      "Compact pearl leather wallet with 6 card slots, coin pocket and ID window. Snap-button closure.",
      "Компактный кошелек из кожи цвета жемчуга с 6 карманами для карт, карманом для монет и оконцем для документов. Застежка на кнопку."
    ),
    shortDescription: lt(
      "Pelle perla, 6 fessure carte, tasca monete.",
      "Pearl leather, 6 card slots, coin pocket.",
      "Кожа жемчуг, 6 карманов для карт, карман для монет."
    ),
    category: "cat-accessori",
    status: "disponibile" as ProductStatus,
    coverImageUrl: IMG_BAG_6,
    gallery: [
      {
        id: "m6-1",
        url: IMG_BAG_6,
        alt: lt(
          "Portafoglio Pietra di Luna - vista frontale",
          "Moonstone Wallet - front view",
          "Кошелек Луни - вид спереди"
        ),
        order: 1,
        isCover: true
      }
    ],
    materials: lt(
      "Pelle italiana perla, ottone, fodera cotone.",
      "Italian pearl leather, brass, cotton lining.",
      "Итальянская кожа жемчуг, латунь, подкладка из хлопка."
    ),
    price: 120,
    isOnSale: false,
    currency: "EUR",
    inStock: true,
    featured: false,
    createdBy: "admin-001"
  }
];
/*end MOCK_PRODUCTS_B*/
