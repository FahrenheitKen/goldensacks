import { PHOTOS } from "./images";

export type Product = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  origin: string;
  notes: string[];
  photo: string;
  badge?: string;
};

export const products: Product[] = [
  {
    slug: "mwea-pishori-rice",
    name: "Mwea Pishori",
    tagline: "Kenya's aromatic heirloom",
    description:
      "Grade 1 aromatic long grain from the Mwea irrigation scheme — the naturally fragrant, fluffy rice Kenyan households reach for pilau, biryani and everyday wali.",
    origin: "Mwea, Kirinyaga County",
    notes: ["Grade 1", "Naturally aromatic", "Kenyan grown"],
    photo: PHOTOS.grainsScoop,
    badge: "Kenyan favourite",
  },
  {
    slug: "golden-basmati-rice",
    name: "Golden Basmati",
    tagline: "The flagship long grain",
    description:
      "Aged for 24 months and hand-selected, our signature basmati cooks up featherlight with an unmistakable nutty aroma — a favourite for Kenyan pilau and biryani.",
    origin: "Himalayan foothills",
    notes: ["Extra-long grain", "24-month aged", "Aromatic"],
    photo: PHOTOS.bowlSteam,
    badge: "Signature",
  },
  {
    slug: "aromatic-jasmine-rice",
    name: "Aromatic Jasmine",
    tagline: "Soft, floral, fragrant",
    description:
      "A delicate Thai-style jasmine rice with a subtly sweet fragrance and a tender, slightly sticky bite — perfect for everyday Kenyan feasts.",
    origin: "Golden fields, Southeast Asia",
    notes: ["Floral aroma", "Soft texture", "Everyday luxe"],
    photo: PHOTOS.bowlWhite,
  },
  {
    slug: "long-grain-white-rice",
    name: "Long Grain White",
    tagline: "Clean, fluffy, versatile",
    description:
      "Precisely milled long grain white rice that stays separate and fluffy. The dependable, all-purpose canvas for any cuisine, morning to night.",
    origin: "Sun-drenched lowlands",
    notes: ["Fluffy & separate", "Neutral profile", "All-purpose"],
    photo: PHOTOS.grainsMacro,
  },
  {
    slug: "wholesome-brown-rice",
    name: "Wholesome Brown",
    tagline: "Nutrient-rich & nutty",
    description:
      "Whole-grain goodness with the bran intact — a hearty, nutty flavour and a wholesome chew packed with natural fibre.",
    origin: "Highland terraces",
    notes: ["Whole grain", "High fibre", "Nutty"],
    photo: PHOTOS.bowlHerb,
    badge: "Wholegrain",
  },
  {
    slug: "arborio-risotto-rice",
    name: "Arborio Risotto",
    tagline: "Creamy Italian classic",
    description:
      "Plump, starch-rich grains that release their velvet slowly — the secret to a restaurant-grade, luxuriously creamy risotto.",
    origin: "Po Valley tradition",
    notes: ["High starch", "Creamy finish", "Chef's choice"],
    photo: PHOTOS.bowlGold,
  },
  {
    slug: "ruby-red-cargo-rice",
    name: "Ruby Red Cargo",
    tagline: "Bold colour, bold flavour",
    description:
      "An heirloom red rice with a striking hue, earthy depth and satisfying bite — as beautiful on the plate as it is nourishing.",
    origin: "Heirloom paddies",
    notes: ["Heirloom variety", "Antioxidant-rich", "Earthy"],
    photo: PHOTOS.grainsBowl,
  },
];

export type Stat = { value: string; label: string };

export const stats: Stat[] = [
  { value: "1962", label: "Farming since" },
  { value: "12k+", label: "Partner farmers" },
  { value: "40+", label: "Countries served" },
  { value: "100%", label: "Traceable harvest" },
];

export type Step = { title: string; text: string };

export const process: Step[] = [
  {
    title: "Grown with intention",
    text: "Partner farmers cultivate select paddies using regenerative practices that protect soil, water and flavour.",
  },
  {
    title: "Harvested at the peak",
    text: "Each field is harvested only at optimal ripeness, then sun-cured to lock in aroma and structure.",
  },
  {
    title: "Milled to perfection",
    text: "Precision milling and optical grain-sorting remove imperfections while preserving the natural bran and oils.",
  },
  {
    title: "Sealed for freshness",
    text: "Rice is nitrogen-flushed and sealed in our signature sacks, so every grain reaches you as fresh as harvest day.",
  },
];

export type Feature = { title: string; text: string; icon: string };

export const features: Feature[] = [
  {
    title: "Single-origin traceability",
    text: "Scan any sack to trace your rice back to the exact farm and harvest that grew it.",
    icon: "leaf",
  },
  {
    title: "Aged & aroma-locked",
    text: "Careful ageing and nitrogen-flush packing preserve the fragrance premium rice is prized for.",
    icon: "spark",
  },
  {
    title: "Regenerative farming",
    text: "We reward farmers for practices that give back more to the land than they take.",
    icon: "globe",
  },
  {
    title: "Chef-grade consistency",
    text: "Optical sorting delivers uniform grains that cook evenly, batch after batch.",
    icon: "grade",
  },
];
