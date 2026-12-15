/**
 * Main Entry Point — Your Old Clothes
 * Orchestrates config hydration and all modules on DOMContentLoaded.
 */

import { initSiteContent } from '../modules/site.js';
import { initLoader } from '../components/loader.js';
import { initNavigation } from '../modules/navigation.js';
import { initAnimations } from '../modules/animations.js';
import { initEvents } from '../modules/events.js';
import { initGallery } from '../modules/gallery.js';
import { initRelease } from '../modules/release.js';
import { initMerch } from '../modules/merch.js';
import { initButtons } from '../components/button.js';
import { initContactForm } from '../modules/contact.js';

function init() {
  initSiteContent();
  initLoader();
  initRelease();
  initEvents();
  initGallery();
  initMerch();
  initNavigation();
  initAnimations();
  initButtons();
  initContactForm();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
