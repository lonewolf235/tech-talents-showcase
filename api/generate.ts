// Cover letters and tech explanations. Prompts are fixed here and inputs are
// bounded, so this route can't be used as a general-purpose Gemini proxy.
import { COVER_PROMPT, TECH_PROMPT, TECHS, gemini, type Req, type Res } from "./_shared.js";

export default async function handler(req: Req, res: Res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  if (!process.env.GEMINI_API_KEY) return res.status(503).json({ error: "AI is not configured" });

  const { kind, input } = req.body ?? {};
  if (typeof input !== "string" || !input.trim()) return res.status(400).json({ error: "Missing input" });

  let system: string, user: string;
  if (kind === "cover" && input.length <= 8000) {
    system = COVER_PROMPT;
    user = `JOB DESCRIPTION:\n${input.trim()}`;
  } else if (kind === "tech" && TECHS.includes(input)) {
    system = TECH_PROMPT;
    user = `Technology: ${input}`;
  } else {
    return res.status(400).json({ error: "Invalid request" });
  }

  try {
    const upstream = await gemini("generateContent", system, [{ role: "user", parts: [{ text: user }] }], 2048);
    if (!upstream.ok) {
      console.error("Gemini generate error", upstream.status, await upstream.text());
      return res.status(502).json({ error: "AI request failed" });
    }
    const data: any = await upstream.json();
    const text = data?.candidates?.[0]?.content?.parts?.map((p: { text?: string }) => p.text ?? "").join("");
    if (!text) return res.status(502).json({ error: "AI returned no text" });
    res.status(200).json({ text });
  } catch (error) {
    console.error("Generate API error", error);
    res.status(500).json({ error: "Internal server error" });
  }
}
