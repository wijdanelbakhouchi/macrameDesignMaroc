/**
 * Centralized Brand, Contact, and Storefront Configuration
 * ---------------------------------------------------------
 * Official business information for Macrame Design Maroc.
 */

export const BRAND_CONFIG = {
  brandName: 'Macrame Design Maroc',
  shortName: 'Macrame',
  subName: 'DESIGN MAROC',
  tagline: 'Des créations uniques, faites à la main avec amour.',
  supportingCopy:
    'Des créations uniques, imaginées avec soin et réalisées à la main pour apporter douceur et caractère à votre intérieur.',
  footerStatement: 'Fait main avec soin. Créé spécialement pour vous.',
  location: 'Sidi Maarouf, Casablanca, Maroc',
  locationShort: 'Casablanca, Maroc',
  locationNote:
    'Sidi Maarouf, Casablanca, Maroc — chaque création est réalisée sur commande. Livraison au Maroc et à l’international sur demande.',
  currency: 'MAD',

  // Official Contact & Social Channels
  contact: {
    whatsappNumber: '212604920195',
    whatsappDisplay: '+212604920195',
    whatsappUrl: 'https://wa.me/212604920195',
    email: 'macramedesignmaroc@gmail.com',
    instagramHandle: '@macrame_loubna',
    instagramUrl: 'https://www.instagram.com/macrame_loubna/',
    tiktokHandle: '@mac_lou',
    tiktokUrl: 'https://www.tiktok.com/@mac_lou?lang=en',
    studioHours: 'Du lundi au samedi, de 9 h 30 à 18 h 30 (GMT+1)'
  },

  // Made-to-Order (Sur Commande) Model Configuration
  ordering: {
    mode: 'whatsapp',
    madeToOrderSummary:
      'Chaque création est réalisée à la main après votre commande.',
    timelineNotice:
      'Les délais de fabrication et de livraison sont confirmés avec vous lors de la commande.',
    defaultShippingNote:
      'Créé sur commande à Sidi Maarouf, Casablanca. Les délais de fabrication et de livraison sont confirmés à la commande.',
    sampleCatalogNotice:
      'Créations exemples et prix indicatifs en MAD, en attendant le catalogue définitif.'
  },

  // Editable Founder Story Placeholders (Our Story page)
  founderPlaceholder: {
    label: 'La créatrice',
    name: 'Loubna',
    role: 'Fondatrice et artisane macramé · Sidi Maarouf, Casablanca',
    quote:
      'Chaque pièce commence par votre commande : elle est nouée à la main avec patience et soin, pour créer un objet unique.',
    bioParagraphs: [
      '[À compléter : raconter ici l’histoire de la fondatrice, les débuts de Macrame Design Maroc à Casablanca et le choix du travail sur commande avec des cordons de coton naturel.]',
      '[À compléter : présenter ici le travail sur commande de l’atelier à Sidi Maarouf, les motifs de nœuds privilégiés et les échanges avec les clients sur les couleurs et les dimensions.]'
    ]
  },

  assets: {
    logoEmblem: './assets/images/brand/logo.png',
    artisanSeal: './assets/images/brand/artisan-seal.jpg',
    atelierVideo: './assets/media/atelier-process.mp4'
  }
};
