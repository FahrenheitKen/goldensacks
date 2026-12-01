import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Cta from "@/components/Cta";
import Breadcrumbs from "@/components/Breadcrumbs";
import { ArrowIcon } from "@/components/Icons";
import { locations } from "@/lib/locations";
import { absoluteUrl, SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: "Rice Delivery Locations Kenya | Nairobi, Mombasa & More",
  },
  description:
    "Golden Sacks delivers premium rice to Nairobi, Mombasa, Kisumu, Nakuru, Eldoret and Thika. Wholesale and retail Pishori, basmati and long grain rice with nationwide delivery.",
  alternates: { canonical: "/locations" },
  openGraph: {
    title: "Rice Delivery Locations Across Kenya | Golden Sacks",
    description:
      "Premium rice delivery to Nairobi, Mombasa, Kisumu, Nakuru, Eldoret and Thika — wholesale and retail supply nationwide.",
    url: absoluteUrl("/locations"),
  },
};

export default function LocationsIndexPage() {
  return (
    <>
      <Navbar />
      <main className="bg-cream">
        <section className="border-b border-espresso/10 bg-sand pt-32 pb-16 sm:pt-40 sm:pb-20">
          <div className="container-x">
            <Breadcrumbs
              items={[
                { name: "Home", href: "/" },
                { name: "Locations" },
              ]}
              className="mb-8"
            />
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-gold">
              Where we deliver
            </span>
            <h1 className="mt-4 max-w-3xl font-serif text-4xl font-medium leading-[1.05] tracking-tight text-espresso text-balance sm:text-5xl lg:text-6xl">
              Rice supply across Kenya
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink/70">
              {SITE_NAME} supplies premium rice to homes, hotels, restaurants,
              supermarkets and distributors in Kenya&apos;s major towns — with
              wholesale volumes and scheduled deliveries tailored to each
              market.
            </p>
          </div>
        </section>

        <section className="py-20 sm:py-24">
          <div className="container-x grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {locations.map((loc) => (
              <Link
                key={loc.slug}
                href={`/locations/${loc.slug}`}
                className="group flex flex-col rounded-3xl bg-white p-8 shadow-sm ring-1 ring-espresso/5 transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                <span className="text-xs font-semibold uppercase tracking-wider text-gold">
                  {loc.county}
                </span>
                <h2 className="mt-2 font-serif text-2xl font-semibold text-espresso transition-colors group-hover:text-gold">
                  Rice suppliers in {loc.city}
                </h2>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-ink/70">
                  {loc.summary}
                </p>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-espresso">
                  View {loc.city} supply
                  <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </section>

        <Cta
          heading="Not in one of these towns?"
          text="We deliver nationwide across Kenya. Tell us your location and volume and we’ll arrange delivery and pricing — wherever you are."
        />
      </main>
      <Footer />
    </>
  );
}
