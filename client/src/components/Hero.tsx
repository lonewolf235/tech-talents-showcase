import { useEffect, useState } from "react";
import Avatar from "./Avatar";

const ROLES = ["AI Product Engineer", "Generative AI Engineer", "Agentic Systems Builder", "LLMOps Engineer"];

/** Types each role out, pauses, deletes it, then moves to the next. */
function useTyped(words: string[]) {
  const [text, setText] = useState(words[0]);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let w = 0;
    let n = words[0].length;
    let deleting = true;
    let id: number;
    const tick = () => {
      if (deleting) {
        n--;
        if (n === 0) {
          deleting = false;
          w = (w + 1) % words.length;
        }
      } else {
        n++;
        if (n === words[w].length) deleting = true;
      }
      setText(words[w].slice(0, n));
      id = window.setTimeout(tick, n === words[w].length ? 1800 : deleting ? 30 : 55);
    };
    id = window.setTimeout(tick, 1800);
    return () => clearTimeout(id);
  }, [words]);
  return text;
}

export default function Hero() {
  const role = useTyped(ROLES);
  return (
    <section id="top" className="wrap flex flex-wrap items-center gap-x-14 gap-y-10 pb-[88px] pt-10">
      <div className="flex min-w-0 flex-[999_1_520px] flex-col gap-7">
        <h1 className="font-display leading-[0.92] tracking-[-0.04em]" style={{ fontSize: "clamp(52px, 7.4vw, 112px)" }}>
          Prakash
          <br />
          V.S. <span className="grad-text">Tomar</span>
        </h1>
        <p className="min-h-[1.6em] font-mono text-rose">
          <span className="sr-only">{ROLES.join(", ")}</span>
          <span aria-hidden="true">
            {role}
            <span className="ml-0.5 inline-block h-[1em] w-[2px] translate-y-[3px] animate-pulse bg-rose" />
          </span>
        </p>
        <p className="max-w-[30em] text-[21px] leading-normal text-soft [text-wrap:pretty]">
          Building AI that ships to millions: agents, RAG, observability, safety.
        </p>
        <div className="flex flex-wrap items-center gap-x-7 gap-y-3 pt-2">
          <a href="#projects" className="btn-bone">
            View the work
          </a>
          <a href="#live" className="py-3 font-medium text-bone underline underline-offset-[6px] hover:text-white">
            Ask me anything
          </a>
        </div>
      </div>
      <div className="flex min-w-0 max-w-[560px] flex-[1_1_380px] flex-col gap-2">
        <Avatar />
        <p className="font-mono text-[13px] text-muted">16,869 pixels, projected from a photo. Move your pointer.</p>
      </div>
    </section>
  );
}
