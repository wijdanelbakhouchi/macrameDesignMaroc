/**

 * Product Detail Page Controller

 * Emphasizes Made-to-Order (Sur Commande) craftsmanship & WhatsApp consultation.

 */



import { initRevealObserver, renderSiteLayout } from '../components/layout.js';

import { renderProductCard } from '../components/product-card.js';

import { BRAND_CONFIG } from '../config/brand.js';

import { getCategoryById } from '../data/categories.js';

import { getProductBySlug, PRODUCTS } from '../data/products.js';

import {

  availabilityBadgeClass,

  escapeHtml,

  formatPrice,

  getQueryParam

} from '../lib/dom.js';

import { buildProductWhatsAppUrl } from '../lib/order.js';



function renderNotFound(container) {

  container.innerHTML = `

    <div style="padding: 4rem 1.5rem; text-align: center; background: var(--color-ivory-elevated); border: var(--border-hairline); border-radius: var(--radius-md);">

      <span class="eyebrow">Catalogue de l’atelier</span>

      <h1 class="display-title" style="font-size: var(--text-2xl); margin-top: 0.65rem;">Création introuvable</h1>

      <p style="color: var(--color-mocha); margin-top: 0.75rem;">

        Cette création a peut-être été déplacée ou mise à jour. Découvrez les créations réalisées sur commande.

      </p>

      <a class="btn btn--primary" href="./shop.html" style="margin-top: 1.5rem;">Retour aux créations</a>

    </div>

  `;

}



function renderProductDetail() {

  const container = document.getElementById('product-detail-container');

  const breadcrumbs = document.getElementById('product-breadcrumbs');

  if (!container) return;



  const slug = getQueryParam('slug');

  const product = getProductBySlug(slug) || (!slug ? PRODUCTS[0] : null);



  if (!product) {

    renderNotFound(container);

    return;

  }



  document.title = `${product.name} — ${BRAND_CONFIG.brandName}`;

  const category = getCategoryById(product.category);



  if (breadcrumbs && category) {

    breadcrumbs.innerHTML = `

      <a href="./index.html">Accueil</a>

      <span aria-hidden="true">/</span>

      <a href="./shop.html">Nos créations</a>

      <span aria-hidden="true">/</span>

      <a href="./shop.html?category=${encodeURIComponent(category.id)}">${escapeHtml(category.name)}</a>

      <span aria-hidden="true">/</span>

      <span aria-current="page">${escapeHtml(product.name)}</span>

    `;

  }



  let selectedColor = product.customizationOptions?.colors?.[0] || null;

  let selectedSize = product.customizationOptions?.sizes?.[0] || null;



  const thumbsHtml = product.images

    .map(

      (imgSrc, idx) => `

        <button

          type="button"

          class="gallery-thumb"

          data-src="${escapeHtml(imgSrc)}"

          aria-label="Voir l’image ${idx + 1} de ${escapeHtml(product.name)}"

          aria-current="${idx === 0 ? 'true' : 'false'}"

        >

          <img src="${escapeHtml(imgSrc)}" alt="" width="300" height="400" />

        </button>

      `

    )

    .join('');



  const colorChipsHtml = product.customizationOptions?.colors?.length

    ? `

      <div class="option-group">

        <span class="option-group__label">Couleurs souhaitées</span>

        <div class="option-chips" role="radiogroup" aria-label="Couleurs souhaitées" data-option-type="color">

          ${product.customizationOptions.colors

            .map(

              (c, idx) => `

                <button

                  type="button"

                  class="option-chip"

                  role="radio"

                  aria-checked="${idx === 0 ? 'true' : 'false'}"

                  data-value="${escapeHtml(c)}"

                >

                  ${escapeHtml(c)}

                </button>

              `

            )

            .join('')}

        </div>

      </div>

    `

    : '';



  const sizeChipsHtml = product.customizationOptions?.sizes?.length

    ? `

      <div class="option-group">

        <span class="option-group__label">Dimensions souhaitées</span>

        <div class="option-chips" role="radiogroup" aria-label="Dimensions souhaitées" data-option-type="size">

          ${product.customizationOptions.sizes

            .map(

              (s, idx) => `

                <button

                  type="button"

                  class="option-chip"

                  role="radio"

                  aria-checked="${idx === 0 ? 'true' : 'false'}"

                  data-value="${escapeHtml(s)}"

                >

                  ${escapeHtml(s)}

                </button>

              `

            )

            .join('')}

        </div>

      </div>

    `

    : '';



  const badgeClass = availabilityBadgeClass(product.availability);

  const initialWaUrl = buildProductWhatsAppUrl(product, {

    color: selectedColor,

    size: selectedSize

  });



  container.innerHTML = `

    <div class="product-detail">

      <div>

        <div class="gallery-main">

          <img

            id="gallery-main-img"

            src="${escapeHtml(product.images[0])}"

            alt="${escapeHtml(product.name)} — création artisanale en macramé"

            width="900"

            height="1200"

          />

        </div>

        ${product.images.length > 1 ? `<div class="gallery-thumbs">${thumbsHtml}</div>` : ''}

      </div>



      <div>

        <div class="product-info__top">

          <span class="badge ${badgeClass}">${escapeHtml(product.availability)}</span>

          ${product.isSampleItem ? '<span class="badge badge--sample">Création exemple</span>' : ''}

          <span style="font-size: var(--text-xs); letter-spacing: 0.12em; text-transform: uppercase; color: var(--color-mocha);">

            SKU ${escapeHtml(product.sku)}

          </span>

        </div>



        <h1 class="product-info__title">${escapeHtml(product.name)}</h1>

        <div class="product-info__price">${escapeHtml(formatPrice(product.priceMad))}</div>

        <p class="product-info__desc">${escapeHtml(product.description)}</p>



        ${colorChipsHtml}

        ${sizeChipsHtml}



        ${

          product.customizable

            ? `

              <div class="field" style="margin-top: 1.35rem;">

                <label for="detail-custom-note" style="font-size: var(--text-xs); text-transform: uppercase; letter-spacing: 0.12em;">

                  Précisions pour la personnalisation

                </label>

                <input

                  type="text"

                  id="detail-custom-note"

                  placeholder="Ex. largeur du mur, couleur souhaitée ou petit mot pour un cadeau"

                />

              </div>

            `

            : ''

        }



        <div class="order-box">

          <a

            id="order-whatsapp-btn"

            class="btn btn--primary btn--full"

            href="${initialWaUrl}"

            target="_blank"

            rel="noopener noreferrer"

          >

            Commander cette création — ${escapeHtml(formatPrice(product.priceMad))}

          </a>

          <a class="btn btn--secondary btn--full" href="./custom-orders.html">

            Imaginer une création sur mesure

          </a>

          <p class="order-box__note">

            <strong>Réalisé sur commande :</strong> ${escapeHtml(BRAND_CONFIG.ordering.madeToOrderSummary)} ${escapeHtml(BRAND_CONFIG.ordering.timelineNotice)}

          </p>

        </div>



        <div class="spec-list">

          <div class="spec-item">

            <h2>Matières</h2>

            <ul>

              ${product.materials.map((m) => `<li>• ${escapeHtml(m)}</li>`).join('')}

            </ul>

          </div>

          <div class="spec-item">

            <h2>Dimensions</h2>

            <p>${escapeHtml(product.dimensions)}</p>

          </div>

          <div class="spec-item">

            <h2>Détails de fabrication</h2>

            <p>${escapeHtml(product.handmadeDetails)}</p>

          </div>

          <div class="spec-item">

            <h2>Fabrication et atelier</h2>

            <p>${escapeHtml(BRAND_CONFIG.ordering.defaultShippingNote)}</p>

          </div>

        </div>

      </div>

    </div>

  `;



  // Gallery thumbnail switching

  const mainImg = document.getElementById('gallery-main-img');

  container.querySelectorAll('.gallery-thumb').forEach((thumb) => {

    thumb.addEventListener('click', () => {

      if (mainImg) mainImg.src = thumb.dataset.src;

      container.querySelectorAll('.gallery-thumb').forEach((el) => el.setAttribute('aria-current', 'false'));

      thumb.setAttribute('aria-current', 'true');

    });

  });



  // Live WhatsApp URL updater when customization chips or note change

  const waBtn = document.getElementById('order-whatsapp-btn');

  const noteInput = document.getElementById('detail-custom-note');



  const syncWhatsAppLink = () => {

    if (!waBtn) return;

    waBtn.href = buildProductWhatsAppUrl(product, {

      color: selectedColor,

      size: selectedSize,

      notes: noteInput ? noteInput.value.trim() : ''

    });

  };



  container.querySelectorAll('.option-chips').forEach((group) => {

    group.addEventListener('click', (event) => {

      const chip = event.target.closest('.option-chip');

      if (!chip) return;

      const type = group.dataset.optionType;

      group.querySelectorAll('.option-chip').forEach((el) => el.setAttribute('aria-checked', 'false'));

      chip.setAttribute('aria-checked', 'true');

      if (type === 'color') selectedColor = chip.dataset.value;

      if (type === 'size') selectedSize = chip.dataset.value;

      syncWhatsAppLink();

    });

  });



  if (noteInput) {

    noteInput.addEventListener('input', syncWhatsAppLink);

  }



  renderRelatedProducts(product);

}



function renderRelatedProducts(currentProduct) {

  const grid = document.getElementById('related-products-grid');

  if (!grid) return;



  const related = PRODUCTS.filter((p) => p.id !== currentProduct.id)

    .sort((a, b) => Number(b.category === currentProduct.category) - Number(a.category === currentProduct.category))

    .slice(0, 3);



  grid.innerHTML = related.map((p) => renderProductCard(p, { lazy: true })).join('');

}



renderSiteLayout('shop');

renderProductDetail();

initRevealObserver();

