/**
 * Order & WhatsApp Channel Adapter — Macrame Design Maroc
 * -------------------------------------------------------
 * All creations are handmade sur commande (Made to Order).
 * Every order button opens WhatsApp with the product name,
 * displayed price, and a prompt to discuss customization & production time.
 */

import { BRAND_CONFIG } from '../config/brand.js';
import { formatPrice } from './dom.js';

/**
 * Create a normalized order draft object (future-ready schema).
 */
export function createOrderDraft(product, options = {}) {
  return {
    channel: BRAND_CONFIG.ordering.mode,
    productionModel: 'made-to-order',
    currency: BRAND_CONFIG.currency,
    items: [
      {
        productId: product.id,
        sku: product.sku,
        name: product.name,
        unitPriceMad: product.priceMad,
        quantity: options.quantity || 1,
        selectedColor: options.color || null,
        selectedSize: options.size || null,
        customNotes: options.notes || null
      }
    ],
    createdAt: new Date().toISOString()
  };
}

/**
 * Build a prefilled WhatsApp link for ordering a handmade creation.
 */
export function buildProductWhatsAppUrl(product, options = {}) {
  const draft = createOrderDraft(product, options);
  const item = draft.items[0];
  const lines = [
    `Bonjour, je souhaite commander ${item.name}. Pourriez-vous me renseigner sur la personnalisation et le délai de fabrication ?`,
    '',
    `• Création : ${item.name} (${item.sku})`,
    `• Prix affiché: ${formatPrice(item.unitPriceMad)}`,
    `• Réalisation: ${product.availability}`
  ];

  if (item.selectedColor) {
    lines.push(`• Couleurs souhaitées : ${item.selectedColor}`);
  }
  if (item.selectedSize) {
    lines.push(`• Dimensions souhaitées : ${item.selectedSize}`);
  }
  if (item.customNotes) {
    lines.push(`• Précisions : ${item.customNotes}`);
  }

  return buildWhatsAppMessageUrl(lines.join('\n'));
}

/**
 * Build a WhatsApp URL from any custom message (general contact or custom order summary).
 */
export function buildWhatsAppMessageUrl(messageText) {
  const digits = String(BRAND_CONFIG.contact.whatsappNumber).replace(/\D/g, '');
  const encoded = encodeURIComponent(messageText);
  return `https://wa.me/${digits}?text=${encoded}`;
}
