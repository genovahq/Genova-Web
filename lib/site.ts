/**
 * Single source of truth for business facts.
 * Everything SEO-visible (schema, footer, metadata) reads from here so the
 * NAP-style details can never drift between pages.
 */
export const site = {
  name: "Genova Web",
  legalName: "Genova Web",
  // Canonical host: the apex genovaweb.com 308-redirects to www, so www is the
  // host actually served. Canonicals/sitemap/schema/OG all derive from this, so
  // it must match the live redirect target to avoid a canonical→redirect loop.
  url: "https://www.genovaweb.com",
  email: "eljay@genovaweb.com",
  // Display format stays character-consistent everywhere for NAP citations;
  // phoneHref is the tel: target. Keep both matching the Google Business Profile.
  phone: "(321) 340-7943",
  phoneHref: "tel:+13213407943",
  city: "Orlando",
  region: "FL",
  regionName: "Florida",
  country: "US",
  founded: "2026",
  tagline: "Marketing for Service Businesses",
  description:
    "Genova Web is a marketing agency for service businesses: Google and Meta ads, Local Services Ads, local SEO and instant follow-up on every lead, plus custom websites. Orlando-based, serving all of Florida.",
  /*
   * NOTE: the n8n webhook URL deliberately does NOT live here any more.
   * Anything in this file is imported by client components and therefore ends
   * up in the public JS bundle — which is exactly how the endpoint used to be
   * discoverable and spammable directly, bypassing every form-side check.
   *
   * It now lives in the server-only env var N8N_LEAD_WEBHOOK_URL, read solely
   * by app/api/lead/route.ts. The browser posts to /api/lead and never learns
   * the real destination. Do not add it back here.
   */
  // Cities used for areaServed schema + local landing copy.
  serviceAreas: [
    "Orlando",
    "Winter Park",
    "Kissimmee",
    "Altamonte Springs",
    "Sanford",
    "Lake Mary",
    "Oviedo",
    "Winter Garden",
    "Apopka",
    "Clermont",
  ],
} as const;

// The main menu lives in lib/menu.ts.

/**
 * Price-lock announcement cutoff: Dec 31, 2026, 11:59:59 PM America/New_York
 * (EST, UTC-5, in December). The site-wide banner checks this in the browser
 * and hides itself once it passes, so no redeploy is needed. Change it here.
 */
export const priceLockEndsAt = "2026-12-31T23:59:59-05:00";

export const absolute = (path: string) => new URL(path, site.url).toString();
