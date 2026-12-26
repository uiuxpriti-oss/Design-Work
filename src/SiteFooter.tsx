import { memo, useEffect, useRef } from "react";
import { startFooterEffects } from "./home/effects/index.js";
import { inApp } from "./inApp";
import "./home/home.css";

const external = { target: "_blank", rel: "noreferrer" };

interface SiteFooterProps {
  links: { emailAddress: string; linkedin: string; behance: string; github: string };
  /** Address of the Design Race game. */
  raceHref: string;
  onRace: () => void;
}

/** The footer on every page: light bars, the email button and the links. */
function SiteFooter({ links, raceHref, onRace }: SiteFooterProps) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => startFooterEffects(root.current!), []);

  return (
    <div className="pj" ref={root}>
      <footer className="ft n1" id="contact">
        <canvas className="bg" aria-hidden="true" />
        <div className="in">
          <div className="ctr">
            <h2>
              What needs
              <br />
              to <span className="tg">make sense?</span>
            </h2>
            <p className="av">
              Open to product design and design engineering roles, freelance or full time.
            </p>
            <button type="button" className="pill cp" data-cp aria-live="polite">
              {links.emailAddress}
            </button>
          </div>
          <div className="bt">
            <nav className="ln2" aria-label="Elsewhere">
              <a href={links.linkedin} {...external}>
                LinkedIn
              </a>
              <a href={links.behance} {...external}>
                Behance
              </a>
              <a href={links.github} {...external}>
                GitHub
              </a>
              <a href={raceHref} onClick={inApp(onRace)}>
                Play Design Race
              </a>
            </nav>
            <span className="cr">© 2026 Priti Jani</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

// The email button changes its own text, so the footer should not re-render with the app.
export default memo(SiteFooter, () => true);
