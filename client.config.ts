/**
 * CLIENT CONFIGURATION
 * ====================
 * This is the ONLY file you need to edit when setting up a new client site.
 * All branding, contact info, features, and analytics live here.
 */
export const clientConfig = {
  // ── Identity ──────────────────────────────────────────────────────────────
  siteName: 'Law Firm Name',
  siteTagline: 'Tagline here',
  siteUrl: 'https://example.com',

  // ── Contact ───────────────────────────────────────────────────────────────
  contactEmail: 'info@example.com',
  contactPhone: '(555) 000-0000',
  contactAddress: '123 Main St, City, State 00000',

  // ── Offices (used for attorney directory filter) ──────────────────────────
  // Single office: ['New Orleans']
  // Multi-office:  ['New Orleans', 'Houston', 'Lafayette']
  offices: ['Main Office'],

  // ── Branding ──────────────────────────────────────────────────────────────
  // These feed into Tailwind theme — no need to touch tailwind.config.ts
  brand: {
    primaryColor: '#1a3a5c',    // Main accent color (links, buttons, borders)
    secondaryColor: '#c9a84c',  // Highlight color (CTAs, hover states)
    darkColor: '#0f1f2e',       // Header, footer background
    lightColor: '#f8f6f1',      // Page background, section fills
    fontSans: '"Inter", system-ui, sans-serif',
    fontSerif: '"Georgia", serif',
    googleFontsUrl: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap',
  },

  // ── Social ────────────────────────────────────────────────────────────────
  social: {
    linkedin: '',
    twitter: '',
    facebook: '',
  },

  // ── Analytics (leave blank to disable) ───────────────────────────────────
  analytics: {
    gtmId: '',   // e.g. 'GTM-XXXXXX'
    ga4Id: '',   // e.g. 'G-XXXXXXXXXX'
  },

  // ── Feature Flags ─────────────────────────────────────────────────────────
  features: {
    multiOffice: false,       // Show office filter in attorney directory
    careers: true,            // Enable /careers page
    newsAndInsights: true,    // Enable /news section
    contactForm: true,        // Enable contact form on /contact
  },

  // ── SEO Defaults (overridden per-page via Payload admin) ──────────────────
  seo: {
    defaultTitle: 'Law Firm Name',
    titleSeparator: ' | ',
    defaultDescription: '',
    twitterHandle: '',
  },
} as const

export type ClientConfig = typeof clientConfig
