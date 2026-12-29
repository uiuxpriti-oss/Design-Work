import { useEffect, useRef, useState, type KeyboardEvent, type MouseEvent } from "react";
import { CloseIcon } from "./work/icons";
import "./resume-panel.css";

// Links sit on the same words as in the PDF. Numbers are percent of the page: left, top, width, height.
const PAGES: {
  image: string;
  links: { href: string; label: string; at: [number, number, number, number] }[];
}[] = [
  {
    image: "resume/page-1.webp",
    links: [
      {
        href: "mailto:uiuxpriti@gmail.com",
        label: "Email uiuxpriti@gmail.com",
        at: [40.3, 10.92, 11.55, 1.64],
      },
      { href: "https://uiuxpriti.com/", label: "uiuxpriti.com", at: [12.72, 12.52, 7.28, 1.64] },
      {
        href: "https://www.linkedin.com/in/priti-jani14",
        label: "LinkedIn",
        at: [26.3, 12.52, 15.05, 1.64],
      },
    ],
  },
  {
    image: "resume/page-2.webp",
    links: [
      { href: "https://tabnet.io/", label: "tabnet.io", at: [32.4, 25.74, 5.25, 1.71] },
      { href: "https://www.studycrux.in/", label: "studycrux.in", at: [32.47, 36.25, 7.18, 1.71] },
    ],
  },
];

interface ResumePanelProps {
  open: boolean;
  /** Address of the resume PDF. */
  pdf: string;
  assetUrl: (path: string) => string;
  onClose: () => void;
}

/**
 * The resume, page by page, in a panel that opens from the right.
 * The pages are pictures of public/Priti-Jani-CV.pdf. After changing the PDF, make them again:
 * see "Resume" in README.md.
 */
export default function ResumePanel({ open, pdf, assetUrl, onClose }: ResumePanelProps) {
  const side = useRef<HTMLElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const pages = useRef<HTMLDivElement>(null);
  const [big, setBig] = useState(false);
  // The pictures load the first time the panel opens.
  const [used, setUsed] = useState(false);

  useEffect(() => {
    if (!open) return;
    setUsed(true);
    setBig(false);
    body.current?.scrollTo(0, 0);
    side.current?.focus({ preventScroll: true });
    const lenis = (window as unknown as { __lenis?: { stop(): void; start(): void } }).__lenis;
    lenis?.stop();
    return () => lenis?.start();
  }, [open]);

  // Bigger or back to fit, keeping the clicked spot under the pointer.
  const resize = (x?: number, y?: number) => {
    const box = body.current!;
    const list = pages.current!;
    const b = box.getBoundingClientRect();
    const from = list.getBoundingClientRect();
    const px = x ?? b.left + b.width / 2;
    const py = y ?? b.top + b.height * 0.3;
    const fx = (px - from.left) / from.width;
    const fy = (py - from.top) / from.height;
    const next = !big;
    list.style.width = next ? (box.clientWidth < 600 ? "230%" : "160%") : "";
    const to = list.getBoundingClientRect();
    box.scrollLeft += to.left + fx * to.width - px;
    box.scrollTop += to.top + fy * to.height - py;
    setBig(next);
  };
  useEffect(() => {
    if (!big && pages.current) pages.current.style.width = "";
  }, [big]);

  const onKey = (e: KeyboardEvent) => {
    if (e.key === "Escape") onClose();
    if (e.key !== "Tab") return;
    const stops = [
      ...side.current!.querySelectorAll<HTMLElement>("a[href], button, .rp-body"),
    ];
    const at = document.activeElement;
    const first = stops[0];
    const last = stops[stops.length - 1];
    if (e.shiftKey && (at === first || at === side.current)) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && at === last) {
      e.preventDefault();
      first.focus();
    }
  };
  const onPage = (e: MouseEvent) => {
    if (!(e.target as HTMLElement).closest("a")) resize(e.clientX, e.clientY);
  };

  return (
    <div className={`rp ${open ? "is-open" : ""} ${big ? "is-big" : ""}`} data-lenis-prevent>
      <div className="rp-shade" onClick={onClose} />
      <aside
        ref={side}
        role="dialog"
        aria-modal="true"
        aria-labelledby="rp-title"
        tabIndex={-1}
        onKeyDown={onKey}
      >
        <div className="rp-top">
          <h2 id="rp-title">Resume</h2>
          <button
            type="button"
            className="rp-round"
            aria-label="Bigger pages"
            aria-pressed={big}
            onClick={() => resize()}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="6.5" />
              <path d="m20 20-4.2-4.200M8.2 11h5.6" />
              {!big && <path d="M11 8.200v5.6" />}
            </svg>
          </button>
          <a className="rp-get" href={pdf} target="_blank" rel="noreferrer" download="Priti-Jani-CV.pdf">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12 4v11M7 10.5 12 15.500l5-5M5 20h14" />
            </svg>
            <span>
              Download<i> PDF</i>
            </span>
          </a>
          <button type="button" className="rp-round" aria-label="Close resume" onClick={onClose}>
            <CloseIcon />
          </button>
        </div>
        <div className="rp-body" ref={body} tabIndex={0} role="region" aria-label="Resume pages">
          <div className="rp-pages" ref={pages}>
            {used &&
              PAGES.map((p, i) => (
                <div className="rp-page" key={p.image} onClick={onPage}>
                  <img
                    src={assetUrl(p.image)}
                    width={1818}
                    height={2573}
                    alt={`Resume, page ${i + 1} of ${PAGES.length}. The PDF has the same text.`}
                    draggable={false}
                  />
                  {p.links.map((l) => (
                    <a
                      key={l.href}
                      href={l.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={l.label}
                      style={{
                        left: `${l.at[0]}%`,
                        top: `${l.at[1]}%`,
                        width: `${l.at[2]}%`,
                        height: `${l.at[3]}%`,
                      }}
                    />
                  ))}
                </div>
              ))}
          </div>
        </div>
      </aside>
    </div>
  );
}
