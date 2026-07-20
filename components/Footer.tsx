import Image from "next/image";

const columns = [
  {
    title: "Rice",
    links: ["Golden Basmati", "Aromatic Jasmine", "Long Grain White", "Wholesome Brown"],
  },
  {
    title: "Company",
    links: ["Our Story", "Field to Sack", "Sustainability", "Careers"],
  },
  {
    title: "Support",
    links: ["Order Samples", "Wholesale", "FAQs", "Contact"],
  },
];

export default function Footer() {
  return (
    <footer className="bg-ink text-cream/80">
      <div className="container-x py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <a href="#top" className="inline-flex items-center rounded-xl bg-cream/95 px-3 py-2">
              <Image
                src="/logo.png"
                alt="Golden Sacks Entreprises"
                width={490}
                height={340}
                className="h-[95px] w-auto"
              />
            </a>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-cream/60">
              Premium, single-origin rice — sustainably farmed, expertly milled,
              and sealed with pride since 1962.
            </p>
            <div className="mt-6 flex gap-3">
              {["in", "X", "f", "ig"].map((s) => (
                <a
                  key={s}
                  href="#"
                  aria-label={s}
                  className="grid h-9 w-9 place-items-center rounded-full border border-cream/15 text-xs font-semibold text-cream/70 transition-colors hover:border-gold hover:text-gold"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-6 lg:col-start-7">
            {columns.map((col) => (
              <div key={col.title}>
                <h4 className="text-sm font-bold uppercase tracking-wider text-cream">
                  {col.title}
                </h4>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((l) => (
                    <li key={l}>
                      <a
                        href="#"
                        className="text-sm text-cream/60 transition-colors hover:text-gold"
                      >
                        {l}
                      </a>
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
            <a href="#" className="transition-colors hover:text-gold">
              Privacy
            </a>
            <a href="#" className="transition-colors hover:text-gold">
              Terms
            </a>
            <a href="#" className="transition-colors hover:text-gold">
              Traceability
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
