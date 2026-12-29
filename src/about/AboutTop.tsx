import { useEffect, useRef } from "react";
import { startAboutEffects } from "../home/effects";
import { FigmaLogo } from "../brands";
import "./about.css";

/** What is going on right now. They show one after the other. */
const NOW = [
  "Prototyping with AI more than I expected",
  "Reading more books",
  "Learning development to build what I design",
  "Psychology",
  "Service design",
  "Trying to keep the promises I make to myself",
];

interface AboutTopProps {
  assetUrl: (path: string) => string;
}

/** The top of the About page: a short intro, and a short film of me with a few of my things around it. */
export function AboutTop({ assetUrl }: AboutTopProps) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => startAboutEffects(root.current!), []);
  return (
    <div className="ab" ref={root}>
      <section className="ab-hero">
        <div className="ab-words">
          <h1>
            Hi, I’m <span className="ab-blue">Priti Jani.</span>
          </h1>
          <p className="ab-intro">
            I’m a product designer from Bhopal, India, with 4+ years in AI, data
            and SaaS. At Lumenore, I turn complex analytics into simple flows,
            from first research to final design, and I build the front end too.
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
        <div className="ab-stage">
          <div className="ab-photo">
            <video
              src={assetUrl("about/priti.mp4")}
              poster={assetUrl("about/priti.webp")}
              width={832}
              height={464}
              muted
              loop
              playsInline
              preload="auto"
              aria-label="Me by a stream in a snowy valley, turning to the camera"
            />
          </div>
          <button type="button" className="ab-thing ab-chai" aria-label="Pause the film">
            <svg viewBox="0 0 100 60" aria-hidden="true">
              <path d="M34 58c-10-12 9-18 0-32s6-16 2-24" />
              <path d="M53 58c-10-12 9-18 0-32s6-16 2-24" />
              <path d="M71 58c-10-12 9-18 0-32s6-16 2-24" />
            </svg>
            <img src={assetUrl("about/kulhad.svg")} width={210} height={240} alt="" draggable={false} />
            <span>chai can fix my day</span>
          </button>
          <figure className="ab-thing ab-books">
            <img
              src={assetUrl("about/notebooks.webp")}
              width={801}
              height={698}
              alt="My blue 12 week journal on a black wireframe sketchbook"
              draggable={false}
            />
            <figcaption>
              <span>sketch first</span>
              <span>clear goals</span>
            </figcaption>
          </figure>
          <button
            type="button"
            className="ab-thing ab-folder"
            aria-label="Open my resume"
            onClick={() => window.dispatchEvent(new Event("site:resume"))}
          >
            <span className="ab-files" aria-hidden="true">
              <svg viewBox="0 0 200 150">
                <defs>
                  <linearGradient id="ab-back" x2="0" y2="1">
                    <stop stopColor="#3d9fdd" />
                    <stop offset="1" stopColor="#1f7fc2" />
                  </linearGradient>
                </defs>
                <path
                  fill="url(#ab-back)"
                  d="M0 14A14 14 0 0 1 14 0h48c6 0 9 2 13 6l7 7c3 3 6 4 10 4h94a14 14 0 0 1 14 14v105a14 14 0 0 1-14 14H14a14 14 0 0 1-14-14z"
                />
              </svg>
              <i>
                <FigmaLogo />
              </i>
              <i>
                <img src={assetUrl("tools/claude.svg")} alt="" />
              </i>
              <i>
                <img src={assetUrl("tools/openai.svg")} alt="" />
              </i>
              <b />
            </span>
            <em>final_final.v2</em>
          </button>
        </div>
      </section>
    </div>
  );
}
