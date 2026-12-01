import Image from "next/image";
import Link from "next/link";
import { products } from "@/lib/data";
import { CONTACT, SITE_LEGAL_NAME } from "@/lib/site";

const columns = [
  {
    title: "Rice",
    links: [
      { label: "All rice varieties", href: "/rice" },
      ...products.slice(0, 5).map((p) => ({
        label: p.name,
        href: `/rice/${p.slug}`,
      })),
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Our Story", href: "/#about" },
      { label: "Field to Sack", href: "/#process" },
      { label: "Why Golden Sacks", href: "/#why" },
      { label: "Rice Guides", href: "/guides" },
      { label: "Delivery Locations", href: "/locations" },
      { label: "Site Map", href: "/sitemap" },
      { label: "Contact", href: "/#contact" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Order Samples", href: "/#contact" },
      { label: "Wholesale Enquiries", href: "/#contact" },
      { label: "FAQs", href: "/#faq" },
      { label: "Privacy", href: "/privacy" },
      { label: "Terms", href: "/terms" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-ink text-cream/80">
      <div className="container-x py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center rounded-xl bg-cream/95 px-3 py-2">
              <Image
                src="/logo.png"
                alt="Golden Sacks — Premium Rice Supplier in Kenya"
                width={490}
                height={340}
                className="h-[86px] w-auto"
              />
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-cream/60">
              Premium, single-origin rice — sustainably farmed, expertly milled,
              and sealed with pride since 1962.
            </p>
            <address className="mt-5 not-italic text-sm leading-relaxed text-cream/60">
              <p className="font-semibold text-cream/80">{SITE_LEGAL_NAME}</p>
              <p>Nairobi, Kenya</p>
              <p>
                <a
                  href={`tel:${CONTACT.phone}`}
                  className="transition-colors hover:text-gold"
                >
                  {CONTACT.phoneDisplay}
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="transition-colors hover:text-gold"
                >
                  {CONTACT.email}
                </a>
              </p>
            </address>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-6 lg:col-start-7">
            {columns.map((col) => (
              <div key={col.title}>
                <h4 className="text-sm font-bold uppercase tracking-wider text-cream">
                  {col.title}
                </h4>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <Link
                        href={l.href}
                        className="text-sm text-cream/60 transition-colors hover:text-gold"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-cream/10 pt-8 text-xs text-cream/50 sm:flex-row">
          <p>© {new Date().getFullYear()} Golden Sacks. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="transition-colors hover:text-gold">
              Privacy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-gold">
              Terms
            </Link>
            <Link href="/sitemap" className="transition-colors hover:text-gold">
              Sitemap
            </Link>
            <Link href="/#process" className="transition-colors hover:text-gold">
              Traceability
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
