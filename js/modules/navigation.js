/**
 * Navigation Module — Your Old Clothes
 * Handles: sticky header scroll state, mobile menu toggle, scroll spy,
 * and smooth scrolling for anchor links.
 */

import { SELECTORS, CONFIG } from '../core/config.js';

export function initNavigation() {
  const header = document.querySelector(SELECTORS.header);
  const navToggle = document.querySelector(SELECTORS.navToggle);
  const mobileNav = document.querySelector(SELECTORS.mobileNav);
  const mobileNavClose = document.querySelector(SELECTORS.mobileNavClose);
  const mobileNavLinks = document.querySelectorAll(SELECTORS.mobileNavLink);
  const backToTop = document.querySelector(SELECTORS.backToTop);
  const sections = document.querySelectorAll(SELECTORS.section);

  let ticking = false;

  function onScroll() {
    if (ticking) return;
    ticking = true;

    requestAnimationFrame(() => {
      const scrollY = window.scrollY;

      if (header) {
        header.classList.toggle('is-scrolled', scrollY > CONFIG.scrollThreshold);
      }

      if (backToTop) {
        backToTop.classList.toggle('is-visible', scrollY > (CONFIG.backToTopOffset || 600));
      }

      updateActiveNav(scrollY);
      ticking = false;
    });
  }

  function updateActiveNav(scrollY) {
    let currentId = '';
    sections.forEach((section) => {
      const top = section.offsetTop - CONFIG.scrollSpyOffset;
      if (scrollY >= top) {
        currentId = section.id;
      }
    });

    document.querySelectorAll(SELECTORS.navLink).forEach((link) => {
      const href = link.getAttribute('href');
      link.classList.toggle('is-active', href === `#${currentId}`);
    });
  }

  function openMobileNav() {
    if (!mobileNav || !navToggle) return;
    mobileNav.classList.add('is-open');
    mobileNav.setAttribute('aria-hidden', 'false');
    navToggle.classList.add('is-open');
    navToggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    const firstLink = mobileNav.querySelector(SELECTORS.mobileNavLink);
    if (firstLink) firstLink.focus();
  }

  function closeMobileNav() {
    if (!mobileNav || !navToggle) return;
    mobileNav.classList.remove('is-open');
    mobileNav.setAttribute('aria-hidden', 'true');
    navToggle.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    navToggle.focus();
  }

  function smoothScrollTo(href) {
    if (!href || !href.startsWith('#')) return;
    const target = document.querySelector(href);
    if (!target) return;
    const top = target.getBoundingClientRect().top + window.scrollY - 70;
    window.scrollTo({ top, behavior: 'smooth' });
  }

  window.addEventListener('scroll', onScroll, { passive: true });

  if (navToggle) {
    navToggle.addEventListener('click', () => {
      if (mobileNav && mobileNav.classList.contains('is-open')) {
        closeMobileNav();
      } else {
        openMobileNav();
      }
    });
  }

  if (mobileNavClose) {
    mobileNavClose.addEventListener('click', closeMobileNav);
  }

  mobileNavLinks.forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const href = link.getAttribute('href');
      closeMobileNav();
      setTimeout(() => smoothScrollTo(href), 300);
    });
  });

  // Event delegation so dynamically created [data-nav-link] buttons (e.g. empty states) work too
  document.addEventListener('click', (e) => {
    const link = e.target.closest(SELECTORS.navLink);
    if (!link) return;
    const href = link.getAttribute('href');
    if (href && href.startsWith('#')) {
      e.preventDefault();
      smoothScrollTo(href);
    }
  });

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileNav && mobileNav.classList.contains('is-open')) {
      closeMobileNav();
    }
  });

  onScroll();
}
