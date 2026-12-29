import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { links } from "../data/content";
import { CloseIcon } from "../work/icons";
import { askAI, type Turn } from "./ai";
import { QUESTIONS, readyAnswer } from "./answers";
import "./ask.css";

const LIMIT = 10;
const SMALL = "(max-width: 760px)";
const still = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const wait = (ms: number) => new Promise((done) => setTimeout(done, ms));

export const Spark = () => (
  <svg className="ask-spark" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 2.500c.9 5.700 3.800 8.600 9.500 9.500-5.700.9-8.600 3.800-9.500 9.500-.9-5.700-3.800-8.600-9.500-9.500 5.700-.9 8.600-3.800 9.500-9.500z" />
  </svg>
);

/** The answer, word by word. A new word comes into focus softly. */
function Words({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\s+)/).map((w, i) => {
        if (!w.trim()) return w;
        const at = w.indexOf(links.emailAddress);
        if (at < 0) return <span key={i}>{w}</span>;
        return (
          <span key={i}>
            {w.slice(0, at)}
            <a href={links.email}>{links.emailAddress}</a>
            {w.slice(at + links.emailAddress.length)}
          </span>
        );
      })}
    </>
  );
}

interface AskPritiProps {
  open: boolean;
  onOpen: () => void;
  onClose: () => void;
}

/** The chat panel on the right, and the button that opens it on a phone. */
export default function AskPriti({ open, onOpen, onClose }: AskPritiProps) {
  const [chat, setChat] = useState<Turn[]>([]);
  const [draft, setDraft] = useState("");
  const [shown, setShown] = useState(""); // the part of the new answer that is visible
  const [busy, setBusy] = useState(false);
  const [asked, setAsked] = useState(0);
  const panel = useRef<HTMLElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLTextAreaElement>(null);
  const run = useRef<AbortController | null>(null);
  const wasOpen = useRef(false);

  // A wide screen makes room for the panel. On a phone the panel covers the page.
  useEffect(() => {
    const root = document.documentElement;
    root.toggleAttribute("data-ask", open);
    // The drawings on the page measure themselves again once it has its new width.
    const t = window.setTimeout(() => window.dispatchEvent(new Event("resize")), 560);
    if (open) {
      if (window.matchMedia("(hover: hover)").matches)
        field.current?.focus({ preventScroll: true });
      else panel.current?.focus({ preventScroll: true });
    } else if (wasOpen.current) {
      // Back to the button that is visible at this width
      [...document.querySelectorAll<HTMLElement>(".sh-ask, .ask-float")]
        .find((el) => el.getClientRects().length)
        ?.focus({ preventScroll: true });
    }
    wasOpen.current = open;
    return () => window.clearTimeout(t);
  }, [open]);
  useEffect(
    () => () => {
      run.current?.abort();
      document.documentElement.removeAttribute("data-ask");
    },
    [],
  );

  useEffect(() => {
    const el = list.current;
    if (el && chat.length)
      el.scrollTo({ top: el.scrollHeight, behavior: still() ? "auto" : "smooth" });
  }, [chat, shown, busy]);

  const ask = async (text: string) => {
    const question = text.trim();
    if (!question || busy || asked >= LIMIT) return;
    const stop = new AbortController();
    run.current = stop;
    const next: Turn[] = [...chat, { role: "user", content: question }];
    setChat(next);
    setDraft("");
    setShown("");
    setBusy(true);
    setAsked((n) => n + 1);

    let full = "";
    let ready = false;
    const answer = (
      askAI
        ? askAI(next, (t) => (full = t), stop.signal).catch(() => full || readyAnswer(question))
        : wait(still() ? 0 : 700).then(() => readyAnswer(question))
    ).then((t) => {
      full = t;
      ready = true;
    });

    if (still()) await answer;
    else {
      // Show words at an even pace, however the text arrives.
      let count = 0;
      while (!stop.signal.aborted) {
        const words = full.match(/\S+\s*/g) ?? [];
        // The last word may still be growing.
        const safe = ready ? words.length : words.length - 1;
        if (count < safe) setShown(words.slice(0, ++count).join("").trimEnd());
        else if (ready) break;
        await wait(34);
      }
    }
    if (stop.signal.aborted) return;
    setChat([...next, { role: "assistant", content: full }]);
    setBusy(false);
  };

  const reset = () => {
    run.current?.abort();
    setChat([]);
    setShown("");
    setBusy(false);
    field.current?.focus({ preventScroll: true });
  };

  const onKey = (e: KeyboardEvent) => {
    if (e.key === "Escape") onClose();
    // On a phone the panel covers the page, so Tab stays inside.
    if (e.key !== "Tab" || !window.matchMedia(SMALL).matches) return;
    const stops = panel.current!.querySelectorAll<HTMLElement>(
      "a[href], button:not(:disabled), textarea:not(:disabled)",
    );
    const first = stops[0];
    const last = stops[stops.length - 1];
    const at = document.activeElement;
    if (e.shiftKey && (at === first || at === panel.current)) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && at === last) {
      e.preventDefault();
      first.focus();
    }
  };
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    ask(draft);
  };

  const done = asked >= LIMIT;
  const used = chat.map((t) => t.content);
  const more = QUESTIONS.filter((q) => !used.includes(q)).slice(0, chat.length ? 2 : 4);
  const chips = (
    <div className="ask-chips">
      {more.map((q) => (
        <button key={q} type="button" onClick={() => ask(q)}>
          {q}
        </button>
      ))}
    </div>
  );
  const last = chat[chat.length - 1];

  return (
    <>
      <button
        type="button"
        className="ask-float"
        aria-haspopup="dialog"
        hidden={open}
        onClick={onOpen}
      >
        <Spark />
        Ask Priti
      </button>
      <aside
        ref={panel}
        className={`ask ${open ? "is-open" : ""}`}
        role="dialog"
        aria-label="Ask Priti"
        tabIndex={-1}
        data-lenis-prevent
        onKeyDown={onKey}
      >
        <div className="ask-top">
          <h2>
            <Spark />
            Ask Priti
          </h2>
          {chat.length > 0 && (
            <button type="button" aria-label="Start again" onClick={reset}>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M4.500 12a7.500 7.500 0 1 0 2.300-5.400L4.500 8.800M4.500 4.300v4.500H9" />
              </svg>
            </button>
          )}
          <button type="button" aria-label="Close chat" onClick={onClose}>
            <CloseIcon />
          </button>
        </div>

        <div className={`ask-list ${chat.length ? "" : "is-new"}`} ref={list}>
          {chat.length === 0 && (
            <>
              <p className="ask-hi type-sub">Hi! Ask me anything about my work.</p>
              {chips}
            </>
          )}
          {chat.map((t, i) => (
            <div key={i} className={t.role === "user" ? "ask-q" : "ask-a"}>
              {t.role === "user" ? t.content : <Words text={t.content} />}
            </div>
          ))}
          {busy &&
            (shown ? (
              <div className="ask-a is-new" aria-hidden="true">
                <Words text={shown} />
              </div>
            ) : (
              <div className="ask-dots" role="status" aria-label="Writing an answer">
                <i />
                <i />
                <i />
              </div>
            ))}
          {!busy && chat.length > 0 && !done && more.length > 0 && (
            <div className="ask-more">
              <p>Keep exploring</p>
              {chips}
            </div>
          )}
          {!busy && done && (
            <p className="ask-end">
              That was {LIMIT} questions. Let’s talk for real:{" "}
              <a href={links.email}>{links.emailAddress}</a>
            </p>
          )}
        </div>
        <p className="ask-sr" aria-live="polite">
          {last?.role === "assistant" ? last.content : ""}
        </p>

        <form onSubmit={onSubmit}>
          <div className="ask-box">
            <textarea
              ref={field}
              rows={1}
              maxLength={300}
              value={draft}
              disabled={done}
              placeholder="Ask me anything..."
              aria-label="Your question"
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key !== "Enter" || e.shiftKey || e.nativeEvent.isComposing) return;
                e.preventDefault();
                ask(draft);
              }}
            />
            <button type="submit" aria-label="Send" disabled={!draft.trim() || busy || done}>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 19V5M6 11l6-6 6 6" />
              </svg>
            </button>
          </div>
          <p className="ask-note">
            <span>
              {askAI
                ? "AI answers can be wrong. Check anything important."
                : "Quick answers from my site and resume."}
            </span>
            <span aria-label={`${asked} of ${LIMIT} questions used`}>
              {asked}/{LIMIT}
            </span>
          </p>
        </form>
      </aside>
    </>
  );
}
