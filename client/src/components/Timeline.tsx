import Reveal from "./Reveal";

type Job = { role: string; company: string; when: string; points: string[][] };

const JOBS: Job[] = [
  { role: "AI Product Engineer", company: "Flixstock AI", when: "Gurgaon, Aug 2026 to present", points: [["MetaModels.ai.", "Product engineering on AI-generated fashion models and catalogue imagery for brands."]] },
  {
    role: "Generative AI Engineer",
    company: "Tata Consultancy Services",
    when: "Gandhinagar, Jul 2024 to Jul 2026",
    points: [
      ["AI Form Builder.", "A multi-agent pipeline that turns plain language into enterprise forms, choosing from 25+ UI components."],
      ["LLM guardrails.", "PII, toxicity, bias and gibberish filters across 10+ enterprise use cases."],
      ["LLM observability.", "35+ metrics through OpenTelemetry, Jaeger and MLflow."],
      ["Grievance system.", "Hierarchical RAG over 100,000+ embeddings for 3.5M+ users."],
    ],
  },
  {
    role: "Data Science Intern",
    company: "HappyMonk.ai",
    when: "Remote, Oct 2022 to Apr 2023",
    points: [
      ["45% less data prep time", "with automated annotation pipelines."],
      ["18% better object detection", "with YOLOv5 and MMAction2."],
      ["30% better pothole density estimates", "from GPS metadata."],
    ],
  },
];

export default function Timeline() {
  return (
    <section id="experience" className="grad-rule">
      <Reveal className="wrap flex flex-col gap-14 py-28">
        <h2 className="display">Experience</h2>
        {JOBS.map((job, i) => (
          <article key={job.company} className={`flex flex-wrap gap-x-16 gap-y-5 ${i ? "border-t border-line pt-12" : ""}`}>
            <div className="flex-[1_1_280px]">
              <h3 className="font-display text-4xl leading-[1.15]">{job.role}</h3>
              <p className="mt-2 text-muted">
                {job.company}
                <br />
                {job.when}
              </p>
            </div>
            <ul className="flex min-w-0 flex-[2_1_480px] flex-col gap-[18px] text-soft">
              {job.points.map(([lead, rest]) => (
                <li key={lead}>
                  <b className="font-medium text-white">{lead}</b> {rest}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </Reveal>
    </section>
  );
}
