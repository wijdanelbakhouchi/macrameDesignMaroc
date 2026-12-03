/**
 * Shared DOM, URL, and formatting utilities
 */

import { BRAND_CONFIG } from '../config/brand.js';

export function formatPrice(amountMad) {
  if (typeof amountMad !== 'number' || Number.isNaN(amountMad)) {
    return 'Prix sur demande';
  }
  const formatted = new Intl.NumberFormat('en-US', {
    maximumFractionDigits: 0
  }).format(amountMad);
  return `${formatted} ${BRAND_CONFIG.currency}`;
}

export function getQueryParam(name) {
  const params = new URLSearchParams(window.location.search);
  return params.get(name);
}

export function setQueryParam(name, value) {
  const url = new URL(window.location.href);
  if (!value || value === 'all') {
    url.searchParams.delete(name);
  } else {
    url.searchParams.set(name, value);
  }
  window.history.replaceState({}, '', url.toString());
}

export function escapeHtml(str) {
  return String(str ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function availabilityBadgeClass(status) {
  switch (status) {
    case 'Handcrafted on Request':
      return 'badge--handcrafted';
    case 'Réalisé sur commande':
      return 'badge--sur-commande';
    case 'Made to Order':
    default:
      return 'badge--made-to-order';
  }
}
