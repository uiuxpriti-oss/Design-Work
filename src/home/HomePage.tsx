import { memo, useEffect, useRef } from "react";
import { inApp } from "../inApp";
import { startHomeEffects } from "./effects/index.js";
import { TOOLS } from "./tools";
import "./home.css";

/** Case studies in the Work row, in order. `id` matches a project in data/content.ts. */
const WORK = [
  {
    id: "project-ask-me",
    name: "Ask Me",
    line: "An AI analytics tool for Lumenore, rebuilt into a guided flow.",
    image: "projects/askme.jpg",
  },
  {
    id: "project-studycrux",
    name: "StudyCrux",
    line: "Six admin tools for an edtech platform, brought into one console.",
    image: "projects/studycrux-cover.jpg",
  },
  {
    id: "project-joulecube",
    name: "Joulecube",
    line: "A website that makes battery storage easy to understand and trust.",
    image: "projects/joulecube-cover-v2.jpg",
  },
  {
    id: "project-tabnet-security",
    name: "Tabnet Security",
    line: "A trustworthy identity for a modern security product.",
    image: "projects/tabnet-security.jpg",
    zoom: 1.03, // hides the white corners this cover is saved with
  },
  {
    id: "project-brevio",
    name: "Brevio",
    line: "A launch page for a short film platform, designed and shipped in 24 hours.",
    image: "projects/brevio.jpg",
  },
];

const APPROACH = [
  ["Explore", "I keep asking until I know what people really need."],
  ["Synthesize", "I sort it all out and find the real problem."],
  ["Shape", "I design the flow and prototype it with AI."],
  ["Build", "I build the front end with AI, and check all of it myself."],
  ["Refine", "If people prove me wrong, I go back and fix it."],
];

/** Skills on the left, and the tools the dial shows for each. Names must exist in tools.tsx. */
const SKILLS: [name: string, tools: string[]][] = [
  ["Product Design", ["Figma", "Framer", "Jira"]],
  ["UX Research", ["Maze", "Hotjar", "Miro", "Notion"]],
  ["Data driven Design", ["Hotjar", "Maze"]],
  ["Design Systems", ["Figma", "Confluence"]],
  ["Prototyping", ["Figma", "Framer", "LottieLab", "Lovable"]],
  ["Interaction Design", ["LottieLab", "Framer"]],
  ["Motion Design", ["LottieLab", "Figma", "Claude"]],
  ["AI Workflows", ["Claude", "Claude Code", "ChatGPT", "Lovable"]],
  ["AI Video Editing & Creation", ["Claude"]],
  ["Figma to Code", ["Claude Code", "HTML", "CSS", "Git", "Bootstrap", "Drupal"]],
];

const AWARDS = [
  { src: "awards/lumenore-best-performer.webp", width: 1136, height: 1536 },
  { src: "awards/accenture-ux.webp", width: 1241, height: 1754 },
  { src: "awards/udemy-ux-adobe-xd.webp", width: 1400, height: 1041 },
  { src: "home/award-ehac.webp", width: 1304, height: 918 },
];

const BRANDS = [
  ["home/neant-wordmark.webp", "Néant wordmark, white and purple on dark blue"],
  [
    "home/career-crush-sketch.webp",
    "Pencil sketch: progress plus direction plus continuity equals the Career Crush mark",
  ],
  ["home/correl-app.webp", "Correl app icon, wordmark and the icon on a phone home screen"],
  ["home/data-correl-board.webp", "Data Correl logo on light, dark and a round outdoor sign"],
];

const stroke = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

interface HomePageProps {
  links: {
    email: string;
    emailAddress: string;
    cal: string;
    linkedin: string;
    behance: string;
    github: string;
  };
  /** Turns a path under /public into a URL that works on every host. */
  assetUrl: (path: string) => string;
  /** Page addresses, so links can be opened in a new tab and read by search engines. */
  hrefs: { case: (id: string) => string; work: string; brands: string; race: string };
  onOpenCase: (id: string) => void;
  onWork: () => void;
  onBrands: () => void;
  onRace: () => void;
}

const external = { target: "_blank", rel: "noreferrer" };

function HomePage({ links, assetUrl, hrefs, onOpenCase, onWork, onBrands, onRace }: HomePageProps) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => startHomeEffects(root.current!), []);

  const award = (i: number, label: string) => (
    <button type="button" data-a={i}>
      <span className="mi">
        <img {...AWARDS[i]} src={assetUrl(AWARDS[i].src)} alt="" data-i={i} draggable={false} />
      </span>
      {label}
    </button>
  );

  return (
    <div className="pj" ref={root}>
      <header className="hero">
        <canvas className="glow" aria-hidden="true" />
        <canvas className="grain" aria-hidden="true" />
        <i className="end" />
        <div className="in">
          <h1>
            AI reads the{" "}
            <button type="button" className="dd">
              data
            </button>
            .<br />
            <span className="tg lt">
              I read the{" "}
              <button type="button" className="pp">
                people
              </button>
              .
            </span>
          </h1>
          <p className="who">
            I’m <b>Priti Jani</b>, a design engineer. <br />I design AI products, then{" "}
            <b>build the front end too</b>.
          </p>
          <a className="pill go" href="#work">
            See my work
            <svg {...stroke}>
              <path d="M12 5v14M6 13l6 6 6-6" />
            </svg>
          </a>
        </div>
        <nav className="dk ov" aria-label="Get in touch">
          <a href={links.linkedin} className="d li" aria-label="LinkedIn" {...external}>
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.128 2.062 2.062 0 0 1 0 4.128zM7.119 20.452H3.555V9h3.564z" />
            </svg>
            <span className="l">LinkedIn</span>
          </a>
          <button
            type="button"
            data-mail={links.emailAddress}
            className="d copy"
            aria-label="Copy email"
          >
            <svg {...stroke}>
              <g className="a">
                <rect x="3" y="5" width="18" height="14" rx="3" />
                <path d="M3.8 7.2l6.7 5.3a2.4 2.4 0 0 0 3 0l6.7-5.3" />
              </g>
              <path className="b" d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
            <span className="l">Copy email</span>
          </button>
          <a href={links.cal} className="d call" aria-label="Book a 15-min call" {...external}>
            <svg {...stroke}>
              <path d="M5.5 5h13A1.5 1.5 0 0 1 20 6.500v12a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 18.500v-12A1.5 1.5 0 0 1 5.5 5zM4 9.500h16M8.5 3v3.500M15.5 3v3.500M9 14.500l2.2 2.2 3.8-3.9" />
            </svg>
            <span className="l">Book a 15-min call</span>
          </a>
        </nav>
      </header>

      <main>
        <section id="work" className="wk lz">
          <h2>
            Work that <span className="tg">mattered to me.</span>
          </h2>
          <div className="st">
            <canvas aria-hidden="true" />
            <ul className="cs">
              {WORK.map((w) => (
                <li key={w.id} data-n={w.name} data-l={w.line}>
                  <a
                    href={hrefs.case(w.id)}
                    draggable={false}
                    aria-label={`Read the ${w.name} case study. ${w.line}`}
                    onClick={inApp(() => onOpenCase(w.id))}
                  />
                </li>
              ))}
            </ul>
            <span className="bb b1" aria-hidden="true" />
            <span className="bb b2" aria-hidden="true" />
            {/* The canvas draws these pictures */}
            <div hidden>
              {WORK.map((w) => (
                <img key={w.id} className="im" src={assetUrl(w.image)} data-zoom={w.zoom} alt="" />
              ))}
            </div>
          </div>
          <ViewAll href={hrefs.work} label="View all work" go={onWork} />
        </section>

        <section id="process" className="hw">
          <div className="in">
            <h2>
              My <span className="tg">approach</span>
            </h2>
            <p className="lead">
              From idea to working experience. I use AI to explore, question, design and build,
              while taking ownership of the decisions that shape the product.
            </p>
          </div>
          <div className="th">
            <canvas
              role="img"
              aria-label="Many tangled lines that slowly calm down into one straight line"
            />
            <ol className="in">
              {APPROACH.map(([title, text]) => (
                <li key={title}>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="skills" className="wh wv v-ring fl f-tags">
          <div className="wrp">
            <canvas className="bgc" aria-hidden="true" />
            <canvas className="gra" aria-hidden="true" />
            <div className="hd">
              <h2>
                <span className="tg lt">Skills</span>
              </h2>
              <p className="say">I design decision centric products and build the front end too.</p>
            </div>
            <div className="row">
              <div className="spin">
                <ul className="wl">
                  {SKILLS.map(([name, tools]) => (
                    <li key={name}>
                      <button
                        type="button"
                        className="wd"
                        aria-pressed="false"
                        data-u={tools.join(",")}
                      >
                        {name}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="stage">
                <canvas className="vcv" aria-hidden="true" />
                <ul className="ts" aria-label="Tools I use">
                  {TOOLS.map((t) => (
                    <li key={t.name} className="tl" data-n={t.name}>
                      <span className="cn">
                        <i style={{ background: t.background }}>{t.icon}</i>
                      </span>
                      <em>{t.name}</em>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="awards" className="aw s1">
          <div className="in">
            <h2 className="sr">Awards and certificates</h2>
            <p className="big">
              I was {award(0, "Best Performer of the Quarter")} at Lumenore. I studied UX with{" "}
              {award(1, "Accenture")} and {award(2, "Udemy")}, and emotional well being with{" "}
              {award(3, "EHAC and SSISM")}.
            </p>
          </div>
          <div className="flo" aria-hidden="true">
            {AWARDS.map((a, i) => (
              <img key={a.src} {...a} src={assetUrl(a.src)} alt="" data-i={i} draggable={false} />
            ))}
          </div>
          <div className="vwr" role="dialog" aria-modal="true" aria-label="Certificate" hidden>
            <div className="fr" />
            <p />
            <button type="button" className="pill x">
              Close
            </button>
          </div>
        </section>

        <section id="brands" className="bw">
          <div className="in ttl">
            <h2>
              I make <span className="tg">brands too.</span>
            </h2>
          </div>
          <div className="wall">
            {BRANDS.map(([src, alt]) => (
              <figure key={src}>
                <img src={assetUrl(src)} alt={alt} draggable={false} loading="lazy" />
              </figure>
            ))}
          </div>
          <div className="more">
            <ViewAll href={hrefs.brands} label="View all brand work" go={onBrands} />
          </div>
        </section>
      </main>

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
              <a href={hrefs.race} onClick={inApp(onRace)}>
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

function ViewAll({ href, label, go }: { href: string; label: string; go: () => void }) {
  return (
    <a className="all" href={href} aria-label={label} onClick={inApp(go)}>
      View all
      <svg {...stroke} strokeWidth={1.8}>
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    </a>
  );
}

// The effects own parts of this page's DOM, so it should not re-render when the app around it does.
export default memo(HomePage, () => true);
