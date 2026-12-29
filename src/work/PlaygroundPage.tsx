import { memo, useEffect, useRef } from "react";
import { startPlaygroundEffects } from "../home/effects/index.js";
import { PIECES, type Kind } from "./data";
import { ArrowLeftIcon, ArrowRightIcon, MinusIcon, PlusIcon } from "./icons";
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

/** An open board of small pieces: drag, scroll or zoom, and open a piece to read about it. */
function PlaygroundPage({ kind, assetUrl }: PlaygroundPageProps) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const url = (path?: string) => path && assetUrl(path);
    const pieces = PIECES.map((p) => ({
      ...p,
      image: assetUrl(p.image),
      video: url(p.video),
      lottie: url(p.lottie),
      still: url(p.still),
    }));
    return startPlaygroundEffects(root.current!, pieces, kind);
    // The page is made again for each filter address, so this runs once.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="pj" ref={root}>
      <main className="pg">
        <h1 className="pg-title">Playground</h1>
        {/* The board handles the wheel itself and hands it to the page at its edge. */}
        <div className="pg-board" data-lenis-prevent>
          <ul className="pg-pieces">
            {PIECES.map((p) => (
              <li key={p.name}>
                <button type="button" aria-label={`${p.name}, ${p.line}. Open details`}>
                  <span className="pg-pic">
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
                      <img src={assetUrl(p.image)} alt="" draggable={false} />
                    )}
                  </span>
                  <em>{p.name}</em>
                </button>
              </li>
            ))}
          </ul>
          <p className="pg-hint pg-glass" aria-hidden="true">
            Drag or scroll to look around
          </p>
          <div className="pg-tabs pg-glass" role="group" aria-label="Kind of work">
            {FILTERS.map((f) => (
              <button key={f.label} type="button" data-kind={f.kind} aria-pressed={f.kind === kind}>
                {f.label}
              </button>
            ))}
          </div>
          <div className="pg-zoom pg-glass" role="group" aria-label="Zoom">
            <button type="button" data-zoom="-1" aria-label="Zoom out">
              <MinusIcon />
            </button>
            <button type="button" data-zoom="1" aria-label="Zoom in">
              <PlusIcon />
            </button>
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

// The effects own parts of this page's DOM, so it should not re-render when the app around it does.
export default memo(PlaygroundPage, () => true);
