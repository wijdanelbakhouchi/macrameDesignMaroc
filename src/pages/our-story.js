/**
 * Our Story Page Controller
 */

import { initRevealObserver, renderSiteLayout } from '../components/layout.js';
import { BRAND_CONFIG } from '../config/brand.js';
import { escapeHtml } from '../lib/dom.js';

function populateStoryPlaceholders() {
    const quoteEl = document.getElementById('founder-quote');
  const badgeEl = document.getElementById('founder-placeholder-badge');
  const nameEl = document.getElementById('founder-name');
  const roleEl = document.getElementById('founder-role');
  const bioEl = document.getElementById('founder-bio');

  if (quoteEl) quoteEl.textContent = 'Chaque pièce raconte une histoire.';
  if (badgeEl) badgeEl.textContent = 'La créatrice';
  if (nameEl) nameEl.textContent = 'Loubna';
  if (roleEl) roleEl.textContent = 'Créatrice de Macrame Design Maroc · Sidi Maarouf, Casablanca';
  if (bioEl) {
    const paragraphs = [
      'Je suis Loubna, passionnée par l’univers de la décoration artisanale et la beauté des créations faites à la main. Pour moi, le macramé est bien plus qu’un simple assemblage de fils et de nœuds. C’est un art qui demande de la patience, de la créativité et beaucoup d’attention aux détails.',
      'À travers Macrame Design Maroc, je souhaite partager ma passion et donner vie à des créations qui apportent une touche de douceur, de caractère et d’authenticité à chaque intérieur.',
      'Chaque commande est une nouvelle occasion de créer quelque chose de spécial, pensé avec soin et réalisé à la main. Merci de faire partie de cette belle aventure.'
    ];
    bioEl.innerHTML = paragraphs.map((para) => `<p>${escapeHtml(para)}</p>`).join('');
  }
}

renderSiteLayout('story');
populateStoryPlaceholders();
initRevealObserver();
