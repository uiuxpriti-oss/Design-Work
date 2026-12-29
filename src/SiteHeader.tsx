import { useEffect, useRef, useState, type ReactNode } from "react";
import { Spark } from "./ask/AskPriti";
import { startHeaderEffects } from "./home/effects/index.js";
import ContactCard from "./ContactCard";
import { inApp } from "./inApp";
import ResumePanel from "./ResumePanel";
import { useTheme } from "./theme";
import "./site-header.css";

type Page = "home" | "cases" | "work" | "about" | "case";

const Icon = ({ children }: { children: ReactNode }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.1"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
);
// "fill" parts turn solid on the current page, "cut" parts then take the color behind them.
const HomeIcon = () => (
  <Icon>
    <path className="fill" d="M4 11.2 12 4.5l8 6.7V18a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z" />
    <path className="cut" d="M12 15.5V20" />
  </Icon>
);
const CasesIcon = () => (
  <Icon>
    <path d="M8.5 7V5.8A1.8 1.8 0 0 1 10.3 4h3.4a1.8 1.8 0 0 1 1.8 1.8V7" />
    <rect className="fill" x="3.5" y="7" width="17" height="12.5" rx="2.6" />
    <path className="cut" d="M3.8 12.5h6.7M13.5 12.5h6.7M10.5 11.4h3v2.6h-3z" />
  </Icon>
);
const WorkIcon = () => (
  <Icon>
    <circle className="fill" cx="12" cy="5.6" r="2.7" />
    <circle className="fill" cx="5.6" cy="12" r="2.7" />
    <circle className="fill" cx="18.4" cy="12" r="2.7" />
    <circle className="fill" cx="12" cy="18.4" r="2.7" />
  </Icon>
);
const AboutIcon = () => (
  <Icon>
    <circle className="fill" cx="12" cy="8" r="3.6" />
    <path className="fill" d="M5 19.5c0-3.6 2.6-5 7-5s7 1.4 7 5z" />
  </Icon>
);
const ResumeIcon = () => (
  <Icon>
    <path d="M13.5 3.5H7.5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2v-10z" />
    <path d="M13.5 3.5v5h5M9 13h6M9 16.5h4" />
  </Icon>
);

interface SiteHeaderProps {
  page: Page;
  assetUrl: (path: string) => string;
  /** The resume PDF. */
  cv: string;
  hrefs: { home: string; cases: string; work: string; about: string };
  onHome: () => void;
  onCases: () => void;
  onWork: () => void;
  onAbout: () => void;
  /** The Ask Priti chat. Its button hides while the chat is open. */
  asking: boolean;
  onAsk: () => void;
}

/** The header on every page: logo and icon menu. */
export default function SiteHeader({
  page,
  assetUrl,
  cv,
  hrefs,
  onHome,
  onCases,
  onWork,
  onAbout,
  asking,
  onAsk,
}: SiteHeaderProps) {
  const root = useRef<HTMLElement>(null);
  const dock = useRef<HTMLDivElement>(null);
  const more = useRef<HTMLButtonElement>(null);
  const resume = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [contact, setContact] = useState(false);
  const [showResume, setShowResume] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { dark, toggle } = useTheme();

  useEffect(() => startHeaderEffects(root.current!), []);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  // "Read my resume" on the About page opens the same panel.
  useEffect(() => {
    const onOpen = () => setShowResume(true);
    window.addEventListener("site:resume", onOpen);
    return () => window.removeEventListener("site:resume", onOpen);
  }, []);
  // The menu and the contact card close on a click outside, on Escape and when the page changes.
  useEffect(() => {
    setOpen(false);
    setContact(false);
  }, [page]);
  useEffect(() => {
    if (!open && !contact) return;
    const close = () => {
      setOpen(false);
      setContact(false);
    };
    const onDown = (e: PointerEvent) => {
      if (!dock.current?.contains(e.target as Node)) close();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      close();
      more.current?.focus();
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, contact]);

  const menu = [
    { name: "Home", icon: <HomeIcon />, href: hrefs.home, go: onHome, on: page === "home" },
    {
      name: "Case studies",
      icon: <CasesIcon />,
      href: hrefs.cases,
      go: onCases,
      on: page === "cases" || page === "case",
    },
    { name: "Playground", icon: <WorkIcon />, href: hrefs.work, go: onWork, on: page === "work" },
    { name: "About", icon: <AboutIcon />, href: hrefs.about, go: onAbout, on: page === "about" },
  ];

  return (
    <>
      <header
        ref={root}
        className={`site-header is-${page}`}
        data-scrolled={scrolled || undefined}
      >
        <a
          className="sh-logo"
          href={hrefs.home}
          aria-label="Priti Jani, home"
          onClick={inApp(onHome)}
        >
          <svg viewBox="8 6 76 90" fill="none" aria-hidden="true">
            <path
              d="M18 54H36A19 19 0 0 0 36 16H28A10 10 0 0 0 18 26V58A28 28 0 0 0 74 58V16"
              stroke="currentColor"
              strokeWidth="11"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="37" cy="35" r="6.5" fill="#FF9F43" />
          </svg>
        </a>
        <div className="sh-wrap" ref={dock}>
          <div className={`sh-dock sh-glass ${open ? "is-open" : ""}`}>
            <canvas aria-hidden="true" />
            <nav className="sh-row" aria-label="Main">
              {menu.map((m) => (
                <a
                  key={m.name}
                  href={m.href}
                  aria-label={m.name}
                  aria-current={m.on ? (page === "case" ? "true" : "page") : undefined}
                  onClick={inApp(() => {
                    setOpen(false);
                    setContact(false);
                    m.go();
                  })}
                >
                  {m.icon}
                </a>
              ))}
              <button
                ref={resume}
                type="button"
                aria-label="Resume"
                aria-haspopup="dialog"
                onClick={() => {
                  setOpen(false);
                  setContact(false);
                  setShowResume(true);
                }}
              >
                <ResumeIcon />
              </button>
              <button
                ref={more}
                type="button"
                aria-label="More"
                aria-expanded={open}
                onClick={() => {
                  setContact(false);
                  setOpen((v) => !v);
                }}
              >
                <Icon>
                  <path className="up" d="m8 8.5 4-4 4 4" />
                  <path className="down" d="m8 15.5 4 4 4-4" />
                </Icon>
              </button>
            </nav>
            <div className="sh-more">
              <button type="button" onClick={(e) => toggle(e.currentTarget)}>
                <Icon>
                  {dark ? (
                    <>
                      <circle cx="12" cy="12" r="4" />
                      <path d="M12 3v1.500M12 19.500V21M3 12h1.500M19.5 12H21M5.6 5.600l1.1 1.100M17.3 17.300l1.1 1.100M5.6 18.400l1.1-1.100M17.3 6.700l1.1-1.1" />
                    </>
                  ) : (
                    <path d="M21 12.800A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.800z" />
                  )}
                </Icon>
                {dark ? "Light mode" : "Dark mode"}
              </button>
              <button
                type="button"
                aria-haspopup="dialog"
                onClick={() => {
                  setOpen(false);
                  setContact(true);
                }}
              >
                <Icon>
                  <rect x="3.5" y="5.5" width="17" height="13" rx="2.5" />
                  <path d="M4.5 7.5 12 13l7.5-5.5" />
                </Icon>
                Contact
              </button>
            </div>
          </div>
          <div className="sh-tip sh-glass" aria-hidden="true">
            <span />
          </div>
          <ContactCard
            open={contact}
            onClose={() => {
              setContact(false);
              more.current?.focus({ preventScroll: true });
            }}
          />
        </div>
        <button
          type="button"
          className="sh-ask"
          aria-haspopup="dialog"
          hidden={asking}
          onClick={onAsk}
        >
          <Spark />
          Ask Priti
        </button>
      </header>
      <ResumePanel
        open={showResume}
        pdf={assetUrl(cv)}
        assetUrl={assetUrl}
        onClose={() => {
          setShowResume(false);
          resume.current?.focus({ preventScroll: true });
        }}
      />
    </>
  );
}
