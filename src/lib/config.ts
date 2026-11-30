// Single source of truth for business info, URLs, and tracking IDs.
// Update values here rather than editing strings across many pages.

/**
 * WITH the www — that is what Vercel actually serves. The apex 308s to it
 * (Vercel's "Redirect apex domains to www", set when the domain was added
 * 2026-08-23), so an apex canonical points every page at a URL that redirects,
 * and every sitemap entry becomes a "Page with redirect" in Search Console.
 *
 * Caught right after the DNS cutover the same day: canonicals and the sitemap
 * were emitting the apex while the site served on www. BDF has the same
 * www-serving shape and the same rule.
 *
 * If the apex is ever made the serving host instead, change this too — nothing
 * derives it from Vercel.
 */
export const BASE_URL = "https://www.nestglowco.com";

export const BUSINESS = {
  name: "NestGlow Co",
  legalName: "NestGlow Co LLC",
  // "Homes and businesses" until 2026-08-22 — changed because Caroline does not sell
  // commercial cleaning. Short-term rentals are the second real service, not offices.
  // Middlesex dropped 2026-10-11: Lucas, 10-09, "based in Long Branch, serves Monmouth
  // and Ocean County". The ZIP router (zipToCounty.ts) still accepts Middlesex ZIPs on
  // purpose until Caroline says she turns those jobs down.
  tagline: "Cleaning you can trust. Homes and short-term rentals across Monmouth and Ocean County.",
  phone: "(732) 614-0192",
  phoneHref: "tel:+17326140192",
  smsHref: "sms:+17326140192",
  email: "nestglowco@gmail.com",
  emailHref: "mailto:nestglowco@gmail.com",
  yearFounded: 2026, // the company. Caroline's "10+ years of experience" dates from 2015-2016 (Lucas, 2026-11-30)
  address: {
    // NestGlow is home-based — no public street address for the site
    locality: "Long Branch", // where the business is based (Lucas, 2026-10-09); was Neptune City
    region: "NJ",
    country: "US",
  },
  areaServed: ["Monmouth County, NJ", "Ocean County, NJ"],
  socials: {
    instagram: "https://instagram.com/nestglowco",
    // Add others as they are set up
  },
} as const;

export const TRACKING = {
  // ONE id, on purpose. GA4 and Google Ads conversions are configured as tags
  // INSIDE the GTM container on every Summit Media build — they are never loaded
  // from the site directly, so there is no ga4Id / googleAdsId here to fill in.
  // Every event on this site pushes to `dataLayer` and GTM routes it onward.
  //
  // ⚠️ DO NOT PASTE GTM'S INSTALL SNIPPET ANYWHERE. `layout.tsx` already
  // renders both halves of it — the loader script and the <noscript> iframe —
  // gated on this value. Setting the ID here IS the install. Adding the snippet
  // on top loads the container twice, which double-counts every conversion.
  // Same rule and the same warning as BDF.
  //
  // Container added 2026-08-27 (Lucas). Blank would mean tracking off entirely.
  gtmId: "GTM-K85T24PZ",
} as const;

/**
 * ⚠️ DEAD AS OF 2026-08-29 — the live lead path does not touch Formspree.
 *
 * `/api/lead` now writes a Google Sheet via Apps Script. Formspree was removed
 * because it silently drops near-duplicate submissions AND because nobody has
 * the account, so neither its spam rules nor its quota could be inspected. The
 * full reasoning is in `src/lib/sheet.ts`.
 *
 * This block only still exists because `BookingForm.tsx` references it, and
 * that component is itself orphaned — the `/book` route went in the 2026-08-22
 * lean cut and nothing imports the form any more. Delete both together;
 * removing this alone breaks the build.
 */
export const FORMS = {
  booking: "https://formspree.io/f/xnngyenw",
  quickQuote: "",
} as const;
