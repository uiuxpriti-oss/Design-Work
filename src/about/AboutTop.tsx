import { useEffect, useRef } from "react";
import { startAboutEffects } from "../home/effects";
import { ClaudeLogo, FigmaLogo, LottieLabLogo } from "../brands";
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

/** Each click on the camera shows the next one. */
const PHOTOS = [
  { image: "about/travel-4.webp", alt: "Me in a cap, looking over a clear mountain lake" },
  { image: "about/travel-1.webp", alt: "Me with a backpack in a snowy valley" },
  { image: "about/travel-5.webp", alt: "A blue lake under big clouds" },
  { image: "about/travel-2.webp", alt: "Snow on a steep mountain" },
];

interface AboutTopProps {
  assetUrl: (path: string) => string;
}

/** The top of the About page: a short intro, and a photo with a few of my things around it. */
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
            I’m a product designer with 4+ years of experience in AI, data and
            enterprise SaaS. I turn complex analytics into clear, simple
            products, and I build the front end too.
          </p>
          <p className="ab-from">
            Currently designing Ask Me, the AI assistant at Lumenore. Based in
            Bhopal, India. I studied computer applications at Vikram University
            and design at ITEG, Sant Singaji Institute.
          </p>
          <p className="ab-open">Open to full-time and freelance</p>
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
          <div className="ab-photo" aria-live="polite">
            {PHOTOS.map((p, i) => (
              <img
                key={p.image}
                src={assetUrl(p.image)}
                alt={p.alt}
                aria-hidden={i > 0}
                className={i ? "" : "is-on"}
                loading={i ? "lazy" : undefined}
                draggable={false}
              />
            ))}
          </div>
          <button type="button" className="ab-thing ab-camera" aria-label="Next photo">
            <img src={assetUrl("about/camera.webp")} width={369} height={445} alt="" draggable={false} />
          </button>
          <figure className="ab-thing ab-print">
            <img src={assetUrl("about/travel-3.webp")} alt="Me on a black motorcycle" draggable={false} />
            <figcaption lang="hi">फर्क पड़ता है</figcaption>
          </figure>
          <button
            type="button"
            className="ab-thing ab-folder"
            onClick={() => window.dispatchEvent(new Event("site:resume"))}
          >
            <span className="ab-files" aria-hidden="true">
              <i>
                <FigmaLogo />
              </i>
              <i>
                <ClaudeLogo />
              </i>
              <i>
                <LottieLabLogo />
              </i>
            </span>
            <em>my resume</em>
          </button>
        </div>
      </section>
    </div>
  );
}
