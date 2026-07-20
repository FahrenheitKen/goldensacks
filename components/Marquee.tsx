const items = [
  "Single-origin",
  "24-month aged",
  "Nitrogen-flush fresh",
  "Regeneratively farmed",
  "Chef-grade sorting",
  "Fully traceable",
  "No additives",
];

export default function Marquee() {
  return (
    <div className="overflow-hidden border-y border-espresso/10 bg-gold py-4">
      <div className="flex items-center gap-10 whitespace-nowrap [animation:marquee_28s_linear_infinite] motion-reduce:[animation:none]">
        {[...items, ...items].map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-10 font-serif text-lg font-medium text-espresso"
          >
            {item}
            <span className="text-espresso/40">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
