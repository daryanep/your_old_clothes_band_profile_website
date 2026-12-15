/**
 * Shared SVG Icons & DOM Helpers — Your Old Clothes
 */

export const SOCIAL_ICONS = {
  instagram: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>`,
  youtube: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.5 6.2a3.02 3.02 0 00-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.51A3.02 3.02 0 00.5 6.2C0 8.08 0 12 0 12s0 3.92.5 5.8a3.02 3.02 0 002.12 2.14c1.88.51 9.38.51 9.38.51s7.5 0 9.38-.51a3.02 3.02 0 002.12-2.14C24 15.92 24 12 24 12s0-3.92-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z"/></svg>`,
  spotify: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.55 14.43c-.18.27-.54.35-.81.17-2.22-1.36-5.02-1.66-8.32-.91-.32.07-.63-.13-.7-.45-.07-.32.13-.63.45-.7 3.6-.82 6.72-.47 9.2 1.05.28.18.36.54.18.81zm1.22-2.72c-.22.33-.66.43-.99.21-2.54-1.56-6.42-2.02-9.43-1.1-.38.12-.79-.09-.91-.47-.12-.38.09-.79.47-.91 3.45-1.05 7.72-.54 10.64 1.25.34.21.44.66.22.99zm.1-2.84C15.01 8.88 10.7 8.7 7.85 9.6c-.46.14-.94-.11-1.08-.57-.14-.46.11-.94.57-1.08 3.27-1 8.1-.8 11.3 1.29.41.25.54.79.3 1.2-.25.41-.79.54-1.2.3z"/></svg>`,
  appleMusic: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/></svg>`,
  bandcamp: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M.63 3.9C.3 4.48 0 5.18 0 5.94v12.12c0 .76.3 1.46.63 2.04L11.44 12 .63 3.9zM12.56 12L1.74 20.1c.42.24.91.4 1.45.4h17.62c.54 0 1.03-.16 1.45-.4L12.56 12zM23.37 3.9L12.56 12l10.81 8.1c.33-.58.63-1.28.63-2.04V5.94c0-.76-.3-1.46-.63-2.04z"/></svg>`,
};

export const CONTACT_ICONS = {
  email: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 7l10 7 10-7"/></svg>`,
  whatsapp: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 01-8.5 8.5 8.5 8.5 0 01-3.8-.9L3 21l1.9-5.7A8.38 8.38 0 014 11.5 8.5 8.5 0 0112.5 3 8.38 8.38 0 0121 11.5z"/></svg>`,
  instagram: SOCIAL_ICONS.instagram,
};

export function createSectionTitle(prefix, emphasis, suffix) {
  const frag = document.createDocumentFragment();
  if (prefix) {
    frag.appendChild(document.createTextNode(`${prefix} `));
  }
  if (emphasis) {
    const em = document.createElement('em');
    em.textContent = emphasis;
    frag.appendChild(em);
  }
  if (suffix) {
    const needsSpace = !suffix.startsWith('.') && !suffix.startsWith(',') && !suffix.startsWith('!') && !suffix.startsWith('?');
    frag.appendChild(document.createTextNode(`${needsSpace ? ' ' : ''}${suffix}`));
  }
  return frag;
}
