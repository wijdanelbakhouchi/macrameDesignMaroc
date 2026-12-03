/**
 * Home Page Controller
 */

import {
  getInstagramIconSvg,
  getTikTokIconSvg,
  initRevealObserver,
  renderSiteLayout
} from '../components/layout.js';
import { renderProductCard } from '../components/product-card.js';
import { BRAND_CONFIG } from '../config/brand.js';
import { CATEGORIES } from '../data/categories.js';
import { getFeaturedProducts } from '../data/products.js';
import { TESTIMONIALS } from '../data/testimonials.js';
import { escapeHtml } from '../lib/dom.js';
import { buildWhatsAppMessageUrl } from '../lib/order.js';

const STUDIO_GALLERY = [
  { src: './assets/images/products/hanging-wall-1.jpg', alt: 'Détail d’une suspension murale ivoire et sauge' },
  { src: './assets/images/products/mirrors-2.jpg', alt: 'Miroir en macramé et terracotta' },
  { src: './assets/images/products/bags-2.jpg', alt: 'Sac bandoulière terracotta à chevrons' },
  { src: './assets/images/products/plant-hangers-2.jpg', alt: 'Suspension bicolore pour plante' },
  { src: './assets/images/products/swings-3.jpg', alt: 'Fauteuil suspendu en macramé sur une terrasse' },
  { src: './assets/images/products/babies-1.jpg', alt: 'Balançoire bébé en coton ivoire' }
];

function renderFeatured() {
  const container = document.getElementById('featured-products-grid');
  if (!container) return;
  const featured = getFeaturedProducts().slice(0, 6);
  container.innerHTML = featured.map((p, idx) => renderProductCard(p, { lazy: idx > 2 })).join('');
}

function renderCategories() {
  const container = document.getElementById('home-categories-grid');
  if (!container) return;
  container.innerHTML = CATEGORIES.map(
    (cat) => `
      <a class="category-card" href="./shop.html?category=${encodeURIComponent(cat.id)}" data-reveal>
        <div class="category-card__img">
          <img
            src="${escapeHtml(cat.coverImage)}"
            alt="${escapeHtml(cat.name)} — Macrame Design Maroc"
            width="900"
            height="1200"
            loading="lazy"
            decoding="async"
          />
        </div>
        <h3 class="category-card__name">${escapeHtml(cat.name)}</h3>
        <p class="category-card__desc">${escapeHtml(cat.description)}</p>
      </a>
    `
  ).join('');
}

function renderTestimonials() {
  const container = document.getElementById('testimonials-grid');
  if (!container) return;
  container.innerHTML = TESTIMONIALS.map(
    (item) => `
      <article class="testimonial-card" data-reveal>
        <blockquote class="testimonial-card__quote">${escapeHtml(item.quote)}</blockquote>
        <footer class="testimonial-card__foot">
          <strong>${escapeHtml(item.author)}</strong>
          <span>${escapeHtml(item.city)} · ${escapeHtml(item.piece)}</span>
        </footer>
      </article>
    `
  ).join('');
}

function renderSocialJourney() {
  const buttonsWrap = document.getElementById('home-social-buttons');
  const grid = document.getElementById('instagram-gallery-grid');
  const customWaLink = document.getElementById('home-custom-wa-link');
  const { contact } = BRAND_CONFIG;

  if (customWaLink) {
    customWaLink.href = buildWhatsAppMessageUrl(
      `Bonjour, je souhaite discuter d’une création en macramé sur mesure. Pourriez-vous me renseigner sur les dimensions, les couleurs et les délais de réalisation ?`
    );
  }

  if (buttonsWrap) {
    buttonsWrap.innerHTML = `
      <a class="btn btn--primary btn--sm" href="${contact.instagramUrl}" target="_blank" rel="noopener noreferrer">
        ${getInstagramIconSvg(16)}
        Suivez-nous sur Instagram
      </a>
      <a class="btn btn--secondary btn--sm" href="${contact.tiktokUrl}" target="_blank" rel="noopener noreferrer">
        ${getTikTokIconSvg(16)}
        Retrouvez-nous sur TikTok
      </a>
    `;
  }

  if (!grid) return;

  grid.innerHTML = STUDIO_GALLERY.map(
    (item, idx) => `
      <a
        class="insta-tile"
        href="${idx % 2 === 0 ? contact.instagramUrl : contact.tiktokUrl}"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="${idx % 2 === 0 ? 'Suivez-nous sur Instagram' : 'Retrouvez-nous sur TikTok'}: ${escapeHtml(item.alt)}"
        data-reveal
      >
        <img src="${item.src}" alt="${escapeHtml(item.alt)}" width="900" height="1200" loading="lazy" decoding="async" />
      </a>
    `
  ).join('');
}

renderSiteLayout('home');
renderFeatured();
renderCategories();
renderTestimonials();
renderSocialJourney();
initRevealObserver();
