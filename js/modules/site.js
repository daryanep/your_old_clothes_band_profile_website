/**
 * Site Hydration Module — Your Old Clothes
 * Populates metadata, header, mobile nav, hero, about, contact,
 * and footer content directly from SITE_CONFIG in config.js.
 */

import { SITE_CONFIG, SELECTORS } from '../core/config.js';
import { SOCIAL_ICONS, CONTACT_ICONS, createSectionTitle } from '../core/icons.js';

export function initSiteContent() {
  applyMeta();
  applyBrandAndNav();
  applyHero();
  applyAbout();
  applyContact();
  applyFooter();
}

function setText(selector, value) {
  const el = document.querySelector(selector);
  if (el && value !== undefined && value !== null) {
    el.textContent = value;
  }
  return el;
}

function setTitle(selector, prefix, emphasis, suffix) {
  const el = document.querySelector(selector);
  if (!el) return;
  el.textContent = '';
  el.appendChild(createSectionTitle(prefix, emphasis, suffix));
}

function getActiveSocials(ids) {
  const socialsMap = new Map(
    SITE_CONFIG.socials
      .filter((s) => s.url && s.url.trim() !== '')
      .map((s) => [s.id, s])
  );
  if (!ids) return Array.from(socialsMap.values());
  return ids.map((id) => socialsMap.get(id)).filter(Boolean);
}

function renderSocialLinks(container, ids) {
  if (!container) return;
  const items = getActiveSocials(ids);
  container.innerHTML = '';

  items.forEach((social) => {
    const icon = SOCIAL_ICONS[social.id];
    if (!icon) return;
    const a = document.createElement('a');
    a.href = social.url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.setAttribute('aria-label', social.name);
    a.innerHTML = icon;
    container.appendChild(a);
  });
}

function applyMeta() {
  const { meta } = SITE_CONFIG;
  if (meta.title) document.title = meta.title;

  const setMetaContent = (selector, content) => {
    if (!content) return;
    const el = document.querySelector(selector);
    if (el) el.setAttribute('content', content);
  };

  setMetaContent('meta[name="description"]', meta.description);
  setMetaContent('meta[name="theme-color"]', meta.themeColor);
  setMetaContent('meta[property="og:title"]', meta.ogTitle);
  setMetaContent('meta[property="og:description"]', meta.ogDescription);
}

function applyBrandAndNav() {
  const { brand, navigation } = SITE_CONFIG;

  setText(SELECTORS.preloaderLogo, brand.name);
  setText(SELECTORS.headerLogoText, brand.name);
  setText(SELECTORS.headerLogoEst, brand.established);

  const headerCta = document.querySelector(SELECTORS.headerCta);
  if (headerCta && navigation.cta) {
    headerCta.textContent = navigation.cta.label;
    headerCta.setAttribute('href', navigation.cta.href);
  }

  const headerNavList = document.querySelector(SELECTORS.headerNavList);
  if (headerNavList) {
    headerNavList.innerHTML = '';
    navigation.links
      .filter((link) => link.header !== false)
      .forEach((link) => {
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.href = link.href;
        a.className = 'site-nav__link';
        a.setAttribute('data-nav-link', '');
        a.textContent = link.label;
        li.appendChild(a);
        headerNavList.appendChild(li);
      });
  }

  const mobileNavList = document.querySelector(SELECTORS.mobileNavList);
  if (mobileNavList) {
    mobileNavList.innerHTML = '';
    navigation.links
      .filter((link) => link.mobile !== false)
      .forEach((link) => {
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.href = link.href;
        a.className = 'mobile-nav__link';
        a.setAttribute('data-mobile-nav-link', '');
        a.textContent = link.label;
        li.appendChild(a);
        mobileNavList.appendChild(li);
      });
  }

  const mobileSocials = document.querySelector(SELECTORS.mobileNavSocials);
  renderSocialLinks(mobileSocials, ['instagram', 'youtube', 'spotify']);
}

function applyHero() {
  const { hero } = SITE_CONFIG;

  const bgImg = document.querySelector(SELECTORS.heroBgImg);
  if (bgImg && hero.backgroundImage) {
    bgImg.src = hero.backgroundImage;
    bgImg.alt = hero.backgroundAlt || '';
  }

  setText(SELECTORS.heroEyebrow, hero.eyebrow);
  setText(SELECTORS.heroTitle, hero.title);
  setText(SELECTORS.heroTagline, hero.tagline);
  setText(SELECTORS.heroScrollLabel, hero.scrollLabel);

  const primaryCta = document.querySelector(SELECTORS.heroCtaPrimary);
  if (primaryCta && hero.ctaPrimary) {
    primaryCta.textContent = hero.ctaPrimary.label;
    primaryCta.setAttribute('href', hero.ctaPrimary.href);
  }

  const secondaryCta = document.querySelector(SELECTORS.heroCtaSecondary);
  if (secondaryCta && hero.ctaSecondary) {
    secondaryCta.textContent = hero.ctaSecondary.label;
    secondaryCta.setAttribute('href', hero.ctaSecondary.href);
  }

  const polaroidImg = document.querySelector(SELECTORS.heroPolaroidImg);
  if (polaroidImg && hero.polaroid?.image) {
    polaroidImg.src = hero.polaroid.image;
    polaroidImg.alt = hero.polaroid.alt || '';
  }
  setText(SELECTORS.heroPolaroidCaption, hero.polaroid?.caption || '');

  // Marquee strip (duplicate items once for seamless loop)
  const marquee = document.querySelector(SELECTORS.heroMarquee);
  const track = document.querySelector(SELECTORS.heroMarqueeTrack);
  const items = Array.isArray(hero.marquee) ? hero.marquee.filter(Boolean) : [];

  if (marquee && track) {
    if (items.length === 0) {
      marquee.hidden = true;
    } else {
      marquee.hidden = false;
      track.innerHTML = '';
      [...items, ...items].forEach((text) => {
        const span = document.createElement('span');
        span.textContent = text;
        track.appendChild(span);
      });
    }
  }
}

function applyAbout() {
  const { about } = SITE_CONFIG;

  const photoImg = document.querySelector(SELECTORS.aboutPhotoImg);
  if (photoImg && about.image) {
    photoImg.src = about.image;
    photoImg.alt = about.imageAlt || '';
  }

  setText(SELECTORS.aboutStampTop, about.stamp?.top);
  setText(SELECTORS.aboutStampBottom, about.stamp?.bottom);
  setText(SELECTORS.aboutEyebrow, about.eyebrow);
  setTitle(SELECTORS.aboutTitle, about.titlePrefix, about.titleEmphasis, about.titleSuffix);

  const paragraphsContainer = document.querySelector(SELECTORS.aboutParagraphs);
  if (paragraphsContainer) {
    paragraphsContainer.innerHTML = '';
    (about.paragraphs || []).forEach((text) => {
      const p = document.createElement('p');
      p.className = 'about__text';
      p.textContent = text;
      paragraphsContainer.appendChild(p);
    });
  }

  const infoList = document.querySelector(SELECTORS.aboutInfo);
  if (infoList) {
    infoList.innerHTML = '';
    (about.info || []).forEach((item) => {
      const wrapper = document.createElement('div');
      wrapper.className = 'about__info-item';

      const dt = document.createElement('dt');
      dt.className = 'about__info-label';
      dt.textContent = item.label;

      const dd = document.createElement('dd');
      dd.className = 'about__info-value';
      dd.textContent = item.value;

      wrapper.append(dt, dd);
      infoList.appendChild(wrapper);
    });
  }

  setText(SELECTORS.aboutSignatureName, about.signature?.name);
  setText(SELECTORS.aboutSignatureRole, about.signature?.role);
}

function applyContact() {
  const { contact } = SITE_CONFIG;

  setText(SELECTORS.contactEyebrow, contact.eyebrow);
  setTitle(SELECTORS.contactTitle, contact.titlePrefix, contact.titleEmphasis, contact.titleSuffix);
  setText(SELECTORS.contactDescription, contact.description);

  const methodsEl = document.querySelector(SELECTORS.contactMethods);
  if (methodsEl) {
    methodsEl.innerHTML = '';
    (contact.methods || []).forEach((method) => {
      const a = document.createElement('a');
      a.className = 'contact-method';
      a.href = method.href;
      if (method.external) {
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
      }

      const iconWrap = document.createElement('span');
      iconWrap.className = 'contact-method__icon';
      iconWrap.innerHTML = CONTACT_ICONS[method.type] || CONTACT_ICONS.email;

      const textWrap = document.createElement('span');
      const labelEl = document.createElement('span');
      labelEl.className = 'contact-method__label';
      labelEl.textContent = method.label;

      const br = document.createElement('br');

      const valueEl = document.createElement('span');
      valueEl.className = 'contact-method__value';
      valueEl.textContent = method.value;

      textWrap.append(labelEl, br, valueEl);
      a.append(iconWrap, textWrap);
      methodsEl.appendChild(a);
    });
  }

  const socialsEl = document.querySelector(SELECTORS.contactSocials);
  renderSocialLinks(socialsEl, contact.socialIds);

  // Contact form fields from config
  const { form } = contact;
  setText(SELECTORS.contactFormTitle, form.title);
  setText(SELECTORS.contactFormSubtitle, form.subtitle);

  const formEl = document.querySelector(SELECTORS.contactForm);
  if (formEl) {
    const nameLabel = formEl.querySelector('label[for="cf-name"]');
    const nameInput = formEl.querySelector('#cf-name');
    if (nameLabel) nameLabel.textContent = form.nameLabel;
    if (nameInput) nameInput.placeholder = form.namePlaceholder;

    const emailLabel = formEl.querySelector('label[for="cf-email"]');
    const emailInput = formEl.querySelector('#cf-email');
    if (emailLabel) emailLabel.textContent = form.emailLabel;
    if (emailInput) emailInput.placeholder = form.emailPlaceholder;

    const subjectLabel = formEl.querySelector('label[for="cf-subject"]');
    const subjectSelect = formEl.querySelector('#cf-subject');
    if (subjectLabel) subjectLabel.textContent = form.subjectLabel;
    if (subjectSelect && Array.isArray(form.subjects)) {
      subjectSelect.innerHTML = '';
      form.subjects.forEach((opt) => {
        const option = document.createElement('option');
        option.value = opt.value;
        option.textContent = opt.label;
        subjectSelect.appendChild(option);
      });
    }

    const msgLabel = formEl.querySelector('label[for="cf-message"]');
    const msgInput = formEl.querySelector('#cf-message');
    if (msgLabel) msgLabel.textContent = form.messageLabel;
    if (msgInput) msgInput.placeholder = form.messagePlaceholder;

    const submitBtn = formEl.querySelector('[type="submit"]');
    if (submitBtn) submitBtn.textContent = form.submitLabel;
  }
}

function applyFooter() {
  const { brand, navigation, footer } = SITE_CONFIG;

  setText(SELECTORS.footerBrandName, brand.name);
  setText(SELECTORS.footerBrandDesc, brand.taglineShort);
  setText(SELECTORS.footerBigLogo, brand.name);
  setText(SELECTORS.footerCopyright, brand.copyright);

  const footerSocials = document.querySelector(SELECTORS.footerSocials);
  renderSocialLinks(footerSocials, footer.socialIds);

  setText(SELECTORS.footerNavTitle, footer.navigateTitle);
  const navList = document.querySelector(SELECTORS.footerNavList);
  if (navList) {
    navList.innerHTML = '';
    navigation.links
      .filter((link) => link.footer !== false)
      .forEach((link) => {
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.href = link.href;
        a.textContent = link.label;
        li.appendChild(a);
        navList.appendChild(li);
      });
  }

  setText(SELECTORS.footerListenTitle, footer.listenTitle);
  const listenList = document.querySelector(SELECTORS.footerListenList);
  if (listenList) {
    listenList.innerHTML = '';
    getActiveSocials(footer.listenIds).forEach((social) => {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = social.url;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.textContent = social.name;
      li.appendChild(a);
      listenList.appendChild(li);
    });
  }

  setText(SELECTORS.footerContactTitle, footer.contactTitle);
  const contactList = document.querySelector(SELECTORS.footerContactList);
  if (contactList) {
    contactList.innerHTML = '';
    (footer.contactLinks || []).forEach((item) => {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = item.href;
      if (item.external) {
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
      }
      a.textContent = item.label;
      li.appendChild(a);
      contactList.appendChild(li);
    });
  }

  const legalNav = document.querySelector(SELECTORS.footerLegalNav);
  if (legalNav) {
    legalNav.innerHTML = '';
    (footer.legalLinks || []).forEach((item) => {
      const a = document.createElement('a');
      a.href = item.href;
      a.textContent = item.label;
      legalNav.appendChild(a);
    });
  }
}
