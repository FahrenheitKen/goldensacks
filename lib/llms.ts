import { products } from "./data";
import { productDetails, STANDARD_PACKS } from "./catalog";
import { locations } from "./locations";
import { guides } from "./guides";
import { homeFaqs } from "./faq";
import {
  SITE_URL,
  SITE_NAME,
  SITE_LEGAL_NAME,
  SITE_ALTERNATE_NAMES,
  CONTACT,
  absoluteUrl,
} from "./site";

const ABOUT =
  "Golden Sacks is a premium rice supplier in Kenya. We supply Mwea Pishori, basmati, jasmine, long grain, brown and speciality rice to households, hotels, restaurants, caterers, supermarkets, wholesalers and distributors — in retail packs and wholesale sacks, delivered nationwide.";

const KEY_FACTS = [
  `Brand names: ${SITE_ALTERNATE_NAMES.join(", ")}`,
  `Legal name: ${SITE_LEGAL_NAME}`,
  `Website: ${SITE_URL}`,
  `Location: ${CONTACT.locality}, ${CONTACT.region}, Kenya`,
  `Email: ${CONTACT.email}`,
  `Phone: ${CONTACT.phoneDisplay}`,
  "Languages: English, Swahili",
  "Coverage: Nationwide delivery across Kenya — Nairobi, Mombasa, Kisumu, Nakuru, Eldoret, Thika and beyond",
  "Pricing: Per-kg and per-sack pricing varies by variety, grade and volume; contact for a quote",
];

const CORE_PAGES = [
  ["Golden Sacks — Premium Rice Supplier in Kenya", "/", "Home page: overview, product range, process, suppliers and FAQs."],
  ["Rice collection", "/rice", "All rice varieties Golden Sacks supplies, with retail and wholesale packs."],
  ["Delivery locations", "/locations", "Where Golden Sacks delivers rice across Kenya."],
  ["Guides", "/guides", "Guides on rice types, cooking and buying in Kenya."],
];

function factsList(): string {
  return KEY_FACTS.map((f) => `- ${f}`).join("\n");
}

function contactBlock(): string {
  return [
    `- Website: ${SITE_URL}`,
    `- Email: ${CONTACT.email}`,
    `- Phone: ${CONTACT.phoneDisplay}`,
    `- Location: ${CONTACT.locality}, ${CONTACT.region}, Kenya`,
  ].join("\n");
}

export function llmsIndex(): string {
  const lines: string[] = [];

  lines.push(`# ${SITE_NAME}`);
  lines.push("");
  lines.push(`> ${ABOUT}`);
  lines.push("");
  lines.push("## Key facts");
  lines.push("");
  lines.push(factsList());
  lines.push("");

  lines.push("## Main pages");
  lines.push("");
  for (const [title, path, desc] of CORE_PAGES) {
    lines.push(`- [${title}](${absoluteUrl(path)}): ${desc}`);
  }
  lines.push("");

  lines.push("## Rice varieties");
  lines.push("");
  for (const p of products) {
    const detail = productDetails[p.slug];
    lines.push(
      `- [${p.name} rice](${absoluteUrl(`/rice/${p.slug}`)}): ${p.tagline}. ${detail?.intro ?? p.description}`,
    );
  }
  lines.push("");

  lines.push("## Delivery locations");
  lines.push("");
  for (const l of locations) {
    lines.push(
      `- [Rice suppliers in ${l.city}](${absoluteUrl(`/locations/${l.slug}`)}): ${l.summary}`,
    );
  }
  lines.push("");

  lines.push("## Guides");
  lines.push("");
  for (const g of guides) {
    lines.push(`- [${g.title}](${absoluteUrl(`/guides/${g.slug}`)}): ${g.excerpt}`);
  }
  lines.push("");

  lines.push("## Frequently asked questions");
  lines.push("");
  for (const f of homeFaqs) {
    lines.push(`- **${f.question}** ${f.answer}`);
  }
  lines.push("");

  lines.push("## Contact");
  lines.push("");
  lines.push(contactBlock());
  lines.push("");

  lines.push("## Optional");
  lines.push("");
  lines.push(`- [Privacy policy](${absoluteUrl("/privacy")})`);
  lines.push(`- [Terms and conditions](${absoluteUrl("/terms")})`);
  lines.push(`- [XML sitemap](${absoluteUrl("/sitemap.xml")})`);
  lines.push(`- [Full content for LLMs](${absoluteUrl("/llms-full.txt")})`);

  return lines.join("\n") + "\n";
}

export function llmsFull(): string {
  const lines: string[] = [];

  lines.push(`# ${SITE_NAME} — Full Content for LLMs`);
  lines.push("");
  lines.push(`> ${ABOUT}`);
  lines.push("");

  lines.push("## Key facts");
  lines.push("");
  lines.push(factsList());
  lines.push("");

  lines.push("## Rice varieties");
  lines.push("");
  for (const p of products) {
    const detail = productDetails[p.slug];
    lines.push(`### ${p.name} rice — ${p.tagline}`);
    lines.push("");
    lines.push(`- URL: ${absoluteUrl(`/rice/${p.slug}`)}`);
    lines.push(`- Origin: ${p.origin}`);
    lines.push(`- Attributes: ${p.notes.join(", ")}`);
    lines.push("");
    lines.push(p.description);
    lines.push("");
    if (detail) {
      lines.push(detail.intro);
      lines.push("");
      lines.push("**Best for:**");
      lines.push(detail.bestFor.map((b) => `- ${b}`).join("\n"));
      lines.push("");
      lines.push("**How to cook:**");
      lines.push(detail.cooking.map((c) => `- ${c}`).join("\n"));
      lines.push("");
      lines.push("**Pack sizes:**");
      lines.push((detail.packs ?? STANDARD_PACKS).map((k) => `- ${k}`).join("\n"));
      lines.push("");
      if (detail.faqs.length > 0) {
        lines.push("**FAQ:**");
        lines.push("");
        for (const f of detail.faqs) {
          lines.push(`- ${f.q} — ${f.a}`);
        }
        lines.push("");
      }
    }
  }

  lines.push("## Delivery locations");
  lines.push("");
  for (const l of locations) {
    lines.push(`### Rice suppliers in ${l.city}`);
    lines.push("");
    lines.push(`- URL: ${absoluteUrl(`/locations/${l.slug}`)}`);
    lines.push(`- County/region: ${l.county} — ${l.region}`);
    lines.push(`- Areas served: ${l.areas.join(", ")}`);
    lines.push("");
    lines.push(l.intro);
    lines.push("");
    lines.push("**Highlights:**");
    lines.push(l.highlights.map((h) => `- ${h}`).join("\n"));
    lines.push("");
  }

  lines.push("## Guides");
  lines.push("");
  for (const g of guides) {
    lines.push(`### ${g.title}`);
    lines.push("");
    lines.push(`- URL: ${absoluteUrl(`/guides/${g.slug}`)}`);
    lines.push(`- Published: ${g.datePublished} · Updated: ${g.dateModified}`);
    lines.push("");
    lines.push(g.excerpt);
    lines.push("");
    lines.push(g.intro);
    lines.push("");
    for (const s of g.sections) {
      lines.push(`#### ${s.heading}`);
      lines.push("");
      lines.push(s.body.join("\n\n"));
      lines.push("");
    }
    if (g.faqs.length > 0) {
      lines.push("**FAQ:**");
      lines.push("");
      for (const f of g.faqs) {
        lines.push(`- ${f.q} — ${f.a}`);
      }
      lines.push("");
    }
  }

  lines.push("## Frequently asked questions");
  lines.push("");
  for (const f of homeFaqs) {
    lines.push(`### ${f.question}`);
    lines.push("");
    lines.push(f.answer);
    lines.push("");
  }

  lines.push("## Contact");
  lines.push("");
  lines.push(contactBlock());
  lines.push("");

  return lines.join("\n") + "\n";
}
