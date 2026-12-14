// Streaming chat about Prakash's work. The prompt is fixed here, so this
// route can't be used as a general-purpose Gemini proxy.
import { CHAT_PROMPT, gemini, type Req, type Res } from "./_shared.js";

export default async function handler(req: Req, res: Res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  if (!process.env.GEMINI_API_KEY) return res.status(503).json({ error: "AI is not configured" });

  const messages = req.body?.messages;
  const valid =
    Array.isArray(messages) &&
    messages.length > 0 &&
    messages.length <= 20 &&
    messages.every(
      (m) => (m?.role === "user" || m?.role === "model") && typeof m.text === "string" && m.text.length > 0 && m.text.length <= 2000,
    ) &&
    messages[messages.length - 1].role === "user";
  if (!valid) return res.status(400).json({ error: "Invalid messages" });

  try {
    const upstream = await gemini(
      "streamGenerateContent?alt=sse",
      CHAT_PROMPT,
      messages.map((m: { role: string; text: string }) => ({ role: m.role, parts: [{ text: m.text }] })),
      1024,
    );
    if (!upstream.ok || !upstream.body) {
      console.error("Gemini chat error", upstream.status, await upstream.text());
      return res.status(502).json({ error: "AI request failed" });
    }
    res.setHeader("Content-Type", "text/event-stream");
    res.setHeader("Cache-Control", "no-cache");
    const reader = upstream.body.getReader();
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      res.write(value);
    }
    res.end();
  } catch (error) {
    console.error("Chat API error", error);
    res.status(500).json({ error: "Internal server error" });
  }
}
