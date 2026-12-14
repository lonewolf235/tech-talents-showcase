import { useState } from "react";
import { AI_ERROR, generate } from "@/lib/ai";

// Keep in sync with TECHS in api/_shared.ts: the server rejects anything else.
const TECHS = ["LangGraph", "LangChain", "MCP", "RAG", "CrewAI", "Guardrails", "OpenTelemetry", "MLflow", "FastAPI", "YOLOv8", "HuggingFace", "Ollama"];

export default function TechExplainer() {
  const [tech, setTech] = useState("");
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);

  const explain = async (name: string) => {
    if (busy) return;
    setTech(name);
    setText("");
    setBusy(true);
    try {
      setText(await generate("tech", name));
    } catch {
      setText(AI_ERROR);
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <div className="flex flex-wrap gap-2">
        {TECHS.map((name) => (
          <button
            key={name}
            onClick={() => explain(name)}
            disabled={busy}
            aria-pressed={tech === name}
            className={`min-h-[44px] rounded-full border px-[18px] py-2 text-bone transition-colors disabled:opacity-60 ${tech === name ? "border-sun bg-[#3A1A12]" : "border-edge hover:border-sun"}`}
          >
            {name}
          </button>
        ))}
      </div>
      <div aria-live="polite" className="flex max-w-[34em] flex-col gap-2.5">
        {tech ? (
          <>
            <h3 className="font-display text-[40px] leading-[1.1]">{tech}</h3>
            <p className="whitespace-pre-wrap text-soft">{busy ? "Thinking…" : text}</p>
          </>
        ) : (
          <p className="font-display font-normal text-[clamp(22px,2.1vw,28px)] leading-[1.35] text-soft">Pick a technology to see what it is and how I've used it in production.</p>
        )}
      </div>
    </>
  );
}
