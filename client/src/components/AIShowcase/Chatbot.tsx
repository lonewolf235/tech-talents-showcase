import { useEffect, useRef, useState, type FormEvent } from "react";
import { AI_ERROR, streamChat, type ChatMessage } from "@/lib/ai";

const STARTERS = ["What has Prakash built?", "Does he know RAG?", "What's his TCS experience?", "What is his observability work?"];

export default function Chatbot() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const scroller = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight });
  }, [messages]);

  const send = async (text: string) => {
    const question = text.trim().slice(0, 2000);
    if (!question || busy) return;
    const history: ChatMessage[] = [...messages, { role: "user", text: question }];
    const setReply = (reply: string) => setMessages([...history, { role: "model", text: reply }]);
    setInput("");
    setBusy(true);
    setReply("");
    try {
      let reply = "";
      // Send only the recent turns; the server caps the history too.
      for await (const chunk of streamChat(history.slice(-12))) {
        reply += chunk;
        setReply(reply);
      }
      if (!reply) setReply(AI_ERROR);
    } catch {
      setReply(AI_ERROR);
    } finally {
      setBusy(false);
    }
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    send(input);
  };

  return (
    <>
      <div ref={scroller} aria-live="polite" className="flex max-h-[420px] min-h-[180px] flex-1 flex-col gap-5 overflow-y-auto">
        {messages.length === 0 && (
          <p className="max-w-[30em] font-display font-normal text-[clamp(22px,2.1vw,28px)] leading-[1.35] text-soft">
            Ask about my projects, skills or experience. The answers come from a live model that has read my resume.
          </p>
        )}
        {messages.map((m, i) =>
          m.role === "user" ? (
            <p key={i} className="font-mono text-[15px] text-rose">
              {m.text}
            </p>
          ) : (
            <p key={i} className="max-w-[30em] whitespace-pre-wrap font-display font-normal text-[clamp(22px,2.1vw,28px)] leading-[1.35]">
              {m.text || <span className="text-muted">Thinking…</span>}
            </p>
          ),
        )}
      </div>
      <div className="flex flex-wrap gap-2">
        {STARTERS.map((q) => (
          <button key={q} onClick={() => send(q)} disabled={busy} className="min-h-[44px] rounded-full border border-edge px-4 py-2 text-[15px] text-soft transition-colors hover:border-sun hover:text-bone disabled:opacity-50">
            {q}
          </button>
        ))}
      </div>
      <form onSubmit={submit} className="flex flex-wrap gap-2.5">
        <label htmlFor="ask" className="sr-only">
          Your question
        </label>
        <input id="ask" type="text" value={input} onChange={(e) => setInput(e.target.value)} maxLength={2000} placeholder="Ask about my work" className="field h-[52px] min-w-0 flex-[1_1_220px]" />
        <button type="submit" disabled={busy || !input.trim()} className="btn-flare">
          {busy ? "Answering…" : "Ask"}
        </button>
      </form>
    </>
  );
}
