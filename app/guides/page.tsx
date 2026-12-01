import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Cta from "@/components/Cta";
import Breadcrumbs from "@/components/Breadcrumbs";
import { ArrowIcon } from "@/components/Icons";
import { guides } from "@/lib/guides";
import { absoluteUrl, SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: "Rice Guides & Buying Advice | Golden Sacks Kenya",
  },
  description:
    "Guides to buying and cooking rice in Kenya — types of rice, Pishori vs basmati, the best rice for pilau and biryani, and how to cook Pishori perfectly.",
  alternates: { canonical: "/guides" },
  openGraph: {
    title: "Rice Guides & Buying Advice | Golden Sacks Kenya",
    description:
      "Practical guides on Kenyan rice — varieties, cooking and choosing the right grain for pilau, biryani and everyday meals.",
    url: absoluteUrl("/guides"),
  },
};

export default function GuidesIndexPage() {
  const sorted = [...guides].sort(
    (a, b) => +new Date(b.datePublished) - +new Date(a.datePublished),
  );

  return (
    <>
      <Navbar />
      <main className="bg-cream">
        <section className="border-b border-espresso/10 bg-sand pt-32 pb-16 sm:pt-40 sm:pb-20">
          <div className="container-x">
            <Breadcrumbs
              items={[
                { name: "Home", href: "/" },
                { name: "Guides" },
              ]}
              className="mb-8"
            />
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-gold">
              Rice guides
            </span>
            <h1 className="mt-4 max-w-3xl font-serif text-4xl font-medium leading-[1.05] tracking-tight text-espresso text-balance sm:text-5xl lg:text-6xl">
              Choose, cook and buy rice with confidence
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink/70">
              Straightforward guides from the {SITE_NAME} team on Kenyan rice
              varieties, making the most of every grain, and picking the right
              rice for your kitchen or business.
            </p>
          </div>
        </section>

        <section className="py-20 sm:py-24">
          <div className="container-x grid gap-6 lg:grid-cols-2">
            {sorted.map((g) => (
              <article
                key={g.slug}
                className="group flex h-full flex-col rounded-3xl bg-white p-8 shadow-sm ring-1 ring-espresso/5 transition-all hover:-translate-y-1 hover:shadow-lg sm:p-10"
              >
                <time
                  dateTime={g.datePublished}
                  className="text-xs font-semibold uppercase tracking-wider text-gold"
                >
                  {new Date(g.datePublished).toLocaleDateString("en-KE", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </time>
                <h2 className="mt-3 font-serif text-2xl font-semibold leading-tight text-espresso sm:text-3xl">
                  <Link
                    href={`/guides/${g.slug}`}
                    className="transition-colors hover:text-gold"
                  >
                    {g.title}
                  </Link>
                </h2>
                <p className="mt-4 flex-1 leading-relaxed text-ink/70">
                  {g.excerpt}
                </p>
                <Link
                  href={`/guides/${g.slug}`}
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-espresso transition-colors hover:text-gold"
                >
                  Read the guide
                  <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </article>
            ))}
          </div>
        </section>

        <Cta
          heading="Ready to stock premium rice?"
          text="Browse our full collection or request samples and wholesale pricing for your business."
          primaryLabel="Request samples & pricing"
          secondaryLabel="Browse our rice"
          secondaryHref="/rice"
        />
      </main>
      <Footer />
    </>
  );
}
