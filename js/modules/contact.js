/**
 * Contact Form Module — Your Old Clothes
 * Reads form configuration, endpoints, and messages from SITE_CONFIG.contact.form.
 */

import { SITE_CONFIG, SELECTORS } from '../core/config.js';

export function initContactForm() {
  const form = document.querySelector(SELECTORS.contactForm);
  if (!form) return;

  const status = document.querySelector(SELECTORS.formStatus);
  const submitBtn = form.querySelector('[type="submit"]');
  const formConfig = SITE_CONFIG.contact.form;
  const messages = formConfig.messages || {};

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const formData = new FormData(form);
    const name = (formData.get('name') || '').toString().trim();
    const email = (formData.get('email') || '').toString().trim();
    const message = (formData.get('message') || '').toString().trim();

    if (!name || !email || !message) {
      showStatus(status, messages.missingFields || 'Please fill in all fields before sending.', 'error');
      return;
    }

    if (!isValidEmail(email)) {
      showStatus(status, messages.invalidEmail || 'Please enter a valid email address.', 'error');
      return;
    }

    if (!formConfig.web3formsAccessKey || formConfig.web3formsAccessKey === 'YOUR_ACCESS_KEY_HERE') {
      showStatus(
        status,
        messages.notConfigured || 'Form not configured yet — please email us directly.',
        'error'
      );
      return;
    }

    const originalLabel = submitBtn ? submitBtn.textContent : formConfig.submitLabel;
    if (submitBtn) {
      submitBtn.textContent = formConfig.sendingLabel || 'Sending...';
      submitBtn.disabled = true;
    }

    try {
      const payload = {
        access_key: formConfig.web3formsAccessKey,
        name,
        email,
        subject: `New message from ${name} — ${SITE_CONFIG.brand.name}`,
        from_name: `${SITE_CONFIG.brand.name} — Website`,
        subject_line: `New message from ${name}`,
      };

      const subjectField = formData.get('subject');
      payload.message = subjectField ? `Subject: ${subjectField}\n\n${message}` : message;

      const response = await fetch(formConfig.web3formsEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (result.success) {
        const successMsg =
          typeof messages.success === 'function'
            ? messages.success(name)
            : `Thanks ${name}! Your message has been sent.`;
        showStatus(status, successMsg, 'success');
        form.reset();
      } else {
        showStatus(
          status,
          messages.error || 'Something went wrong. Please try again or email us directly.',
          'error'
        );
      }
    } catch {
      showStatus(
        status,
        messages.networkError || 'Network error. Please check your connection and try again.',
        'error'
      );
    } finally {
      if (submitBtn) {
        submitBtn.textContent = originalLabel;
        submitBtn.disabled = false;
      }
    }
  });
}

function showStatus(el, message, type) {
  if (!el) return;
  el.textContent = message;
  el.className = `form-status form-status--${type} is-visible`;

  if (type === 'success') {
    setTimeout(() => {
      el.classList.remove('is-visible');
    }, 6000);
  }
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
