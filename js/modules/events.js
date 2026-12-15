/**
 * Events Engine Module — Your Old Clothes
 * Reads event data from SITE_CONFIG.events, compares dates to current date,
 * splits into upcoming/past, renders ticket-stub cards, empty states, and tabs.
 */

import { SITE_CONFIG, SELECTORS, CONFIG } from '../core/config.js';
import { createSectionTitle } from '../core/icons.js';

const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];

function getCurrentDate() {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

function parseEventDate(dateStr) {
  const [y, m, d] = (dateStr || '').split('-').map(Number);
  if (!y || !m || !d) return new Date(0);
  return new Date(y, m - 1, d);
}

function sortEvents(eventsData) {
  const today = getCurrentDate();

  const upcoming = eventsData
    .filter((e) => parseEventDate(e.date) >= today)
    .sort((a, b) => parseEventDate(a.date) - parseEventDate(b.date));

  const past = eventsData
    .filter((e) => parseEventDate(e.date) < today)
    .sort((a, b) => parseEventDate(b.date) - parseEventDate(a.date));

  return { upcoming, past };
}

function formatDateParts(dateStr) {
  const date = parseEventDate(dateStr);
  return {
    day: String(date.getDate()).padStart(2, '0'),
    month: MONTHS[date.getMonth()] || 'TBA',
    year: date.getFullYear(),
  };
}

function statusClass(status) {
  const s = (status || '').toLowerCase().replace(/\s+/g, '-');
  if (s.includes('sold')) return 'event-card__status--sold-out';
  if (s.includes('past') || s.includes('completed')) return 'event-card__status--past';
  return 'event-card__status--on-sale';
}

function createEventCard(event, isPast = false, timezoneLabel = 'WIB') {
  const { day, month } = formatDateParts(event.date);
  const status = isPast ? 'Past' : event.status || 'On Sale';

  const card = document.createElement('article');
  card.className = 'event-card anim-fade-up';

  const top = document.createElement('div');
  top.className = 'event-card__top';

  const dateWrap = document.createElement('div');
  dateWrap.className = 'event-card__date';
  const dayEl = document.createElement('span');
  dayEl.className = 'event-card__date-day';
  dayEl.textContent = day;
  const monthEl = document.createElement('span');
  monthEl.className = 'event-card__date-month';
  monthEl.textContent = month;
  dateWrap.append(dayEl, monthEl);

  const statusEl = document.createElement('span');
  statusEl.className = `event-card__status ${statusClass(status)}`;
  statusEl.textContent = status;
  top.append(dateWrap, statusEl);

  const body = document.createElement('div');
  body.className = 'event-card__body';

  const titleEl = document.createElement('h3');
  titleEl.className = 'event-card__title';
  titleEl.textContent = event.title;

  const venueEl = document.createElement('p');
  venueEl.className = 'event-card__venue';
  venueEl.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 2C8 2 5 5 5 9c0 5 7 13 7 13s7-8 7-13c0-4-3-7-7-7z"/><circle cx="12" cy="9" r="2.5"/></svg>`;
  venueEl.appendChild(document.createTextNode(event.venue || 'Venue TBA'));

  const timeEl = document.createElement('p');
  timeEl.className = 'event-card__time';
  timeEl.textContent = event.time ? `${event.time} ${timezoneLabel}` : 'Time TBA';

  body.append(titleEl, venueEl, timeEl);

  const footer = document.createElement('div');
  footer.className = 'event-card__footer';

  const cityEl = document.createElement('span');
  cityEl.className = 'event-card__city';
  cityEl.textContent = event.city || '';
  footer.appendChild(cityEl);

  if (event.ticketLink && !isPast) {
    const ticketLink = document.createElement('a');
    ticketLink.href = event.ticketLink;
    ticketLink.target = '_blank';
    ticketLink.rel = 'noopener noreferrer';
    ticketLink.className = 'btn btn--sm btn--primary';
    ticketLink.textContent = 'Get Tickets';
    footer.appendChild(ticketLink);
  } else {
    const noteEl = document.createElement('span');
    noteEl.className = 't-small t-color-muted';
    if (isPast) {
      noteEl.textContent = 'Thanks for coming!';
    } else if ((event.status || '').toLowerCase().includes('sold')) {
      noteEl.textContent = 'Sold out';
    } else {
      noteEl.textContent = 'Info coming soon';
    }
    footer.appendChild(noteEl);
  }

  card.append(top, body, footer);
  return card;
}

function createEmptyState({ title, message, primaryAction, secondaryAction }) {
  const box = document.createElement('div');
  box.className = 'empty-state events__empty';

  const heading = document.createElement('h3');
  heading.className = 'empty-state__title';
  heading.textContent = title;
  box.appendChild(heading);

  if (message) {
    const msg = document.createElement('p');
    msg.className = 'empty-state__message';
    msg.textContent = message;
    box.appendChild(msg);
  }

  if (primaryAction || secondaryAction) {
    const actions = document.createElement('div');
    actions.className = 'empty-state__actions';

    if (primaryAction) {
      const a = document.createElement('a');
      a.className = 'btn btn--primary btn--sm';
      a.href = primaryAction.href;
      a.textContent = primaryAction.label;
      a.setAttribute('data-nav-link', '');
      a.setAttribute('data-ripple', '');
      actions.appendChild(a);
    }

    if (secondaryAction) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn btn--secondary btn--sm';
      btn.textContent = secondaryAction.label;
      btn.setAttribute('data-ripple', '');
      btn.addEventListener('click', secondaryAction.onClick);
      actions.appendChild(btn);
    }

    box.appendChild(actions);
  }

  return box;
}

function switchTab(target) {
  const tabs = document.querySelectorAll(SELECTORS.eventsTab);
  const panels = document.querySelectorAll(SELECTORS.eventsPanel);

  tabs.forEach((t) => {
    const active = t.dataset.eventsTab === target;
    t.classList.toggle('is-active', active);
    t.setAttribute('aria-selected', String(active));
  });

  panels.forEach((p) => {
    const active = p.dataset.eventsPanel === target;
    p.classList.toggle('is-active', active);
    p.hidden = !active;
  });
}

function updateTotalCountBadge(totalCount) {
  const countEl = document.querySelector(SELECTORS.eventsPreviewCount);
  if (!countEl) return;

  if (totalCount === 0) {
    countEl.textContent = SITE_CONFIG.events.emptyState?.totalZeroLabel || '0 shows total';
  } else {
    countEl.textContent = `${totalCount} show${totalCount !== 1 ? 's' : ''} total`;
  }
}

function renderPreview(upcoming) {
  const preview = document.querySelector(SELECTORS.eventsPreview);
  if (!preview) return;

  const previewItems = upcoming.slice(0, CONFIG.eventsPreviewLimit);

  if (previewItems.length === 0) {
    preview.innerHTML = '';
    preview.appendChild(
      createEmptyState({
        title: SITE_CONFIG.events.emptyState?.upcomingTitle || 'No upcoming shows right now.',
        message: SITE_CONFIG.events.emptyState?.upcomingMessage,
      })
    );
    return;
  }

  preview.innerHTML = '';
  previewItems.forEach((event, i) => {
    const card = createEventCard(event, false, SITE_CONFIG.events.timezoneLabel);
    card.style.setProperty('--reveal-delay', `${i * 100}ms`);
    preview.appendChild(card);
  });
}

function renderEventsList() {
  const { events } = SITE_CONFIG;
  const eventsData = Array.isArray(events.items) ? events.items : [];
  const { upcoming, past } = sortEvents(eventsData);

  const eyebrowEl = document.querySelector(SELECTORS.eventsEyebrow);
  const titleEl = document.querySelector(SELECTORS.eventsTitle);
  if (eyebrowEl) eyebrowEl.textContent = events.eyebrow;
  if (titleEl) {
    titleEl.textContent = '';
    titleEl.appendChild(
      createSectionTitle(events.titlePrefix, events.titleEmphasis, events.titleSuffix)
    );
  }

  // Update tab labels from config
  const upcomingTab = document.querySelector('[data-events-tab="upcoming"]');
  const pastTab = document.querySelector('[data-events-tab="past"]');
  if (upcomingTab) {
    upcomingTab.innerHTML = `${events.tabs?.upcomingLabel || 'Upcoming'} <span class="events__tab-count">${upcoming.length}</span>`;
  }
  if (pastTab) {
    pastTab.innerHTML = `${events.tabs?.pastLabel || 'Past'} <span class="events__tab-count">${past.length}</span>`;
  }

  updateTotalCountBadge(eventsData.length);
  renderPreview(upcoming);

  const upcomingList = document.querySelector(SELECTORS.eventsList);
  const pastList = document.querySelector(SELECTORS.eventsPastList);
  const empty = events.emptyState || {};

  if (upcomingList) {
    upcomingList.innerHTML = '';
    if (upcoming.length === 0) {
      upcomingList.appendChild(
        createEmptyState({
          title: empty.upcomingTitle || 'No upcoming shows scheduled.',
          message: empty.upcomingMessage || 'Check back soon for new dates!',
          primaryAction: empty.upcomingCtaLabel
            ? { label: empty.upcomingCtaLabel, href: empty.upcomingCtaHref || '#contact' }
            : null,
          secondaryAction:
            past.length > 0
              ? {
                  label: `${empty.upcomingPastBtnLabel || 'View Past Shows'} (${past.length})`,
                  onClick: () => switchTab('past'),
                }
              : null,
        })
      );
    } else {
      upcoming.forEach((event, i) => {
        const card = createEventCard(event, false, events.timezoneLabel);
        card.style.setProperty('--reveal-delay', `${i * 80}ms`);
        upcomingList.appendChild(card);
      });
    }
  }

  if (pastList) {
    pastList.innerHTML = '';
    if (past.length === 0) {
      pastList.appendChild(
        createEmptyState({
          title: empty.pastTitle || 'No past shows yet.',
          message: empty.pastMessage || 'Our live history will be archived here.',
        })
      );
    } else {
      past.forEach((event, i) => {
        const card = createEventCard(event, true, events.timezoneLabel);
        card.style.setProperty('--reveal-delay', `${i * 60}ms`);
        pastList.appendChild(card);
      });
    }
  }
}

function initTabs() {
  const tabs = document.querySelectorAll(SELECTORS.eventsTab);
  if (tabs.length === 0) return;

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      switchTab(tab.dataset.eventsTab);
    });
  });
}

export function initEvents() {
  renderEventsList();
  initTabs();
}
