import { useEffect, useRef } from "react";
import { startAboutEffects } from "../home/effects";
import "./about.css";

/** What is going on right now. Each one lights up in turn. */
const NOW = [
  "Shipping AI products at Lumenore",
  "Prototyping with AI more than I expected",
  "Reading more books",
  "Learning development to build what I design",
  "Psychology",
  "Service design",
  "Trying to keep the promises I make to myself",
];

/** The top of the About page: the mountains of light, then what I'm working on. */
export function AboutTop() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => startAboutEffects(root.current!), []);
  return (
    <div className="ab" ref={root}>
      <section className="ab-hero">
        <canvas aria-hidden="true" />
        <div className="ab-words">
          <h1>
            I don’t wait to be told <span className="ab-blue">a problem exists.</span>
          </h1>
          <p lang="hi">फर्क पड़ता है</p>
        </div>
      </section>
      <section className="ab-now">
        <p className="ab-intro">
          I tend to naturally notice things nobody’s looking at, and then fix them, whether that’s a
          broken flow, an untouched branding item, or a team drowning in spreadsheets.
        </p>
        <h2>
          Seven things I’m <span className="ab-blue">working on right now.</span>
        </h2>
        <ul className="ab-list">
          {NOW.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}
