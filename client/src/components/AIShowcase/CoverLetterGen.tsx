import { useState } from "react";
import { AI_ERROR, generate } from "@/lib/ai";

export default function CoverLetterGen() {
  const [job, setJob] = useState("");
  const [letter, setLetter] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState(false);

  const write = async () => {
    if (!job.trim() || busy) return;
    setBusy(true);
    setError("");
    setLetter("");
    try {
      setLetter(await generate("cover", job));
    } catch {
      setError(AI_ERROR);
    } finally {
      setBusy(false);
    }
  };

  const copy = async () => {
    await navigator.clipboard.writeText(letter);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <label htmlFor="jd" className="font-display text-[28px] leading-tight">
        Paste a job description
      </label>
      <textarea id="jd" rows={9} value={job} onChange={(e) => setJob(e.target.value)} maxLength={8000} disabled={busy} placeholder="The full posting works best" className="field flex-1 resize-y py-4" />
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
        <button onClick={write} disabled={busy || !job.trim()} className="btn-flare">
          {busy ? "Writing…" : "Write the cover letter"}
        </button>
        <span className="text-[15px] text-muted">Takes about 10 seconds. You can copy the result.</span>
      </div>
      <div aria-live="polite" className="flex flex-col gap-4">
        {error && <p className="text-soft">{error}</p>}
        {letter && (
          <>
            <p className="max-h-[480px] overflow-y-auto whitespace-pre-wrap border-t border-line pt-6 text-soft">{letter}</p>
            <button onClick={copy} className="min-h-[44px] self-start rounded-full border border-edge px-4 text-[15px] text-soft transition-colors hover:border-sun hover:text-bone">
              {copied ? "Copied" : "Copy to clipboard"}
            </button>
          </>
        )}
      </div>
    </>
  );
}
