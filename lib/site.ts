/**
 * Central site configuration — single source of truth for URL, brand naming
 * and NAP (name, address, phone) data used across metadata and structured data.
 */

export const SITE_URL = "https://goldensack.co.ke";

export const SITE_NAME = "Golden Sacks";

/** Registered/legal entity name. */
export const SITE_LEGAL_NAME = "Golden Sacks Entreprises";

/**
 * Alternate names search engines should associate with the brand — includes the
 * one-word "Goldensacks" spelling people actually type into search boxes.
 */
export const SITE_ALTERNATE_NAMES = [
  "Golden Sacks Kenya",
  "Goldensacks",
  "Golden Sacks Rice",
  "Golden Sacks Rice Kenya",
];

export const CONTACT = {
  phone: "+254700000000",
  phoneDisplay: "+254 700 000 000",
  email: "sales@goldensack.co.ke",
  locality: "Nairobi",
  region: "Nairobi",
  country: "KE",
  /**
   * Social / authoritative profiles. Add real profile URLs here as they are
   * created (Facebook, Instagram, LinkedIn, Google Business Profile…) — they
   * are emitted as schema.org `sameAs` and strengthen brand entity signals.
   */
  sameAs: [] as string[],
} as const;

/** Absolute URL helper for canonicals, sitemaps and structured data. */
export function absoluteUrl(path = "/"): string {
  return new URL(path, SITE_URL).toString();
}
