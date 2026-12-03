/**
 * Product Categories — Macrame Design Maroc
 * -----------------------------------------
 * Order here controls display order in navigation pills and Home category showcase.
 */

export const CATEGORIES = [
  {
    id: 'wall-decor',
    name: 'Décoration murale en macramé',
    shortLabel: 'Décoration murale',
    description: 'Suspensions murales et compositions textiles nouées à la main.',
    coverImage: './assets/images/products/hanging-wall-1.jpg'
  },
  {
    id: 'home-accessories',
    name: 'Accessoires pour la maison',
    shortLabel: 'Maison',
    description: 'Porte-plantes et assises suspendues pour une touche artisanale.',
    coverImage: './assets/images/products/plant-hangers-1.jpg'
  },
  {
    id: 'handmade-bags',
    name: 'Sacs faits main',
    shortLabel: 'Sacs',
    description: 'Sacs en coton noués et tressés pour accompagner le quotidien.',
    coverImage: './assets/images/products/bags-2.jpg'
  },
  {
    id: 'decorative-pieces',
    name: 'Objets décoratifs',
    shortLabel: 'Décoration',
    description: 'Miroirs, rideaux et grandes pièces suspendues en macramé.',
    coverImage: './assets/images/products/mirrors-2.jpg'
  },
  {
    id: 'personalized-gifts',
    name: 'Cadeaux personnalisés',
    shortLabel: 'Cadeaux',
    description: 'Créations personnalisées et cadeaux faits main sur commande.',
    coverImage: './assets/images/products/babies-1.jpg'
  }
];

export function getCategoryById(id) {
  return CATEGORIES.find((cat) => cat.id === id) || null;
}
