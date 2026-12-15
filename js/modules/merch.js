/**
 * Merch Module — Your Old Clothes
 * Renders merchandise items from SITE_CONFIG.merch or shows a clean empty state.
 */

import { SITE_CONFIG, SELECTORS } from '../core/config.js';
import { createSectionTitle } from '../core/icons.js';

export function initMerch() {
  const { merch } = SITE_CONFIG;

  const eyebrowEl = document.querySelector(SELECTORS.merchEyebrow);
  const titleEl = document.querySelector(SELECTORS.merchTitle);
  const subtitleEl = document.querySelector(SELECTORS.merchSubtitle);
  const grid = document.querySelector(SELECTORS.merchGrid);

  if (eyebrowEl) eyebrowEl.textContent = merch.eyebrow;
  if (titleEl) {
    titleEl.textContent = '';
    titleEl.appendChild(createSectionTitle(merch.titlePrefix, merch.titleEmphasis, merch.titleSuffix));
  }

  const items = Array.isArray(merch.items) ? merch.items : [];

  if (subtitleEl) {
    subtitleEl.textContent = items.length > 0 ? merch.subtitle : '';
  }

  if (!grid) return;
  grid.innerHTML = '';

  if (items.length === 0) {
    const empty = merch.emptyState || {};
    const box = document.createElement('div');
    box.className = 'empty-state merch__empty';

    if (empty.badge) {
      const badge = document.createElement('span');
      badge.className = 'empty-state__badge';
      badge.textContent = empty.badge;
      box.appendChild(badge);
    }

    const heading = document.createElement('h3');
    heading.className = 'empty-state__title';
    heading.textContent = empty.title || 'Merch is coming soon.';
    box.appendChild(heading);

    if (empty.message) {
      const msg = document.createElement('p');
      msg.className = 'empty-state__message';
      msg.textContent = empty.message;
      box.appendChild(msg);
    }

    if (empty.ctaLabel && empty.ctaHref) {
      const cta = document.createElement('a');
      cta.className = 'btn btn--secondary btn--sm';
      cta.href = empty.ctaHref;
      cta.setAttribute('data-nav-link', '');
      cta.setAttribute('data-ripple', '');
      cta.textContent = empty.ctaLabel;
      box.appendChild(cta);
    }

    grid.appendChild(box);
    return;
  }

  items.forEach((item) => {
    const card = document.createElement('article');
    card.className = 'merch-card hover-lift';

    const imageWrap = document.createElement('div');
    imageWrap.className = 'merch-card__image';

    if (item.image) {
      const img = document.createElement('img');
      img.src = item.image;
      img.alt = item.alt || item.name || 'Merchandise item';
      img.loading = 'lazy';
      imageWrap.appendChild(img);
    }

    if (item.badge) {
      const badge = document.createElement('span');
      badge.className = `merch-card__badge${item.badgeVariant === 'soon' ? ' merch-card__badge--soon' : ''}`;
      badge.textContent = item.badge;
      imageWrap.appendChild(badge);
    }

    const body = document.createElement('div');
    body.className = 'merch-card__body';

    if (item.category) {
      const cat = document.createElement('span');
      cat.className = 'merch-card__category';
      cat.textContent = item.category;
      body.appendChild(cat);
    }

    const nameEl = document.createElement('h3');
    nameEl.className = 'merch-card__name';
    nameEl.textContent = item.name;
    body.appendChild(nameEl);

    if (item.price) {
      const priceEl = document.createElement('p');
      priceEl.className = 'merch-card__price';
      if (item.oldPrice) {
        const strike = document.createElement('span');
        strike.className = 'merch-card__price-strike';
        strike.textContent = item.oldPrice;
        priceEl.appendChild(strike);
      }
      priceEl.appendChild(document.createTextNode(item.price));
      body.appendChild(priceEl);
    }

    const cta = document.createElement('a');
    cta.className = 'merch-card__cta';
    cta.href = item.url || '#contact';
    if (item.url && item.url.startsWith('http')) {
      cta.target = '_blank';
      cta.rel = 'noopener noreferrer';
    }

    const ctaText = document.createElement('span');
    ctaText.className = 'merch-card__cta-text';
    ctaText.textContent = item.ctaLabel || 'Buy Now';

    const ctaIcon = document.createElement('span');
    ctaIcon.className = 'merch-card__cta-icon';
    ctaIcon.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>`;

    cta.append(ctaText, ctaIcon);
    card.append(imageWrap, body, cta);
    grid.appendChild(card);
  });
}
