import { memo, useEffect, useRef, type CSSProperties } from "react";
import { startCasesEffects } from "../home/effects/index.js";
import { inApp } from "../inApp";
import { CASES } from "./data";
import { LockIcon, OpenIcon } from "./icons";
import "../home/home.css";
import "./work.css";

interface CaseStudiesPageProps {
  assetUrl: (path: string) => string;
  /** Page addresses, so links can be opened in a new tab and read by search engines. */
  hrefs: { case: (id: string) => string; playground: string };
  isLocked: (id: string) => boolean;
  onOpenCase: (id: string) => void;
  onPlayground: () => void;
}

function CaseStudiesPage({
  assetUrl,
  hrefs,
  isLocked,
  onOpenCase,
  onPlayground,
}: CaseStudiesPageProps) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => startCasesEffects(root.current!), []);

  return (
    <div className="pj" ref={root}>
      <main className="cq">
        <div className="in">
          <h1>
            Case studies, <span className="tg">start to finish.</span>
          </h1>
          <ul className="cq-grid">
            {CASES.map((c) => {
              const locked = isLocked(c.id);
              return (
                <li key={c.id} className="cq-card">
                  <a
                    className="cq-in"
                    href={hrefs.case(c.id)}
                    aria-label={`${c.name}. ${c.line}${locked ? " Needs a password." : ""}`}
                    onClick={inApp(() => onOpenCase(c.id))}
                  >
                    <span
                      className={`cq-pic ${locked ? "is-locked" : ""}`}
                      style={{ "--tone": c.tone } as CSSProperties}
                    >
                      <img
                        className="cq-cover"
                        src={assetUrl(c.cover)}
                        width={c.width}
                        height={c.height}
                        alt=""
                      />
                      {c.screens?.map((s) => (
                        <span key={s} className="cq-screen">
                          <img src={assetUrl(s)} alt="" loading="lazy" />
                        </span>
                      ))}
                    </span>
                    <span className="cq-text">
                      <b>
                        <span>{c.name}</span>
                        {locked && <LockIcon />}
                      </b>
                      <span className="cq-line">{c.line}</span>
                      <span className="cq-tags">
                        {c.tags.map((t) => (
                          <i key={t}>{t}</i>
                        ))}
                      </span>
                      <span className="cq-open">
                        Open <OpenIcon />
                      </span>
                    </span>
                  </a>
                </li>
              );
            })}
            <li className="cq-more">
              <div className="cq-in">
                <p>
                  Websites, graphics and motion are in <span className="tg">my playground.</span>
                </p>
                <a className="pill" href={hrefs.playground} onClick={inApp(onPlayground)}>
                  <span>See more work</span>
                  <OpenIcon />
                </a>
              </div>
            </li>
          </ul>
        </div>
        {/* Small label that follows the mouse */}
        <div className="cq-hint" aria-hidden="true">
          <i>
            <LockIcon />
          </i>
          <span />
        </div>
      </main>
    </div>
  );
}

// The effects own parts of this page's DOM, so it should not re-render when the app around it does.
export default memo(CaseStudiesPage, () => true);
