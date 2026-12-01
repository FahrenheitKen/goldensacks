import { homeFaqs as faqs } from "@/lib/faq";

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: f.answer,
    },
  })),
};

export default function Faq() {
  return (
    <section id="faq" className="bg-cream py-24 sm:py-32">
      <div className="container-x">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-gold">
            FAQs
          </span>
          <h2 className="mt-4 font-serif text-3xl font-medium leading-tight tracking-tight text-espresso text-balance sm:text-4xl lg:text-5xl">
            Rice questions, answered.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-ink/70">
            Everything you need to know about buying, cooking and supplying
            premium rice in Kenya.
          </p>
        </div>

        <div className="mx-auto mt-14 max-w-3xl divide-y divide-espresso/10 rounded-3xl border border-espresso/10 bg-white shadow-sm">
          {faqs.map((f) => (
            <details key={f.question} className="group px-6 py-5 sm:px-8">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-serif text-lg font-semibold text-espresso [&::-webkit-details-marker]:hidden">
                {f.question}
                <span className="mt-1 shrink-0 text-gold transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 leading-relaxed text-ink/70">{f.answer}</p>
            </details>
          ))}
        </div>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </section>
  );
}
