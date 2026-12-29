import Anthropic from "@anthropic-ai/sdk";
import type { Turn } from "../src/ask/ai";
import { FACTS, RULES } from "../src/ask/facts";

interface Limiter {
  limit(options: { key: string }): Promise<{ success: boolean }>;
}
interface Env {
  /** A secret, set in the Cloudflare dashboard. Never put it in this repository. */
  ANTHROPIC_API_KEY?: string;
  PER_VISITOR: Limiter;
  EVERYONE: Limiter;
}

const SITES = [
  "https://uiuxpriti.com",
  "https://www.uiuxpriti.com",
  "https://uiuxpriti-oss.github.io",
  "http://localhost:5173",
  "http://localhost:4173",
];

/** The chat, or null when it is not one the site could have sent. */
function readChat(body: unknown): Turn[] | null {
  const chat = (body as { chat?: unknown } | null)?.chat;
  if (!Array.isArray(chat) || chat.length % 2 === 0 || chat.length > 19) return null;
  const turns: Turn[] = [];
  for (const [i, t] of chat.entries()) {
    const role = i % 2 ? "assistant" : "user";
    const text: unknown = t?.content;
    if (t?.role !== role || typeof text !== "string" || !text.trim()) return null;
    if (text.length > (role === "user" ? 300 : 3000)) return null;
    turns.push({ role, content: text });
  }
  return turns;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const origin = request.headers.get("Origin") ?? "";
    if (!SITES.includes(origin)) return new Response("Not allowed", { status: 403 });
    const headers = {
      "Access-Control-Allow-Origin": origin,
      "Access-Control-Allow-Methods": "POST",
      "Access-Control-Allow-Headers": "Content-Type",
      "Access-Control-Max-Age": "86400",
      Vary: "Origin",
    };
    const fail = (status: number, why: string) => new Response(why, { status, headers });

    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers });
    if (request.method !== "POST") return fail(405, "Send a POST request");
    if (!env.ANTHROPIC_API_KEY) return fail(503, "The API key is not set yet");

    const chat = readChat(await request.json().catch(() => null));
    if (!chat) return fail(400, "That is not a chat");

    const visitor = request.headers.get("CF-Connecting-IP") ?? "unknown";
    if (!(await env.PER_VISITOR.limit({ key: visitor })).success) return fail(429, "Too fast");
    if (!(await env.EVERYONE.limit({ key: "all" })).success) return fail(429, "Too busy");

    const client = new Anthropic({ apiKey: env.ANTHROPIC_API_KEY, maxRetries: 1, timeout: 30_000 });
    const stream = client.messages.stream({
      model: "claude-haiku-5-5",
      max_tokens: 4000, // includes the thinking
      output_config: { effort: "low" },
      system: `${RULES}\n\nFACTS\n${FACTS}`,
      messages: chat,
    });

    // Wait for the first words, so a problem before them is a clear error and not an empty answer.
    const events = stream[Symbol.asyncIterator]();
    const nextWords = async (): Promise<string | null> => {
      for (;;) {
        const { value, done } = await events.next();
        if (done) return null;
        if (value.type === "content_block_delta" && value.delta.type === "text_delta")
          return value.delta.text;
      }
    };
    let words: string | null;
    try {
      words = await nextWords();
    } catch (error) {
      console.error("Claude did not answer:", error instanceof Error ? error.message : error);
      return fail(502, "No answer");
    }
    if (words === null) return fail(502, "No answer");

    const encoder = new TextEncoder();
    const body = new ReadableStream<Uint8Array>({
      async pull(out) {
        try {
          if (words === null) return out.close();
          out.enqueue(encoder.encode(words));
          words = await nextWords();
        } catch (error) {
          console.error("The answer stopped:", error instanceof Error ? error.message : error);
          out.error(error);
        }
      },
      cancel: () => stream.abort(),
    });
    return new Response(body, {
      headers: {
        ...headers,
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-store",
      },
    });
  },
};
