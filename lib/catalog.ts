import { products, type Product } from "./data";

export type ProductFaq = { q: string; a: string };

export type ProductDetail = {
  /** Longer marketing paragraph shown on the product page. */
  intro: string;
  /** Where and how this rice is best used in Kenyan kitchens. */
  bestFor: string[];
  /** Practical cooking guidance. */
  cooking: string[];
  /** Retail and wholesale pack sizes. */
  packs: string[];
  /** Search-intent questions answered on the page (also emitted as FAQ schema). */
  faqs: ProductFaq[];
  /** Overrides for the page <title> and meta description. */
  seoTitle: string;
  seoDescription: string;
};

export const STANDARD_PACKS = [
  "2kg retail bag",
  "5kg retail bag",
  "10kg retail bag",
  "25kg wholesale sack",
  "50kg wholesale sack",
  "Private-label packing on request",
];

export const productDetails: Record<string, ProductDetail> = {
  "mwea-pishori-rice": {
    intro:
      "Mwea Pishori is Kenya's most loved aromatic rice, grown in the Mwea irrigation scheme in Kirinyaga County. Golden Sacks supplies Grade 1 Pishori — long, translucent grains with the natural fragrance and sweet, fluffy texture that make it the benchmark for Kenyan pilau, biryani and everyday wali.",
    bestFor: [
      "Kenyan pilau and biryani",
      "Everyday family meals and wali",
      "Hotels, restaurants and caterers",
      "Retail shelves and wholesale distribution",
    ],
    cooking: [
      "Rinse until the water runs clear to remove surface starch.",
      "Use roughly 1 part rice to 1.5 parts water.",
      "Bring to a boil, cover, then simmer low for 12–15 minutes.",
      "Rest off the heat for 5 minutes before fluffing with a fork.",
    ],
    packs: STANDARD_PACKS,
    faqs: [
      {
        q: "Where is Mwea Pishori rice grown?",
        a: "Mwea Pishori is grown in the Mwea irrigation scheme in Kirinyaga County, Kenya. Golden Sacks sources Grade 1 Pishori directly from partner farmers in the scheme.",
      },
      {
        q: "Is Pishori the same as basmati?",
        a: "No. Pishori is Kenya's own aromatic long grain rice with a naturally fragrant, sweet profile and fluffy cooked texture. Basmati is a longer, thinner aromatic grain — both are excellent for pilau, but Pishori is the local favourite.",
      },
    ],
    seoTitle: "Mwea Pishori Rice Supplier Kenya | Grade 1 Aromatic Rice",
    seoDescription:
      "Buy Grade 1 Mwea Pishori rice in Kenya — naturally aromatic long grain from the Mwea irrigation scheme. Wholesale and retail packs with nationwide delivery.",
  },
  "golden-basmati-rice": {
    intro:
      "Golden Basmati is our signature extra-long grain, aged for 24 months and hand-selected for consistent length and a rich, nutty aroma. It cooks up featherlight with separate, non-sticky grains — the professional standard for Kenyan pilau, biryani and biriani.",
    bestFor: [
      "Restaurant-grade pilau and biryani",
      "Special-occasion and celebration cooking",
      "Fine dining and catering",
      "Premium retail and export packing",
    ],
    cooking: [
      "Soak for 20–30 minutes for the longest, fluffiest grains.",
      "Drain, then cook 1 part rice to 1.5 parts water.",
      "Simmer covered for 8–10 minutes until tender.",
      "Avoid stirring; fluff gently with a fork once rested.",
    ],
    packs: STANDARD_PACKS,
    faqs: [
      {
        q: "What is the best basmati rice brand in Kenya?",
        a: "Golden Sacks Golden Basmati is aged for 24 months and hand-selected for extra-long grains and a nutty aroma — a favourite among Kenyan hotels, restaurants and home cooks who want consistently separate, fluffy grains.",
      },
      {
        q: "Which rice is best for pilau and biryani?",
        a: "Aged basmati is the best choice for pilau and biryani. Its long grains stay separate and absorb spices without turning sticky, giving the authentic texture Kenyan pilau is known for.",
      },
    ],
    seoTitle: "Buy Golden Basmati Rice in Kenya | 24-Month Aged Basmati",
    seoDescription:
      "Golden Sacks Golden Basmati — 24-month aged, extra-long grain basmati rice for pilau and biryani. Wholesale and retail supply across Kenya.",
  },
  "aromatic-jasmine-rice": {
    intro:
      "Aromatic Jasmine is a soft, floral Thai-style rice with a subtly sweet fragrance and a tender, slightly sticky bite. It is a versatile everyday rice that pairs beautifully with curries, stir-fries and grilled dishes.",
    bestFor: [
      "Thai, Asian and fusion dishes",
      "Curries, stir-fries and grilled meats",
      "Everyday family cooking",
      "Buffets and catering",
    ],
    cooking: [
      "Rinse gently; jasmine rice benefits from a little less water.",
      "Use 1 part rice to 1.25 parts water.",
      "Simmer covered for 12–15 minutes.",
      "Rest 5 minutes, then fluff and serve.",
    ],
    packs: STANDARD_PACKS,
    faqs: [
      {
        q: "What is the difference between jasmine and basmati rice?",
        a: "Jasmine rice is softer, slightly sticky and floral, and is common in Thai and Asian cooking. Basmati is longer, firmer and nuttier, and stays separate — which is why it is preferred for Kenyan pilau and biryani.",
      },
    ],
    seoTitle: "Aromatic Jasmine Rice Supplier Kenya | Wholesale & Retail",
    seoDescription:
      "Buy aromatic jasmine rice in Kenya — soft, floral and fragrant. Golden Sacks supplies jasmine rice wholesale and retail with nationwide delivery.",
  },
  "long-grain-white-rice": {
    intro:
      "Long Grain White is precisely milled to stay clean, fluffy and separate. This dependable, all-purpose rice is the ideal canvas for any cuisine — from Kenyan stews to pilau bases, buffets and daily meals.",
    bestFor: [
      "Everyday household cooking",
      "Buffets and institutional catering",
      "Mixed dishes, stews and casseroles",
      "Budget-friendly bulk supply",
    ],
    cooking: [
      "Rinse until water runs clear.",
      "Use 1 part rice to 1.5 parts water.",
      "Boil, cover and simmer for 12–15 minutes.",
      "Fluff with a fork and serve.",
    ],
    packs: STANDARD_PACKS,
    faqs: [
      {
        q: "What pack sizes of long grain rice do you sell in Kenya?",
        a: "Golden Sacks packs long grain white rice in 2kg, 5kg and 10kg retail bags plus 25kg and 50kg wholesale sacks, with private-label packing available on request.",
      },
    ],
    seoTitle: "Long Grain White Rice Supplier Kenya | Bulk & Wholesale",
    seoDescription:
      "Buy long grain white rice in Kenya — clean, fluffy and all-purpose. Golden Sacks supplies bulk long grain rice wholesale and retail nationwide.",
  },
  "wholesome-brown-rice": {
    intro:
      "Wholesome Brown keeps the bran intact for whole-grain goodness — a hearty, nutty flavour and satisfying chew packed with natural fibre and nutrients. A wholesome choice for health-conscious households and wellness-focused menus.",
    bestFor: [
      "Health-conscious households",
      "Wellness and vegetarian menus",
      "Meal-prep and salads",
      "High-fibre diets",
    ],
    cooking: [
      "Rinse well; brown rice needs a little more water.",
      "Use 1 part rice to 2 parts water.",
      "Simmer covered for 30–35 minutes until tender.",
      "Rest 10 minutes before fluffing.",
    ],
    packs: STANDARD_PACKS,
    faqs: [
      {
        q: "Is brown rice healthier than white rice?",
        a: "Brown rice retains the bran and germ, so it has more fibre, minerals and vitamins than white rice. Golden Sacks Wholesome Brown is whole grain and high in natural fibre.",
      },
    ],
    seoTitle: "Brown Rice Supplier Kenya | Wholesome Wholegrain Rice",
    seoDescription:
      "Buy wholesome brown rice in Kenya — whole grain, high fibre and nutty. Golden Sacks supplies brown rice wholesale and retail with nationwide delivery.",
  },
  "arborio-risotto-rice": {
    intro:
      "Arborio Risotto is plump and starch-rich, releasing its velvet slowly to create a luxuriously creamy risotto. A chef's choice for Italian cooking and premium restaurant menus across Kenya.",
    bestFor: [
      "Restaurant and chef menus",
      "Risotto and Italian cooking",
      "Premium and speciality retail",
      "Hospitality and fine-dining supply",
    ],
    cooking: [
      "Toast the dry grains in oil or butter before adding liquid.",
      "Add warm stock a ladle at a time, stirring gently.",
      "Cook 18–20 minutes until creamy but al dente.",
      "Finish with butter and parmesan off the heat.",
    ],
    packs: STANDARD_PACKS,
    faqs: [
      {
        q: "Do you supply speciality rice to restaurants in Kenya?",
        a: "Yes. Golden Sacks supplies Arborio risotto rice and other speciality varieties to hotels, restaurants and caterers across Kenya, with volume pricing and scheduled deliveries.",
      },
    ],
    seoTitle: "Arborio Risotto Rice Supplier Kenya | Restaurant Grade",
    seoDescription:
      "Buy Arborio risotto rice in Kenya — plump, starch-rich grains for creamy risotto. Golden Sacks supplies restaurant-grade speciality rice nationwide.",
  },
  "ruby-red-cargo-rice": {
    intro:
      "Ruby Red Cargo is an heirloom red rice with a striking natural hue, earthy depth and a satisfying bite. As beautiful on the plate as it is nourishing, it brings colour and character to modern menus.",
    bestFor: [
      "Modern and fine-dining menus",
      "Health bowls and salads",
      "Speciality and premium retail",
      "Chefs seeking distinctive grains",
    ],
    cooking: [
      "Rinse gently and drain.",
      "Use 1 part rice to 2 parts water.",
      "Simmer covered for 30–35 minutes.",
      "Fluff and serve; ideal in bowls and plates.",
    ],
    packs: STANDARD_PACKS,
    faqs: [
      {
        q: "What is heirloom red rice?",
        a: "Heirloom red rice is a traditional, unpolished rice with a natural red bran layer, giving it an earthy flavour and antioxidant-rich colour. Golden Sacks Ruby Red Cargo is a striking, nourishing heirloom variety.",
      },
    ],
    seoTitle: "Ruby Red Cargo Rice Kenya | Heirloom Red Rice Supplier",
    seoDescription:
      "Buy heirloom ruby red cargo rice in Kenya — bold colour, earthy flavour and a firm bite. Golden Sacks supplies speciality red rice nationwide.",
  },
};

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}
