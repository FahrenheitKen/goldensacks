import type { MetadataRoute } from "next";
import { products } from "@/lib/data";
import { unsplash, PHOTOS } from "@/lib/images";

const canonical = "https://goldensack.co.ke";

/**
 * Next.js does not XML-escape sitemap values, so any raw `&` would produce
 * invalid XML. Escape them here.
 */
const xml = (url: string) => url.replace(/&/g, "&amp;");

const images = [
  `${canonical}/logo.png`,
  unsplash(PHOTOS.heroField, 2000, 75),
  unsplash(PHOTOS.grainsMacro, 1100, 80),
  unsplash(PHOTOS.fieldTerrace, 500, 75),
  unsplash(PHOTOS.bowlSteam, 900, 80),
  ...products.map((p) => unsplash(p.photo, 800, 78)),
].map(xml);

// Fixed build date so <lastmod> only changes when content actually ships.
const lastModified = new Date(process.env.SITE_BUILD_TIME ?? Date.now());

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: canonical,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
      images,
    },
    {
      url: `${canonical}/privacy`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${canonical}/terms`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
