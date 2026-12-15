/**
 * Gallery + Lightbox Module — Your Old Clothes
 * Renders the masonry grid from SITE_CONFIG.gallery, handles empty states,
 * and powers an accessible lightbox with keyboard navigation and focus trapping.
 */

import { SITE_CONFIG, SELECTORS } from '../core/config.js';
import { createSectionTitle } from '../core/icons.js';

let currentIndex = 0;
let lastFocused = null;
let lightboxInitialized = false;

export function initGallery() {
  const { gallery } = SITE_CONFIG;
  const items = Array.isArray(gallery.items) ? gallery.items : [];

  const eyebrowEl = document.querySelector(SELECTORS.galleryEyebrow);
  const titleEl = document.querySelector(SELECTORS.galleryTitle);
  const hintEl = document.querySelector(SELECTORS.galleryHint);
  const grid = document.querySelector(SELECTORS.galleryGrid);

  if (eyebrowEl) eyebrowEl.textContent = gallery.eyebrow;
  if (titleEl) {
    titleEl.textContent = '';
    titleEl.appendChild(
      createSectionTitle(gallery.titlePrefix, gallery.titleEmphasis, gallery.titleSuffix)
    );
  }
  if (hintEl) {
    hintEl.textContent = gallery.hint || '';
    hintEl.hidden = items.length === 0 || !gallery.hint;
  }

  if (!grid) return;

  renderGrid(grid, items, gallery.emptyState);

  if (items.length > 0 && !lightboxInitialized) {
    initLightbox();
    lightboxInitialized = true;
  }
}

function renderGrid(grid, items, emptyState = {}) {
  grid.innerHTML = '';

  if (items.length === 0) {
    grid.classList.add('gallery__grid--empty');

    const box = document.createElement('div');
    box.className = 'empty-state gallery__empty';

    const heading = document.createElement('h3');
    heading.className = 'empty-state__title';
    heading.textContent = emptyState.title || 'No photos yet.';
    box.appendChild(heading);

    if (emptyState.message) {
      const msg = document.createElement('p');
      msg.className = 'empty-state__message';
      msg.textContent = emptyState.message;
      box.appendChild(msg);
    }

    grid.appendChild(box);
    return;
  }

  grid.classList.remove('gallery__grid--empty');

  items.forEach((item) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'gallery__item';
    button.setAttribute('data-gallery-id', item.id);
    button.setAttribute('aria-label', `Open image: ${item.alt || item.caption || 'Gallery photo'}`);
    if (item.span) {
      button.classList.add(`gallery__item--${item.span}`);
    }

    const img = document.createElement('img');
    img.src = item.src;
    img.alt = item.alt || '';
    img.loading = 'lazy';

    const icon = document.createElement('span');
    icon.className = 'gallery__item-icon';
    icon.setAttribute('aria-hidden', 'true');
    icon.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 3h6v6M14 10l7-7M9 21H3v-6M10 14l-7 7"/></svg>`;

    const overlay = document.createElement('div');
    overlay.className = 'gallery__item-overlay';
    const caption = document.createElement('span');
    caption.className = 'gallery__item-caption';
    caption.textContent = item.caption || '';
    overlay.appendChild(caption);

    button.append(img, icon, overlay);
    button.addEventListener('click', () => openLightbox(item.id));
    grid.appendChild(button);
  });
}

function getGalleryItems() {
  return Array.isArray(SITE_CONFIG.gallery.items) ? SITE_CONFIG.gallery.items : [];
}

function initLightbox() {
  const lightbox = document.querySelector(SELECTORS.lightbox);
  if (!lightbox) return;

  const closeBtn = document.querySelector(SELECTORS.lightboxClose);
  const prevBtn = document.querySelector(SELECTORS.lightboxPrev);
  const nextBtn = document.querySelector(SELECTORS.lightboxNext);

  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
  if (prevBtn) prevBtn.addEventListener('click', () => navigate(-1));
  if (nextBtn) nextBtn.addEventListener('click', () => navigate(1));

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  // Single focus-trap listener bound once
  lightbox.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab' || !lightbox.classList.contains('is-open')) return;
    const focusable = lightbox.querySelectorAll(
      'button, [href], input, [tabindex]:not([tabindex="-1"])'
    );
    if (focusable.length === 0) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('is-open')) return;
    switch (e.key) {
      case 'Escape':
        closeLightbox();
        break;
      case 'ArrowLeft':
        navigate(-1);
        break;
      case 'ArrowRight':
        navigate(1);
        break;
    }
  });
}

function openLightbox(id) {
  const items = getGalleryItems();
  if (items.length === 0) return;

  const lightbox = document.querySelector(SELECTORS.lightbox);
  if (!lightbox) return;

  currentIndex = items.findIndex((item) => item.id === id);
  if (currentIndex === -1) return;

  lastFocused = document.activeElement;
  lightbox.classList.add('is-open');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';

  renderLightboxContent();

  const closeBtn = document.querySelector(SELECTORS.lightboxClose);
  if (closeBtn) {
    setTimeout(() => closeBtn.focus(), 80);
  }
}

function closeLightbox() {
  const lightbox = document.querySelector(SELECTORS.lightbox);
  if (!lightbox) return;

  lightbox.classList.remove('is-open');
  lightbox.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';

  if (lastFocused && typeof lastFocused.focus === 'function') {
    lastFocused.focus();
  }
}

function navigate(direction) {
  const items = getGalleryItems();
  if (items.length === 0) return;
  currentIndex = (currentIndex + direction + items.length) % items.length;
  renderLightboxContent();
}

function renderLightboxContent() {
  const items = getGalleryItems();
  const image = document.querySelector(SELECTORS.lightboxImage);
  const caption = document.querySelector(SELECTORS.lightboxCaption);
  const counter = document.querySelector(SELECTORS.lightboxCounter);
  const item = items[currentIndex];

  if (!image || !item) return;

  image.classList.remove('is-loaded');
  image.onload = () => image.classList.add('is-loaded');
  image.onerror = () => image.classList.add('is-loaded');
  image.src = item.src;
  image.alt = item.alt || '';

  if (image.complete) {
    image.classList.add('is-loaded');
  }

  if (caption) caption.textContent = item.caption || '';
  if (counter) {
    counter.textContent = `${String(currentIndex + 1).padStart(2, '0')} / ${String(items.length).padStart(2, '0')}`;
  }
}
