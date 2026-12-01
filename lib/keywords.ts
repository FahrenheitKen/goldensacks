// Kenyan Rice SEO Keyword Research
// Researched against live SERPs: Jumia KE, Naivas, Eastmatt, KAMIS (Ministry of
// Agriculture), Mwea Rice Mills / National Irrigation Authority, Agrisoko,
// Selina Wamucii, Food Security Portal, plus B2B competitors (Sarvot/Golden Tusks,
// Tribema Grains, Raki Industries, Flamingoo Foods, Mwea Rice).

// Tier 1 — Head terms (highest volume, anchor the homepage title/H1)
export const primaryKeywords = [
  "pishori rice Kenya",
  "buy rice online Kenya",
  "rice supplier Kenya",
  "basmati rice Kenya",
  "wholesale rice Kenya",
  "rice prices in Kenya",
  "long grain rice Kenya",
  "jasmine rice Kenya",
  "best rice brand Kenya",
  "golden sacks rice Kenya",
];

// Tier 2 — Commercial long-tail (product pages, FAQ, product copy)
export const secondaryKeywords = [
  "mwea pishori rice",
  "pure pishori rice",
  "pishori rice 5kg price",
  "aromatic rice Kenya",
  "bulk rice suppliers in Kenya",
  "rice distributors Kenya",
  "where to buy basmati rice in Kenya",
  "grade 1 rice Kenya",
  "KEBS certified rice Kenya",
  "rice pack sizes 2kg 5kg 10kg 25kg Kenya",
  "25kg rice sack price Kenya",
  "best rice for pilau Kenya",
  "biryani rice Kenya",
  "rice for hotels and restaurants Kenya",
  "private label rice supplier Kenya",
  "rice wholesalers in Nairobi",
];

// Tier 3 — Local / geo (Nairobi + secondary cities + neighbourhoods)
export const localKeywords = [
  "rice suppliers Nairobi",
  "rice wholesale Nairobi",
  "buy rice Nairobi",
  "rice delivery Nairobi",
  "rice suppliers Mombasa",
  "rice suppliers Kisumu",
  "rice suppliers Nakuru",
  "rice suppliers Eldoret",
  "rice suppliers Thika",
  "rice suppliers Meru",
  "rice Westlands Kilimani Karen Eastleigh",
  "Kenyan rice brands",
];

// Tier 4 — Informational / voice (FAQ + supporting content)
export const contentKeywords = [
  "types of rice in Kenya",
  "Kenya rice varieties",
  "how to cook pishori rice",
  "difference between pishori and basmati rice",
  "what is pishori rice",
  "difference between basmati and jasmine rice",
  "best rice for biryani Kenya",
  "rice farming in Kenya",
  "Mwea irrigation scheme rice",
];

// Pack-size keywords buyers actually search (Jumia/Naivas category pattern)
export const packSizeKeywords = [
  "rice 1kg price Kenya",
  "rice 2kg price Kenya",
  "rice 5kg price Kenya",
  "rice 10kg price Kenya",
  "rice 25kg price Kenya",
  "rice 50kg wholesale Kenya",
];

// Market facts verified during research (update periodically — do not hardcode
// exact prices into visible copy, use "request a quote" instead):
// - Mwea Rice Mills ex-factory aromatic Pishori: ~KES 200–210/kg (NIA, 2026)
// - KAMIS Nairobi rice retail reference: ~KES 489/kg (variety dependent)
// - Jumia Mwea Pishori 5kg Grade 1: ~KES 2,710–3,750; 2kg: ~KES 534–2,160
// - Naivas Pishori 5kg: ~KES 999–1,274; Pishori 2kg: ~KES 465–547
// - Naivas Basmati 5kg: ~KES 999–1,649; Long grain 5kg: ~KES 740–799
// - Kenyan varieties shoppers filter by: Pishori, Komboka, Sindano, Mpunga,
//   Biryani/Biriani, plus imports: 1121/Pusa/Sugandha/Sarbati basmati,
//   IR64 parboiled, Sona Masuri, Thai jasmine.

// Where keywords are implemented:
// - app/layout.tsx              → title, description, keywords meta, OG/Twitter
// - app/page.tsx                → home ItemList catalog schema
// - components/Hero.tsx         → H1 + intro paragraph (brand in eyebrow)
// - components/About.tsx        → H2 + body copy
// - components/Products.tsx     → H2 + product cards (links to /rice/[slug])
// - components/Faq.tsx          → FAQPage schema (question phrasing = search queries)
// - app/rice/page.tsx           → collection index (CollectionPage + ItemList)
// - app/rice/[slug]/page.tsx    → product pages (Product + Offer + FAQ schema)
// - app/locations/[city]/page.tsx → local/geo pages (Service + areaServed)
// - app/guides/[slug]/page.tsx  → informational guides (Article + FAQ schema)
// - lib/data.ts                 → product names/descriptions/slugs
// - lib/catalog.ts              → per-product page copy, packs, cooking, FAQs
// - lib/locations.ts            → city landing-page copy
// - lib/guides.ts               → informational guide content
// - lib/site.ts                 → brand name, alternate names (Goldensacks), NAP
// - components/StructuredData.tsx → Organization/WebSite/LocalBusiness schema

// Strategy notes:
// - "Pishori rice" is the single biggest gap vs. Jumia/Naivas/Eastmatt —
//   it must appear in H1-supporting copy, products and FAQ.
// - Commercial intent (buy, wholesale, supplier, distributor, price, bulk)
//   outranks informational volume for this business.
// - Avoid publishing volatile per-kg prices; target price queries with
//   "request a quote" answers that still contain the keyword phrase.
