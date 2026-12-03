/**
 * Reusable Editorial Product Card Component
 * Made-to-Order (Sur Commande) edition
 */

import { getCategoryById } from '../data/categories.js';
import { availabilityBadgeClass, escapeHtml, formatPrice } from '../lib/dom.js';
import { buildProductWhatsAppUrl } from '../lib/order.js';

export function renderProductCard(product, { lazy = true } = {}) {
  const category = getCategoryById(product.category);
  const categoryName = category ? category.shortLabel : product.category;
  const detailUrl = `./product.html?slug=${encodeURIComponent(product.slug)}`;
  const whatsappUrl = buildProductWhatsAppUrl(product);
  const badgeClass = availabilityBadgeClass(product.availability);
  const loadingAttr = lazy ? 'loading="lazy"' : 'loading="eager"';

  return `
    <article class="product-card" data-reveal>
      <a class="product-card__media" href="${detailUrl}" aria-label="Voir ${escapeHtml(product.name)}">
        <img
          src="${escapeHtml(product.images[0])}"
          alt="${escapeHtml(product.name)} — création artisanale de Macrame Design Maroc"
          width="900"
          height="1200"
          ${loadingAttr}
          decoding="async"
        />
        <span class="badge ${badgeClass} product-card__badge">${escapeHtml(product.availability)}</span>
      </a>

      <div class="product-card__body">
        <div class="product-card__meta">
          <span>${escapeHtml(categoryName)}</span>
          <span class="product-card__price">${escapeHtml(formatPrice(product.priceMad))}</span>
        </div>

        ${product.isSampleItem ? '<span class="badge badge--sample">Exemple · Prix indicatif</span>' : ''}

        <h3 class="product-card__title">
          <a href="${detailUrl}">${escapeHtml(product.name)}</a>
        </h3>

        <p class="product-card__desc">${escapeHtml(product.shortDescription)}</p>

        <div class="product-card__footnote">
          ${product.isSampleItem ? 'Exemple de maquette · ' : ''}Réalisé sur commande · Délais confirmés sur WhatsApp
        </div>

        <div class="product-card__actions">
          <a
            class="btn btn--primary btn--sm"
            href="${whatsappUrl}"
            target="_blank"
            rel="noopener noreferrer"
          >
            Commander cette création
          </a>
          <a class="btn btn--secondary btn--sm" href="${detailUrl}">
            Détails
          </a>
        </div>
      </div>
    </article>
  `;
}
