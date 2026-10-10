import Image from "next/image";
import { unsplash, PHOTOS } from "@/lib/images";
import { stats } from "@/lib/data";
import Reveal from "./Reveal";
import { CheckIcon } from "./Icons";

const promises = [
  "Ethically sourced from partner farms",
  "No bleaching, no additives — ever",
  "Nitrogen-flushed for lasting freshness",
];

export default function About() {
  return (
    <section id="about" className="relative bg-cream py-24 sm:py-32">
      <div className="container-x grid items-center gap-14 lg:grid-cols-2">
        {/* Image collage */}
        <Reveal className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-2xl sm:aspect-square">
            <Image
              src={unsplash(PHOTOS.grainsMacro, 1100, 80)}
              alt="Close-up of premium long grain rice grains"
              fill
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -bottom-8 -right-4 hidden w-48 overflow-hidden rounded-2xl border-4 border-cream shadow-xl sm:block">
            <div className="relative aspect-square">
              <Image
                src={unsplash(PHOTOS.fieldTerrace, 500, 75)}
                alt="Terraced rice fields of a single-origin paddy farm"
                fill
                sizes="12rem"
                className="object-cover"
              />
            </div>
          </div>
          <div className="absolute -left-4 -top-6 hidden rounded-2xl bg-olive px-5 py-4 text-cream shadow-xl sm:block">
            <p className="font-serif text-3xl font-bold leading-none">1962</p>
            <p className="mt-1 text-[11px] uppercase tracking-wider text-cream/80">
              Rooted in tradition
            </p>
          </div>
        </Reveal>

        {/* Copy */}
        <Reveal delay={80}>
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-gold">
            Our Story
          </span>
          <h2 className="mt-4 font-serif text-3xl font-medium leading-tight tracking-tight text-espresso text-balance sm:text-4xl lg:text-5xl">
            Three generations of{" "}
            <span className="italic text-olive">honest, patient</span> rice
            farming in Kenya.
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-ink/75">
            Golden Sacks began with a single family paddy and a simple belief:
            great rice is grown, not manufactured. Six decades later we work hand
            in hand with thousands of farmers who share that patience — nurturing
            the soil, harvesting at the perfect moment, and milling with a care
            you can taste.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-ink/75">
            The result is premium rice worthy of its name: the fragrance of
            aromatic Pishori, the length of 24-month aged basmati — uniform and
            traceable to the very field it came from, and trusted by homes,
            hotels, restaurants and retailers across Kenya.
          </p>

          <ul className="mt-8 space-y-3">
            {promises.map((p) => (
              <li key={p} className="flex items-center gap-3 text-ink/85">
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-lime/30 text-olive">
                  <CheckIcon className="h-4 w-4" />
                </span>
                <span className="font-medium">{p}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      {/* Stats */}
      <div className="container-x mt-20">
        <Reveal className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-espresso/10 bg-espresso/10 shadow-sm sm:grid-cols-4">
          {stats.map((s) => (
            <div
              key={s.label}
              className="bg-cream px-6 py-8 text-center transition-colors hover:bg-sand"
            >
              <p className="font-serif text-3xl font-bold text-espresso sm:text-4xl">
                {s.value}
              </p>
              <p className="mt-2 text-xs font-medium uppercase tracking-wider text-ink/60">
                {s.label}
              </p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
