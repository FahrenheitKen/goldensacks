import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Cta from "@/components/Cta";
import Breadcrumbs from "@/components/Breadcrumbs";
import { ArrowIcon } from "@/components/Icons";
import { products } from "@/lib/data";
import { unsplash } from "@/lib/images";
import { absoluteUrl, SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: "Premium Rice Collection Kenya | Pishori, Basmati & More",
  },
  description:
    "Explore Golden Sacks premium rice in Kenya — Mwea Pishori, aged basmati, jasmine, long grain, brown, Arborio and red cargo rice. Wholesale and retail packs delivered nationwide.",
  alternates: { canonical: "/rice" },
  openGraph: {
    title: "Our Rice Collection | Golden Sacks Kenya",
    description:
      "Premium Pishori, basmati, jasmine, long grain, brown and speciality rice from Golden Sacks — wholesale and retail supply across Kenya.",
    url: absoluteUrl("/rice"),
  },
};

const collectionSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Golden Sacks Rice Collection",
  url: absoluteUrl("/rice"),
  mainEntity: {
    "@type": "ItemList",
    numberOfItems: products.length,
    itemListElement: products.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: p.name,
      url: absoluteUrl(`/rice/${p.slug}`),
    })),
  },
};

export default function RiceIndexPage() {
  return (
    <>
      <Navbar />
      <main className="bg-cream">
        <section className="border-b border-espresso/10 bg-sand pt-32 pb-16 sm:pt-40 sm:pb-20">
          <div className="container-x">
            <Breadcrumbs
              items={[
                { name: "Home", href: "/" },
                { name: "Rice" },
              ]}
              className="mb-8"
            />
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-gold">
              The Collection
            </span>
            <h1 className="mt-4 max-w-3xl font-serif text-4xl font-medium leading-[1.05] tracking-tight text-espresso text-balance sm:text-5xl lg:text-6xl">
              Premium rice for every Kenyan kitchen
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink/70">
              From Grade 1 Mwea Pishori to 24-month aged basmati and heirloom
              red cargo, every {SITE_NAME} variety is graded, sorted and sealed
              to the same uncompromising standard — available in retail packs
              and wholesale sacks with delivery across Kenya.
            </p>
          </div>
        </section>

        <section className="py-20 sm:py-24">
          <div className="container-x grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p) => (
              <article
                key={p.slug}
                className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-[0_20px_45px_-30px_rgba(93,65,44,0.6)] ring-1 ring-espresso/5 transition-all duration-300 hover:-translate-y-1.5"
              >
                <Link
                  href={`/rice/${p.slug}`}
                  className="relative block aspect-[5/4] overflow-hidden"
                >
                  <Image
                    src={unsplash(p.photo, 800, 78)}
                    alt={`${p.name} — premium rice Kenya`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-espresso/45 to-transparent" />
                  {p.badge && (
                    <span className="absolute left-4 top-4 rounded-full bg-lime px-3 py-1 text-xs font-bold uppercase tracking-wide text-espresso shadow">
                      {p.badge}
                    </span>
                  )}
                </Link>
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-gold">
                    {p.tagline}
                  </p>
                  <h2 className="mt-1.5 font-serif text-2xl font-semibold text-espresso">
                    <Link
                      href={`/rice/${p.slug}`}
                      className="transition-colors hover:text-gold"
                    >
                      {p.name}
                    </Link>
                  </h2>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-ink/70">
                    {p.description}
                  </p>
                  <Link
                    href={`/rice/${p.slug}`}
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-espresso transition-colors hover:text-gold"
                  >
                    View details &amp; packs
                    <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        <Cta />
      </main>
      <Footer />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />
    </>
  );
}
