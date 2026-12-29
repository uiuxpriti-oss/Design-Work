import { memo, useEffect, useRef, useState, type CSSProperties } from "react";
import { startPlaygroundEffects } from "../home/effects/index.js";
import { LAYOUTS, PIECES, type Kind, type Piece } from "./data";
import { ArrowLeftIcon, ArrowRightIcon, OpenIcon } from "./icons";
import "../home/home.css";
import "./playground.css";

const FILTERS: { kind: Kind | ""; label: string }[] = [
  { kind: "", label: "All" },
  { kind: "art", label: "Graphics" },
  { kind: "motion", label: "Motion" },
];

interface PlaygroundPageProps {
  /** The filter to open with. */
  kind: Kind | "";
  assetUrl: (path: string) => string;
}

/** Title and filter on the left, large tiles on the right. A tile opens its piece with the details. */
function PlaygroundPage({ kind: startKind, assetUrl }: PlaygroundPageProps) {
  const root = useRef<HTMLDivElement>(null);
  const [kind, setKind] = useState(startKind);
  useEffect(() => {
    const url = (path?: string) => path && assetUrl(path);
    const pieces = PIECES.map((p) => ({
      ...p,
      image: assetUrl(p.image),
      video: url(p.video),
      lottie: url(p.lottie),
      still: url(p.still),
    }));
    return startPlaygroundEffects(root.current!, pieces);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const pick = (next: Kind | "") => {
    setKind(next);
    // Back to the first tile when the list was scrolled.
    const top = root.current!.getBoundingClientRect().top + window.scrollY - 76;
    if (window.scrollY > top) window.scrollTo({ top, behavior: "instant" });
  };

  const tile = (p: Piece) => (
    <button
      type="button"
      className={`pg-tile ${p.onWhite ? "is-clear" : ""}`}
      data-name={p.name}
      aria-label={`${p.name}, ${p.line}. Open details`}
    >
      <span className="pg-pic" style={{ "--ratio": p.ratio } as CSSProperties}>
        {p.video ? (
          <video
            src={assetUrl(p.video)}
            poster={assetUrl(p.image)}
            muted
            loop
            playsInline
            preload="metadata"
            tabIndex={-1}
            aria-hidden="true"
          />
        ) : (
          <picture>
            {p.still && (
              <source srcSet={assetUrl(p.still)} media="(prefers-reduced-motion: reduce)" />
            )}
            <img src={assetUrl(p.image)} alt="" draggable={false} />
          </picture>
        )}
      </span>
      <em>{p.name}</em>
    </button>
  );

  return (
    <div className="pj" ref={root}>
      <main className="pg">
        <div className="in pg-page">
          <div className="pg-intro">
            <h1>Playground</h1>
            <p>Graphics and motion, made between the big projects.</p>
            <div className="pg-tabs" role="group" aria-label="Kind of work">
              {FILTERS.map((f) => (
                <button
                  key={f.label}
                  type="button"
                  aria-pressed={f.kind === kind}
                  onClick={() => f.kind !== kind && pick(f.kind)}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>
          <div className="pg-rows" key={kind}>
            {LAYOUTS[kind].map(([shape, ...names]) => (
              <div key={names[0]} className={`pg-row is-${shape}`}>
                {names.map((name) => {
                  const p = PIECES.find((x) => x.name === name)!;
                  if (shape !== "story") return <div key={name}>{tile(p)}</div>;
                  return (
                    <article key={name}>
                      {tile(p)}
                      <div className="pg-story">
                        <small>{p.line}</small>
                        <h2>{p.name}</h2>
                        <p>{p.about}</p>
                        <button type="button" data-name={name} aria-label={`See details of ${name}`}>
                          See details <OpenIcon />
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
        {/* The effects fill this with the opened piece. */}
        <div className="pg-view" role="dialog" aria-labelledby="pg-name" tabIndex={-1} data-lenis-prevent>
          <div className="pg-side">
            <button type="button" className="pg-back">
              <ArrowLeftIcon />
              Back
            </button>
            <div className="pg-text" aria-live="polite">
              <h2 id="pg-name"> </h2>
              <p />
              <dl />
            </div>
            <div className="pg-step">
              <button type="button" data-step="-1" aria-label="Previous piece">
                <ArrowLeftIcon />
              </button>
              <button type="button" data-step="1" aria-label="Next piece">
                <ArrowRightIcon />
              </button>
            </div>
          </div>
          <div className="pg-show">
            <div className="pg-frame" />
          </div>
        </div>
      </main>
    </div>
  );
}

// The effects own the opened piece, so the page should not re-render when the app around it does.
export default memo(PlaygroundPage, () => true);
