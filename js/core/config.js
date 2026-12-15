/**
 * ============================================================
 * MASTER CONFIGURATION — Your Old Clothes
 * ============================================================
 * Semua konten website (identitas band, navigasi, hero, about,
 * release, shows/events, gallery, merch, contact, footer,
 * empty state, dan pengaturan teknis) diatur di file ini.
 */

export const SITE_CONFIG = {
  // --- SEO & Document Metadata ---
  meta: {
    title: 'Your Old Clothes — Indie Band',
    description:
      "Your Old Clothes — an indie band from Bogor. Warm, nostalgic, analog sounds. New EP 'Menunda Noda' coming soon.",
    themeColor: '#0F0F0F',
    ogTitle: 'Your Old Clothes',
    ogDescription:
      "An indie band from Bogor making warm, nostalgic sounds. New EP 'Menunda Noda' coming soon.",
  },

  // --- Brand Identity ---
  brand: {
    name: 'Your Old Clothes',
    established: 'est. 2026',
    taglineShort: 'An indie band from Bogor making warm, nostalgic sounds on tape and vinyl.',
    copyright: '© 2026 Your Old Clothes. All rights reserved.',
  },

  // --- Navigation ---
  navigation: {
    cta: {
      label: 'Book Us',
      href: '#contact',
    },
    links: [
      { label: 'Home', href: '#home', header: true, mobile: true, footer: true },
      { label: 'About', href: '#about', header: true, mobile: true, footer: true },
      { label: 'Music', href: '#music', header: true, mobile: true, footer: true },
      { label: 'Shows', href: '#shows', header: true, mobile: true, footer: true },
      { label: 'Gallery', href: '#gallery', header: true, mobile: true, footer: true },
      { label: 'Merch', href: '#merch', header: true, mobile: true, footer: false },
      { label: 'Contact', href: '#contact', header: false, mobile: true, footer: false },
    ],
  },

  // --- Social Profiles (kosongkan url jika belum aktif) ---
  socials: [
    {
      id: 'instagram',
      name: 'Instagram',
      url: 'https://instagram.com/youroldclothes',
    },
    {
      id: 'youtube',
      name: 'YouTube',
      url: 'https://youtube.com',
    },
    {
      id: 'spotify',
      name: 'Spotify',
      url: 'https://open.spotify.com',
    },
    {
      id: 'appleMusic',
      name: 'Apple Music',
      url: 'https://music.apple.com',
    },
    {
      id: 'bandcamp',
      name: 'Bandcamp',
      url: 'https://bandcamp.com',
    },
  ],

  // --- Hero Section ---
  hero: {
    eyebrow: 'Indie Band — Bogor, ID',
    title: 'Your Old Clothes',
    tagline: 'we kept ur warmest shirts in a shoebox by the door',
    backgroundImage:
      'https://images.pexels.com/photos/1677476/pexels-photo-1677476.jpeg?auto=compress&cs=tinysrgb&w=1920',
    backgroundAlt: 'Indie band instruments and warm stage atmosphere',
    polaroid: {
      image:
        'https://images.pexels.com/photos/1581384/pexels-photo-1581384.jpeg?auto=compress&cs=tinysrgb&w=400',
      alt: 'The band on a rooftop at golden hour',
      caption: '2026',
    },
    ctaPrimary: {
      label: 'Listen Now',
      href: '#music',
    },
    ctaSecondary: {
      label: 'See Us Live',
      href: '#shows',
    },
    scrollLabel: 'Scroll',
    marquee: [
      'Menunda Noda EP — Coming Soon',
      'Your Old Clothes',
      'Bogor Indie / Alt-Rock',
      'Warm Analog & Tape Sounds',
      'Live Shows & Bookings Open',
      'ur warmest shirts',
    ],
  },

  // --- About Section ---
  about: {
    eyebrow: 'Our Story',
    titlePrefix: 'Gabuts',
    titleEmphasis: 'People',
    titleSuffix: 'making some noise.',
    image: 'assets/images/about.jpeg',
    imageAlt: 'Your Old Clothes band members',
    stamp: {
      top: 'YOC',
      bottom: 'EST 2026',
    },
    paragraphs: [
      'Your Old Clothes started the way most bands do — badly. A borrowed guitar, a drum kit with a missing snare, and a four-track recorder that hummed louder than the vocals. Later, the hum became a sound, and the sound became a band.',
      'We make warm, nostalgic indie music that sounds like a mixtape someone left in a jacket pocket. Analog synths, live drums, tape saturation, and lyrics about things you forgot you remembered.',
    ],
    info: [
      { label: 'Formed', value: '2026, Bogor' },
      { label: 'Genre', value: 'Alternative Rock' },
      { label: 'Members', value: '6 People' },
      { label: 'Label', value: 'Self-released' },
    ],
    signature: {
      name: '— the band',
      role: 'Your Old Clothes',
    },
  },

  // --- Latest Release Section (set release.data = null untuk menampilkan empty state) ---
  release: {
    eyebrow: 'Latest Release',
    badge: 'Coming Soon',
    data: {
      title: 'Menunda Noda',
      subtitle: 'ur warmest shirts',
      releaseDate: 'Coming Soon',
      type: 'EP',
      tracks: 4,
      artwork:
        'https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?auto=compress&cs=tinysrgb&w=800',
      artworkAlt: 'Menunda Noda EP artwork',
      description:
        'Menunda Noda is a collection of songs that explore the themes of nostalgia, longing, and the passage of time. Each track is a reflection on personal experiences and emotions, capturing the essence of fleeting moments and cherished memories. The EP invites listeners to immerse themselves in a sonic journey that resonates with the universal human experience.',
      links: {
        spotify: 'https://open.spotify.com',
        appleMusic: 'https://music.apple.com',
        youtube: 'https://youtube.com',
        bandcamp: 'https://bandcamp.com',
      },
    },
    emptyState: {
      badge: 'Studio Sessions',
      title: 'Something warm is on tape.',
      message: 'Our next release is still spinning in the studio. Check back soon for tracks and streaming links.',
      linksEmptyMessage: 'Streaming links will appear here once the release drops.',
    },
  },

  // --- Shows / Events Section ---
  events: {
    eyebrow: 'Live Shows',
    titlePrefix: 'Come see us',
    titleEmphasis: 'play',
    titleSuffix: '.',
    timezoneLabel: 'WIB',
    tabs: {
      upcomingLabel: 'Upcoming',
      pastLabel: 'Past',
    },
    items: [
      {
        id: 'evt-001',
        title: 'Afterclass',
        date: '2026-07-18',
        time: '17:00',
        venue: 'Fairway Cafe',
        city: 'Bogor',
        ticketLink: 'https://eratix.id/e/after-class',
        status: 'Completed',
        poster: '',
      },
      {
        id: 'evt-002',
        title: 'Areska',
        date: '2026-11-14',
        time: '21:30',
        venue: 'Panas Dingin Cafe',
        city: 'Jakarta',
        ticketLink: '',
        status: 'Completed',
        poster: '',
      },
    ],
    emptyState: {
      upcomingTitle: 'No upcoming shows on the calendar yet.',
      upcomingMessage:
        'We are rehearsing new material and booking the next run of gigs. Want us in your city?',
      upcomingCtaLabel: 'Book a Show',
      upcomingCtaHref: '#contact',
      upcomingPastBtnLabel: 'View Past Shows',
      pastTitle: 'No past shows recorded yet.',
      pastMessage: 'Every first gig starts somewhere — stay tuned for our live archive.',
      totalZeroLabel: '0 shows total',
    },
  },

  // --- Gallery Section ---
  gallery: {
    eyebrow: 'Gallery',
    titlePrefix: 'Moments we',
    titleEmphasis: 'kept',
    titleSuffix: '.',
    hint: 'click any photo to enlarge',
    items: [
      {
        id: 'gal-01',
        src: 'https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?auto=compress&cs=tinysrgb&w=1200',
        alt: 'Band performing on stage under warm spotlight lighting',
        caption: 'Our very first headline show — Echo Lounge, 2024',
        span: 'wide',
      },
      {
        id: 'gal-02',
        src: 'https://images.pexels.com/photos/1677476/pexels-photo-1677476.jpeg?auto=compress&cs=tinysrgb&w=800',
        alt: 'Guitarist tuning an acoustic guitar backstage',
        caption: 'Backstage warm-up, Bandung sessions',
        span: 'tall',
      },
      {
        id: 'gal-03',
        src: 'https://images.pexels.com/photos/1239151/pexels-photo-1239151.jpeg?auto=compress&cs=tinysrgb&w=1200',
        alt: 'Vinyl record spinning on a turntable close-up',
        caption: 'Laundry Day on wax — first pressing test',
        span: null,
      },
      {
        id: 'gal-04',
        src: 'https://images.pexels.com/photos/995301/pexels-photo-995301.jpeg?auto=compress&cs=tinysrgb&w=1200',
        alt: 'Drummer playing a vintage drum kit during recording',
        caption: 'Studio day three — the take that made the album',
        span: null,
      },
      {
        id: 'gal-05',
        src: 'https://images.pexels.com/photos/1581384/pexels-photo-1581384.jpeg?auto=compress&cs=tinysrgb&w=800',
        alt: 'Band members sitting together on a rooftop at golden hour',
        caption: 'Rookie rooftop session — the photo that started it all',
        span: 'tall',
      },
      {
        id: 'gal-06',
        src: 'https://images.pexels.com/photos/1676215/pexels-photo-1676215.jpeg?auto=compress&cs=tinysrgb&w=1200',
        alt: 'Close-up of cassette tape being inserted into a player',
        caption: 'Hand-dubbed cassettes for the first 50 fans',
        span: 'wide',
      },
    ],
    emptyState: {
      title: 'The film roll is still developing.',
      message: 'No photos in the archive right now — check back after our next session.',
    },
  },

  // --- Merchandise Section (tambahkan item ke array `items` saat siap dijual) ---
  merch: {
    eyebrow: 'Merchandise',
    titlePrefix: 'Wear the old',
    titleEmphasis: 'clothes',
    titleSuffix: '.',
    subtitle: 'Limited small-batch tees, totes, and tapes.',
    items: [
      // Contoh format item jika sudah tersedia:
      // {
      //   id: 'merch-01',
      //   name: 'Logo Tee — Cream',
      //   category: 'Apparel',
      //   price: 'Rp 180.000',
      //   oldPrice: '',
      //   image: 'https://images.pexels.com/photos/9968319/pexels-photo-9968319.jpeg?auto=compress&cs=tinysrgb&w=800',
      //   alt: 'Your Old Clothes logo t-shirt',
      //   badge: 'In Stock',
      //   badgeVariant: 'default', // 'default' | 'soon'
      //   ctaLabel: 'Buy Now',
      //   url: 'https://wa.me/6281294478553',
      // },
    ],
    emptyState: {
      badge: 'Coming Soon',
      title: 'Freshly thrifted & screen-printed soon.',
      message:
        'Our first batch of tees, canvas totes, and hand-dubbed cassettes is in the works. Drop us a note if you want first dibs.',
      ctaLabel: 'Ask About Pre-Order',
      ctaHref: '#contact',
    },
  },

  // --- Contact Section ---
  contact: {
    eyebrow: 'Get In Touch',
    titlePrefix: "Let's make something",
    titleEmphasis: 'together',
    titleSuffix: '.',
    description:
      "Booking, press inquiries, or just want to say hi? We read everything. Drop us a line and we'll get back to you within a few days.",
    methods: [
      {
        type: 'email',
        label: 'Email',
        value: 'highvoltagetwoampere@gmail.com',
        href: 'mailto:highvoltagetwoampere@gmail.com',
        external: false,
      },
      {
        type: 'whatsapp',
        label: 'WhatsApp',
        value: '+62 812-9447-8553',
        href: 'https://wa.me/6281294478553',
        external: true,
      },
      {
        type: 'instagram',
        label: 'Instagram',
        value: '@youroldclothes',
        href: 'https://instagram.com/youroldclothes',
        external: true,
      },
    ],
    socialIds: ['spotify', 'youtube', 'appleMusic'],
    form: {
      title: 'Send us a note',
      subtitle: "we'll write back, promise",
      nameLabel: 'Your Name',
      namePlaceholder: 'Rama',
      emailLabel: 'Email Address',
      emailPlaceholder: 'rama@email.com',
      subjectLabel: 'Subject',
      subjects: [
        { value: 'booking', label: 'Booking / Show Inquiry' },
        { value: 'press', label: 'Press / Interview' },
        { value: 'collab', label: 'Collaboration' },
        { value: 'other', label: 'Other' },
      ],
      messageLabel: 'Message',
      messagePlaceholder: "Tell us what's on your mind...",
      submitLabel: 'Send Message',
      sendingLabel: 'Sending...',
      web3formsAccessKey: '195cd60b-cde7-4088-8608-c5610c07c16d',
      web3formsEndpoint: 'https://api.web3forms.com/submit',
      messages: {
        missingFields: 'Please fill in all fields before sending.',
        invalidEmail: 'Please enter a valid email address.',
        notConfigured: 'Form not configured yet — please email or WhatsApp us directly.',
        success: (name) => `Thanks ${name}! Your message has been sent.`,
        error: 'Something went wrong. Please try again or email us directly.',
        networkError: 'Network error. Please check your connection and try again.',
      },
    },
  },

  // --- Footer ---
  footer: {
    navigateTitle: 'Navigate',
    listenTitle: 'Listen',
    contactTitle: 'Contact',
    listenIds: ['spotify', 'youtube', 'appleMusic', 'bandcamp'],
    socialIds: ['instagram', 'youtube', 'spotify', 'appleMusic'],
    contactLinks: [
      { label: 'highvoltagetwoampere@gmail.com', href: 'mailto:highvoltagetwoampere@gmail.com', external: false },
      { label: '+62 812-9447-8553', href: 'https://wa.me/6281294478553', external: true },
      { label: 'Booking Form', href: '#contact', external: false },
    ],
    legalLinks: [
      { label: 'Privacy', href: '#contact' },
      { label: 'Terms', href: '#contact' },
      { label: 'Press Kit', href: '#about' },
    ],
  },

  // --- Technical Settings ---
  settings: {
    scrollThreshold: 60,
    scrollSpyOffset: 120,
    backToTopOffset: 600,
    eventsPreviewLimit: 3,
    animationObserver: {
      rootMargin: '0px 0px -40px 0px',
      threshold: 0.02,
    },
    reduceMotion:
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  },
};

// --- DOM Selectors Registry ---
export const SELECTORS = {
  header: '[data-header]',
  headerLogoText: '[data-brand-name]',
  headerLogoEst: '[data-brand-est]',
  headerNavList: '[data-header-nav-list]',
  headerCta: '[data-header-cta]',
  navLink: '[data-nav-link]',
  navToggle: '[data-nav-toggle]',
  mobileNav: '[data-mobile-nav]',
  mobileNavList: '[data-mobile-nav-list]',
  mobileNavSocials: '[data-mobile-nav-socials]',
  mobileNavLink: '[data-mobile-nav-link]',
  mobileNavClose: '[data-mobile-nav-close]',
  backToTop: '[data-back-to-top]',
  reveal: '[data-reveal]',
  splitText: '[data-split-text]',

  // Hero
  heroBgImg: '[data-hero-bg-img]',
  heroEyebrow: '[data-hero-eyebrow]',
  heroTitle: '[data-hero-title]',
  heroTagline: '[data-hero-tagline]',
  heroCtaPrimary: '[data-hero-cta-primary]',
  heroCtaSecondary: '[data-hero-cta-secondary]',
  heroPolaroidImg: '[data-hero-polaroid-img]',
  heroPolaroidCaption: '[data-hero-polaroid-caption]',
  heroScrollLabel: '[data-hero-scroll-label]',
  heroMarquee: '[data-hero-marquee]',
  heroMarqueeTrack: '[data-hero-marquee-track]',

  // About
  aboutPhotoImg: '[data-about-photo-img]',
  aboutStampTop: '[data-about-stamp-top]',
  aboutStampBottom: '[data-about-stamp-bottom]',
  aboutEyebrow: '[data-about-eyebrow]',
  aboutTitle: '[data-about-title]',
  aboutParagraphs: '[data-about-paragraphs]',
  aboutInfo: '[data-about-info]',
  aboutSignatureName: '[data-about-signature-name]',
  aboutSignatureRole: '[data-about-signature-role]',

  // Release
  releaseSection: '[data-release-inner]',
  releaseEyebrow: '[data-release-eyebrow]',
  releaseBadge: '[data-release-badge]',
  releaseArtwork: '[data-release-artwork]',
  releaseTitle: '[data-release-title]',
  releaseSubtitle: '[data-release-subtitle]',
  releaseMeta: '[data-release-meta]',
  releaseType: '[data-release-type]',
  releaseTracks: '[data-release-tracks]',
  releaseDate: '[data-release-date]',
  releaseDescription: '[data-release-description]',
  releaseWaveform: '[data-release-waveform]',
  releaseStreaming: '[data-release-streaming]',

  // Events
  eventsEyebrow: '[data-events-eyebrow]',
  eventsTitle: '[data-events-title]',
  eventsList: '[data-events-list]',
  eventsPastList: '[data-events-past-list]',
  eventsTab: '[data-events-tab]',
  eventsPanel: '[data-events-panel]',
  eventsPreview: '[data-events-preview]',
  eventsPreviewCount: '[data-events-preview-count]',

  // Gallery
  galleryEyebrow: '[data-gallery-eyebrow]',
  galleryTitle: '[data-gallery-title]',
  galleryHint: '[data-gallery-hint]',
  galleryGrid: '[data-gallery-grid]',
  lightbox: '[data-lightbox]',
  lightboxImage: '[data-lightbox-image]',
  lightboxCaption: '[data-lightbox-caption]',
  lightboxCounter: '[data-lightbox-counter]',
  lightboxClose: '[data-lightbox-close]',
  lightboxPrev: '[data-lightbox-prev]',
  lightboxNext: '[data-lightbox-next]',

  // Merch
  merchEyebrow: '[data-merch-eyebrow]',
  merchTitle: '[data-merch-title]',
  merchSubtitle: '[data-merch-subtitle]',
  merchGrid: '[data-merch-grid]',

  // Contact
  contactEyebrow: '[data-contact-eyebrow]',
  contactTitle: '[data-contact-title]',
  contactDescription: '[data-contact-description]',
  contactMethods: '[data-contact-methods]',
  contactSocials: '[data-contact-socials]',
  contactFormTitle: '[data-contact-form-title]',
  contactFormSubtitle: '[data-contact-form-subtitle]',
  contactForm: '[data-contact-form]',
  formStatus: '[data-form-status]',

  // Footer
  footerBrandName: '[data-footer-brand-name]',
  footerBrandDesc: '[data-footer-brand-desc]',
  footerSocials: '[data-footer-socials]',
  footerNavTitle: '[data-footer-nav-title]',
  footerNavList: '[data-footer-nav-list]',
  footerListenTitle: '[data-footer-listen-title]',
  footerListenList: '[data-footer-listen-list]',
  footerContactTitle: '[data-footer-contact-title]',
  footerContactList: '[data-footer-contact-list]',
  footerBigLogo: '[data-footer-big-logo]',
  footerCopyright: '[data-footer-copyright]',
  footerLegalNav: '[data-footer-legal-nav]',

  // Global Chrome
  preloader: '[data-preloader]',
  preloaderLogo: '[data-preloader-logo]',
  preloaderBar: '[data-preloader-bar]',
  section: '[data-section]',
};

export const BREAKPOINTS = {
  mobile: 520,
  tablet: 880,
  desktop: 980,
  wide: 1280,
};

// Backwards-compatible aliases
export const CONFIG = {
  ...SITE_CONFIG.settings,
  web3formsAccessKey: SITE_CONFIG.contact.form.web3formsAccessKey,
  web3formsEndpoint: SITE_CONFIG.contact.form.web3formsEndpoint,
};

export const NAV_LINKS = SITE_CONFIG.navigation.links;
