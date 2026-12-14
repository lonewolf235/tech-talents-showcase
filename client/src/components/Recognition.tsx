import Reveal from "./Reveal";

const ITEMS = [
  ["TCS AI Fridays 2025", "Winner, Gujarat Region. Top 25 globally at the National Finals."],
  ["Amazon ML Challenge 2023", "Ranked 301 of 4,898 teams."],
  ["Machine Learning: A New Perspective", "Paper presented at IEMPOWER 2022. In publication with AIP Publishing."],
  ["B.Tech, GPA 9.26", "IEM Kolkata, computer science with an AI/ML specialization."],
];

export default function Recognition() {
  return (
    <section id="recognition" className="grad-rule">
      <Reveal className="wrap flex flex-col gap-8 py-28">
        <h2 className="display mb-6">Recognition</h2>
        {ITEMS.map(([title, detail]) => (
          <div key={title} className="flex flex-wrap items-baseline gap-x-10 gap-y-1 border-t border-line pt-6">
            <h3 className="flex-[1_1_380px] font-display text-[32px] leading-tight">{title}</h3>
            <p className="flex-[1_1_380px] text-muted">{detail}</p>
          </div>
        ))}
      </Reveal>
    </section>
  );
}
