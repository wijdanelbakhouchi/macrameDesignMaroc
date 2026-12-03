/**
 * Shared Navigation Header, Mobile Menu Drawer, Social Icons, and Editorial Footer
 */

import { BRAND_CONFIG } from '../config/brand.js';
import { buildWhatsAppMessageUrl } from '../lib/order.js';

const NAV_ITEMS = [
  { href: './index.html', label: 'Accueil', key: 'home' },
  { href: './shop.html', label: 'Nos créations', key: 'shop' },
  { href: './our-story.html', label: 'À propos', key: 'story' },
  { href: './custom-orders.html', label: 'Sur mesure', key: 'custom' },
  { href: './contact.html', label: 'Contact', key: 'contact' }
];

function getRopeArchMarkSvg() {
  return `
    <svg class="brand-lockup__mark" viewBox="0 0 64 74" fill="none" aria-hidden="true">
      <path d="M11 66V30C11 18.4 20.4 9 32 9C43.6 9 53 18.4 53 30V66" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
      <circle cx="32" cy="7" r="2.2" fill="currentColor"/>
      <path d="M18 23H46" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M22 23L32 14L42 23" stroke="currentColor" stroke-width="1.3"/>
      <path d="M23 24L32 37L41 24" stroke="currentColor" stroke-width="1.4"/>
      <path d="M25 29L32 42L39 29" stroke="currentColor" stroke-width="1.3"/>
      <path d="M22 24V44M26 33V48M32 42V55M38 33V48M42 24V44" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/>
      <path d="M32 58L29.5 67H34.5L32 58Z" fill="currentColor" opacity="0.85"/>
    </svg>
  `;
}

export function getInstagramIconSvg(size = 18) {
  return `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5"/>
      <circle cx="12" cy="12" r="4.2"/>
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
    </svg>
  `;
}

export function getTikTokIconSvg(size = 18) {
  return `
    <svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M14.5 3v11.2a3.8 3.8 0 1 1-3.2-3.75"/>
      <path d="M14.5 5.8c1.1 2 2.8 3.2 5 3.4"/>
    </svg>
  `;
}

export function renderSiteLayout(activePageKey) {
  const headerEl = document.getElementById('site-header');
  const footerEl = document.getElementById('site-footer');
  const whatsappUrl = buildWhatsAppMessageUrl(
    `Bonjour ${BRAND_CONFIG.brandName}, je souhaite me renseigner sur une création réalisée sur commande.`
  );
  const { contact } = BRAND_CONFIG;

  if (headerEl) {
    const navLinksHtml = NAV_ITEMS.map(
      (item) =>
        `<a class="site-nav__link" href="${item.href}" ${
          item.key === activePageKey ? 'aria-current="page"' : ''
        }>${item.label}</a>`
    ).join('');

    const mobileLinksHtml = NAV_ITEMS.map(
      (item) =>
        `<a class="mobile-drawer__link" href="${item.href}" ${
          item.key === activePageKey ? 'aria-current="page"' : ''
        }>${item.label}</a>`
    ).join('');

    headerEl.innerHTML = `
      <div class="container site-header__inner">
        <a class="brand-lockup" href="./index.html" aria-label="${BRAND_CONFIG.brandName} — Accueil">
          <img class="brand-lockup__logo" src="./assets/images/brand/logo.png" alt="Macrame Design Maroc" />
        </a>

        <nav class="site-nav" aria-label="Navigation principale">
          ${navLinksHtml}
        </nav>

        <div class="header-actions">
          <div class="header-socials" aria-label="Réseaux sociaux">
            <a
              class="icon-btn"
              href="${contact.instagramUrl}"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Suivre Macrame Design Maroc sur Instagram (${contact.instagramHandle})"
              title="Instagram ${contact.instagramHandle}"
            >
              ${getInstagramIconSvg(17)}
            </a>
            <a
              class="icon-btn"
              href="${contact.tiktokUrl}"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Découvrir Macrame Design Maroc sur TikTok (${contact.tiktokHandle})"
              title="TikTok ${contact.tiktokHandle}"
            >
              ${getTikTokIconSvg(17)}
            </a>
          </div>
          <a class="btn btn--secondary btn--sm" href="${whatsappUrl}" target="_blank" rel="noopener noreferrer">
            Atelier WhatsApp
          </a>
          <button
            type="button"
            class="menu-toggle"
            id="mobile-menu-open"
            aria-label="Ouvrir le menu"
            aria-expanded="false"
            aria-controls="mobile-drawer"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" stroke-linecap="round"/>
            </svg>
          </button>
        </div>
      </div>
    `;

    const existingDrawer = document.getElementById('mobile-drawer');
    if (existingDrawer) existingDrawer.remove();

    document.body.insertAdjacentHTML(
      'beforeend',
      `
      <div class="mobile-drawer" id="mobile-drawer" role="dialog" aria-modal="true" aria-label="Navigation mobile" aria-hidden="true">
        <div class="mobile-drawer__top">
          <span class="brand-lockup">
            <img class="brand-lockup__logo" src="./assets/images/brand/logo.png" alt="Macrame Design Maroc" />
          </span>
          <button type="button" class="menu-toggle" id="mobile-menu-close" aria-label="Fermer le menu">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" stroke-linecap="round"/>
            </svg>
          </button>
        </div>

        <nav class="mobile-drawer__links" aria-label="Navigation mobile">
          ${mobileLinksHtml}
        </nav>

        <div class="mobile-drawer__foot">
          <a class="btn btn--primary btn--full" href="${whatsappUrl}" target="_blank" rel="noopener noreferrer">
            Commander sur WhatsApp (${contact.whatsappDisplay})
          </a>
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:0.65rem;">
            <a class="btn btn--secondary btn--sm btn--full" href="${contact.instagramUrl}" target="_blank" rel="noopener noreferrer">
              ${getInstagramIconSvg(15)} Instagram
            </a>
            <a class="btn btn--secondary btn--sm btn--full" href="${contact.tiktokUrl}" target="_blank" rel="noopener noreferrer">
              ${getTikTokIconSvg(15)} TikTok
            </a>
          </div>
        </div>
      </div>
      `
    );

    bindMobileMenu();
  }

  if (footerEl) {
    const year = new Date().getFullYear();
    footerEl.innerHTML = `
      <div class="container">
        <div class="footer-grid">
          <div>
            <img class="footer-logo" src="./assets/images/brand/logo.png" alt="Macrame Design Maroc" />
            <p class="footer-brand__desc">
              ${BRAND_CONFIG.supportingCopy}
            </p>
            <p class="footer-statement">${BRAND_CONFIG.footerStatement}</p>
            <div class="footer-socials" aria-label="Comptes officiels sur les réseaux sociaux">
              <a
                class="footer-social-pill"
                href="${contact.instagramUrl}"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Suivez-nous sur Instagram"
              >
                ${getInstagramIconSvg(16)}
                <span>Instagram</span>
              </a>
              <a
                class="footer-social-pill"
                href="${contact.tiktokUrl}"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Retrouvez-nous sur TikTok"
              >
                ${getTikTokIconSvg(16)}
                <span>TikTok</span>
              </a>
            </div>
          </div>

          <div class="footer-col">
            <h3>Découvrir</h3>
            <ul class="footer-links">
              <li><a href="./index.html">Accueil</a></li>
              <li><a href="./shop.html">Nos créations</a></li>
              <li><a href="./our-story.html">À propos</a></li>
              <li><a href="./custom-orders.html">Sur mesure</a></li>
              <li><a href="./contact.html">Contact</a></li>
            </ul>
          </div>

          <div class="footer-col">
            <h3>Collections</h3>
            <ul class="footer-links">
              <li><a href="./shop.html?category=wall-decor">Décoration murale en macramé</a></li>
              <li><a href="./shop.html?category=home-accessories">Accessoires pour la maison</a></li>
              <li><a href="./shop.html?category=handmade-bags">Sacs faits main</a></li>
              <li><a href="./shop.html?category=decorative-pieces">Objets décoratifs</a></li>
              <li><a href="./shop.html?category=personalized-gifts">Cadeaux personnalisés</a></li>
            </ul>
          </div>

          <div class="footer-col">
            <h3>Atelier &amp; contact</h3>
            <ul class="footer-links">
              <li><span>${BRAND_CONFIG.brandName}</span></li>
              <li><span>${BRAND_CONFIG.location}</span></li>
              <li><a href="${contact.whatsappUrl}" target="_blank" rel="noopener noreferrer">WhatsApp : ${contact.whatsappDisplay}</a></li>
              <li><a href="mailto:${contact.email}">${contact.email}</a></li>
            </ul>
          </div>
        </div>

        <div class="footer-bottom">
          <span>© ${year} ${BRAND_CONFIG.brandName} · ${BRAND_CONFIG.location}</span>
          <span>Réalisé sur commande — délais de fabrication et de livraison confirmés à la commande.</span>
        </div>
      </div>
    `;
  }

  initRevealObserver();
}

function bindMobileMenu() {
  const openBtn = document.getElementById('mobile-menu-open');
  const closeBtn = document.getElementById('mobile-menu-close');
  const drawer = document.getElementById('mobile-drawer');
  if (!openBtn || !closeBtn || !drawer) return;

  const toggle = (isOpen) => {
    drawer.classList.toggle('is-open', isOpen);
    drawer.setAttribute('aria-hidden', String(!isOpen));
    openBtn.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
    if (isOpen) {
      closeBtn.focus();
    } else {
      openBtn.focus();
    }
  };

  openBtn.addEventListener('click', () => toggle(true));
  closeBtn.addEventListener('click', () => toggle(false));
  drawer.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') toggle(false);
  });
}

export function initRevealObserver() {
  const targets = document.querySelectorAll('[data-reveal]:not(.is-revealed)');
  if (!targets.length) return;

  if (!('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-revealed'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
  );

  targets.forEach((el) => observer.observe(el));
}
