// ============================================================================
// Atelier Cinzia Bertolucci — Prodotti Mock (parte A)
// @author Vasile Chifeac
// ============================================================================

import type { Product, ProductStatus } from "@/types";

const NOW = "2026-12-28T10:00:00Z";

const lt = (it: string, en: string, ru: string) => ({ it, en, ru });

const PLACEHOLDER = (w: number, h: number, seed: string) =>
  `https://images.unsplash.com/photo-${seed}?w=${w}&h=${h}&fit=crop&q=80`;

const IMG_BAG_1 = PLACEHOLDER(800, 1000, "1553055626-4c04d5a1b7a8");
const IMG_BAG_2 = PLACEHOLDER(800, 1000, "1591467126572-9f0e2f7a8b5e");
const IMG_BAG_3 = PLACEHOLDER(800, 1000, "1607082348742-1b5e2f4d6a3c");

export const MOCK_PRODUCTS_A: Product[] = [
  {
    id: "prod-001",
    createdAt: NOW,
    updatedAt: NOW,
    title: lt(
      "Borsa 'Seta e Rugiada'",
      "'Dew and Silk' Handbag",
      "Сумка 'Роса и Шелк'"
    ),
    slug: "borsa-seta-e-rugiada",
    description: lt(
      "Borsa a tracolla in pelle vegetale color avorio, cucita a mano con filo cera smeraldo. Chiusura a girello in ottone anticato. Pezzo unico.",
      "Hand-stitched vegetable leather shoulder bag in warm ivory, emerald wax thread, antique brass turn-lock closure. One-of-a-kind piece.",
      "Сумка через плечо из растительной кожи теплого оттенка слоновой кости, прошита вручную вощеной изумрудной нитью, застежка-вертушка из состаренной латуни. Единственный экземпляр."
    ),
    shortDescription: lt(
      "Pelle vegetale, filo cera smeraldo, ottone anticato.",
      "Vegetable leather, emerald wax thread, antique brass.",
      "Растительная кожа, изумрудная вощеная нить, состаренная латунь."
    ),
    category: "cat-borse",
    status: "disponibile" as ProductStatus,
    coverImageUrl: IMG_BAG_1,
    gallery: [
      {
        id: "m1-1",
        url: IMG_BAG_1,
        alt: lt(
          "Borsa Seta e Rugiada - vista frontale",
          "Dew and Silk Handbag - front view",
          "Сумка Роса и Шелк - вид спереди"
        ),
        order: 1,
        isCover: true
      },
      {
        id: "m1-2",
        url: IMG_BAG_2,
        alt: lt(
          "Borsa Seta e Rugiada - dettaglio cucitura",
          "Dew and Silk Handbag - stitching detail",
          "Сумка Роса и Шелк - деталь шва"
        ),
        order: 2,
        isCover: false
      }
    ],
    materials: lt(
      "Pelle vegetale italiana, filo cerato smeraldo, ottone anticato, fodera in cotone organico.",
      "Italian vegetable leather, emerald waxed thread, antique brass, organic cotton lining.",
      "Итальянская растительная кожа, изумрудная вощеная нить, состаренная латунь, подкладка из органического хлопка."
    ),
    dimensions: lt("26 x 18 x 12 cm", "26 x 18 x 12 cm", "26 x 18 x 12 см"),
    price: 480,
    isOnSale: false,
    currency: "EUR",
    inStock: true,
    featured: true,
    createdBy: "admin-001"
  },
  {
    id: "prod-002",
    createdAt: NOW,
    updatedAt: NOW,
    title: lt(
      "Clutch 'Ombra di Sera'",
      "'Evening Shadow' Clutch",
      "Клатч 'Тень Вечера'"
    ),
    slug: "clutch-ombra-di-sera",
    description: lt(
      "Clutch serale in pelle martellata color grafite, interna in seta champagne. Cinturino da polso rimovibile. Ideale per eventi esclusivi.",
      "Evening clutch in pebbled graphite leather, champagne silk interior. Removable wrist strap. Perfect for exclusive events.",
      "Вечерний клатч из фактурной кожи графитового оттенка, внутренняя отделка из шампань шелка. Съемный ремешок на запястье. Идеален для эксклюзивных мероприятий."
    ),
    shortDescription: lt(
      "Pelle martellata grafite, seta champagne, cinturino polso.",
      "Pebbled graphite leather, champagne silk, wrist strap.",
      "Фактурная кожа графит, шелк шампань, ремешок на запястье."
    ),
    category: "cat-accessori",
    status: "su_ordinazione" as ProductStatus,
    coverImageUrl: IMG_BAG_3,
    gallery: [
      {
        id: "m2-1",
        url: IMG_BAG_3,
        alt: lt(
          "Clutch Ombra di Sera - vista frontale",
          "Evening Shadow Clutch - front view",
          "Клатч Тень Вечера - вид спереди"
        ),
        order: 1,
        isCover: true
      }
    ],
    materials: lt(
      "Pelle martellata italiana, seta champagne, metallo dorato.",
      "Italian pebbled leather, champagne silk, gold-tone metal.",
      "Итальянская фактурная кожа, шелк шампань, золотистый металл."
    ),
    price: 290,
    isOnSale: false,
    currency: "EUR",
    inStock: true,
    featured: false,
    createdBy: "admin-001"
  },
  {
    id: "prod-003",
    createdAt: NOW,
    updatedAt: NOW,
    title: lt(
      "Tote 'Orto Segreto'",
      "'Secret Garden' Tote",
      "Сумка-тоут 'Секретный Сад'"
    ),
    slug: "torte-orto-segreto",
    description: lt(
      "Tote capiente in tela cerata oliva con inserti in pelle smeraldo. Manici rinforzati, tasca interna con zip. Perfetta per il quotidiano con stile artigianale.",
      "Spacious olive waxed canvas tote with emerald leather inserts. Reinforced handles, internal zip pocket. Perfect for everyday artisan style.",
      "Вместительный тоут из оливкового вощеного холста с вставками из изумрудной кожи. Усиленные ручки, внутренний карман на молнии. Идеален для повседневного ремесленного стиля."
    ),
    shortDescription: lt(
      "Tela cerata oliva, inserti pelle smeraldo, tasca zip.",
      "Olive waxed canvas, emerald leather inserts, zip pocket.",
      "Оливковый вощеный холст, вставки из изумрудной кожи, карман на молнии."
    ),
    category: "cat-borse",
    status: "disponibile" as ProductStatus,
    coverImageUrl: IMG_BAG_1,
    gallery: [
      {
        id: "m3-1",
        url: IMG_BAG_1,
        alt: lt(
          "Tote Orto Segreto - vista laterale",
          "Secret Garden Tote - side view",
          "Тоут Секретный Сад - вид сбоку"
        ),
        order: 1,
        isCover: true
      }
    ],
    materials: lt(
      "Tela cerata italiana, pelle smeraldo, zip in ottone, fodera cotone.",
      "Italian waxed canvas, emerald leather, brass zip, cotton lining.",
      "Итальянский вощеный холст, изумрудная кожа, латунная молния, подкладка из хлопка."
    ),
    dimensions: lt("40 x 35 x 15 cm", "40 x 35 x 15 cm", "40 x 35 x 15 см"),
    price: 320,
    isOnSale: false,
    currency: "EUR",
    inStock: true,
    featured: true,
    createdBy: "admin-001"
  }
];
/*end MOCK_PRODUCTS_A*/
