import { useState } from "react";
import Reveal from "../Reveal";
import Chatbot from "./Chatbot";
import CoverLetterGen from "./CoverLetterGen";
import TechExplainer from "./TechExplainer";

const TABS = [
  { name: "Ask me anything", hint: "A chatbot that knows my work", Panel: Chatbot },
  { name: "Cover letter generator", hint: "Paste a job, get a tailored letter", Panel: CoverLetterGen },
  { name: "Tech explainer", hint: "How I have used each tool", Panel: TechExplainer },
];

export default function AIShowcase() {
  const [active, setActive] = useState(0);
  return (
    <section id="live" className="wrap py-[120px]">
      <Reveal className="flex flex-col gap-12">
        <div className="flex flex-col gap-3">
          <h2 className="display">
            Don't read about it. <span className="grad-text">Try it.</span>
          </h2>
          <p className="max-w-[36em] text-[19px] text-muted">Three working AI tools, grounded in my resume and running on this page.</p>
        </div>
        <div className="flex flex-wrap items-start gap-x-12 gap-y-8">
          <div role="tablist" aria-label="AI tools" className="flex flex-[1_1_280px] flex-col">
            {TABS.map((tab, i) => (
              <button
                key={tab.name}
                role="tab"
                id={`tab-${i}`}
                aria-selected={active === i}
                aria-controls={`panel-${i}`}
                onClick={() => setActive(i)}
                className={`flex flex-col gap-0.5 border-t py-5 text-left transition-colors ${active === i ? "border-sun text-sun" : "border-line text-bone hover:text-sun"}`}
              >
                <span className="font-display text-[30px] leading-[1.15]">{tab.name}</span>
                <span className="text-[15px] text-muted">{tab.hint}</span>
              </button>
            ))}
          </div>
          {/* All three stay mounted so switching tabs keeps each tool's state. */}
          {TABS.map(({ Panel }, i) => (
            <div
              key={i}
              role="tabpanel"
              id={`panel-${i}`}
              aria-labelledby={`tab-${i}`}
              hidden={active !== i}
              className={`min-h-[470px] min-w-0 flex-[999_1_560px] flex-col gap-6 rounded-[28px] border border-line bg-panel p-5 md:p-9 ${active === i ? "flex" : ""}`}
            >
              <Panel />
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
