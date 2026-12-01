import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Cta from "@/components/Cta";
import Breadcrumbs from "@/components/Breadcrumbs";
import { guides, getGuide } from "@/lib/guides";
import { absoluteUrl, SITE_NAME, SITE_LEGAL_NAME } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return {};

  return {
    title: { absolute: guide.seoTitle },
    description: guide.seoDescription,
    alternates: { canonical: `/guides/${guide.slug}` },
    openGraph: {
      title: `${guide.title} | ${SITE_NAME}`,
      description: guide.seoDescription,
      type: "article",
      url: absoluteUrl(`/guides/${guide.slug}`),
      publishedTime: guide.datePublished,
      modifiedTime: guide.dateModified,
    },
  };
}

export default async function GuidePage({ params }: Props) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  const url = absoluteUrl(`/guides/${guide.slug}`);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.seoDescription,
    datePublished: guide.datePublished,
    dateModified: guide.dateModified,
    inLanguage: "en-KE",
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    author: {
      "@type": "Organization",
      name: SITE_LEGAL_NAME,
      url: absoluteUrl("/"),
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      "@id": `${absoluteUrl("/")}#organization`,
    },
  };

  const faqSchema =
    guide.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: guide.faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }
      : null;

  const others = guides.filter((g) => g.slug !== guide.slug).slice(0, 3);

  return (
    <>
      <Navbar />
      <main className="bg-cream">
        <article className="pt-32 pb-16 sm:pt-40">
          <div className="container-x max-w-3xl">
            <Breadcrumbs
              items={[
                { name: "Home", href: "/" },
                { name: "Guides", href: "/guides" },
                { name: guide.title },
              ]}
              className="mb-8"
            />
            <h1 className="font-serif text-4xl font-medium leading-[1.1] tracking-tight text-espresso text-balance sm:text-5xl">
              {guide.title}
            </h1>
            <p className="mt-4 text-sm text-ink/55">
              <time dateTime={guide.datePublished}>
                {new Date(guide.datePublished).toLocaleDateString("en-KE", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </time>
              {" · "}
              {SITE_NAME}
            </p>
            <p className="mt-8 text-xl leading-relaxed text-ink/80">
              {guide.intro}
            </p>
          </div>

          <div className="container-x mt-12 max-w-3xl space-y-10">
            {guide.sections.map((s) => (
              <section key={s.heading}>
                <h2 className="font-serif text-2xl font-semibold text-espresso sm:text-3xl">
                  {s.heading}
                </h2>
                <div className="mt-4 space-y-4">
                  {s.body.map((p) => (
                    <p key={p} className="text-lg leading-relaxed text-ink/75">
                      {p}
                    </p>
                  ))}
                </div>
              </section>
            ))}

            {guide.faqs.length > 0 && (
              <section>
                <h2 className="font-serif text-2xl font-semibold text-espresso sm:text-3xl">
                  Frequently asked questions
                </h2>
                <div className="mt-6 divide-y divide-espresso/10 rounded-3xl border border-espresso/10 bg-white shadow-sm">
                  {guide.faqs.map((f) => (
                    <details key={f.q} className="group px-6 py-5">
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
              </section>
            )}
          </div>
        </article>

        <section className="bg-sand py-16">
          <div className="container-x">
            <h2 className="font-serif text-2xl font-semibold text-espresso">
              More rice guides
            </h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-3">
              {others.map((g) => (
                <Link
                  key={g.slug}
                  href={`/guides/${g.slug}`}
                  className="group rounded-2xl bg-white p-6 shadow-sm ring-1 ring-espresso/5 transition-all hover:-translate-y-1"
                >
                  <h3 className="font-serif text-lg font-semibold text-espresso transition-colors group-hover:text-gold">
                    {g.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/65">
                    {g.excerpt}
                  </p>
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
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
