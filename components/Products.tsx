import Image from "next/image";
import Link from "next/link";
import { unsplash } from "@/lib/images";
import { products } from "@/lib/data";
import Reveal from "./Reveal";
import { ArrowIcon } from "./Icons";

export default function Products() {
  return (
    <section id="products" className="grain-texture bg-sand py-24 sm:py-32">
      <div className="container-x">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-gold">
            The Collection
          </span>
          <h2 className="mt-4 font-serif text-3xl font-medium leading-tight tracking-tight text-espresso text-balance sm:text-4xl lg:text-5xl">
            Premium rice for every Kenyan kitchen, none of them ordinary.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-ink/70">
            From Grade 1 Mwea Pishori to our aged signature basmati and
            heirloom red cargo, each variety is graded, sorted and sealed to the
            same uncompromising standard.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p, i) => (
            <Reveal as="article" key={p.name} delay={(i % 3) * 90}>
              <div className="group flex h-full flex-col overflow-hidden rounded-3xl bg-cream shadow-[0_20px_45px_-30px_rgba(93,65,44,0.6)] ring-1 ring-espresso/5 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_30px_55px_-28px_rgba(93,65,44,0.65)]">
                <div className="relative aspect-[5/4] overflow-hidden">
                  <Link
                    href={`/rice/${p.slug}`}
                    aria-label={`View ${p.name} rice details`}
                    className="block h-full w-full"
                  >
                    <Image
                      src={unsplash(p.photo, 800, 78)}
                      alt={`${p.name} — premium rice Kenya` }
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
                    <span className="absolute bottom-4 left-4 text-xs font-medium uppercase tracking-wider text-cream/90">
                      {p.origin}
                    </span>
                  </Link>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-gold">
                    {p.tagline}
                  </p>
                  <h3 className="mt-1.5 font-serif text-2xl font-semibold text-espresso">
                    <Link
                      href={`/rice/${p.slug}`}
                      className="transition-colors hover:text-gold"
                    >
                      {p.name}
                    </Link>
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-ink/70">
                    {p.description}
                  </p>

                  <ul className="mt-5 flex flex-wrap gap-2">
                    {p.notes.map((n) => (
                      <li
                        key={n}
                        className="rounded-full bg-olive/10 px-3 py-1 text-xs font-medium text-olive"
                      >
                        {n}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
                    <Link
                      href={`/rice/${p.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-espresso transition-colors hover:text-gold"
                    >
                      View details &amp; packs
                      <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                    <a
                      href="#contact"
                      className="text-sm font-medium text-ink/60 transition-colors hover:text-gold"
                    >
                      Request a sample
                    </a>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
