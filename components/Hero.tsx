import Image from "next/image";
import { unsplash, PHOTOS } from "@/lib/images";
import { ArrowIcon } from "./Icons";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden pt-24"
    >
      {/* Background image */}
      <div className="absolute inset-0 -z-10">
        <Image
          src={unsplash(PHOTOS.heroField, 2000, 75)}
          alt="Lush terraced rice paddies at golden hour — rice farming in Kenya"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-espresso/90 via-espresso/70 to-espresso/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-transparent to-transparent" />
      </div>

      <div className="container-x grid items-center gap-12 py-16 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <span className="inline-flex items-center gap-2 rounded-full border border-lime/40 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-lime backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-lime" />
            Golden Sacks · Premium rice · Harvest 2026
          </span>

          <h1 className="mt-6 font-serif text-4xl font-medium leading-[1.05] tracking-tight text-cream text-balance sm:text-5xl lg:text-6xl xl:text-7xl">
            Premium rice in Kenya,{" "}
            <span className="gold-gradient-text italic">worth its weight</span>{" "}
            in gold.
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-cream/85">
            Golden Sacks supplies sustainably farmed, expertly milled premium
            Pishori, basmati, jasmine and long grain rice across Kenya — from
            single-origin paddies to your table, with the aroma and flavour of
            harvest day sealed in every sack.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#products"
              className="group inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-base font-semibold text-espresso shadow-xl shadow-gold/30 transition-all hover:bg-lime hover:shadow-lime/30"
            >
              Explore our rice
              <ArrowIcon className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#process"
              className="inline-flex items-center gap-2 rounded-full border border-cream/40 px-7 py-3.5 text-base font-semibold text-cream backdrop-blur-sm transition-colors hover:bg-cream/10"
            >
              Field to sack
            </a>
          </div>

          <dl className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-cream/20 pt-8">
            {[
              ["60+ yrs", "Of harvest craft"],
              ["100%", "Single-origin"],
              ["24 mo", "Aged for aroma"],
            ].map(([v, l]) => (
              <div key={l}>
                <dt className="font-serif text-2xl font-semibold text-lime sm:text-3xl">
                  {v}
                </dt>
                <dd className="mt-1 text-xs uppercase tracking-wider text-cream/70">
                  {l}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Floating product card */}
        <div className="hidden lg:col-span-5 lg:block">
          <div className="animate-float-slow relative ml-auto w-full max-w-sm">
            <div className="overflow-hidden rounded-[2rem] border border-white/20 bg-white/10 p-3 shadow-2xl backdrop-blur-md">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem]">
                <Image
                  src={unsplash(PHOTOS.bowlSteam, 900, 80)}
                  alt="A steaming bowl of premium Golden Sacks basmati rice"
                  fill
                  sizes="(max-width: 1024px) 0px, 24rem"
                  className="object-cover"
                />
              </div>
              <div className="flex items-center justify-between px-3 py-4 text-cream">
                <div>
                  <p className="font-serif text-lg font-semibold">Golden Basmati</p>
                  <p className="text-xs text-cream/70">24-month aged · Signature</p>
                </div>
                <span className="rounded-full bg-lime px-3 py-1 text-xs font-bold text-espresso">
                  New
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
