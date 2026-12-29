export interface Turn {
  role: "user" | "assistant";
  content: string;
}

/** Sends the chat to an AI, reports the whole answer so far, and returns the finished one. */
export type AskAI = (
  chat: Turn[],
  onText: (text: string) => void,
  signal: AbortSignal,
) => Promise<string>;

/** Address of the server in server/ask.ts. While it is empty the chat uses the ready answers in answers.ts. */
const SERVER = "";

const askServer: AskAI = async (chat, onText, signal) => {
  // A server that never starts answering should not keep the visitor waiting.
  const slow = new AbortController();
  const timer = setTimeout(() => slow.abort(), 20_000);
  signal.addEventListener("abort", () => slow.abort(), { once: true });
  const reply = await fetch(SERVER, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat }),
    signal: slow.signal,
  }).finally(() => clearTimeout(timer));
  if (!reply.ok || !reply.body) throw new Error(`Ask Priti server: ${reply.status}`);

  const reader = reply.body.getReader();
  const decoder = new TextDecoder();
  let text = "";
  for (;;) {
    const { value, done } = await reader.read();
    if (done) break;
    text += decoder.decode(value, { stream: true });
    onText(text);
  }
  if (!text.trim()) throw new Error("Ask Priti server: empty answer");
  return text;
};

export const askAI: AskAI | null = SERVER ? askServer : null;
