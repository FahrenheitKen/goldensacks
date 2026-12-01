import {
  SITE_URL,
  SITE_NAME,
  SITE_LEGAL_NAME,
  SITE_ALTERNATE_NAMES,
  CONTACT,
  absoluteUrl,
} from "@/lib/site";

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_LEGAL_NAME,
  alternateName: SITE_ALTERNATE_NAMES,
  url: SITE_URL,
  logo: {
    "@type": "ImageObject",
    url: absoluteUrl("/logo.png"),
    width: 490,
    height: 340,
  },
  image: absoluteUrl("/logo.png"),
  description:
    "Golden Sacks is a premium rice supplier in Kenya offering Mwea Pishori, basmati, jasmine, long grain, brown and wholesale rice to homes, hotels, restaurants and distributors across Kenya.",
  email: CONTACT.email,
  telephone: CONTACT.phone,
  address: {
    "@type": "PostalAddress",
    addressLocality: CONTACT.locality,
    addressRegion: CONTACT.region,
    addressCountry: CONTACT.country,
  },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    email: CONTACT.email,
    telephone: CONTACT.phone,
    availableLanguage: ["English", "Swahili"],
    areaServed: "KE",
  },
  ...(CONTACT.sameAs.length > 0 ? { sameAs: CONTACT.sameAs } : {}),
  areaServed: {
    "@type": "Country",
    name: "Kenya",
  },
  knowsAbout: [
    "Pishori rice",
    "Basmati rice",
    "Jasmine rice",
    "Long grain rice",
    "Brown rice",
    "Wholesale rice supply",
  ],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: SITE_URL,
  name: SITE_NAME,
  alternateName: SITE_ALTERNATE_NAMES,
  description:
    "Kenya's trusted premium rice supplier — buy Mwea Pishori, basmati, jasmine, long grain and brown rice online.",
  publisher: { "@id": `${SITE_URL}/#organization` },
  inLanguage: "en-KE",
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${SITE_URL}/#localbusiness`,
  name: SITE_LEGAL_NAME,
  alternateName: SITE_ALTERNATE_NAMES,
  url: SITE_URL,
  image: absoluteUrl("/logo.png"),
  email: CONTACT.email,
  telephone: CONTACT.phone,
  priceRange: "$$",
  parentOrganization: { "@id": `${SITE_URL}/#organization` },
  address: {
    "@type": "PostalAddress",
    addressLocality: CONTACT.locality,
    addressRegion: CONTACT.region,
    addressCountry: CONTACT.country,
  },
  areaServed: {
    "@type": "Country",
    name: "Kenya",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "08:00",
      closes: "17:00",
    },
  ],
};

const schemas = [organizationSchema, websiteSchema, localBusinessSchema];

export default function StructuredData() {
  return (
    <>
      {schemas.map((s) => (
        <script
          key={s["@type"]}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }}
        />
      ))}
    </>
  );
}
