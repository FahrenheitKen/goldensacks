import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms and conditions governing orders, wholesale supply, delivery and use of the Golden Sacks rice supply website in Kenya.",
  alternates: { canonical: "https://goldensack.co.ke/terms" },
  openGraph: {
    title: "Terms of Service | Golden Sacks Kenya",
    url: "https://goldensack.co.ke/terms",
  },
};


const breadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://goldensack.co.ke" },
    { "@type": "ListItem", position: 2, name: "Terms of Service", item: "https://goldensack.co.ke/terms" },
  ],
};

const sections = [
  {
    h: "Use of this website",
    p: "By using goldensack.co.ke you agree to these terms. The content of this site — including product descriptions, photography and pricing guides — is provided for general information about our rice supply services in Kenya.",
  },
  {
    h: "Product and pricing information",
    p: "Rice varieties, grades and pack sizes are described as accurately as possible. Prices, stock availability and delivery timelines are confirmed in writing on your quotation or invoice, which takes precedence over anything shown on this website.",
  },
  {
    h: "Orders and quotations",
    p: "Submitting the contact form is an enquiry, not a binding order. A contract is formed only when we issue a written order confirmation and any agreed deposit has been received.",
  },
  {
    h: "Delivery and quality",
    p: "We deliver across Kenya according to the schedule agreed on your invoice. Quality claims must be raised within 48 hours of delivery, with photographs of the affected sacks, so we can resolve them quickly.",
  },
  {
    h: "Intellectual property",
    p: "All trademarks, brand names, text, photography and design on this site belong to Golden Sacks Entreprises or its licensors. You may not reproduce them without prior written permission.",
  },
  {
    h: "Governing law",
    p: "These terms are governed by the laws of the Republic of Kenya. Any disputes shall be subject to the exclusive jurisdiction of the Kenyan courts.",
  },
  {
    h: "Contact",
    p: "Questions about these terms? Email sales@goldensack.co.ke or write to Golden Sacks Entreprises, Nairobi, Kenya.",
  },
];

export default function TermsPage() {
  return (
    <>
      <Navbar />
      <main className="container-x py-32">
        <span className="text-sm font-bold uppercase tracking-[0.2em] text-gold">
          Legal
        </span>
        <h1 className="mt-4 font-serif text-4xl font-medium tracking-tight text-espresso sm:text-5xl">
          Terms of Service
        </h1>
        <p className="mt-4 text-sm text-ink/60">Last updated: October 2026</p>

        <div className="mt-12 max-w-3xl space-y-9">
          {sections.map((s) => (
            <section key={s.h}>
              <h2 className="font-serif text-2xl font-semibold text-espresso">
                {s.h}
              </h2>
              <p className="mt-3 leading-relaxed text-ink/75">{s.p}</p>
            </section>
          ))}
        </div>

        <Link
          href="/"
          className="mt-14 inline-block text-sm font-semibold text-espresso transition-colors hover:text-gold"
        >
          ← Back to home
        </Link>
      </main>
      <Footer />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
    </>
  );
}
