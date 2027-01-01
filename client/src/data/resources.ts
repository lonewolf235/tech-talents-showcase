/**
 * Everything listed on /resources/. To add an item, add one entry here:
 * PDFs go in client/public/downloads/, reels are linked by their Instagram URL.
 */

export type Download = {
  kind: "Roadmap" | "Checklist";
  title: string;
  description: string;
  /** What the reader walks away with, as short points. */
  points: string[];
  /** Path under /public. */
  file: string;
  pages: number;
  /** The reel this came from, if any. */
  reel?: string;
};

export const DOWNLOADS: Download[] = [
  {
    kind: "Roadmap",
    title: "The AI Engineer Roadmap 2027",
    description: "The order I would learn in if I started from zero today. Build first, and pick up the math when a problem needs it.",
    points: ["Python and one API call", "AI on your own data (RAG)", "Test it, break it, measure it", "Agents, with limits", "Ship one real project"],
    file: "/downloads/ai-engineer-roadmap-2027.pdf",
    pages: 4,
  },
  {
    kind: "Checklist",
    title: "The 7-Checkpoint Checklist",
    description: "What one question passes through before an AI app answers, and what to check at each stop.",
    points: ["Input guardrail", "Semantic cache", "Router", "Retrieval and reranker", "LLM", "Output guardrail", "Tracing"],
    file: "/downloads/7-checkpoint-checklist.pdf",
    pages: 3,
    reel: "https://www.instagram.com/reel/DgAmPceE4Xk/",
  },
  {
    kind: "Checklist",
    title: "The RAG Ingestion Checklist",
    description: "Where a RAG pipeline goes wrong before the model ever sees your documents.",
    points: ["Parsing", "Cleaning", "Chunking", "Metadata", "Embedding", "Hybrid search", "Sync", "Golden questions"],
    file: "/downloads/rag-ingestion-checklist.pdf",
    pages: 3,
    reel: "https://www.instagram.com/reel/DgorUmwuzgA/",
  },
];

export type Reel = { title: string; topic: string; url: string };

/** Newest first. */
export const REELS: Reel[] = [
  { title: "OpenAI's AI agents stopped working to have a wedding", topic: "AI news", url: "https://www.instagram.com/reel/Dhmt3yWuHNH/" },
  { title: "Same PDF, same model, different answer", topic: "RAG", url: "https://www.instagram.com/reel/DhNsnmSBf0k/" },
  { title: "Your RAG chatbot isn't hallucinating", topic: "RAG", url: "https://www.instagram.com/reel/DgorUmwuzgA/" },
  { title: "One question, 7 checkpoints, 2 seconds", topic: "LLM systems", url: "https://www.instagram.com/reel/DgAmPceE4Xk/" },
  { title: "Autoscaling takes 4 minutes. Your users won't wait", topic: "Scale", url: "https://www.instagram.com/reel/Df-euLLCnMi/" },
  { title: "300 users asked one question. We paid for 300 LLM calls", topic: "Caching", url: "https://www.instagram.com/reel/DfONbtMl1a6/" },
  { title: "The AI personal agent race in 60 seconds", topic: "AI news", url: "https://www.instagram.com/reel/De6-Aq4kufk/" },
];

export const INSTAGRAM = "https://www.instagram.com/themlguy/";
export const WHATSAPP = "https://chat.whatsapp.com/JcaDNWCinz3Egz543ZRd9x";
