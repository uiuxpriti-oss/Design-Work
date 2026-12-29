export interface Turn {
  role: "user" | "assistant";
  content: string;
}

/** Sends the chat to an AI and reports the whole answer so far. */
export type AskAI = (
  chat: Turn[],
  onText: (text: string) => void,
  signal: AbortSignal,
) => Promise<string>;

/** No AI is connected, so the chat uses the ready answers in answers.ts. */
export const askAI: AskAI | null = null;
