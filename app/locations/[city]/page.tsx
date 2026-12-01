import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Cta from "@/components/Cta";
import Breadcrumbs from "@/components/Breadcrumbs";
import { CheckIcon, ArrowIcon } from "@/components/Icons";
import { locations, getLocation } from "@/lib/locations";
import { products } from "@/lib/data";
import { absoluteUrl, SITE_NAME } from "@/lib/site";

type Props = { params: Promise<{ city: string }> };

export function generateStaticParams() {
  return locations.map((l) => ({ city: l.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { city } = await params;
  const loc = getLocation(city);
  if (!loc) return {};

  return {
    title: { absolute: loc.seoTitle },
    description: loc.seoDescription,
    alternates: { canonical: `/locations/${loc.slug}` },
    openGraph: {
      title: `${loc.seoTitle} | ${SITE_NAME}`,
      description: loc.seoDescription,
      url: absoluteUrl(`/locations/${loc.slug}`),
    },
  };
}

export default async function LocationPage({ params }: Props) {
  const { city } = await params;
  const loc = getLocation(city);
  if (!loc) notFound();

  const url = absoluteUrl(`/locations/${loc.slug}`);

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `Rice supply in ${loc.city}`,
    serviceType: "Wholesale and retail rice supply",
    url,
    provider: {
      "@type": "Organization",
      name: SITE_NAME,
      "@id": `${absoluteUrl("/")}#organization`,
    },
    areaServed: {
      "@type": "City",
      name: loc.city,
      containedInPlace: { "@type": "AdministrativeArea", name: loc.county },
    },
    availableChannel: {
      "@type": "ServiceChannel",
      serviceUrl: url,
      availableLanguage: ["English", "Swahili"],
    },
  };

  return (
    <>
      <Navbar />
      <main className="bg-cream">
        <section className="border-b border-espresso/10 bg-sand pt-32 pb-16 sm:pt-40 sm:pb-20">
          <div className="container-x">
            <Breadcrumbs
              items={[
                { name: "Home", href: "/" },
                { name: "Locations", href: "/locations" },
                { name: loc.city },
              ]}
              className="mb-8"
            />
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-gold">
              {loc.county}
            </span>
            <h1 className="mt-4 max-w-3xl font-serif text-4xl font-medium leading-[1.05] tracking-tight text-espresso text-balance sm:text-5xl lg:text-6xl">
              Rice suppliers in {loc.city}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink/70">
              {loc.intro}
            </p>
          </div>
        </section>

        <section className="py-20 sm:py-24">
          <div className="container-x grid gap-10 lg:grid-cols-2">
            <div className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-espresso/5 sm:p-10">
              <h2 className="font-serif text-2xl font-semibold text-espresso">
                Areas we serve in {loc.city}
              </h2>
              <ul className="mt-6 flex flex-wrap gap-2">
                {loc.areas.map((area) => (
                  <li
                    key={area}
                    className="rounded-full border border-espresso/15 px-3.5 py-1.5 text-sm text-ink/75"
                  >
                    {area}
                  </li>
                ))}
              </ul>

              <h2 className="mt-10 font-serif text-2xl font-semibold text-espresso">
                Why {loc.city} businesses choose us
              </h2>
              <ul className="mt-6 space-y-3">
                {loc.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-3 text-ink/80">
                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-lime/30 text-olive">
                      <CheckIcon className="h-4 w-4" />
                    </span>
                    {h}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-espresso/5 sm:p-10">
              <h2 className="font-serif text-2xl font-semibold text-espresso">
                Rice varieties available in {loc.city}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink/70">
                The full {SITE_NAME} collection is available for delivery to{" "}
                {loc.city} — in 2kg, 5kg and 10kg retail packs and 25kg and 50kg
                wholesale sacks.
              </p>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {products.map((p) => (
                  <li key={p.slug}>
                    <Link
                      href={`/rice/${p.slug}`}
                      className="group flex items-center justify-between gap-2 rounded-xl border border-espresso/10 px-4 py-3 text-sm font-medium text-espresso transition-colors hover:border-gold/50 hover:bg-sand/60"
                    >
                      {p.name}
                      <ArrowIcon className="h-4 w-4 text-gold transition-transform group-hover:translate-x-1" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <Cta
          heading={`Order premium rice in ${loc.city}`}
          text={`Send us your variety, pack size and volume and we’ll get back within one business day with samples, pricing and a delivery plan for ${loc.city}.`}
        />
      </main>
      <Footer />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
    </>
  );
}
