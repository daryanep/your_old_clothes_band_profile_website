/**
 * Release Module — Your Old Clothes
 * Populates the latest release section from SITE_CONFIG.release,
 * including empty states when release data or streaming links are absent.
 */

import { SITE_CONFIG, SELECTORS } from '../core/config.js';
import { SOCIAL_ICONS } from '../core/icons.js';

export function initRelease() {
  const { release } = SITE_CONFIG;
  const releaseData = release?.data;

  const sectionInner = document.querySelector(SELECTORS.releaseSection);
  const eyebrow = document.querySelector(SELECTORS.releaseEyebrow);
  const badge = document.querySelector(SELECTORS.releaseBadge);
  const artwork = document.querySelector(SELECTORS.releaseArtwork);
  const title = document.querySelector(SELECTORS.releaseTitle);
  const subtitle = document.querySelector(SELECTORS.releaseSubtitle);
  const meta = document.querySelector(SELECTORS.releaseMeta);
  const description = document.querySelector(SELECTORS.releaseDescription);
  const type = document.querySelector(SELECTORS.releaseType);
  const tracks = document.querySelector(SELECTORS.releaseTracks);
  const date = document.querySelector(SELECTORS.releaseDate);
  const streaming = document.querySelector(SELECTORS.releaseStreaming);

  if (eyebrow) eyebrow.textContent = release.eyebrow || 'Latest Release';

  // Empty state if release.data is null or missing a title
  if (!releaseData || !releaseData.title) {
    if (sectionInner) {
      const empty = release.emptyState || {};
      sectionInner.classList.add('release__inner--empty');
      sectionInner.innerHTML = '';

      const box = document.createElement('div');
      box.className = 'empty-state empty-state--dark release__empty';

      if (empty.badge) {
        const badgeEl = document.createElement('span');
        badgeEl.className = 'empty-state__badge';
        badgeEl.textContent = empty.badge;
        box.appendChild(badgeEl);
      }

      const heading = document.createElement('h2');
      heading.className = 'empty-state__title';
      heading.textContent = empty.title || 'New music is on the way.';
      box.appendChild(heading);

      if (empty.message) {
        const msg = document.createElement('p');
        msg.className = 'empty-state__message';
        msg.textContent = empty.message;
        box.appendChild(msg);
      }

      sectionInner.appendChild(box);
    }
    return;
  }

  if (badge) {
    const badgeText = releaseData.badge || release.badge;
    if (badgeText) {
      badge.textContent = badgeText;
      badge.hidden = false;
    } else {
      badge.hidden = true;
    }
  }

  if (artwork) {
    const img = artwork.querySelector('img');
    if (img) {
      if (releaseData.artwork) {
        img.src = releaseData.artwork;
        img.alt = releaseData.artworkAlt || `${releaseData.title} artwork`;
      } else {
        artwork.classList.add('release__artwork-frame--placeholder');
        img.remove();
      }
    }
  }

  if (title) title.textContent = releaseData.title;
  if (subtitle) {
    subtitle.textContent = releaseData.subtitle || '';
    subtitle.hidden = !releaseData.subtitle;
  }
  if (description) {
    description.textContent = releaseData.description || '';
    description.hidden = !releaseData.description;
  }

  if (type) {
    type.textContent = releaseData.type || '';
    type.hidden = !releaseData.type;
  }

  if (tracks) {
    const count = Number(releaseData.tracks);
    if (Number.isFinite(count) && count > 0) {
      tracks.textContent = `${count} ${count === 1 ? 'Track' : 'Tracks'}`;
      tracks.hidden = false;
    } else {
      tracks.textContent = '';
      tracks.hidden = true;
    }
  }

  if (date) {
    date.textContent = releaseData.releaseDate || '';
    date.hidden = !releaseData.releaseDate;
  }

  if (meta) {
    const hasAnyMeta = [type, tracks, date].some((el) => el && !el.hidden);
    meta.hidden = !hasAnyMeta;
  }

  if (streaming) {
    const links = releaseData.links || {};
    const platforms = [
      { name: 'Spotify', url: links.spotify, icon: SOCIAL_ICONS.spotify },
      { name: 'Apple Music', url: links.appleMusic, icon: SOCIAL_ICONS.appleMusic },
      { name: 'YouTube', url: links.youtube, icon: SOCIAL_ICONS.youtube },
      { name: 'Bandcamp', url: links.bandcamp, icon: SOCIAL_ICONS.bandcamp },
    ].filter((p) => p.url && p.url.trim() !== '');

    streaming.innerHTML = '';

    if (platforms.length === 0) {
      const note = document.createElement('p');
      note.className = 'release__streaming-empty';
      note.textContent =
        release.emptyState?.linksEmptyMessage || 'Streaming links coming soon.';
      streaming.appendChild(note);
    } else {
      platforms.forEach((p) => {
        const a = document.createElement('a');
        a.className = 'streaming-btn';
        a.href = p.url;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        a.innerHTML = `${p.icon}`;
        const label = document.createElement('span');
        label.textContent = `Listen on ${p.name}`;
        a.appendChild(label);
        streaming.appendChild(a);
      });
    }
  }
}
