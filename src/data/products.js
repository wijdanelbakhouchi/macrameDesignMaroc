/**

 * Centralized Example Product Catalog — Macrame Design Maroc

 * -----------------------------------------------------------

 * All creations are handmade sur commande (Réalisé sur commande) after the customer orders.

 * Products and MAD prices below are clearly marked sample examples until final pieces are set.

 * Allowed craft status labels: 'Réalisé sur commande' | 'Réalisé sur commande' | 'Réalisé sur commande'

 */



export const PRODUCTS = [

  {

    id: 'mdm-01',

    sku: 'MDM-WD-001',

    slug: 'atlas-sage-ivory-wall-tapestry',

    name: 'Tenture murale Atlas sauge et ivoire',

    category: 'wall-decor',

    priceMad: 1450,

    availability: 'Réalisé sur commande',

    isSampleItem: true,

    featured: true,

    shortDescription: 'Création artisanale présentée comme exemple et réalisée sur commande.',

    description: 'Cette pièce est un exemple de création. Elle est réalisée à la main après votre commande. Les dimensions, les couleurs et les finitions sont à définir avec l’atelier. Les délais sont confirmés lors de la commande.',

    materials: ['Matières à définir avec l’atelier'],

    dimensions: 'Dimensions personnalisables sur demande',

    handmadeDetails: 'Chaque création est nouée à la main après commande. Les délais de fabrication et de livraison sont confirmés avec vous.',

    customizable: true,

    customizationOptions: { colors: ['Ivoire naturel', 'Couleurs à définir'], sizes: ['Dimensions personnalisables'] },

    images: [

      './assets/images/products/hanging-wall-1.jpg',

      './assets/images/products/hanging-wall-2.jpg'

    ]

  },

  {

    id: 'mdm-02',

    sku: 'MDM-WD-002',

    slug: 'ochre-horizon-geometric-wall-piece',

    name: 'Décoration murale géométrique Horizon ocre',

    category: 'wall-decor',

    priceMad: 1680,

    availability: 'Réalisé sur commande',

    isSampleItem: true,

    featured: false,

    shortDescription: 'Création artisanale présentée comme exemple et réalisée sur commande.',

    description: 'Cette pièce est un exemple de création. Elle est réalisée à la main après votre commande. Les dimensions, les couleurs et les finitions sont à définir avec l’atelier. Les délais sont confirmés lors de la commande.',

    materials: ['Matières à définir avec l’atelier'],

    dimensions: 'Dimensions personnalisables sur demande',

    handmadeDetails: 'Chaque création est nouée à la main après commande. Les délais de fabrication et de livraison sont confirmés avec vous.',

    customizable: true,

    customizationOptions: { colors: ['Ivoire naturel', 'Couleurs à définir'], sizes: ['Dimensions personnalisables'] },

    images: [

      './assets/images/products/hanging-wall-2.jpg',

      './assets/images/products/hanging-wall-1.jpg'

    ]

  },

  {

    id: 'mdm-03',

    sku: 'MDM-WD-003',

    slug: 'soleil-sunburst-macrame-mirror',

    name: 'Miroir Soleil en macramé',

    category: 'wall-decor',

    priceMad: 1290,

    availability: 'Réalisé sur commande',

    isSampleItem: true,

    featured: true,

    shortDescription: 'Création artisanale présentée comme exemple et réalisée sur commande.',

    description: 'Cette pièce est un exemple de création. Elle est réalisée à la main après votre commande. Les dimensions, les couleurs et les finitions sont à définir avec l’atelier. Les délais sont confirmés lors de la commande.',

    materials: ['Matières à définir avec l’atelier'],

    dimensions: 'Dimensions personnalisables sur demande',

    handmadeDetails: 'Chaque création est nouée à la main après commande. Les délais de fabrication et de livraison sont confirmés avec vous.',

    customizable: true,

    customizationOptions: { colors: ['Ivoire naturel', 'Couleurs à définir'], sizes: ['Dimensions personnalisables'] },

    images: [

      './assets/images/products/mirrors-1.jpg',

      './assets/images/products/mirrors-2.jpg'

    ]

  },

  {

    id: 'mdm-04',

    sku: 'MDM-DP-001',

    slug: 'archway-terracotta-rose-mirror',

    name: 'Miroir Arche terracotta et rose',

    category: 'decorative-pieces',

    priceMad: 1750,

    availability: 'Réalisé sur commande',

    isSampleItem: true,

    featured: true,

    shortDescription: 'Création artisanale présentée comme exemple et réalisée sur commande.',

    description: 'Cette pièce est un exemple de création. Elle est réalisée à la main après votre commande. Les dimensions, les couleurs et les finitions sont à définir avec l’atelier. Les délais sont confirmés lors de la commande.',

    materials: ['Matières à définir avec l’atelier'],

    dimensions: 'Dimensions personnalisables sur demande',

    handmadeDetails: 'Chaque création est nouée à la main après commande. Les délais de fabrication et de livraison sont confirmés avec vous.',

    customizable: true,

    customizationOptions: { colors: ['Ivoire naturel', 'Couleurs à définir'], sizes: ['Dimensions personnalisables'] },

    images: [

      './assets/images/products/mirrors-2.jpg',

      './assets/images/products/mirrors-1.jpg'

    ]

  },

  {

    id: 'mdm-05',

    sku: 'MDM-DP-002',

    slug: 'medina-chevron-doorway-curtain',

    name: 'Rideau de porte Médina à chevrons',

    category: 'decorative-pieces',

    priceMad: 2400,

    availability: 'Réalisé sur commande',

    isSampleItem: true,

    featured: false,

    shortDescription: 'Création artisanale présentée comme exemple et réalisée sur commande.',

    description: 'Cette pièce est un exemple de création. Elle est réalisée à la main après votre commande. Les dimensions, les couleurs et les finitions sont à définir avec l’atelier. Les délais sont confirmés lors de la commande.',

    materials: ['Matières à définir avec l’atelier'],

    dimensions: 'Dimensions personnalisables sur demande',

    handmadeDetails: 'Chaque création est nouée à la main après commande. Les délais de fabrication et de livraison sont confirmés avec vous.',

    customizable: true,

    customizationOptions: { colors: ['Ivoire naturel', 'Couleurs à définir'], sizes: ['Dimensions personnalisables'] },

    images: [

      './assets/images/products/curtains-1.jpg',

      './assets/images/products/curtains-2.jpg'

    ]

  },

  {

    id: 'mdm-06',

    sku: 'MDM-DP-003',

    slug: 'saffron-bead-window-panel',

    name: 'Rideau de fenêtre safran et perles de bois',

    category: 'decorative-pieces',

    priceMad: 2650,

    availability: 'Réalisé sur commande',

    isSampleItem: true,

    featured: false,

    shortDescription: 'Création artisanale présentée comme exemple et réalisée sur commande.',

    description: 'Cette pièce est un exemple de création. Elle est réalisée à la main après votre commande. Les dimensions, les couleurs et les finitions sont à définir avec l’atelier. Les délais sont confirmés lors de la commande.',

    materials: ['Matières à définir avec l’atelier'],

    dimensions: 'Dimensions personnalisables sur demande',

    handmadeDetails: 'Chaque création est nouée à la main après commande. Les délais de fabrication et de livraison sont confirmés avec vous.',

    customizable: true,

    customizationOptions: { colors: ['Ivoire naturel', 'Couleurs à définir'], sizes: ['Dimensions personnalisables'] },

    images: [

      './assets/images/products/curtains-2.jpg',

      './assets/images/products/curtains-1.jpg'

    ]

  },

  {

    id: 'mdm-07',

    sku: 'MDM-HB-001',

    slug: 'essaouira-open-weave-market-tote',

    name: 'Sac filet Essaouira',

    category: 'handmade-bags',

    priceMad: 680,

    availability: 'Réalisé sur commande',

    isSampleItem: true,

    featured: true,

    shortDescription: 'Création artisanale présentée comme exemple et réalisée sur commande.',

    description: 'Cette pièce est un exemple de création. Elle est réalisée à la main après votre commande. Les dimensions, les couleurs et les finitions sont à définir avec l’atelier. Les délais sont confirmés lors de la commande.',

    materials: ['Matières à définir avec l’atelier'],

    dimensions: 'Dimensions personnalisables sur demande',

    handmadeDetails: 'Chaque création est nouée à la main après commande. Les délais de fabrication et de livraison sont confirmés avec vous.',

    customizable: true,

    customizationOptions: { colors: ['Ivoire naturel', 'Couleurs à définir'], sizes: ['Dimensions personnalisables'] },

    images: [

      './assets/images/products/bags-1.jpg',

      './assets/images/products/bags-2.jpg'

    ]

  },

  {

    id: 'mdm-08',

    sku: 'MDM-HB-002',

    slug: 'terracotta-chevron-crossbody-bag',

    name: 'Sac bandoulière à chevrons terracotta',

    category: 'handmade-bags',

    priceMad: 840,

    availability: 'Réalisé sur commande',

    isSampleItem: true,

    featured: false,

    shortDescription: 'Création artisanale présentée comme exemple et réalisée sur commande.',

    description: 'Cette pièce est un exemple de création. Elle est réalisée à la main après votre commande. Les dimensions, les couleurs et les finitions sont à définir avec l’atelier. Les délais sont confirmés lors de la commande.',

    materials: ['Matières à définir avec l’atelier'],

    dimensions: 'Dimensions personnalisables sur demande',

    handmadeDetails: 'Chaque création est nouée à la main après commande. Les délais de fabrication et de livraison sont confirmés avec vous.',

    customizable: true,

    customizationOptions: { colors: ['Ivoire naturel', 'Couleurs à définir'], sizes: ['Dimensions personnalisables'] },

    images: [

      './assets/images/products/bags-2.jpg',

      './assets/images/products/bags-1.jpg'

    ]

  },

  {

    id: 'mdm-09',

    sku: 'MDM-HA-001',

    slug: 'botanical-spiral-plant-hanger',

    name: 'Suspension pour plante à spirale botanique',

    category: 'home-accessories',

    priceMad: 360,

    availability: 'Réalisé sur commande',

    isSampleItem: true,

    featured: true,

    shortDescription: 'Création artisanale présentée comme exemple et réalisée sur commande.',

    description: 'Cette pièce est un exemple de création. Elle est réalisée à la main après votre commande. Les dimensions, les couleurs et les finitions sont à définir avec l’atelier. Les délais sont confirmés lors de la commande.',

    materials: ['Matières à définir avec l’atelier'],

    dimensions: 'Dimensions personnalisables sur demande',

    handmadeDetails: 'Chaque création est nouée à la main après commande. Les délais de fabrication et de livraison sont confirmés avec vous.',

    customizable: true,

    customizationOptions: { colors: ['Ivoire naturel', 'Couleurs à définir'], sizes: ['Dimensions personnalisables'] },

    images: [

      './assets/images/products/plant-hangers-1.jpg',

      './assets/images/products/plant-hangers-2.jpg'

    ]

  },

  {

    id: 'mdm-10',

    sku: 'MDM-HA-002',

    slug: 'olive-grove-two-tone-plant-hanger',

    name: 'Suspension pour plante bicolore olive',

    category: 'home-accessories',

    priceMad: 420,

    availability: 'Réalisé sur commande',

    isSampleItem: true,

    featured: false,

    shortDescription: 'Création artisanale présentée comme exemple et réalisée sur commande.',

    description: 'Cette pièce est un exemple de création. Elle est réalisée à la main après votre commande. Les dimensions, les couleurs et les finitions sont à définir avec l’atelier. Les délais sont confirmés lors de la commande.',

    materials: ['Matières à définir avec l’atelier'],

    dimensions: 'Dimensions personnalisables sur demande',

    handmadeDetails: 'Chaque création est nouée à la main après commande. Les délais de fabrication et de livraison sont confirmés avec vous.',

    customizable: true,

    customizationOptions: { colors: ['Ivoire naturel', 'Couleurs à définir'], sizes: ['Dimensions personnalisables'] },

    images: [

      './assets/images/products/plant-hangers-2.jpg',

      './assets/images/products/plant-hangers-1.jpg'

    ]

  },

  {

    id: 'mdm-11',

    sku: 'MDM-DP-004',

    slug: 'riad-canopy-daybed-swing',

    name: 'Balancelle de jardin Riad',

    category: 'decorative-pieces',

    priceMad: 5800,

    availability: 'Réalisé sur commande',

    isSampleItem: true,

    featured: true,

    shortDescription: 'Création artisanale présentée comme exemple et réalisée sur commande.',

    description: 'Cette pièce est un exemple de création. Elle est réalisée à la main après votre commande. Les dimensions, les couleurs et les finitions sont à définir avec l’atelier. Les délais sont confirmés lors de la commande.',

    materials: ['Matières à définir avec l’atelier'],

    dimensions: 'Dimensions personnalisables sur demande',

    handmadeDetails: 'Chaque création est nouée à la main après commande. Les délais de fabrication et de livraison sont confirmés avec vous.',

    customizable: true,

    customizationOptions: { colors: ['Ivoire naturel', 'Couleurs à définir'], sizes: ['Dimensions personnalisables'] },

    images: [

      './assets/images/products/big-swing-1.jpg',

      './assets/images/products/swings-1.jpg'

    ]

  },

  {

    id: 'mdm-12',

    sku: 'MDM-HA-003',

    slug: 'oasis-round-hanging-chair',

    name: 'Fauteuil suspendu rond Oasis',

    category: 'home-accessories',

    priceMad: 3400,

    availability: 'Réalisé sur commande',

    isSampleItem: true,

    featured: false,

    shortDescription: 'Création artisanale présentée comme exemple et réalisée sur commande.',

    description: 'Cette pièce est un exemple de création. Elle est réalisée à la main après votre commande. Les dimensions, les couleurs et les finitions sont à définir avec l’atelier. Les délais sont confirmés lors de la commande.',

    materials: ['Matières à définir avec l’atelier'],

    dimensions: 'Dimensions personnalisables sur demande',

    handmadeDetails: 'Chaque création est nouée à la main après commande. Les délais de fabrication et de livraison sont confirmés avec vous.',

    customizable: true,

    customizationOptions: { colors: ['Ivoire naturel', 'Couleurs à définir'], sizes: ['Dimensions personnalisables'] },

    images: [

      './assets/images/products/swing-chair-1.jpg'

    ]

  },

  {

    id: 'mdm-13',

    sku: 'MDM-PG-001',

    slug: 'nursery-heirloom-baby-swing-ivory',

    name: 'Balançoire bébé héritage',

    category: 'personalized-gifts',

    priceMad: 1850,

    availability: 'Réalisé sur commande',

    isSampleItem: true,

    featured: true,

    shortDescription: 'Création artisanale présentée comme exemple et réalisée sur commande.',

    description: 'Cette pièce est un exemple de création. Elle est réalisée à la main après votre commande. Les dimensions, les couleurs et les finitions sont à définir avec l’atelier. Les délais sont confirmés lors de la commande.',

    materials: ['Matières à définir avec l’atelier'],

    dimensions: 'Dimensions personnalisables sur demande',

    handmadeDetails: 'Chaque création est nouée à la main après commande. Les délais de fabrication et de livraison sont confirmés avec vous.',

    customizable: true,

    customizationOptions: { colors: ['Ivoire naturel', 'Couleurs à définir'], sizes: ['Dimensions personnalisables'] },

    images: [

      './assets/images/products/babies-1.jpg',

      './assets/images/products/babies-2.jpg',

      './assets/images/products/babies-3.jpg'

    ]

  },

  {

    id: 'mdm-14',

    sku: 'MDM-PG-002',

    slug: 'sage-sand-bespoke-cradle-swing',

    name: 'Berceau suspendu sur mesure sauge et sable',

    category: 'personalized-gifts',

    priceMad: 2100,

    availability: 'Réalisé sur commande',

    isSampleItem: true,

    featured: false,

    shortDescription: 'Création artisanale présentée comme exemple et réalisée sur commande.',

    description: 'Cette pièce est un exemple de création. Elle est réalisée à la main après votre commande. Les dimensions, les couleurs et les finitions sont à définir avec l’atelier. Les délais sont confirmés lors de la commande.',

    materials: ['Matières à définir avec l’atelier'],

    dimensions: 'Dimensions personnalisables sur demande',

    handmadeDetails: 'Chaque création est nouée à la main après commande. Les délais de fabrication et de livraison sont confirmés avec vous.',

    customizable: true,

    customizationOptions: { colors: ['Ivoire naturel', 'Couleurs à définir'], sizes: ['Dimensions personnalisables'] },

    images: [

      './assets/images/products/babies-3.jpg',

      './assets/images/products/babies-2.jpg',

      './assets/images/products/babies-1.jpg'

    ]

  },

  {

    id: 'mdm-15',

    sku: 'MDM-PG-003',

    slug: 'custom-gift-keepsake-pairing',

    name: 'Duo de cadeaux souvenirs emballés par l’atelier',

    category: 'personalized-gifts',

    priceMad: 950,

    availability: 'Réalisé sur commande',

    isSampleItem: true,

    featured: false,

    shortDescription: 'Création artisanale présentée comme exemple et réalisée sur commande.',

    description: 'Cette pièce est un exemple de création. Elle est réalisée à la main après votre commande. Les dimensions, les couleurs et les finitions sont à définir avec l’atelier. Les délais sont confirmés lors de la commande.',

    materials: ['Matières à définir avec l’atelier'],

    dimensions: 'Dimensions personnalisables sur demande',

    handmadeDetails: 'Chaque création est nouée à la main après commande. Les délais de fabrication et de livraison sont confirmés avec vous.',

    customizable: true,

    customizationOptions: { colors: ['Ivoire naturel', 'Couleurs à définir'], sizes: ['Dimensions personnalisables'] },

    images: [

      './assets/images/products/babies-2.jpg',

      './assets/images/products/plant-hangers-1.jpg',

      './assets/images/products/bags-1.jpg'

    ]

  },

  {

    id: 'mdm-16',

    sku: 'MDM-HA-004',

    slug: 'fauteuil-jardin-macrame',

    name: 'Fauteuil de jardin en macramé',

    category: 'home-accessories',

    availability: 'Réalisé sur commande',

    isSampleItem: true,

    featured: true,

    shortDescription: 'Création artisanale présentée comme exemple et réalisée sur commande.',

    description: 'Cette pièce est un exemple de création. Elle est réalisée à la main après votre commande. Les dimensions, les couleurs et les finitions sont à définir avec l’atelier. Les délais sont confirmés lors de la commande.',

    materials: ['Matières à définir avec l’atelier'],

    dimensions: 'Dimensions personnalisables sur demande',

    handmadeDetails: 'Chaque création est nouée à la main après commande. Les délais de fabrication et de livraison sont confirmés avec vous.',

    customizable: true,

    customizationOptions: { colors: ['Ivoire naturel', 'Couleurs à définir'], sizes: ['Dimensions personnalisables'] },

    images: ['./assets/images/products/garden-lounge.png']

  },

  {
    id: 'mdm-17',
    sku: 'MDM-HA-005',
    slug: 'fauteuil-suspendu-coussin-chocolat',
    name: 'Fauteuil suspendu avec coussin chocolat',
    category: 'home-accessories',
    priceMad: 3400,
    availability: 'Réalisé sur commande',
    isSampleItem: true,
    featured: false,
    shortDescription: 'Exemple de fauteuil artisanal à personnaliser, réalisé sur commande.',
    description: 'Cette création exemple est réalisée à la main après votre commande. Les dimensions, les couleurs et les finitions sont à définir avec l’atelier. Le prix affiché est indicatif ; les délais de fabrication et de livraison sont confirmés lors de la commande.',
    materials: ['Matières et finitions à confirmer avec l’atelier'],
    dimensions: 'Dimensions personnalisables sur demande',
    handmadeDetails: 'Chaque création est nouée à la main après commande. Les délais sont confirmés avec vous.',
    customizable: true,
    customizationOptions: { colors: ['Ivoire naturel', 'Brun chocolat', 'Couleurs à définir'], sizes: ['Dimensions personnalisables'] },
    images: ['./assets/images/products/swing-chair-5.png']
  },

  {
    id: 'mdm-18',
    sku: 'MDM-HA-006',
    slug: 'fauteuil-suspendu-noir-ivoire',
    name: 'Fauteuil suspendu noir et ivoire',
    category: 'home-accessories',
    priceMad: 3400,
    availability: 'Réalisé sur commande',
    isSampleItem: true,
    featured: false,
    shortDescription: 'Exemple de fauteuil artisanal à personnaliser, réalisé sur commande.',
    description: 'Cette création exemple est réalisée à la main après votre commande. Les dimensions, les couleurs et les finitions sont à définir avec l’atelier. Le prix affiché est indicatif ; les délais de fabrication et de livraison sont confirmés lors de la commande.',
    materials: ['Matières et finitions à confirmer avec l’atelier'],
    dimensions: 'Dimensions personnalisables sur demande',
    handmadeDetails: 'Chaque création est nouée à la main après commande. Les délais sont confirmés avec vous.',
    customizable: true,
    customizationOptions: { colors: ['Ivoire naturel', 'Noir', 'Couleurs à définir'], sizes: ['Dimensions personnalisables'] },
    images: ['./assets/images/products/swing-chair-2.jpg']
  },

  {
    id: 'mdm-19',
    sku: 'MDM-HA-007',
    slug: 'fauteuil-suspendu-terracotta-ivoire',
    name: 'Fauteuil suspendu terracotta et ivoire',
    category: 'home-accessories',
    priceMad: 3400,
    availability: 'Réalisé sur commande',
    isSampleItem: true,
    featured: false,
    shortDescription: 'Exemple de fauteuil artisanal à personnaliser, réalisé sur commande.',
    description: 'Cette création exemple est réalisée à la main après votre commande. Les dimensions, les couleurs et les finitions sont à définir avec l’atelier. Le prix affiché est indicatif ; les délais de fabrication et de livraison sont confirmés lors de la commande.',
    materials: ['Matières et finitions à confirmer avec l’atelier'],
    dimensions: 'Dimensions personnalisables sur demande',
    handmadeDetails: 'Chaque création est nouée à la main après commande. Les délais sont confirmés avec vous.',
    customizable: true,
    customizationOptions: { colors: ['Ivoire naturel', 'Terracotta', 'Couleurs à définir'], sizes: ['Dimensions personnalisables'] },
    images: ['./assets/images/products/swing-chair-3.jpg']
  },

  {
    id: 'mdm-20',
    sku: 'MDM-HA-008',
    slug: 'fauteuil-suspendu-camel-ivoire',
    name: 'Fauteuil suspendu camel et ivoire',
    category: 'home-accessories',
    priceMad: 3400,
    availability: 'Réalisé sur commande',
    isSampleItem: true,
    featured: false,
    shortDescription: 'Exemple de fauteuil artisanal à personnaliser, réalisé sur commande.',
    description: 'Cette création exemple est réalisée à la main après votre commande. Les dimensions, les couleurs et les finitions sont à définir avec l’atelier. Le prix affiché est indicatif ; les délais de fabrication et de livraison sont confirmés lors de la commande.',
    materials: ['Matières et finitions à confirmer avec l’atelier'],
    dimensions: 'Dimensions personnalisables sur demande',
    handmadeDetails: 'Chaque création est nouée à la main après commande. Les délais sont confirmés avec vous.',
    customizable: true,
    customizationOptions: { colors: ['Ivoire naturel', 'Camel', 'Couleurs à définir'], sizes: ['Dimensions personnalisables'] },
    images: ['./assets/images/products/swing-chair-4.jpg']
  },

  {
    id: 'mdm-21',
    sku: 'MDM-WD-004',
    slug: 'duo-tentures-murales-cercles-ivoire',
    name: 'Duo de tentures murales cerclées ivoire',
    category: 'wall-decor',
    priceMad: 1450,
    availability: 'Réalisé sur commande',
    isSampleItem: true,
    featured: false,
    shortDescription: 'Exemple de décoration murale artisanale, réalisée sur commande.',
    description: 'Ce duo décoratif est présenté comme exemple. Chaque création est nouée à la main après votre commande. Les dimensions, les couleurs et les finitions sont à définir avec l’atelier. Le prix affiché est indicatif ; les délais de fabrication et de livraison sont confirmés lors de la commande.',
    materials: ['Matières et finitions à confirmer avec l’atelier'],
    dimensions: 'Dimensions personnalisables sur demande',
    handmadeDetails: 'Chaque création est réalisée à la main après commande. Les délais sont confirmés avec vous.',
    customizable: true,
    customizationOptions: { colors: ['Ivoire naturel', 'Couleurs à définir'], sizes: ['Dimensions personnalisables'] },
    images: ['./assets/images/products/wall-art-hoop-duo.png']
  }

];



export function getProductBySlug(slug) {

  return PRODUCTS.find((p) => p.slug === slug) || null;

}



export function getFeaturedProducts() {

  return PRODUCTS.filter((p) => p.featured);

}

