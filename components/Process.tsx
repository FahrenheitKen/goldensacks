import Image from "next/image";
import { unsplash, PHOTOS } from "@/lib/images";
import { process } from "@/lib/data";
import Reveal from "./Reveal";

export default function Process() {
  return (
    <section id="process" className="relative overflow-hidden bg-espresso py-24 text-cream sm:py-32">
      {/* Ambient image */}
      <div className="absolute inset-0 -z-0 opacity-20">
        <Image
          src={unsplash(PHOTOS.fieldWide, 1800, 60)}
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-espresso/60" />
      </div>

      <div className="container-x relative grid gap-14 lg:grid-cols-2 lg:items-center">
        <Reveal>
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-lime">
            Field to Sack
          </span>
          <h2 className="mt-4 font-serif text-3xl font-medium leading-tight tracking-tight text-cream text-balance sm:text-4xl lg:text-5xl">
            A slow, deliberate journey to a perfect grain.
          </h2>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-cream/75">
            Premium rice can&apos;t be rushed. Every step — from the paddy to the
            sealed sack — is designed to protect the aroma, texture and nutrition
            that make Golden Sacks unmistakable.
          </p>

          <div className="mt-10 overflow-hidden rounded-3xl border border-cream/15 shadow-2xl">
            <div className="relative aspect-video">
              <Image
                src={unsplash(PHOTOS.fieldTerrace, 1200, 78)}
                alt="Terraced rice paddies at harvest"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover"
              />
            </div>
          </div>
        </Reveal>

        <ol className="relative space-y-2">
          {process.map((step, i) => (
            <Reveal as="li" key={step.title} delay={i * 90}>
              <div className="group flex gap-5 rounded-2xl p-5 transition-colors hover:bg-cream/5">
                <div className="flex flex-col items-center">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-lime/40 bg-lime/10 font-serif text-lg font-bold text-lime">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {i < process.length - 1 && (
                    <span className="mt-2 h-full w-px flex-1 bg-cream/15" />
                  )}
                </div>
                <div className="pb-4">
                  <h3 className="font-serif text-xl font-semibold text-cream">
                    {step.title}
                  </h3>
                  <p className="mt-2 leading-relaxed text-cream/70">
                    {step.text}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
