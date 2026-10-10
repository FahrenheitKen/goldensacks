import { features } from "@/lib/data";
import { iconMap } from "./Icons";
import Reveal from "./Reveal";

export default function WhyUs() {
  return (
    <section id="why" className="bg-cream py-24 sm:py-32">
      <div className="container-x">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-6">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-gold">
              Why Golden Sacks
            </span>
            <h2 className="mt-4 font-serif text-3xl font-medium leading-tight tracking-tight text-espresso text-balance sm:text-4xl lg:text-5xl">
              Premium isn&apos;t a label. It&apos;s everything we refuse to
              compromise.
            </h2>
          </Reveal>
          <Reveal delay={80} className="lg:col-span-6">
            <p className="text-lg leading-relaxed text-ink/70">
              We measure quality in traceability, aroma and trust — not just
              price. From regenerative fields to chef-grade sorting, here&apos;s
              what makes Golden Sacks one of Kenya&apos;s most trusted rice
              suppliers.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => {
            const Icon = iconMap[f.icon as keyof typeof iconMap];
            return (
              <Reveal as="article" key={f.title} delay={(i % 4) * 80}>
                <div className="group flex h-full flex-col rounded-3xl border border-espresso/8 bg-gradient-to-b from-white to-sand/40 p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold/40 hover:shadow-lg">
                  <span className="grid h-14 w-14 place-items-center rounded-2xl bg-espresso text-lime shadow-md transition-colors group-hover:bg-gold group-hover:text-espresso">
                    {Icon && <Icon className="h-7 w-7" />}
                  </span>
                  <h3 className="mt-6 font-serif text-xl font-semibold text-espresso">
                    {f.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink/70">
                    {f.text}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
