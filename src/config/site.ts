/**
 * Site-wide configuration.
 * Update these values once and they propagate everywhere (nav, footer, CTAs, meta).
 */

export const site = {
  name: 'Western Slope Stitchworks',
  tagline: 'Delta, Colorado',
  description:
    "Upholstery and heavy-duty canvas repair on Colorado's Western Slope. Restaurant booths, bar stools, UTV and boat seats, wall tents, tipis. Delta, CO — free photo estimates.",
  url: 'https://westernslopestitchworks.com',

  phoneDisplay: '(970) 275-7962',

  /** One wording for pickup terms, everywhere. Free only in these three towns. */
  pickupTerms: 'Free pickup and drop-off in Montrose, Olathe and Delta. Small route fee elsewhere on the Western Slope.',

  /** Shown under every price table and price card. Same wording everywhere. */
  priceNote: 'Prices are starting ranges and may change. Your exact price depends on size, material, foam and condition. Text a photo for a firm quote.',
  phoneHref: 'tel:+19702757962',

  location: 'Delta, CO',
  hours: 'Mon–Sat · 8am–6pm',
  serviceArea: [
    'Delta',
    'Montrose',
    'Grand Junction',
    'Ridgway',
    'Ouray',
    'Telluride',
  ],
} as const;

// Hrefs keep a trailing slash to match the canonical URLs and the sitemap
// (build.format: 'directory'). Mixed /services and /services/ internal links
// split signals across two URLs for the same page.
export const nav = [
  { href: '/', label: 'Home', key: 'home' },
  { href: '/services/', label: 'Services & Pricing', key: 'services' },
  { href: '/upholstery/', label: 'Upholstery', key: 'upholstery' },
  // Top-level on purpose: mail-in is its own business line, not a local service.
  { href: '/mail-in-repair/', label: 'Mail-In Repair', key: 'mail-in' },
  { href: '/custom-builds/', label: 'Custom Builds', key: 'custom-builds' },
  { href: '/portfolio/', label: 'Portfolio', key: 'portfolio' },
  { href: '/contact/', label: 'Contact', key: 'contact' },
] as const;

/**
 * Custom Builds nav dropdown entries. First item is the featured category
 * (currently Sun Shades); more categories can be inserted between it and
 * "All Custom Builds" as they get their own pages.
 */
export const customBuildLinks = [
  { href: '/custom-builds/sun-shades/', label: 'Custom Sun Shades', tag: 'Awnings & Shade' },
  { href: '/custom-builds/', label: 'All Custom Builds', tag: 'Full Overview' },
] as const;

// Keys that can appear as `active` on a page — includes the dropdown parent
// 'service-areas' even though it's not in the flat nav array above.
export type NavKey = (typeof nav)[number]['key'] | 'service-areas';

/**
 * SEO constants — OG image, logo image, schema @id anchors.
 * TODO: generate and upload /og-image.jpg (1200x630) and /logo.png to the site root before launch.
 */
export const seo = {
  ogImage: `${site.url}/og-image.jpg`,
  logoImage: `${site.url}/logo.png`,
  businessId: `${site.url}/#business`,
  telephoneE164: '+1-970-275-7962',
  postalCode: '81416',
  geo: { latitude: 38.7422, longitude: -108.069 },
} as const;
