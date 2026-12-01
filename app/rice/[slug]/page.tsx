import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Cta from "@/components/Cta";
import Breadcrumbs from "@/components/Breadcrumbs";
import { CheckIcon } from "@/components/Icons";
import { products } from "@/lib/data";
import { productDetails, getProduct } from "@/lib/catalog";
import { unsplash } from "@/lib/images";
import { absoluteUrl, SITE_NAME, SITE_LEGAL_NAME } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  const detail = productDetails[slug];
  if (!product || !detail) return {};

  return {
    title: { absolute: detail.seoTitle },
    description: detail.seoDescription,
    alternates: { canonical: `/rice/${product.slug}` },
    openGraph: {
      title: `${detail.seoTitle} | ${SITE_NAME}`,
      description: detail.seoDescription,
      url: absoluteUrl(`/rice/${product.slug}`),
      images: [{ url: unsplash(product.photo, 1200, 78) }],
    },
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProduct(slug);
  const detail = productDetails[slug];
  if (!product || !detail) notFound();

  const url = absoluteUrl(`/rice/${product.slug}`);
  const related = products.filter((p) => p.slug !== product.slug).slice(0, 3);

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${product.name} Rice`,
    description: detail.seoDescription,
    image: [unsplash(product.photo, 1200, 80)],
    url,
    category: "Rice",
    brand: {
      "@type": "Brand",
      name: SITE_NAME,
    },
    manufacturer: {
      "@type": "Organization",
      name: SITE_LEGAL_NAME,
      "@id": `${absoluteUrl("/")}#organization`,
    },
    offers: {
      "@type": "Offer",
      url,
      availability: "https://schema.org/InStock",
      priceCurrency: "KES",
      seller: {
        "@type": "Organization",
        name: SITE_LEGAL_NAME,
      },
      areaServed: { "@type": "Country", name: "Kenya" },
    },
  };

  const faqSchema =
    detail.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: detail.faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }
      : null;

  return (
    <>
      <Navbar />
      <main className="bg-cream">
        <section className="pt-32 pb-14 sm:pt-40">
          <div className="container-x">
            <Breadcrumbs
              items={[
                { name: "Home", href: "/" },
                { name: "Rice", href: "/rice" },
                { name: product.name },
              ]}
              className="mb-10"
            />
            <div className="grid items-center gap-12 lg:grid-cols-2">
              <div className="relative aspect-[5/4] overflow-hidden rounded-[2rem] shadow-2xl">
                <Image
                  src={unsplash(product.photo, 1200, 80)}
                  alt={`${product.name} — premium rice supplier Kenya`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                {product.badge && (
                  <span className="absolute left-5 top-5 rounded-full bg-lime px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-espresso shadow">
                    {product.badge}
                  </span>
                )}
              </div>

              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold">
                  {product.tagline}
                </p>
                <h1 className="mt-4 font-serif text-4xl font-medium leading-tight tracking-tight text-espresso text-balance sm:text-5xl">
                  {product.name} Rice
                </h1>
                <p className="mt-5 text-lg leading-relaxed text-ink/75">
                  {detail.intro}
                </p>
                <p className="mt-4 text-sm text-ink/60">
                  <span className="font-semibold text-ink/80">Origin:</span>{" "}
                  {product.origin}
                </p>

                <ul className="mt-6 flex flex-wrap gap-2">
                  {product.notes.map((n) => (
                    <li
                      key={n}
                      className="rounded-full bg-olive/10 px-3.5 py-1.5 text-sm font-medium text-olive"
                    >
                      {n}
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-wrap gap-4">
                  <Link
                    href="/#contact"
                    className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-base font-semibold text-espresso shadow-xl shadow-gold/20 transition-all hover:bg-lime"
                  >
                    Request samples &amp; pricing
                  </Link>
                  <Link
                    href="/rice"
                    className="inline-flex items-center gap-2 rounded-full border border-espresso/25 px-7 py-3.5 text-base font-semibold text-espresso transition-colors hover:border-gold hover:text-gold"
                  >
                    All rice varieties
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-sand grain-texture py-20 sm:py-24">
          <div className="container-x grid gap-10 lg:grid-cols-2">
            <div className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-espresso/5 sm:p-10">
              <h2 className="font-serif text-2xl font-semibold text-espresso">
                Best for
              </h2>
              <ul className="mt-6 space-y-3">
                {detail.bestFor.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-ink/80">
                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-lime/30 text-olive">
                      <CheckIcon className="h-4 w-4" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>

              <h2 className="mt-10 font-serif text-2xl font-semibold text-espresso">
                Pack sizes
              </h2>
              <ul className="mt-5 flex flex-wrap gap-2">
                {detail.packs.map((pack) => (
                  <li
                    key={pack}
                    className="rounded-full border border-espresso/15 px-3.5 py-1.5 text-sm text-ink/75"
                  >
                    {pack}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-espresso/5 sm:p-10">
              <h2 className="font-serif text-2xl font-semibold text-espresso">
                How to cook {product.name}
              </h2>
              <ol className="mt-6 space-y-4">
                {detail.cooking.map((step, i) => (
                  <li key={step} className="flex gap-4 text-ink/80">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-espresso font-serif text-sm font-bold text-lime">
                      {i + 1}
                    </span>
                    <span className="pt-1 leading-relaxed">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {detail.faqs.length > 0 && (
          <section className="py-20 sm:py-24">
            <div className="container-x max-w-3xl">
              <h2 className="font-serif text-3xl font-medium tracking-tight text-espresso sm:text-4xl">
                {product.name} — FAQs
              </h2>
              <div className="mt-8 divide-y divide-espresso/10 rounded-3xl border border-espresso/10 bg-white shadow-sm">
                {detail.faqs.map((f) => (
                  <details key={f.q} className="group px-6 py-5 sm:px-8">
                    <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-serif text-lg font-semibold text-espresso [&::-webkit-details-marker]:hidden">
                      {f.q}
                      <span className="mt-1 shrink-0 text-gold transition-transform group-open:rotate-45">
                        +
                      </span>
                    </summary>
                    <p className="mt-3 leading-relaxed text-ink/70">{f.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>
        )}

        <section className="pb-20 sm:pb-24">
          <div className="container-x">
            <h2 className="font-serif text-2xl font-semibold text-espresso">
              More from the collection
            </h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-3">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/rice/${r.slug}`}
                  className="group overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-espresso/5 transition-all hover:-translate-y-1"
                >
                  <div className="relative aspect-[5/3] overflow-hidden">
                    <Image
                      src={unsplash(r.photo, 600, 75)}
                      alt={`${r.name} rice in Kenya`}
                      fill
                      sizes="(max-width: 640px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="font-serif text-lg font-semibold text-espresso">
                      {r.name}
                    </h3>
                    <p className="mt-1 text-sm text-ink/65">{r.tagline}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <Cta />
      </main>
      <Footer />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      {faqSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
    </>
  );
}
