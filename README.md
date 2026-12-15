# Your Old Clothes

Official website for **Your Old Clothes**, an indie / alternative rock band from Bogor, Indonesia (`est. 2026`). Designed with an analog, warm, editorial aesthetic featuring paper textures, film grain overlays, ticket-stub event cards, and responsive layouts.

## Features

- **Single-File Configuration (`js/core/config.js`)**: All site content—metadata, branding, navigation links, hero & marquee text, band bio, latest release, live shows, photo gallery, merchandise, contact info, form labels, and footer—is managed centrally in `SITE_CONFIG`.
- **Hero & Marquee**: Full-viewport hero with split-letter title reveal, taped polaroid visual, and configurable infinite marquee strip.
- **About**: Band story, analog stamp graphic, key details grid, and signature block.
- **Latest Release**: Vinyl-inspired artwork frame, release metadata (`type`, `tracks`, `date`), waveform decoration, filtered streaming links, and graceful empty states.
- **Live Shows**: Automatic sorting into **Upcoming** and **Past** tabs based on the current date, live show counter, ticket links, and empty-state fallbacks.
- **Gallery & Lightbox**: Responsive masonry photo grid with an accessible keyboard-navigable lightbox (`Esc`, `ArrowLeft`, `ArrowRight`, focus trap) and empty state.
- **Merchandise**: Config-driven merch grid with built-in *"Coming Soon"* empty state when no items are listed.
- **Contact Form**: Integrated with [Web3Forms](https://web3forms.com) with client-side validation and configurable messages.

## Project Structure

```text
├── assets/
│   └── images/          # Local images
├── css/
│   ├── base/            # Variables, reset, typography, animations
│   ├── layout/          # Header, mobile navigation, footer
│   ├── pages/           # Page shell & shared components (buttons, empty states)
│   └── sections/        # Section-specific styles
├── js/
│   ├── components/      # Button ripple, preloader, modal base
│   ├── core/            # config.js (master config), icons.js, main.js
│   ├── data/            # Proxy exports pointing to config.js
│   └── modules/         # Site hydration, release, events, gallery, merch, contact, navigation, animations
├── index.html           # Main HTML document
├── package.json         # Node.js scripts & Express dependency
└── server.js            # Static file server for local preview (port 3000)
```

## Updating Content

Edit `js/core/config.js` (`SITE_CONFIG`) to update any text, image URL, streaming link, upcoming/past show, gallery photo, merch item, or contact detail.

## Running Locally

### Using Node.js (Express preview server)

```bash
npm install
npm run dev
```

The site will be available at `http://localhost:3000`.

### Static Hosting

Because the frontend uses pure HTML, CSS, and native ES Modules without a build step, you can also deploy `index.html`, `css/`, `js/`, and `assets/` directly to any static host (GitHub Pages, Netlify, Vercel, or Cloudflare Pages).
