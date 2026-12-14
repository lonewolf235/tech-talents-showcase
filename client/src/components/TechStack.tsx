import Reveal from "./Reveal";

const GROUPS = [
  ["Agentic and GenAI", "LangChain, LangGraph, CrewAI, MCP, Ollama, Azure OpenAI, Guardrails, HuggingFace"],
  ["Observability", "MLflow, Evidently AI, OpenTelemetry, Jaeger, LangKit, Loguru"],
  ["ML and DL", "PyTorch, TensorFlow, Scikit-Learn, YOLOv8"],
  ["Backend and data", "FastAPI, PostgreSQL, MongoDB, Streamlit"],
  ["Core", "Python, SQL, Bash, Linux, Git"],
];

export default function TechStack() {
  return (
    <section id="stack" className="grad-rule">
      <Reveal className="wrap flex flex-col gap-14 py-28">
        <h2 className="display">What I build with</h2>
        <div>
          {GROUPS.map(([name, items]) => (
            <div key={name} className="flex flex-wrap items-baseline gap-x-10 gap-y-1.5 border-t border-line py-6">
              <h3 className="flex-[0_0_220px] font-mono text-[15px] font-normal text-rose">{name}</h3>
              <p className="min-w-0 flex-[1_1_420px] font-display font-normal leading-tight" style={{ fontSize: "clamp(24px, 2.6vw, 36px)" }}>
                {items}
              </p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
