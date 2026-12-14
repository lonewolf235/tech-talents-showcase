const STATS = [
  ["3.5M+", "users served in production"],
  ["100,000+", "embeddings behind one RAG system"],
  ["35+", "LLM metrics instrumented"],
  ["10+", "enterprise use cases guarded"],
];

export default function Stats() {
  return (
    <section aria-label="In numbers" className="border-y border-line">
      <div className="wrap grid grid-cols-[repeat(auto-fit,minmax(min(220px,100%),1fr))] gap-8 py-12">
        {STATS.map(([value, label]) => (
          <p key={label} className="text-muted">
            <span className="block font-display text-[68px] leading-none text-bone">{value}</span>
            {label}
          </p>
        ))}
      </div>
    </section>
  );
}
