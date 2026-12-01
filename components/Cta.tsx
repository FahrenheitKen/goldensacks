import Link from "next/link";
import { ArrowIcon } from "./Icons";

/**
 * Reusable end-of-page call to action. Links to the enquiry form on the home
 * page so every crawlable page points back to a conversion path.
 */
export default function Cta({
  heading = "Ready to order premium rice?",
  text = "Tell us your variety, pack size and volume and we’ll send samples, current pricing and a delivery plan for your location anywhere in Kenya.",
  primaryLabel = "Request samples & pricing",
  primaryHref = "/#contact",
  secondaryLabel = "Browse our rice",
  secondaryHref = "/rice",
}: {
  heading?: string;
  text?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}) {
  return (
    <section className="bg-sand py-20 sm:py-24">
      <div className="container-x">
        <div className="overflow-hidden rounded-[2.5rem] bg-espresso px-8 py-14 text-center shadow-2xl sm:px-16">
          <h2 className="mx-auto max-w-2xl font-serif text-3xl font-medium leading-tight text-cream text-balance sm:text-4xl">
            {heading}
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-cream/75">
            {text}
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link
              href={primaryHref}
              className="group inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-base font-semibold text-espresso shadow-xl shadow-gold/20 transition-all hover:bg-lime"
            >
              {primaryLabel}
              <ArrowIcon className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href={secondaryHref}
              className="inline-flex items-center gap-2 rounded-full border border-cream/30 px-7 py-3.5 text-base font-semibold text-cream transition-colors hover:bg-cream/10"
            >
              {secondaryLabel}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
