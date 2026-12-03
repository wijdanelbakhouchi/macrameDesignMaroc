/**

 * Shop / Collections Page Controller

 * All pieces are made to order (sur commande) — no ready-made stock filters.

 */



import { initRevealObserver, renderSiteLayout } from '../components/layout.js';

import { renderProductCard } from '../components/product-card.js';

import { CATEGORIES } from '../data/categories.js';

import { PRODUCTS } from '../data/products.js';

import { escapeHtml, getQueryParam, setQueryParam } from '../lib/dom.js';



let activeCategory = getQueryParam('category') || 'all';

if (activeCategory !== 'all' && !CATEGORIES.some((c) => c.id === activeCategory)) {

  activeCategory = 'all';

}

let activeSort = 'featured';



function renderCategoryFilters() {

  const container = document.getElementById('category-filters');

  if (!container) return;



  const pills = [

    { id: 'all', label: 'Toutes les créations' },

    ...CATEGORIES.map((c) => ({ id: c.id, label: c.name }))

  ];



  container.innerHTML = pills

    .map(

      (pill) => `

        <button

          type="button"

          class="filter-pill"

          data-category="${escapeHtml(pill.id)}"

          aria-pressed="${pill.id === activeCategory ? 'true' : 'false'}"

        >

          ${escapeHtml(pill.label)}

        </button>

      `

    )

    .join('');



  container.addEventListener('click', (event) => {

    const btn = event.target.closest('.filter-pill');

    if (!btn) return;

    activeCategory = btn.dataset.category || 'all';

    setQueryParam('category', activeCategory);

    container.querySelectorAll('.filter-pill').forEach((el) => {

      el.setAttribute('aria-pressed', String(el.dataset.category === activeCategory));

    });

    renderCatalog();

  });

}



function renderCatalog() {

  const grid = document.getElementById('shop-products-grid');

  const countEl = document.getElementById('shop-result-count');

  if (!grid) return;



  const filtered = PRODUCTS.filter(

    (product) => activeCategory === 'all' || product.category === activeCategory

  );



  const sorted = [...filtered].sort((a, b) => {

    if (activeSort === 'price-asc') return a.priceMad - b.priceMad;

    if (activeSort === 'price-desc') return b.priceMad - a.priceMad;

    return Number(b.featured) - Number(a.featured);

  });



  if (countEl) {

    countEl.textContent = `${sorted.length} ${sorted.length === 1 ? 'création' : 'créations'} · Réalisé sur commande`;

  }



  if (!sorted.length) {

    grid.innerHTML = `

      <div style="grid-column: 1 / -1; padding: 3rem 1.5rem; text-align: center; background: var(--color-ivory-elevated); border: var(--border-hairline); border-radius: var(--radius-md);">

          <h2 class="display-title" style="font-size: 1.75rem;">Aucune création dans cette catégorie</h2>

        <p style="color: var(--color-mocha); margin-top: 0.65rem;">

          Parcourez toutes les créations ou imaginez une pièce personnalisée pour votre intérieur.

        </p>

        <div style="margin-top: 1.35rem; display: flex; justify-content: center; gap: 0.85rem; flex-wrap: wrap;">

          <button type="button" class="btn btn--secondary btn--sm" id="reset-shop-filters">Voir toutes les créations</button>

          <a class="btn btn--primary btn--sm" href="./custom-orders.html">Imaginer ma création</a>

        </div>

      </div>

    `;

    const resetBtn = document.getElementById('reset-shop-filters');

    if (resetBtn) {

      resetBtn.addEventListener('click', () => {

        activeCategory = 'all';

        activeSort = 'featured';

        setQueryParam('category', 'all');

        const sortSelect = document.getElementById('sort-filter');

        if (sortSelect) sortSelect.value = 'featured';

        renderCategoryFilters();

        renderCatalog();

      });

    }

    return;

  }



  grid.innerHTML = sorted.map((p, idx) => renderProductCard(p, { lazy: idx > 2 })).join('');

  initRevealObserver();

}



function bindSortSelect() {

  const select = document.getElementById('sort-filter');

  if (!select) return;

  select.addEventListener('change', () => {

    activeSort = select.value;

    renderCatalog();

  });

}



renderSiteLayout('shop');

renderCategoryFilters();

bindSortSelect();

renderCatalog();

