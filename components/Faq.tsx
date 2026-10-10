const faqs = [
  {
    question: "Where can I buy premium rice online in Kenya?",
    answer:
      "You can buy premium Pishori, basmati, jasmine, long grain and brown rice directly from Golden Sacks online. We deliver across Kenya including Nairobi, Mombasa, Kisumu, Nakuru and Eldoret — with wholesale, retail and private-label options.",
  },
  {
    question: "What is Pishori rice and where is it grown in Kenya?",
    answer:
      "Pishori is Kenya's best-known aromatic long grain rice, grown mainly in the Mwea irrigation scheme in Kirinyaga County. It is prized for its natural fragrance, sweet flavour and fluffy texture — often called Kenya's answer to basmati. Golden Sacks supplies Grade 1 Pishori in retail and bulk packs.",
  },
  {
    question: "What is the best basmati rice brand in Kenya?",
    answer:
      "Golden Sacks Golden Basmati is aged for 24 months and hand-selected for extra-long grains and a nutty aroma. It is a favourite among Kenyan hotels, restaurants and home cooks looking for consistently fluffy, separate grains.",
  },
  {
    question: "How much does rice cost per kg in Kenya?",
    answer:
      "Rice prices in Kenya vary by variety, grade and pack size — aromatic Pishori and aged basmati cost more than standard long grain, and wholesale rates are lower than retail. Share your variety, grade and volume and we will send current per-kg pricing for your location.",
  },
  {
    question: "What rice pack sizes do you sell in Kenya?",
    answer:
      "Golden Sacks packs rice in 2kg, 5kg and 10kg retail bags plus 25kg and 50kg wholesale sacks. We also offer private-label packing for supermarkets, distributors and institutional buyers.",
  },
  {
    question: "Do you supply rice in bulk to wholesalers and distributors in Kenya?",
    answer:
      "Yes. Golden Sacks is a bulk rice supplier in Kenya serving wholesalers, distributors, supermarkets, caterers and institutions. Volume pricing, scheduled deliveries and private-label packing are available on request.",
  },
  {
    question: "Which rice is best for pilau and biryani in Kenya?",
    answer:
      "Aged basmati rice is the best choice for pilau and biryani. Its long grains stay separate and fluffy while absorbing spices, making it ideal for Kenyan pilau, biryani and other spiced rice dishes. For a local alternative, aromatic Pishori gives a fragrant, fluffy result.",
  },
  {
    question: "Do you deliver rice outside Nairobi?",
    answer:
      "Yes — we deliver nationwide across Kenya, including Mombasa, Kisumu, Nakuru, Eldoret, Thika and other towns. Contact us with your location and volume and we will arrange delivery and pricing.",
  },
  {
    question: "What types of rice does Golden Sacks sell?",
    answer:
      "Golden Sacks sells Mwea Pishori (Grade 1 aromatic), Golden Basmati (24-month aged), Aromatic Jasmine, Long Grain White, Wholesome Brown, Arborio Risotto and Ruby Red Cargo — all graded, sorted and sealed for freshness.",
  },
];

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
