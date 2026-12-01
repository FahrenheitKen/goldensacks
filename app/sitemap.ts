import type { MetadataRoute } from "next";
import { products } from "@/lib/data";
import { locations } from "@/lib/locations";
import { guides } from "@/lib/guides";
import { unsplash, PHOTOS } from "@/lib/images";
import { SITE_URL } from "@/lib/site";

/**
 * Next.js does not XML-escape sitemap values, so any raw `&` would produce
 * invalid XML. Escape them here.
 */
const xml = (url: string) => url.replace(/&/g, "&amp;");

const homeImages = [
  `${SITE_URL}/logo.png`,
  unsplash(PHOTOS.heroField, 2000, 75),
  unsplash(PHOTOS.grainsMacro, 1100, 80),
  unsplash(PHOTOS.fieldTerrace, 500, 75),
  unsplash(PHOTOS.bowlSteam, 900, 80),
  ...products.map((p) => unsplash(p.photo, 800, 78)),
].map(xml);

// Fixed build date so <lastmod> only changes when content actually ships.
const lastModified = new Date(process.env.SITE_BUILD_TIME ?? Date.now());
const guideDate = (iso: string) => new Date(iso);

export default function sitemap(): MetadataRoute.Sitemap {
  const productEntries = products.map((p) => ({
    url: `${SITE_URL}/rice/${p.slug}`,
    lastModified,
    changeFrequency: "weekly" as const,
    priority: 0.8,
    images: [xml(unsplash(p.photo, 1000, 80))],
  }));

  const locationEntries = locations.map((l) => ({
    url: `${SITE_URL}/locations/${l.slug}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const guideEntries = guides.map((g) => ({
    url: `${SITE_URL}/guides/${g.slug}`,
    lastModified: guideDate(g.dateModified),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [
    {
      url: SITE_URL,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
      images: homeImages,
    },
    {
      url: `${SITE_URL}/rice`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
      images: products.map((p) => xml(unsplash(p.photo, 800, 78))),
    },
    ...productEntries,
    {
      url: `${SITE_URL}/locations`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    ...locationEntries,
    {
      url: `${SITE_URL}/guides`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    },
    ...guideEntries,
    {
      url: `${SITE_URL}/privacy`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/terms`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
