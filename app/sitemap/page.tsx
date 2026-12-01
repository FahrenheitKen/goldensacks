import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { products } from "@/lib/data";
import { locations } from "@/lib/locations";
import { guides } from "@/lib/guides";
import { SITE_URL, absoluteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Site map | Golden Sacks Kenya",
  description: "Full site map for Golden Sacks — all rice varieties, delivery locations, guides and legal pages.",
  alternates: { canonical: `${SITE_URL}/sitemap` },
};

export default function SitemapPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 bg-white">
        <section className="container-x py-16 sm:py-24">
          <header className="mx-auto max-w-3xl text-center">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-gold">Navigation</span>
            <h1 className="mt-4 font-serif text-3xl font-medium tracking-tight text-espresso sm:text-4xl lg:text-5xl">Site map</h1>
            <p className="mt-4 text-lg text-ink/70">A complete overview of all pages on {SITE_URL}.</p>
          </header>

          <div className="mx-auto mt-12 grid max-w-5xl gap-10 md:grid-cols-2">
            <div className="rounded-3xl border border-espresso/10 bg-cream/40 p-6 sm:p-8">
              <h2 className="font-serif text-xl font-semibold text-espresso">Core pages</h2>
              <ul className="mt-4 space-y-2 text-ink/80">
                <li><Link href="/" className="underline decoration-espresso/20 underline-offset-4 hover:text-gold">Home — Premium Rice Supplier Kenya</Link></li>
                <li><Link href="/rice" className="underline decoration-espresso/20 underline-offset-4 hover:text-gold">Rice collection</Link></li>
                <li><Link href="/locations" className="underline decoration-espresso/20 underline-offset-4 hover:text-gold">Delivery locations</Link></li>
                <li><Link href="/guides" className="underline decoration-espresso/20 underline-offset-4 hover:text-gold">Guides</Link></li>
              </ul>
            </div>

            <div className="rounded-3xl border border-espresso/10 bg-cream/40 p-6 sm:p-8">
              <h2 className="font-serif text-xl font-semibold text-espresso">Legal & tools</h2>
              <ul className="mt-4 space-y-2 text-ink/80">
                <li><Link href="/privacy" className="underline decoration-espresso/20 underline-offset-4 hover:text-gold">Privacy policy</Link></li>
                <li><Link href="/terms" className="underline decoration-espresso/20 underline-offset-4 hover:text-gold">Terms &amp; conditions</Link></li>
                <li><a href="/sitemap.xml" className="underline decoration-espresso/20 underline-offset-4 hover:text-gold">XML sitemap</a></li>
                <li><a href="/robots.txt" className="underline decoration-espresso/20 underline-offset-4 hover:text-gold">robots.txt</a></li>
                <li><a href="/llms.txt" className="underline decoration-espresso/20 underline-offset-4 hover:text-gold">llms.txt</a></li>
                <li><a href="/llms-full.txt" className="underline decoration-espresso/20 underline-offset-4 hover:text-gold">llms-full.txt (full markdown corpus)</a></li>
              </ul>
            </div>
          </div>

          <div className="mx-auto mt-10 max-w-5xl rounded-3xl border border-espresso/10 bg-cream/40 p-6 sm:p-8">
            <h2 className="font-serif text-xl font-semibold text-espresso">Rice varieties</h2>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {products.map((p) => (
                <li key={p.slug}>
                  <Link href={`/rice/${p.slug}`} className="underline decoration-espresso/20 underline-offset-4 hover:text-gold">{p.name} rice</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="mx-auto mt-10 max-w-5xl rounded-3xl border border-espresso/10 bg-cream/40 p-6 sm:p-8">
            <h2 className="font-serif text-xl font-semibold text-espresso">Delivery locations</h2>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {locations.map((l) => (
                <li key={l.slug}>
                  <Link href={`/locations/${l.slug}`} className="underline decoration-espresso/20 underline-offset-4 hover:text-gold">Rice suppliers in {l.city}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="mx-auto mt-10 max-w-5xl rounded-3xl border border-espresso/10 bg-cream/40 p-6 sm:p-8">
            <h2 className="font-serif text-xl font-semibold text-espresso">Guides</h2>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {guides.map((g) => (
                <li key={g.slug}>
                  <Link href={`/guides/${g.slug}`} className="underline decoration-espresso/20 underline-offset-4 hover:text-gold">{g.title}</Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
