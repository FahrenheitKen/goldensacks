export type Location = {
  slug: string;
  city: string;
  county: string;
  region: string;
  /** Short intro used on cards and in meta descriptions. */
  summary: string;
  /** Unique, substantive copy so each page earns its ranking. */
  intro: string;
  /** Neighbourhoods / towns served within the region. */
  areas: string[];
  /** Local demand drivers — what buyers in this market order most. */
  highlights: string[];
  seoTitle: string;
  seoDescription: string;
};

export const locations: Location[] = [
  {
    slug: "nairobi",
    city: "Nairobi",
    county: "Nairobi County",
    region: "Kenya's capital and largest commercial market",
    summary:
      "Wholesale and retail rice supply across Nairobi — Westlands, Kilimani, Karen, Eastleigh, Industrial Area and beyond.",
    intro:
      "Nairobi is Kenya's largest rice market, home to hotels, restaurants, supermarkets, catering companies and institutional buyers. Golden Sacks supplies Pishori, basmati, jasmine and long grain rice to businesses across the city, with scheduled deliveries for high-volume kitchens and reliable retail packs for homes and delis. Whether you run a single restaurant in Kilimani or a distribution business in Industrial Area, we can set up a supply schedule that keeps your shelves and store-room stocked.",
    areas: [
      "Westlands",
      "Kilimani",
      "Karen",
      "Eastleigh",
      "Kasarani",
      "Industrial Area",
      "Ruaka",
      "Ngong Road",
    ],
    highlights: [
      "Bulk supply for hotels, restaurants and catering",
      "Wholesale pricing for distributors and supermarkets",
      "Same-city delivery on scheduled routes",
      "Private-label packing for Nairobi retail brands",
    ],
    seoTitle: "Rice Suppliers in Nairobi | Wholesale & Retail Rice Delivery",
    seoDescription:
      "Golden Sacks supplies Pishori, basmati and jasmine rice to Nairobi hotels, restaurants, supermarkets and homes. Wholesale and retail rice with city-wide delivery.",
  },
  {
    slug: "mombasa",
    city: "Mombasa",
    county: "Mombasa County",
    region: "Kenya's coastal port and trade hub",
    summary:
      "Rice supply to Mombasa's hospitality, retail and food-service businesses along the coast.",
    intro:
      "Mombasa's port and tourism economy make it a natural home for the rice trade. Golden Sacks supplies coastal hotels, restaurants, supermarkets and food-service operators with premium aromatic and long grain rice, backed by volumes suited to high-season demand. From Nyali to Likoni and the wider coast, we help Mombasa businesses source consistent, KEBS-conscious rice at wholesale rates.",
    areas: ["Nyali", "Bamburi", "Likoni", "Mtwapa", "Diani", "Malindi", "Kilifi"],
    highlights: [
      "Coastal hospitality and resort supply",
      "Food-service and catering volumes",
      "Retail packs for supermarkets and dukas",
      "Wholesale pricing for coastal distributors",
    ],
    seoTitle: "Rice Suppliers in Mombasa | Wholesale Rice Delivery Coast",
    seoDescription:
      "Golden Sacks supplies premium rice to Mombasa hotels, restaurants, supermarkets and distributors. Wholesale and retail Pishori, basmati and jasmine rice on the coast.",
  },
  {
    slug: "kisumu",
    city: "Kisumu",
    county: "Kisumu County",
    region: "Western Kenya and the Lake Victoria region",
    summary:
      "Rice supply across Kisumu and western Kenya for retail, wholesale and hospitality.",
    intro:
      "Kisumu is the commercial centre of western Kenya and the wider Lake Victoria region. Golden Sacks supplies rice to Kisumu retailers, wholesalers, hotels and caterers, connecting lake-region buyers with premium aromatic and long grain varieties in retail and bulk packs. With regular distribution into the western corridor, we keep shops and kitchens supplied without the need to source through multiple middlemen.",
    areas: ["Kisumu CBD", "Milimani", "Mamboleo", "Ahero", "Maseno", "Kondele"],
    highlights: [
      "Distribution into western Kenya",
      "Wholesale for traders and dukas",
      "Hospitality and event catering supply",
      "Retail packs for local supermarkets",
    ],
    seoTitle: "Rice Suppliers in Kisumu | Wholesale Rice Western Kenya",
    seoDescription:
      "Golden Sacks supplies premium rice to Kisumu retailers, wholesalers, hotels and caterers. Wholesale and retail Pishori, basmati and long grain rice in western Kenya.",
  },
  {
    slug: "nakuru",
    city: "Nakuru",
    county: "Nakuru County",
    region: "Rift Valley's commercial centre",
    summary:
      "Wholesale and retail rice supply across Nakuru and the Rift Valley.",
    intro:
      "Nakuru serves as the commercial hub of the Rift Valley, with a growing network of supermarkets, wholesalers and hospitality businesses. Golden Sacks supplies premium rice to Nakuru traders and kitchens, offering wholesale volumes and dependable retail packs. Our Rift Valley distribution helps retailers and food businesses source consistently graded rice at competitive rates.",
    areas: ["Nakuru CBD", "Milimani", "Naka", "Naivasha", "Gilgil", "Njoro"],
    highlights: [
      "Wholesale for Rift Valley traders",
      "Supermarket and retail supply",
      "Hospitality and catering volumes",
      "Scheduled regional deliveries",
    ],
    seoTitle: "Rice Suppliers in Nakuru | Wholesale Rice Rift Valley",
    seoDescription:
      "Golden Sacks supplies premium rice to Nakuru wholesalers, supermarkets, hotels and retailers. Wholesale and retail Pishori, basmati and long grain rice in the Rift Valley.",
  },
  {
    slug: "eldoret",
    city: "Eldoret",
    county: "Uasin Gishu County",
    region: "Western highlands and North Rift",
    summary:
      "Rice supply to Eldoret traders, institutions and food businesses.",
    intro:
      "Eldoret anchors Kenya's North Rift economy, with strong retail, institutional and hospitality demand. Golden Sacks supplies rice to Eldoret shops, wholesalers, institutions and restaurants, providing reliable volumes of aromatic and long grain varieties. Our distribution into the North Rift keeps shelves stocked and kitchens supplied all year round.",
    areas: ["Eldoret CBD", "Elgon View", "Langas", "Kapsabet", "Iten", "Kitale"],
    highlights: [
      "Institutional and school supply",
      "Wholesale for North Rift traders",
      "Retail packs for local shops",
      "Hospitality and catering volumes",
    ],
    seoTitle: "Rice Suppliers in Eldoret | Wholesale Rice North Rift",
    seoDescription:
      "Golden Sacks supplies premium rice to Eldoret wholesalers, institutions, hotels and retailers. Wholesale and retail Pishori, basmati and long grain rice in the North Rift.",
  },
  {
    slug: "thika",
    city: "Thika",
    county: "Kiambu County",
    region: "Kiambu industrial corridor",
    summary:
      "Rice supply across Thika, Kiambu and the fast-growing industrial corridor.",
    intro:
      "Thika and the wider Kiambu corridor combine industrial activity with dense residential markets — a natural fit for both wholesale and retail rice supply. Golden Sacks serves Thika traders, supermarkets and caterers with premium Pishori, basmati and long grain rice, backed by the same grading and packing standards we apply nationwide.",
    areas: ["Thika Town", "Juja", "Ruiru", "Kiambu", "Gatundu", "Kenol"],
    highlights: [
      "Wholesale for corridor traders",
      "Retail and supermarket supply",
      "Industrial canteen and catering volumes",
      "Regular Nairobi-corridor deliveries",
    ],
    seoTitle: "Rice Suppliers in Thika | Wholesale Rice Kiambu",
    seoDescription:
      "Golden Sacks supplies premium rice to Thika, Juja, Ruiru and Kiambu traders, supermarkets and caterers. Wholesale and retail rice with reliable delivery.",
  },
];

export function getLocation(slug: string): Location | undefined {
  return locations.find((l) => l.slug === slug);
}
