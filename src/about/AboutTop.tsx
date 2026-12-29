import { useEffect, useRef } from "react";
import { startAboutEffects } from "../home/effects";
import "./about.css";

/** What is going on right now. They show one after the other. */
const NOW = [
  "Shipping AI products at Lumenore",
  "Prototyping with AI more than I expected",
  "Reading more books",
  "Learning development to build what I design",
  "Psychology",
  "Service design",
  "Trying to keep the promises I make to myself",
];

/** The top of the About page: the mountains of light. */
export function AboutTop() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => startAboutEffects(root.current!), []);
  return (
    <div className="ab" ref={root}>
      <section className="ab-hero">
        <canvas aria-hidden="true" />
        <div className="ab-words">
          <p className="ab-hindi" lang="hi">
            फर्क पड़ता है
          </p>
          <h1>
            I don’t wait to be told{" "}
            <span className="ab-blue">a problem exists.</span>
          </h1>
          <p className="ab-intro">
            I notice things nobody’s looking at, and then fix them: a broken
            flow, an untouched branding item, or a team drowning in
            spreadsheets.
          </p>
          <div className="ab-now">
            <span>Right now</span>
            <ul>
              {NOW.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
