// Client for the api/ routes. Prompts and the API key live on the server.

export type ChatMessage = { role: "user" | "model"; text: string };

/** Streams the assistant's reply, yielding text as it arrives. */
export async function* streamChat(messages: ChatMessage[]): AsyncGenerator<string> {
  const response = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ messages }),
  });
  if (!response.ok || !response.body) throw new Error(`Chat failed: ${response.status}`);

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split("\n");
    buffer = lines.pop() ?? "";
    for (const line of lines) {
      if (!line.startsWith("data: ")) continue;
      try {
        const text = JSON.parse(line.slice(6))?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (text) yield text;
      } catch {
        // partial or non-JSON event: skip
      }
    }
  }
}

export async function generate(kind: "cover" | "tech", input: string): Promise<string> {
  const response = await fetch("/api/generate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ kind, input }),
  });
  if (!response.ok) throw new Error(`Generate failed: ${response.status}`);
  return (await response.json()).text;
}

export const AI_ERROR = "The AI isn't available right now. Please try again, or email me at prakashvstomar@gmail.com.";
