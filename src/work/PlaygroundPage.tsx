import { memo, useEffect, useRef, type CSSProperties } from "react";
import { startPlaygroundEffects } from "../home/effects/index.js";
import { PIECES, type Kind, type Piece } from "./data";
import { BackIcon, CloseIcon, NextIcon } from "./icons";
import "../home/home.css";
import "./work.css";

const FILTERS: { kind: Kind | ""; label: string }[] = [
  { kind: "", label: "All" },
  { kind: "web", label: "Websites" },
  { kind: "art", label: "Graphics" },
  { kind: "motion", label: "Motion" },
];

// Mixes the kinds evenly, so every part of the globe has some of each.
const WALL = (["web", "art", "motion"] as Kind[])
  .flatMap((kind) => {
    const group = PIECES.filter((p) => p.kind === kind);
    return group.map((piece, i) => ({ piece, at: (i + 0.5) / group.length }));
  })
  .sort((a, b) => a.at - b.at)
  .map((x) => x.piece);

// Full website pages are too tall for the globe: they show in a window and scroll by themselves.
const isTallPage = (p: Piece) => p.kind === "web" && p.ratio < 0.8;

interface PlaygroundPageProps {
  /** The filter to open with. */
  kind: Kind | "";
  assetUrl: (path: string) => string;
}

function PlaygroundPage({ kind, assetUrl }: PlaygroundPageProps) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => startPlaygroundEffects(root.current!), []);

  return (
    <div className="pj" ref={root}>
      <div className="pg-track">
        <main className="pg">
          <div className="in pg-head">
            <h1>
              My <span className="tg">playground.</span>
            </h1>
            <div className="pg-tabs" role="group" aria-label="Kind of work">
              {FILTERS.map((f) => (
                <button
                  key={f.label}
                  type="button"
                  data-kind={f.kind}
                  aria-pressed={f.kind === kind}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>
          <div className="pg-stage">
            <div className="pg-globe">
              <ul>
                {WALL.map((p) => {
                  const tall = isTallPage(p);
                  const look = tall ? "is-page" : p.soft ? "is-soft" : "";
                  return (
                    <li
                      key={p.name}
                      data-kind={p.kind}
                      data-look={look}
                      data-ratio={tall ? 1.18 : p.ratio}
                      data-name={p.name}
                      data-line={p.line}
                      data-full={p.full && assetUrl(p.full)}
                      data-lottie={p.lottie && assetUrl(p.lottie)}
                    >
                      <button
                        type="button"
                        aria-label={`Open ${p.name}. ${p.line}`}
                      >
                        <span
                          className={`pg-media ${look}`}
                          style={
                            tall
                              ? ({
                                  "--time": `${Math.round(10 + 6 / p.ratio)}s`,
                                } as CSSProperties)
                              : undefined
                          }
                        >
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
                            <img
                              src={assetUrl(p.image)}
                              alt=""
                              draggable={false}
                            />
                          )}
                        </span>
                        <i className="pg-edge" />
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
            <div className="pg-label" aria-hidden="true">
              <b />
              <span />
            </div>
            <div
              className="pg-view"
              role="dialog"
              aria-modal="true"
              aria-label="Selected piece"
            >
              <button type="button" className="pg-close" aria-label="Close">
                <CloseIcon />
              </button>
              {/* The effects put the opened piece here */}
              <div className="pg-hold" data-lenis-prevent />
              <div className="pg-bar">
                <button type="button" className="pg-prev" aria-label="Previous">
                  <BackIcon />
                </button>
                <p aria-live="polite">
                  <b />
                  <span />
                </p>
                <button type="button" className="pg-next" aria-label="Next">
                  <NextIcon />
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

// The effects own parts of this page's DOM, so it should not re-render when the app around it does.
export default memo(PlaygroundPage, () => true);
