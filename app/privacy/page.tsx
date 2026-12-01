import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Golden Sacks collects, uses and protects your personal information when you browse goldensack.co.ke or request rice samples and quotes in Kenya.",
  alternates: { canonical: "https://goldensack.co.ke/privacy" },
  openGraph: {
    title: "Privacy Policy | Golden Sacks Kenya",
    url: "https://goldensack.co.ke/privacy",
  },
};


const breadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://goldensack.co.ke" },
    { "@type": "ListItem", position: 2, name: "Privacy Policy", item: "https://goldensack.co.ke/privacy" },
  ],
};

const sections = [
  {
    h: "Information we collect",
    p: "We collect information you voluntarily provide through our contact form — typically your name, business name, email address, phone number and message. We also collect basic technical data such as browser type and pages visited, used only to improve the site.",
  },
  {
    h: "How we use your information",
    p: "We use your details solely to respond to your enquiry, send rice samples, prepare quotations and fulfil orders. We do not sell, rent or trade your personal data to third parties.",
  },
  {
    h: "Cookies and analytics",
    p: "goldensack.co.ke uses essential cookies to make the site function. Any analytics we enable are configured to respect your privacy and are used only in aggregate to understand how visitors use the site.",
  },
  {
    h: "Data retention and security",
    p: "Enquiry records are kept only as long as needed to serve you and meet legal obligations. We take reasonable technical and organisational measures to protect your data from unauthorised access.",
  },
  {
    h: "Your rights",
    p: "Under Kenya's Data Protection Act 2019 you may request access to, correction of, or deletion of your personal data. Email sales@goldensack.co.ke and we will act on your request promptly.",
  },
  {
    h: "Contact us",
    p: "Questions about this policy? Email sales@goldensack.co.ke or write to Golden Sacks Entreprises, Nairobi, Kenya.",
  },
];

export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <main className="container-x py-32">
        <span className="text-sm font-bold uppercase tracking-[0.2em] text-gold">
          Legal
        </span>
        <h1 className="mt-4 font-serif text-4xl font-medium tracking-tight text-espresso sm:text-5xl">
          Privacy Policy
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
