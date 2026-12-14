import Reveal from "./Reveal";

type Project = {
  metric: string;
  metricLabel: string;
  title: string;
  description: string;
  tags: string;
  /** Path under /public, e.g. "/projects/grievance.webp". Shows a dot-field placeholder until set. */
  image?: string;
  /** Describes the image for screen readers. */
  alt?: string;
  links?: [label: string, href: string][];
};

const PROPRIETARY = "Production system at TCS. Code is proprietary.";

const PROJECTS: Project[] = [
  {
    metric: "4K",
    metricLabel: "on-model images and video from one flat product shot",
    title: "MetaModels.ai",
    description: "My current work at Flixstock AI. A brand uploads a packshot, picks an AI model, styling and background, and gets catalogue-ready fashion content.",
    tags: "Flixstock AI / Image and video generation",
    image: "/projects/metamodels.webp",
    alt: "Illustration of the MetaModels workflow: a denim shirt packshot, a row of AI models to choose from, and the same shirt worn by the chosen model on a city street.",
    links: [["Visit metamodels.ai", "https://metamodels.ai"]],
  },
  {
    metric: "3.5M+",
    metricLabel: "users, answered in under 3 seconds",
    title: "Automated Grievance Redressal System",
    description: "Two-layer ML classification feeds a hierarchical RAG system over 100,000+ clustered embeddings, built to resist hallucination.",
    tags: "LangGraph / RAG / FastAPI / HuggingFace",
    image: "/projects/grievance.webp",
    alt: "Illustration of a grievance assistant: a citizen complaint about water supply, the reply, and the two classification layers and retrieved cluster behind it.",
  },
  {
    metric: "10+",
    metricLabel: "enterprise AI use cases protected",
    title: "LLM Guardrails and Content Safety",
    description: "Modular filters for PII masking, toxicity, bias and gibberish.",
    tags: "Guardrails / OpenTelemetry / LangKit",
    image: "/projects/guardrails.webp",
    alt: "Illustration of a guardrails console: a raw message next to the same message with the name, phone, ID and an abusive phrase masked, and four checks below.",
  },
  {
    metric: "3,000+",
    metricLabel: "potholes found across Telangana",
    title: "RoadGuard",
    description: "Road analysis for the Telangana government that contributed to a 25% drop in accidents in targeted areas.",
    tags: "YOLOv8 / PyTorch",
    image: "/projects/roadguard.webp",
    alt: "Illustration of RoadGuard: a dashcam view of a rural Indian road with five potholes boxed and scored by the detector, and a small map of logged locations.",
    links: [["View on GitHub", "https://github.com/lonewolf235/Pothole-Detection"]],
  },
  {
    metric: "20+ hrs",
    metricLabel: "saved per code review cycle",
    title: "Technical Repo Analyzer",
    description: "Reads a GitHub repository and reports on its complexity and errors.",
    tags: "LangChain / OpenAI API / GitHub API / Streamlit",
    image: "/projects/repo.webp",
    alt: "Illustration of the repo analyzer: a file tree with complexity markers, a flagged function, and a report with a maintainability score.",
    links: [
      ["View on GitHub", "https://github.com/lonewolf235/Technical-Repo-Analyzer"],
      ["Watch the demo", "https://www.youtube.com/watch?v=p_Bv2DO-TR4"],
    ],
  },
];

function Art({ image, alt = "" }: { image?: string; alt?: string }) {
  if (image) return <img src={image} alt={alt} width={1600} height={1200} loading="lazy" className="aspect-[4/3] w-full min-w-0 flex-[1_1_480px] rounded-[28px] object-cover" />;
  return (
    <div
      aria-hidden="true"
      className="aspect-[4/3] min-w-0 flex-[1_1_480px] rounded-[28px] bg-slot"
      style={{
        backgroundImage:
          "radial-gradient(ellipse at 30% 30%, rgba(255,106,61,0.24), transparent 55%), radial-gradient(ellipse at 75% 80%, rgba(240,48,110,0.14), transparent 50%), radial-gradient(#38383D 1px, transparent 1.6px)",
        backgroundSize: "auto, auto, 14px 14px",
      }}
    />
  );
}

export default function Projects() {
  return (
    <section id="projects" className="wrap flex flex-col gap-28 pb-[120px] pt-10">
      <h2 className="display">Selected work</h2>
      {PROJECTS.map((p, i) => (
        <Reveal key={p.title}>
          <article className={`flex flex-wrap items-center gap-x-16 gap-y-8 ${i % 2 ? "flex-row-reverse" : ""}`}>
            <Art image={p.image} alt={p.alt} />
            <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-3.5">
              <p className="font-display leading-[0.9]" style={{ fontSize: "clamp(80px, 9vw, 128px)" }}>
                {p.metric}
              </p>
              <p className="text-muted">{p.metricLabel}</p>
              <h3 className="mt-4 text-[26px] font-medium leading-tight">{p.title}</h3>
              <p className="text-soft">{p.description}</p>
              <p className="font-mono text-sm text-muted">{p.tags}</p>
              {p.links ? (
                <p className="flex flex-wrap gap-x-7">
                  {p.links.map(([label, href]) => (
                    <a key={href} href={href} target="_blank" rel="noopener noreferrer" className="link py-2.5">
                      {label}
                    </a>
                  ))}
                </p>
              ) : (
                <p className="text-[15px] text-muted">{PROPRIETARY}</p>
              )}
            </div>
          </article>
        </Reveal>
      ))}
    </section>
  );
}
