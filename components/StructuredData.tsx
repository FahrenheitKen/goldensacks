const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://goldensack.co.ke/#organization",
  name: "Golden Sacks Entreprises",
  alternateName: "Golden Sacks Kenya",
  url: "https://goldensack.co.ke",
  logo: "https://goldensack.co.ke/logo.png",
  description:
    "Golden Sacks is a premium rice supplier in Kenya offering Mwea Pishori, basmati, jasmine, long grain, brown and wholesale rice to homes, hotels, restaurants and distributors across Kenya.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Nairobi",
    addressRegion: "Nairobi",
    addressCountry: "KE",
  },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    email: "sales@goldensack.co.ke",
    availableLanguage: ["English", "Swahili"],
  },
  areaServed: {
    "@type": "Country",
    name: "Kenya",
  },
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://goldensack.co.ke/#website",
  url: "https://goldensack.co.ke",
  name: "Golden Sacks Kenya",
  description:
    "Kenya's trusted premium rice supplier — buy Mwea Pishori, basmati, jasmine, long grain and brown rice online.",
  publisher: { "@id": "https://goldensack.co.ke/#organization" },
  inLanguage: "en-KE",
};

const schemas = [organizationSchema, websiteSchema];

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
