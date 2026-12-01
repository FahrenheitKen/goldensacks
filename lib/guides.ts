export type GuideSection = { heading: string; body: string[] };

export type Guide = {
  slug: string;
  title: string;
  /** Short standfirst shown under the H1 and in cards. */
  excerpt: string;
  datePublished: string;
  dateModified: string;
  intro: string;
  sections: GuideSection[];
  faqs: { q: string; a: string }[];
  seoTitle: string;
  seoDescription: string;
};

export const guides: Guide[] = [
  {
    slug: "types-of-rice-in-kenya",
    title: "Types of Rice in Kenya: A Complete Guide",
    excerpt:
      "Pishori, basmati, jasmine, long grain, brown and more — what each Kenyan rice variety is, how it cooks and which to buy.",
    datePublished: "2026-10-10",
    dateModified: "2026-10-10",
    intro:
      "Kenya is one of Africa's fastest-growing rice markets, and shelves now carry everything from locally grown Mwea Pishori to imported basmati, jasmine and long grain rice. This guide explains the main types of rice in Kenya, how they differ, and how to choose the right variety for your kitchen or business.",
    sections: [
      {
        heading: "Pishori rice",
        body: [
          "Pishori is Kenya's signature aromatic long grain rice, grown mainly in the Mwea irrigation scheme in Kirinyaga County. It has a natural fragrance, a sweet flavour and a fluffy texture, and is the local favourite for pilau, biryani and everyday wali. Grade 1 Pishori is the premium grade, with fewer broken grains and a cleaner, more uniform appearance.",
        ],
      },
      {
        heading: "Basmati rice",
        body: [
          "Basmati is a long, slender aromatic rice traditionally grown in the Himalayan foothills of India and Pakistan. It is prized for grains that elongate on cooking and stay separate and fluffy — which is why aged basmati is the professional choice for pilau and biryani. The longer it is aged, the more the grains firm up and the stronger the nutty aroma becomes.",
        ],
      },
      {
        heading: "Jasmine rice",
        body: [
          "Jasmine is a soft, floral aromatic rice common in Thai and Southeast Asian cooking. It has a subtly sweet fragrance and a tender, slightly sticky bite, making it ideal for curries, stir-fries and grilled dishes rather than for fluffy pilau.",
        ],
      },
      {
        heading: "Long grain white rice",
        body: [
          "Long grain white rice is the versatile, all-purpose option: precisely milled grains that stay separate and fluffy with a neutral flavour. It is the dependable base for stews, buffets and everyday family meals, and the most economical choice for bulk and institutional supply.",
        ],
      },
      {
        heading: "Brown rice",
        body: [
          "Brown rice retains the bran and germ, so it has more fibre and nutrients than white rice. It has a nutty flavour and a firmer, chewier texture, and is popular with health-conscious households and wellness menus. It needs slightly more water and a longer cooking time than white rice.",
        ],
      },
      {
        heading: "Speciality rice",
        body: [
          "Beyond the staples, speciality varieties such as Arborio for creamy risotto and heirloom Ruby Red Cargo bring colour and character to modern menus. These are most often bought by restaurants, chefs and premium retailers.",
        ],
      },
      {
        heading: "Which rice should you buy?",
        body: [
          "For Kenyan pilau, biryani and the classic local taste, choose Grade 1 Pishori or aged basmati. For everyday cooking and the best value, long grain white rice is hard to beat. For Asian dishes pick jasmine, for healthier plates choose brown, and for restaurant menus consider speciality varieties like Arborio. Golden Sacks supplies all of these in retail and wholesale packs, delivered across Kenya.",
        ],
      },
    ],
    faqs: [
      {
        q: "What types of rice does Golden Sacks sell?",
        a: "Golden Sacks sells Mwea Pishori, Golden Basmati, Aromatic Jasmine, Long Grain White, Wholesome Brown, Arborio Risotto and Ruby Red Cargo — all graded, sorted and sealed for freshness.",
      },
      {
        q: "Which rice is most popular in Kenya?",
        a: "Pishori is the most popular rice in Kenya, especially for pilau and biryani. It is grown locally in the Mwea irrigation scheme and is prized for its natural aroma and fluffy texture.",
      },
    ],
    seoTitle: "Types of Rice in Kenya: Pishori, Basmati, Jasmine & More",
    seoDescription:
      "A complete guide to the types of rice in Kenya — Pishori, basmati, jasmine, long grain, brown and speciality rice, with how each one cooks and which to buy.",
  },
  {
    slug: "pishori-vs-basmati-rice",
    title: "Pishori vs Basmati Rice: What's the Difference?",
    excerpt:
      "Two aromatic long grain rices, two very different kitchens. Here's how Pishori and basmati compare — and which to use for pilau, biryani and everyday meals.",
    datePublished: "2026-10-10",
    dateModified: "2026-10-10",
    intro:
      "Pishori and basmati are the two aromatic long grain rices that dominate Kenyan kitchens, and they are often confused. While both are fragrant and cook up beautifully, they have different origins, textures and best uses. Here's how they compare.",
    sections: [
      {
        heading: "Origin",
        body: [
          "Pishori is Kenya's own aromatic rice, grown mainly in the Mwea irrigation scheme in Kirinyaga County. Basmati is a long, slender aromatic rice traditionally grown in the Himalayan foothills of India and Pakistan. So while basmati is imported, Pishori supports local Kenyan farmers.",
        ],
      },
      {
        heading: "Grain length and shape",
        body: [
          "Basmati grains are notably longer and thinner, and they elongate significantly when cooked — a quality chefs look for in pilau. Pishori grains are long but a little shorter and fuller, with a slightly softer cooked texture.",
        ],
      },
      {
        heading: "Aroma and flavour",
        body: [
          "Both are aromatic, but in different ways. Basmati has a distinctive nutty, almost savoury fragrance that intensifies with ageing. Pishori has a naturally sweet, floral aroma that many Kenyans associate with home cooking.",
        ],
      },
      {
        heading: "Cooked texture",
        body: [
          "Aged basmati cooks up especially light, dry and separate, with grains that stay distinct — ideal when you want the classic fluffy pilau. Pishori cooks soft and fluffy with a tender bite, absorbing flavour readily while still staying fairly separate.",
        ],
      },
      {
        heading: "Best uses",
        body: [
          "Choose basmati for restaurant-grade pilau, biryani and special-occasion cooking where separate, elongated grains matter. Choose Pishori for the authentic local taste in everyday wali, pilau and family meals — and as a proudly Kenyan option.",
        ],
      },
      {
        heading: "Price and value",
        body: [
          "Aged basmati typically costs more than Pishori because it is imported and aged for longer. Pishori offers excellent value as a locally grown premium rice. Golden Sacks supplies both in retail packs and wholesale sacks, so you can price and stock whichever your customers prefer.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is Pishori rice the same as basmati?",
        a: "No. Pishori is Kenya's own aromatic long grain rice, grown in the Mwea irrigation scheme, while basmati is a longer, thinner aromatic rice imported from India and Pakistan. They have different textures and aromas.",
      },
      {
        q: "Which is better for pilau — Pishori or basmati?",
        a: "Both work, but aged basmati is the professional favourite for pilau and biryani because its long grains stay separate and absorb spices without becoming sticky. Pishori gives a fragrant, fluffy result with the authentic local taste.",
      },
    ],
    seoTitle: "Pishori vs Basmati Rice: Difference, Taste & Best Uses",
    seoDescription:
      "Pishori vs basmati rice explained — origin, grain length, aroma, texture and best uses. Learn which Kenyan rice to choose for pilau, biryani and everyday meals.",
  },
  {
    slug: "best-rice-for-pilau-and-biryani",
    title: "The Best Rice for Pilau and Biryani in Kenya",
    excerpt:
      "Why aged basmati and Grade 1 Pishori make the best pilau and biryani — plus how to cook grains that stay separate and fluffy every time.",
    datePublished: "2026-10-10",
    dateModified: "2026-10-10",
    intro:
      "Great pilau and biryani start with the right grain. The rice has to absorb spice and stock without turning sticky, and it needs to stay long, separate and fluffy on the plate. Here's what to look for — and how Kenyan kitchens get it right.",
    sections: [
      {
        heading: "Aged basmati is the professional choice",
        body: [
          "Ageing does more than add aroma: it firms up the grain so basmati absorbs liquid without breaking down. That is why restaurants reach for 24-month aged basmati for pilau and biryani. Golden Sacks Golden Basmati is aged for 24 months and hand-selected for extra-long grains that stay beautifully separate.",
        ],
      },
      {
        heading: "Pishori for the authentic local taste",
        body: [
          "For many Kenyan households, Pishori is the taste of home. Grade 1 Mwea Pishori cooks fragrant and fluffy and works beautifully in pilau, giving a slightly softer result than basmati but with that unmistakable Kenyan aroma.",
        ],
      },
      {
        heading: "How to cook pilau rice that stays separate",
        body: [
          "Rinse the rice until the water runs clear, then soak basmati for 20–30 minutes. Toast whole spices in oil first, then add the drained rice and stir to coat before adding stock. Use roughly 1 part rice to 1.5 parts liquid, cover tightly and cook on low without stirring. Rest off the heat for 5–10 minutes, then fluff gently with a fork rather than a spoon.",
        ],
      },
      {
        heading: "Buying rice for pilau in bulk",
        body: [
          "Caterers, hotels and food businesses that cook pilau at volume should buy aged basmati or Grade 1 Pishori in 25kg and 50kg sacks. Golden Sacks offers wholesale pricing, scheduled deliveries and private-label packing across Kenya.",
        ],
      },
    ],
    faqs: [
      {
        q: "Which rice is best for biryani in Kenya?",
        a: "Aged basmati is the best rice for biryani in Kenya. Its long grains stay separate, absorb spices and stock, and elongate beautifully, giving the authentic biryani texture.",
      },
      {
        q: "Why is my pilau rice sticky?",
        a: "Sticky pilau is usually caused by excess water, rinsing without soaking, or stirring the rice while it cooks. Rinse and soak basmati, use a 1:1.5 rice-to-water ratio, and avoid stirring until the rice has rested.",
      },
    ],
    seoTitle: "Best Rice for Pilau & Biryani in Kenya | Aged Basmati & Pishori",
    seoDescription:
      "Which rice is best for pilau and biryani? Learn why aged basmati and Grade 1 Pishori are the top choices in Kenya, plus how to cook fluffy, separate grains.",
  },
  {
    slug: "how-to-cook-pishori-rice",
    title: "How to Cook Pishori Rice Perfectly",
    excerpt:
      "A simple, foolproof method for cooking Kenyan Pishori rice — fluffy, fragrant grains every time, whether for wali, pilau or a side dish.",
    datePublished: "2026-10-10",
    dateModified: "2026-10-10",
    intro:
      "Kenyan Pishori rice is naturally aromatic and rewards gentle cooking. Follow this simple method to get fluffy, fragrant grains every time — whether you are serving it plain as wali or as the base for a lightly spiced dish.",
    sections: [
      {
        heading: "1. Rinse the rice",
        body: [
          "Put the Pishori in a bowl, cover with cold water and swirl with your fingers. Drain and repeat two or three times until the water is mostly clear. Rinsing removes surface starch and helps each grain cook up separate rather than sticky.",
        ],
      },
      {
        heading: "2. Measure the water",
        body: [
          "A reliable ratio for Pishori is 1 part rice to 1.5 parts water. If you are cooking a large batch, keep the same ratio and use a wide, heavy-based pot so the rice cooks evenly.",
        ],
      },
      {
        heading: "3. Bring to the boil, then simmer",
        body: [
          "Add a pinch of salt, bring the water to a rolling boil, then cover and reduce the heat to the lowest setting. Simmer gently for 12–15 minutes without lifting the lid or stirring — stirring releases starch and makes the rice sticky.",
        ],
      },
      {
        heading: "4. Rest and fluff",
        body: [
          "Turn off the heat and let the rice rest, still covered, for 5 minutes. Then uncover and fluff gently with a fork, lifting from the edges towards the centre. Serve immediately with your favourite stew, curry or grilled dishes.",
        ],
      },
      {
        heading: "Tips for perfect Pishori every time",
        body: [
          "Use a heavy-based pot with a tight-fitting lid, avoid stirring while it cooks, and resist the urge to add more water mid-cook. For extra fragrance, add a bay leaf or a whole cardamom pod to the water. Once cooked, rice keeps for a day in the fridge in an airtight container.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much water do you use for Pishori rice?",
        a: "Use about 1 part Pishori rice to 1.5 parts water. Rinse the rice first, bring to the boil, then cover and simmer on low for 12–15 minutes before resting for 5 minutes.",
      },
      {
        q: "Do you need to soak Pishori rice before cooking?",
        a: "Soaking is optional for Pishori — rinsing is enough for most everyday cooking. If you want the grains a little longer and firmer, soak for 15–20 minutes before cooking.",
      },
    ],
    seoTitle: "How to Cook Pishori Rice | Fluffy Kenyan Rice Recipe",
    seoDescription:
      "Learn how to cook Kenyan Pishori rice perfectly — the right water ratio, cooking time and tips for fluffy, fragrant grains every time.",
  },
];

export function getGuide(slug: string): Guide | undefined {
  return guides.find((g) => g.slug === slug);
}
