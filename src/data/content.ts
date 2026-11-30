import type { LucideIcon } from "lucide-react";
import { Palette, Sparkles, Layers, Boxes, LineChart } from "lucide-react";

export interface Project {
  id: string;
  title: string;
  description: string;
  href: string;
  likes: number;
  /** Path under /public. Falls back to a gradient placeholder when missing. */
  image?: string;
  /** Tailwind gradient classes used for the placeholder when no image is set. */
  gradient: string;
  /** Short outcome phrases shown as a dot-separated row on the card. */
  measures?: string[];
  /** Big, bold impact statement shown on the case-study card. */
  headline?: string;
  /** Short label shown as a pill on the card (e.g. "Feature Redesign"). */
  tag?: string;
}

export const projects: Project[] = [
  {
    id: "project-joulecube",
    title: "Joulecube",
    description: "A clear website for a battery energy storage company.",
    href: "https://uiuxpriti.com/projects/joulecube",
    likes: 12,
    image: "projects/joulecube-cover-v2.jpg",
    gradient: "from-emerald-200 via-sky-100 to-slate-200",
    measures: ["Clear product story", "Three buyer segments", "Easier service requests"],
    headline:
      "Making a complex battery storage business easy to understand, trust and contact.",
    tag: "Website Design",
  },
  {
    id: "project-studycrux",
    title: "Admin Management",
    description:
      "A super admin console for a multi module edtech platform: students, teachers, coordinators, and speakers in one system.",
    href: "https://uiuxpriti.com/projects/studycrux",
    likes: 16,
    image: "projects/studycrux-cover.jpg",
    gradient: "from-slate-800 via-teal-700 to-emerald-900",
    measures: ["6 modules, one system", "One shared health language", "RBAC that surfaces risk"],
    headline:
      "Six admin tools, one console, and a shared language for module health.",
    tag: "Admin Console",
  },
  {
    id: "project-ask-me",
    title: "Ask Me",
    description:
      "Rebuilding Lumenore's AI analytics tool into a guided, data first experience.",
    href: "https://uiuxpriti.com/projects/ask-me",
    likes: 41,
    image: "projects/askme.jpg",
    gradient: "from-blue-300 via-indigo-200 to-slate-200",
    measures: ["0→1 shipped", "Bring your own data", "2× faster insights"],
    headline:
      "Rebuilding Lumenore's AI analytics into a guided, data first flow that reaches insight 2× faster.",
    tag: "AI · 0→1 shipped",
  },
  {
    id: "project-tabnet-security",
    title: "Tabnet Security",
    description: "A trustworthy identity for a modern security product.",
    href: "https://uiuxpriti.com/projects/tabnet-security",
    likes: 21,
    image: "projects/tabnet-security.jpg",
    gradient: "from-slate-700 via-cyan-800 to-slate-900",
    measures: ["More demo requests", "Board ready framing", "Trust, quantified"],
    headline:
      "A trustworthy identity for a modern security product, framing that turns visits into demo requests.",
    tag: "Brand & Web",
  },
  {
    id: "project-brevio",
    title: "Brevio",
    description: "A launch landing page for a short film platform, designed and shipped in 24 hours.",
    href: "https://uiuxpriti.com/projects/brevio",
    likes: 24,
    image: "projects/brevio.jpg",
    gradient: "from-violet-600 via-indigo-500 to-lime-300",
    measures: ["24-hour turnaround", "Two hero directions", "Signups before launch"],
    headline:
      "Designing a launch page for a short film platform in 24 hours, and making the wait feel like the event.",
    tag: "Event Landing · 24h",
  },
  {
    id: "project-avoda",
    title: "Avoda",
    description: "A hiring app that helps healthcare workers show their skills and get hired fast.",
    href: "https://uiuxpriti.com/projects/avoda",
    likes: 24,
    image: "projects/avoda-cover.jpg",
    gradient: "from-emerald-200 via-green-100 to-pink-100",
    measures: ["Profile completion up", "Onboarding under 5 minutes", "More employer contacts"],
    headline:
      "A hiring app for healthcare workers, built around trust you can scan in seconds.",
    tag: "Mobile App",
  },
  {
    id: "project-baladi-express",
    title: "Baladi Express",
    description: "A fast multi category delivery experience, food, grocery & more.",
    href: "https://uiuxpriti.com/projects/baladi-express",
    likes: 26,
    image: "projects/baladi.jpg",
    gradient: "from-orange-200 via-amber-100 to-rose-100",
    measures: ["Cross category orders up", "Search that works", "One system, all verticals"],
    headline:
      "One delivery app for food, grocery and more, with search that finally works across every category.",
    tag: "Q Commerce",
  },
  {
    id: "project-leadsdemos",
    title: "LeadsDemos",
    description: "Streamlining CRM workflows into a single, clear surface.",
    href: "https://uiuxpriti.com/projects/leadsdemos",
    likes: 17,
    image: "projects/leadsdemos.jpg",
    gradient: "from-violet-300 via-purple-200 to-fuchsia-100",
    measures: ["Faster demo setup", "More reuse", "One clear hub"],
    headline:
      "Collapsing scattered CRM workflows into one clear surface that makes demo setup fast and reusable.",
    tag: "SaaS Redesign",
  },
  {
    id: "project-capitalfi",
    title: "CapitalFi",
    description: "A trust first marketing website for a gold backed stablecoin.",
    href: "https://uiuxpriti.com/projects/capitalfi",
    likes: 18,
    image: "projects/capitalfi.jpg",
    gradient: "from-sky-200 via-blue-100 to-amber-100",
    measures: ["6 pages, one story", "Transparency led IA", "Trust before token"],
    headline:
      "A website that makes a gold backed stablecoin feel as solid as the gold behind it.",
    tag: "Website Design",
  },
  {
    id: "project-cakes-celebrations",
    title: "Cakes & Celebrations",
    description: "A playful ecommerce experience for custom cakes and gifting.",
    href: "https://uiuxpriti.com/projects/cakes-and-celebrations",
    likes: 25,
    image: "projects/cakes.jpg",
    gradient: "from-pink-200 via-rose-100 to-fuchsia-100",
    measures: ["Guided customisation", "Gifting made easy", "Lower drop off"],
    headline:
      "A playful, guided cake customisation flow that makes gifting easy and cuts checkout drop off.",
    tag: "Ecommerce",
  },
  {
    id: "project-academic-web",
    title: "Academic Web",
    description: "A calm, content first web experience for academia.",
    href: "https://uiuxpriti.com/projects/academic-web",
    likes: 19,
    image: "projects/academic-web.jpg",
    gradient: "from-amber-100 via-stone-100 to-neutral-200",
    measures: ["Reports in a few clicks", "Daily first dashboard", "Higher admin adoption"],
    headline:
      "A daily first dashboard that turns hours of manual reporting into a few clicks for school admins.",
    tag: "EdTech SaaS",
  },
  {
    id: "project-audio-transcript-analysis",
    title: "Audio Transcript Analysis",
    description: "Turning raw transcripts into insight, at a glance.",
    href: "https://uiuxpriti.com/projects/audio-transcript-analysis",
    likes: 22,
    image: "projects/audio-transcript-analysis.jpg",
    gradient: "from-rose-200 via-orange-100 to-amber-100",
    measures: ["Faster call reviews", "Readable sentiment", "More upsell actions"],
    headline:
      "Turning raw call transcripts into readable sentiment and next best actions, at a glance.",
    tag: "AI Analytics",
  },
  {
    id: "project-punjab-land-records",
    title: "Punjab Land Records",
    description: "Redesigning the digital land records experience.",
    href: "https://uiuxpriti.com/projects/punjab-land-records",
    likes: 32,
    image: "projects/punjab-land-records.jpg",
    gradient: "from-emerald-200 via-teal-100 to-slate-200",
    measures: ["Fewer agents needed", "Self serve completions up", "Support load down"],
    headline:
      "Redesigning citizen land records so people self serve instead of standing in agent queues.",
    tag: "GovTech Redesign",
  },
];

// ---------------------------------------------------------------------------
// Case study detail content — one entry per project id.
// Draft copy written from each cover/domain; edit freely.
// ---------------------------------------------------------------------------

export interface CaseStudy {
  eyebrow: string;
  summary: string;
  /** Optional link to the live product, shown under the summary in the case study header. */
  productLink?: { label: string; href: string };
  /** Shows an "In progress" badge in the case study header when true. */
  inProgress?: boolean;
  /** Narrative intro paragraphs; wrap phrases in **…** to bold them. */
  intro: string[];
  /** Chip groups shown beside the intro. */
  tags: { role: string[]; status: string[]; type: string[]; tools: string[] };
  meta: { role: string; timeline: string; team: string; tools: string };
  overview: string;
  problem: {
    text: string;
    goals: string[];
    stats?: { value: string; label: string }[];
  };
  research: { text: string; findings: string[] };
  process: { step: string; text: string }[];
  /** Short activity labels for the animated process timeline bars (distinct from the step titles). */
  timeline?: string[];
  solution: { text: string; highlights: { title: string; text: string }[] };
  /** Optional screen/mockup images shown in the solution section. */
  screens?: { src: string; caption: string }[];
  /** Optional full-width, click-to-zoom screen flow shown as its own section. */
  gallery?: { title?: string; text?: string; shots: { src: string; caption: string }[] };
  /** Laptop mockup whose screen scrolls through full page designs. */
  /** Cropped UI pieces from the design, shown as a bento of components. */
  uiComponents?: { title?: string; text?: string; items: { src: string; label: string; cols?: number; rows?: number }[] };
  scrollDemo?: { title?: string; text?: string; bg?: string; pages: { label: string; src: string; caption?: string }[] };
  /** Optional before → after comparison shown as its own section. */
  beforeAfter?: {
    text?: string;
    before: { src: string; caption: string };
    after: { src: string; caption: string };
  };
  /**
   * Optional full designed case-study frames, shown as a long-form scroll.
   * When present, the structured research/process/solution sections are
   * replaced by these designed sections (click to view full size).
   */
  board?: { src: string; label: string }[];
  /**
   * Optional fully written, structured case-study sections. When present,
   * these replace the fixed research/process/solution/outcomes blocks and are
   * rendered as proper headings + text, with labelled image placeholders where
   * `image`/`gallery` is set (drop real images in later).
   */
  sections?: StudyBlock[];
  outcomes: { metrics: { value: string; label: string }[]; text: string };
}

/**
 * A written case-study section. Text is authored. `image`/`gallery.image`
 * hold either a real image path (starts with "projects/") or, otherwise, a
 * placeholder label to render as a labelled box.
 */
export interface PersonaJourney {
  /** Five stages, left to right. */
  stages: string[];
  action: string[][];
  goals: string[][];
  feelings: { emoji: string; lines: string[] }[];
  pains: string[][];
  ideas: string[][];
}

export interface Persona {
  name: string;
  role: string;
  avatar: string;
  facts: { label: string; value: string }[];
  bio: string;
  /** What this person is trying to achieve with Ask Me (journey map header). */
  goal: string;
  /** One line in their own voice, shown large on the profile card. */
  quote: string;
  goals: string[];
  pains: string[];
  thoughts: string[];
  journey: PersonaJourney;
}

export interface StudyBlock {
  id: string;
  eyebrow?: string;
  title: string;
  /** Editorial two-column row: small label (title) on the left, content on the right. */
  side?: boolean;
  /** With `side`: keep the image inside the text column instead of breaking out wide. */
  narrow?: boolean;
  /** Second image revealed on hover/tap over `image` (e.g. wireframe → visual design). */
  hoverImage?: string;
  /** Lead paragraph (supports **bold**). */
  lead?: string;
  /** Body paragraphs. */
  body?: string[];
  /** Bullet list. */
  bullets?: string[];
  /** Two/three-column cards (e.g. personas, method vs. findings). */
  columns?: { heading: string; items: string[] }[];
  /** Personas with their journey maps (rendered as an interactive explorer). */
  personas?: Persona[];
  /** Draw the Ask Me user-flow diagram (code-built, connects itself on scroll). */
  flow?: boolean;
  /** Roadmap phases: a colour, title and short points each. */
  road?: { title: string; color: string; items: string[] }[];
  /** Conclusion pillars: what was changed and what it gave users. */
  pillars?: { title: string; text: string }[];
  /** Sticky-note cards: a title and short bullet points each. */
  notes?: { title: string; items: string[]; takeaway?: string }[];
  /** Colour of the sticky notes: cycle through four colours (default) or all one. */
  noteTone?: "mixed" | "pink";
  /** Titled cards with a paragraph each, shown in a 2-column grid. */
  cards?: { heading: string; text: string; /** One-line version + tag: when every card has them, the cards become an interactive explorer. */ short?: string; tag?: string }[];
  /** Big stat tiles. */
  stats?: { value: string; label: string }[];
  /** Highlighted takeaway callout (the deck's "👉 …" notes). */
  note?: string;
  /** For images whose subject has margins/overhang in the file: stretch so the subject (not the file) spans the content width. Percentages of the content width. */
  imageBleed?: { left: number; width: number };
  /** A single image (real path) or labelled placeholder for this section. */
  image?: string;
  /** A video under /public, shown full-width with controls. */
  video?: string;
  /** Render `image` inside a scrollable browser frame (for full page scrolls). */
  scroller?: { label?: string };
  /** Multiple images (real paths) or placeholders, stacked full-width. */
  images?: string[];
  /** Titled sub-screens, each shown full-width with its own note/bullets. */
  gallery?: {
    heading: string;
    text?: string;
    bullets?: string[];
    subgroups?: { heading: string; items: string[] }[];
    note?: string;
    image: string;
  }[];
}

export const caseStudies: Record<string, CaseStudy> = {
  "project-studycrux": {
    intro: [
      "**Admin Management** is the operations backbone for a competitive exam coaching business: the super admin platform that runs students, teachers, coordinators, and guest speakers across dozens of live batches. I designed the entire console: **six operationally distinct modules**, each with its own data model, folded into one coherent system.",
      "Admin tools like this usually sprawl into six tabs that don't talk to each other: open Students to see who's at risk, Teachers to catch a payout deadline, Roles to catch a security gap, with **nothing rolling up** to tell an admin what actually needs a decision today.",
      "I built a **shared 'module health' language** (every module reports through the same four numbers, one trend meter, and a status pill) so a Dashboard can roll all six up into one screen, while each module still goes as deep as its own domain needs underneath.",
    ],
    tags: {
      role: ["Product Designer"],
      status: ["Prototype", "2026"],
      type: ["EdTech", "Admin Platform", "B2B SaaS"],
      tools: ["Figma", "Claude Code"],
    },
    eyebrow: "Product Design · Admin Platform",
    summary:
      "A super admin console for a multi module edtech platform: unifying students, teachers, coordinators, speakers, course allocation, and access control into one operational system.",
    meta: {
      role: "Product Designer",
      timeline: "Self directed",
      team: "Solo",
      tools: "Figma · Claude Code",
    },
    overview:
      "Admin Management runs a competitive exam coaching operation: students juggling mock tests, live batches, and recorded courses at once; teachers and coordinators running the batches; guest speakers running webinars. I designed the super admin console that Ops and academic leadership use to run all of it: six modules, one system, one consistent way to read what's healthy and what needs a decision.",
    problem: {
      stats: [
        { value: "6", label: "modules, one super admin persona" },
        { value: "3", label: "concurrent entitlement types per student" },
        { value: "8", label: "roles across 221 users to secure" },
      ],
      text: "Most internal admin tools grow module by module until they're six unrelated apps wearing the same sidebar, nothing surfaces urgency across them. Admin Management's commercial model made the underlying data harder than usual too: **there's no subscription**, students hold several concurrent entitlements (mock test tiers, live batches, recorded passes) at once, each with its own price, validity, and batch rules.",
      goals: [
        "Give one super admin persona a single screen that rolls up all six modules' health",
        "Model multi entitlement students honestly, without forcing one purchase per row",
        "Make Roles & Access an active risk surface, not a static permissions list",
        "Design every module's non happy path states, not just the ideal data screen",
      ],
    },
    research: {
      text: "Rather than reach for one generic table pattern, I mapped each module's actual operational questions first, what a coordinator's manager needs to decide in the next five minutes vs. what a finance lead checks once a month, before designing any screen.",
      findings: [
        "Every module answers the same three questions underneath: what's healthy, what needs a decision, what changed",
        "Students needed entitlement level detail, not just account level status",
        "Access control gets treated as a settings page everywhere, never as something to actively monitor",
        "Coordinators needed a way to flag overload before it became attrition, not after",
      ],
    },
    process: [
      { step: "Empathize", text: "Broke down what Students, Teachers, Coordinators, Speakers, Course Allocation, and Roles & Access each actually need to expose." },
      { step: "Define", text: "Set one goal: a shared language for module health that works across all six modules." },
      { step: "Ideate", text: "Designed one shared 'module health' card anatomy (four numbers, one trend meter, one status pill) reused across all six." },
      { step: "Prototype", text: "Let each module's tables and detail views handle its own domain complexity underneath the shared shell." },
      { step: "Test", text: "Stress tested loading, empty, error, no permission, and partial access states for the more data heavy modules." },
    ],
    timeline: ["Module mapping", "Health card anatomy", "Shared shell", "Detail views", "Empty, error & no access states"],
    solution: {
      text: "The result is a Dashboard that acts as a control tower (six module health cards plus one prioritized, cross module action queue) sitting above six modules that each solve their own domain's hardest problem: multi entitlement students, faculty payouts and live class ops, a coordinator workload score, a speaker application funnel, and an access control surface built around risk instead of a role list.",
      highlights: [
        { title: "One health language, six modules", text: "Every module reports through the same four number, one meter, one status card, scannable in seconds from the Dashboard." },
        { title: "Entitlement first student records", text: "Expandable rows show every concurrent mock/live/recorded entitlement a student holds, each with its own plan and status." },
        { title: "A workload score with a conscience", text: "Coordinator health rolls up staffing, attendance, operations, and student support, labelled 'not a sole measure of performance.'" },
        { title: "Access control that watches itself", text: "Roles & Access surfaces its own risks (disabled 2FA, dormant accounts, over broad grants) with a live audit trail, not just a role table." },
      ],
    },
    gallery: {
      title: "Inside the console",
      text: "Six modules built on one shared design language: navy sidebar, teal accents, the same card anatomy everywhere. Tap any screen to view it full size.",
      shots: [
        { src: "projects/studycrux-dashboard.jpg", caption: "Platform Overview, every module's health rolled into one screen, plus a single prioritized action queue across all six." },
        { src: "projects/studycrux-students.jpg", caption: "All Students: expandable rows reveal every concurrent entitlement (mock, live, recorded) a student holds, each with its own plan and status." },
        { src: "projects/studycrux-teachers.jpg", caption: "Teacher Dashboard: faculty capacity, live class schedule, and payout health for 128 teachers at a glance." },
        { src: "projects/studycrux-coordinators.jpg", caption: "Coordinator Management: a weighted operations health score (staffing, attendance, workload) plus a live status board, updated every 60 seconds." },
        { src: "projects/studycrux-speakers.jpg", caption: "Speaker Dashboard: application funnel from invited to active, event health, and payouts for 128 guest speakers." },
        { src: "projects/studycrux-roles-access.jpg", caption: "Access Control: 2FA gaps, dormant accounts, and over broad grants surfaced as risks, with a full audit trail of every permission change." },
      ],
    },
    outcomes: {
      metrics: [
        { value: "6", label: "modules unified" },
        { value: "8", label: "roles · 221 users secured" },
        { value: "5", label: "UI states designed, not just happy path" },
      ],
      text: "A super admin console where six operationally different modules feel like one system: fast to scan for health, deep enough to act on, and honest about the states that aren't the happy path.",
    },
  },
  "project-ask-me": {
    intro: [
      "**Ask Me** is Lumenore's tool where you ask questions about your business data in plain words and get answers. It was powerful, but hard to get started with.",
      "**89% of people struggled to use it.** I redesigned it so anyone can start in one clear step.",
    ],
    inProgress: true,
    tags: {
      role: ["Product Designer", "UX Research"],
      status: ["Live project", "Hi Fi + Prototype", "2026"],
      type: ["AI Analytics", "B2B SaaS", "Web & Mobile"],
      tools: ["Figma"],
    },
    eyebrow: "Product Design · AI Analytics",
    productLink: { label: "lumenore.ai", href: "https://lumenore.ai" },
    summary:
      "Making Lumenore's ask your data tool easy for anyone to start using.",
    meta: {
      role: "Product Designer (end to end)",
      timeline: "Ongoing · 2026",
      team: "PM, engineering, data team",
      tools: "Figma",
    },
    overview:
      "Ask Me lets people ask questions about their data in plain words. The idea was strong, but the screens were full of technical terms, you couldn't use your own data, and the answers were hard to trust. My goal: make it simple, let people use their own data, and guide them from the very first click.",
    problem: {
      stats: [
        { value: "89%", label: "of people struggled to use it" },
        { value: "No", label: "way to add your own data" },
        { value: "Unclear", label: "where to start for new users" },
      ],
      text:
        "Chat wasn't clearly linked to the data behind it, answers kept changing, and the screens used technical words nobody explained. Business users got stuck right at the start. Data experts felt boxed in.",
      goals: [
        "Give everyone one clear way to start",
        "Let people bring their own data",
        "Show which data is behind every answer",
        "Turn insights into clear next steps",
      ],
    },
    research: {
      text:
        "I talked to users, ran focus groups, tested the product, and mapped the journey of two very different people: Rohan, a business analyst who wants quick answers, and Priya, a data expert who wants control.",
      findings: [
        "89% struggled, mostly because they needed technical know how",
        "Business users got stuck at the start; data experts felt limited",
        "Nobody could add their own data, so everyone was boxed into fixed options",
      ],
    },
    process: [
      { step: "Empathize", text: "Talked to users, ran focus groups and usability tests, and mapped their journey to find the gaps." },
      { step: "Define", text: "Created two personas (Rohan and Priya), user stories and flows." },
      { step: "Ideate", text: "Compared Ask Me with ChatGPT, Julius AI and Formula Bot, and listed where we could do better." },
      { step: "Prototype", text: "Sketched wireframes, built a design system, then designed and prototyped the final screens." },
      { step: "Test", text: "Compared two designs in an A/B test." },
    ],
    timeline: ["Interviews & focus groups", "Usability testing", "Journey mapping", "Personas & flows", "Competitor review", "Wireframes & design system", "A/B test"],
    solution: {
      text:
        "A simple, guided way to work with your data. The home screen leads with one clear action, you ask questions in chat and get clear insights with next steps, and one Data Pool keeps all your files and work in one place. Easy for beginners, with control for experts.",
      highlights: [
        { title: "Ask in chat", text: "Ask a question in plain words and get insights, charts and suggested next steps." },
        { title: "Bring your own data", text: "Upload files or connect 50+ sources. No more fixed options." },
        { title: "Data Pool", text: "One place for all your files and data, just how people think about it." },
      ],
    },
    sections: [
      {
        id: "current-design",
        eyebrow: "Before",
        title: "Current Design",
        lead: "Powerful, but complex and confusing for nontechnical users.",
        image: "projects/askme-current.jpg",
        imageBleed: { left: -4.72, width: 108.86 },
      },
      {
        id: "problem",
        eyebrow: "The problem",
        title: "Problem Statement",
        lead: "People struggled to analyse their data because the steps weren't clear, nobody guided them, and they couldn't use their own data.",
        noteTone: "pink",
        notes: [{"title": "Couldn't use your own data", "items": ["Users couldn't upload files or connect their data sources"], "takeaway": "Everyone was forced into fixed options"}, {"title": "Chat felt disconnected", "items": ["Chat wasn't clearly linked to the data", "People didn't know which data was used or how answers were made"], "takeaway": "That broke trust"}, {"title": "Answers kept changing", "items": ["Similar questions gave different results", "Answers weren't consistent"], "takeaway": "People stopped relying on it"}, {"title": "Too technical", "items": ["Screens used terms like schema and agents", "Hard for nontechnical users to follow"], "takeaway": "A wall for business users"}, {"title": "Too much jargon", "items": ["Complex words with no explanation", "Didn't match how users think"], "takeaway": "More confusion, slower learning"}, {"title": "Too much at once", "items": ["Lots of options at the same time", "Nothing stood out as most important", "Mobile was cluttered and hard to use"], "takeaway": "People felt overwhelmed"}],
      },
      {
        id: "roadmap",
        eyebrow: "Approach",
        title: "UX Roadmap",
        lead: "I planned the redesign around four goals: make complex work simple, let people use their own data, guide them from the start, and build trust.",
        image: "projects/askme-roadmap.jpg",
        road: [{"title": "Introduction", "color": "#4fd1d1", "items": ["What Ask Me is (an AI tool for business data)", "Who uses it: business users and data experts", "Goal: faster, better decisions"]}, {"title": "Current Design (Before)", "color": "#3b82e0", "items": ["Old screens", "Cluttered interface", "No clear starting point", "Complicated steps", "Built mainly for desktop"]}, {"title": "User Research", "color": "#b26ad6", "items": ["Interviews, focus groups, usability tests, expert review", "Journey mapping", "Opportunities", "Competitor review", "Problems"]}, {"title": "User Understanding", "color": "#ff2d92", "items": ["Personas", "User stories", "User flows"]}, {"title": "Design Process", "color": "#ff7a3d", "items": ["Wireframing", "Solution & visual design", "Prototyping"]}, {"title": "Solution (Final Screens)", "color": "#f5c400", "items": ["Homepage", "Adding data", "Chat & insights", "Data Pool"]}, {"title": "A/B Testing", "color": "#f0413a", "items": ["Design 1 vs Design 2", "Comparing results", "What we learned", "Final decision"]}, {"title": "Impact", "color": "#34bdf2", "items": ["Faster onboarding", "More engagement", "Fewer drop offs", "Easier to use"]}, {"title": "Future Scope", "color": "#3b4fe0", "items": ["Smart suggestions", "Personal homepage", "Scheduled reports", "Deeper analysis"]}, {"title": "Conclusion", "color": "#8a6a14", "items": ["What was achieved", "How it changed", "Impact on users and business"]}],
      },
      {
        id: "research",
        eyebrow: "Research",
        title: "Research & Discovery",
        lead: "To see what was going wrong, I combined talking to users with testing the product.",
        columns: [
          {
            heading: "Methods",
            items: ["User interviews", "Focus groups (BBS students)", "Usability testing", "Expert review", "Think aloud sessions"],
          },
          {
            heading: "Key findings",
            items: [
              "89% struggled to use the product",
              "They needed technical knowledge",
              "Business users got stuck at the start",
              "Data experts felt limited and out of control",
            ],
          },
        ],
        stats: [{ value: "89%", label: "of people struggled to use the product" }],
      },
      {
        id: "competitor",
        eyebrow: "Benchmark",
        title: "Competitor Analysis",
        lead: "I compared Ask Me with ChatGPT, Julius AI and Formula Bot to see where we could do better.",
        image: "projects/askme-competitor.jpg",
      },
      {
        id: "personas",
        eyebrow: "Users",
        title: "Personas & Journey Mapping",
        lead: "Two people with opposite needs. I mapped each journey to see where it got frustrating.",
        personas: [{"name": "Rohan Sharma", "role": "Business Analyst", "avatar": "projects/persona-rohan.webp", "facts": [{"label": "Age", "value": "32"}, {"label": "Experience", "value": "7+ years"}, {"label": "Tech comfort", "value": "Medium"}, {"label": "Works in", "value": "Corporate / Enterprise"}], "goal": "Get quick, reliable answers from business data without deep technical effort", "quote": "\u201cI just need a simple answer\u2026\u201d", "bio": "Rohan works with business data every day to make decisions. He relies on dashboards and reports, but struggles with scattered tools and slow analysis. He needs quick, reliable answers without deep technical effort.", "goals": ["Get quick insights from data", "Depend less on technical teams", "Make data exploration simple", "Make faster business decisions"], "pains": ["Data scattered across tools", "Complex, rigid workflows", "Little flexibility in analysis", "Slow turnaround for insights"], "thoughts": ["“Why is this taking so long?”", "“I just need a simple answer…”", "Feels dependent on others", "Gets frustrated with tools"], "journey": {"stages": ["Ask Me Homepage", "Schema Selection", "Data Understanding", "Asking a Question", "Insight Output"], "action": [["Opens Ask Me", "Scans the available options"], ["Views schema options", "Selects a schema"], ["Tries to understand the chosen schema", "Looks for data context"], ["Types a query", "Submits the question"], ["Views the response", "Interprets the chart or insight"]], "goals": [["Start analysis quickly"], ["Choose the correct dataset"], ["Understand how the data is organised"], ["Get meaningful insights"], ["Get insights he can act on"]], "feelings": [{"emoji": "😕", "lines": ["Where do I start?", "Can I upload my data or connect my source?"]}, {"emoji": "😵", "lines": ["What is a schema? Which one should I pick?", "Why can't I connect my data here?"]}, {"emoji": "😰", "lines": ["What data am I working with?"]}, {"emoji": "😩", "lines": ["What should I ask?"]}, {"emoji": "😔", "lines": ["Is this correct? What next?"]}], "pains": [["Too many options", "No way to upload Excel", "No way to connect outside data", "No clear starting point"], ["Forced to use existing schemas", "Can't upload files or connect cloud and database sources", "Not what he expected"], ["No flexibility in bringing his own data"], ["The query doesn't match his real dataset"], ["Irrelevant insights", "Less trust"]], "ideas": [["Add several ways to start: upload files, connect data, use an existing schema, or try a sample file"], ["Turn it into a data selection step: add, create, or choose existing"], ["Auto-create the dataset, schema and Data Pool"], ["Auto-create the dataset, schema and Data Pool"], ["Insights that match the user's real data"]]}}, {"name": "Priya Verma", "role": "Data Analyst / Data Scientist", "avatar": "projects/persona-priya.webp", "facts": [{"label": "Age", "value": "29"}, {"label": "Experience", "value": "5+ years"}, {"label": "Tech comfort", "value": "High"}, {"label": "Works in", "value": "Data / Analytics team"}], "goal": "Do deep, precise analysis with full control over queries and outputs", "quote": "\u201cI need more control over this\u2026\u201d", "bio": "Priya works deeply with datasets, queries and models. She needs flexibility, control and precision. Powerful tools exist, but she often finds them either too rigid or too abstract for complex work.", "goals": ["Do deep data analysis", "Customise queries and workflows", "Work with structured and unstructured data", "Get accurate, detailed insights"], "pains": ["Little control in AI tools", "Outputs aren't transparent", "Hard to manage complex datasets", "Switching between many tools"], "thoughts": ["“I need more control over this…”", "“Why can't I tweak this output?”", "Feels restricted by simplified tools", "Wants precision over automation"], "journey": {"stages": ["Ask Me Homepage", "Schema Selection", "Data Understanding", "Asking a Question", "Insight Output"], "action": [["Opens Ask Me", "Sees the homepage"], ["Looks at schema options", "Clicks randomly"], ["Tries to understand the chosen schema"], ["Types a query without clarity"], ["Reads the output", "Tries to interpret it"]], "goals": [["Understand what the tool does"], ["Start analysis quickly"], ["Know what data is available"], ["Get correct insights"], ["Take action from the insights"]], "feelings": [{"emoji": "😕", "lines": ["What is this tool?"]}, {"emoji": "😵", "lines": ["Where should I start?"]}, {"emoji": "😰", "lines": ["What data am I using?"]}, {"emoji": "😩", "lines": ["What should I ask?"]}, {"emoji": "😔", "lines": ["Now what do I do with this?"]}], "pains": [["Not clear what the tool does"], ["No clear call to action", "Forced to pick a schema"], ["No data preview", "Can't see the structure"], ["No suggestions", "Trial and error"], ["No explanation", "No next steps"]], "ideas": [["Add a short intro", "Show what it can do"], ["Give clear ways to start: upload, sample or existing data"], ["Show a data preview", "Make the schema visible"], ["Add prompt suggestions", "Guided queries"], ["Add an explanation", "Action buttons (dashboard, slides)"]]}}],
      },
      {
        id: "user-stories",
        eyebrow: "User stories",
        title: "What users need",
        bullets: [
          "As a business user, I want a clear, guided way to start my analysis, so I don't feel confused about what to do first.",
          "As a data expert, I want to use and manage my own data (upload or connect), so I can perform accurate, relevant analysis.",
          "As a business user, I want simple, easy to understand insights, so I can make quick decisions without technical effort.",
        ],
      },
      {
        id: "opportunities",
        eyebrow: "Opportunities",
        title: "Opportunity Areas",
        lead: "Where the redesign could help most:",
        notes: [{"title": "Many ways to add data", "items": ["Upload files (Excel, PDF, images and more)", "Connect Drive, databases, APIs and 50+ more", "Use saved schemas", "Try a sample file"]}, {"title": "One home for your data", "items": ["Manage files, datasets and schemas in one place", "Switch between them easily"]}, {"title": "Privacy and consent", "items": ["Let people control how their data is used", "Ask for clear consent before analysis", "Be open about how data is used"]}, {"title": "More trust and clarity", "items": ["Show what is happening, step by step", "Explain how insights were found", "Suggest what to do next"]}, {"title": "Simple, modern look", "items": ["Less clutter", "A clearer order of importance", "Add dark mode"]}, {"title": "Personal settings", "items": ["Settings for each user", "Controls for each analysis", "Data and privacy settings", "Clear consent before analysis"]}, {"title": "From insight to dashboard", "items": ["Add charts to a dashboard", "Save insights", "Build presentations"]}, {"title": "Quick summaries", "items": ["Summaries as slides or clear points", "Understand results fast"]}, {"title": "Better AI answers", "items": ["More natural conversation", "Understands plain language questions"]}, {"title": "Fresher look and icons", "items": ["Replace outdated icons", "Modern, consistent visuals"]}, {"title": "Works on mobile", "items": ["Simpler layouts and a clearer order on small screens"]}],
        note: "People want a flexible, modern tool that adapts to their data, not the other way around.",
      },
      {
        id: "user-flow",
        eyebrow: "Flow",
        title: "User Flow",
        lead: "The path from setup to results: log in, open Ask Me, add your data (upload, connect or try a sample), give consent, ask a question and get insights.",
        image: "projects/askme-userflow.jpg",
        flow: true,
      },
      {
        id: "wireframing",
        eyebrow: "Structure",
        title: "Wireframing",
        lead: "Early sketches to fix the unclear starting point and plan a guided layout before the visual design.",
        image: "projects/askme-wireframing.jpg",
      },
      {
        id: "design-system",
        eyebrow: "Foundations",
        title: "Design System",
        lead: "A simple, consistent set of building blocks for data heavy, AI powered screens.",
        bullets: [
          "Typography: Inter, easy to read with a clear order.",
          "Colours: blue for actions, a gradient for AI, and clear colours for success, error and info.",
          "Icons: minimal and consistent.",
          "Components: reusable cards, pop ups, loaders and upload states.",
          "Interactions: clear feedback and guided steps.",
        ],
        image: "projects/askme-designsystem.jpg",
      },
      {
        id: "solution",
        eyebrow: "Solution",
        title: "Solution & Visual Design",
        lead: "A guided, simple way to work with your data, easy for beginners and flexible for experts.",
        gallery: [
          { heading: "Homepage: First Time User", text: "One input with every way to add data, on a calm, distraction free screen.", image: "projects/askme-sol-home-first.jpg" },
          { heading: "Homepage: Dark Theme", text: "The same guided start in dark mode, easy on the eyes.", image: "projects/askme-sol-home-dark.jpg" },
          { heading: "Homepage: Returning User", text: "Pick up where you left off, with suggestions from recent work.", image: "projects/askme-sol-home-returning.jpg" },
          { heading: "Processing", text: "See each step: upload, check, organise, ready.", image: "projects/askme-sol-processing.jpg" },
          { heading: "Response & Insights", text: "Clear insights with recommendations and next steps.", image: "projects/askme-sol-response.jpg" },
          { heading: "Data Pool", text: "All your data in one place, organised and clear.", image: "projects/askme-sol-datapool.jpg" },
          { heading: "Create Data Pool", text: "Upload and set up in one flow, with live file status and tips.", image: "projects/askme-sol-create.jpg" },
          { heading: "Manage Data Pool", text: "Files and analyses in one view, with search, sort and quick actions.", image: "projects/askme-sol-manage.jpg" },
          { heading: "Mobile Design", text: "A simple, thumb friendly layout with quick buttons to get started.", image: "projects/askme-sol-mobile.jpg" },
        ],
      },
      {
        id: "design-decisions",
        eyebrow: "In action",
        title: "Design decisions that built trust",
        lead: "A walkthrough of the new experience and the choices behind it, all aimed at making the AI feel **trustworthy**, not mysterious.",
        video: "projects/askme-demo.mp4",
        cards: [
          { heading: "Data choice shown at the bottom", text: "You always see which data you're asking about.", short: "You always see which data you're asking about.", tag: "Clarity" },
          { heading: "Suggested questions", text: "Example questions from your own data help you get started.", short: "Example questions from your own data help you get started.", tag: "Onboarding" },
          { heading: "Chart or plain English toggle", text: "Switch between a chart and a written explanation without asking again.", short: "Switch between a chart and a written explanation without asking again.", tag: "Exploration" },
          { heading: "Clear AI label", text: "Every answer says it was made by Lumenore AI, visible but not scary.", short: "Every answer says it was made by Lumenore AI, visible but not scary.", tag: "Trust" },
          { heading: "\"Add to Dashboard\" in one click", text: "Send any analysis to a dashboard without leaving Ask Me.", short: "Send any analysis to a dashboard without leaving Ask Me.", tag: "Speed" },
          { heading: "Saved & shared analyses", text: "Pin, revisit and share your work, so Ask Me is an ongoing workspace.", short: "Pin, revisit and share your work, so Ask Me is an ongoing workspace.", tag: "Continuity" },
        ],
      },
      {
        id: "ab-testing",
        eyebrow: "Validation",
        title: "A/B Testing & Impact",
        lead: "Two designs, tested side by side. Design 2, the guided, chat first one, won on every measure.",
        stats: [
          { value: "90%", label: "Task completion, up from 65%" },
          { value: "18s", label: "Time to an answer, down from 38s" },
          { value: "4.6/5", label: "User satisfaction" },
          { value: "+30%", label: "Feature adoption" },
        ],
        image: "projects/askme-abtesting.jpg",
      },
      {
        id: "future-scope",
        eyebrow: "What's next",
        title: "What I'd do next",
        lead: "We will keep talking to users and keep improving the experience.",
      },
      {
        id: "conclusion",
        eyebrow: "Conclusion",
        title: "The transformation",
        body: [
          "A hard to start, technical tool became a simple, guided experience.",
          "By matching how people think, simplifying the steps and being open about the data used, it became easier to use, faster and more trusted.",
        ],
        pillars: [
          { title: "Matches how people think", text: "A guided flow that works the way users do." },
          { title: "Fewer, simpler steps", text: "One clear starting action and a shorter path to an answer." },
          { title: "Clear about the data used", text: "Users see which data is used and how an answer is made." },
        ],
      },
    ],
    outcomes: {
      metrics: [
        { value: "90%", label: "Task completion (up from 65%)" },
        { value: "18s", label: "Time to an answer (down from 38s)" },
        { value: "4.6/5", label: "User satisfaction (A/B winner)" },
      ],
      text:
        "The A/B test confirmed it: Design 2 raised task completion from 65% to 90%, cut the time to an answer from 38s to 18s, lifted feature use by about 30%, and scored 4.6/5 for satisfaction. A hard-to-use tool became a guided one that fits how people think about their data.",
    },
  },
  "project-punjab-land-records": {
    intro: ["Getting a land record in Punjab usually means a trip to an agent. I watched people **give up on the official portal** and pay someone to do it for them.","The services exist (Jamabandi, Mutation, Fard) but the digital flow buried them under department names and long forms that failed without saying why.","I redesigned the experience around **what people actually want to do**, so a first time user can find, request, and track a document without a middleman."],
    tags: {"role":["Lead Product Designer","UX Research"],"status":["Hi Fi Prototype","2024"],"type":["GovTech","B2C","Web"],"tools":["Figma","Maze","Drupal"]},
    eyebrow: "Product Design · GovTech",
    summary:
      "Redesigning a citizen facing land records portal so people can find, request, and verify property documents without a middleman.",
    meta: {
      role: "Lead Product Designer",
      timeline: "4 months",
      team: "PM, 3 engineers, 1 researcher",
      tools: "Figma · Maze · Drupal",
    },
    overview:
      "Punjab Land Records digitises services like Jamabandi, Mutation, and Fard requests. The legacy portal was dense and form heavy, pushing most citizens toward agents. The goal was a self serve experience clear enough for first time, low digital literacy users.",
    problem: {
      stats: [{"value":"80%","label":"couldn’t name the right service"},{"value":"1 in 3","label":"gave up and used an agent"},{"value":"#1 call","label":"‘where is my request?’"}],
      text:
        "Property records are high stakes and unfamiliar. Users didn't know which service they needed, forms failed silently, and status was invisible after submitting, so people gave up or paid an agent.",
      goals: [
        "Help users find the right service on the first try",
        "Make long official forms feel guided, not intimidating",
        "Give clear, trackable status after every request",
      ],
    },
    research: {
      text:
        "I ran contextual interviews at service centres and moderated tests of the old flow, then mapped the end to end journey from intent to document delivery.",
      findings: [
        "80% of users couldn't name the service that solved their need",
        "Bilingual, jargon heavy labels were the top drop off point",
        "‘Where is my request?’ was the most common support call",
      ],
    },
    process: [
      { step: "Define", text: "Reframed 14 services around user intent, not department names." },
      { step: "Ideate", text: "Rebuilt the IA and a single guided request flow with inline validation." },
      { step: "Prototype", text: "Built a guided form + status tracker, then shipped a component library and English/regional patterns to engineering." },
      { step: "Test", text: "Tested the guided form + status tracker with 12 citizens across literacy levels." },
    ],
    timeline: ["Service reframing", "IA & guided request flow", "Form + status tracker", "Citizen testing", "Component library"],
    solution: {
      text:
        "A calm dashboard organised by what people want to do, a step-by-step request form with plain-language help and live validation, and a status tracker with WhatsApp/email/download delivery.",
      highlights: [
        { title: "Intent first home", text: "Services grouped by task, with search and recent activity up top." },
        { title: "Guided requests", text: "One question set at a time, validated inline, saved as you go." },
        { title: "Trackable status", text: "Every request shows progress and delivery channel." },
      ],
    },
    gallery: {
      title: "The request flow",
      text: "Requesting a Digital Fard end to end: a plain language form, a clear fee summary before payment, and instant confirmation with a downloadable document. Tap any screen to view it full size.",
      shots: [
        { src: "projects/punjab-fard-1.jpg", caption: "Guided request form: plain language fields, inline validation, and a choice of WhatsApp, email or direct download." },
        { src: "projects/punjab-fard-2.jpg", caption: "Review & payment, applicant details and a transparent fee breakdown before the citizen pays." },
        { src: "projects/punjab-fard-3.jpg", caption: "Instant confirmation, the Digital Fard is generated with a transaction number and one tap download." },
      ],
    },
    outcomes: {
      metrics: [
        { value: "-42%", label: "Form drop off" },
        { value: "2.1×", label: "Self serve completions" },
        { value: "-35%", label: "Status support calls" },
      ],
      text:
        "The guided flow let far more citizens complete requests without an agent, and status transparency cut repetitive support load.",
    },
  },
  "project-avoda": {
    intro: ["Healthcare workers pick up shifts between long, exhausting days. The staffing apps they used **all looked the same** and asked for too much, too soon.","An employer needs to trust a candidate in seconds; a worker needs to sign up between rounds. The old flow front loaded paperwork and hid what mattered.","I designed a profile that **leads with trust** (role, specialities, multi source ratings) and an onboarding you can finish in under five minutes."],
    tags: {"role":["Product Designer","UX Research"],"status":["Hi Fi Prototype","2024"],"type":["Healthcare","Staffing","Mobile App"],"tools":["Figma","Protopie","Maze"]},
    eyebrow: "Product Design · Healthcare Staffing",
    summary:
      "A mobile app that connects healthcare workers (nurses, aides, technicians) with shifts and employers who can trust their credentials.",
    meta: {
      role: "Product Designer",
      timeline: "3 months",
      team: "PM, 2 engineers",
      tools: "Figma · Protopie · Maze",
    },
    overview:
      "Avoda helps healthcare professionals showcase skills and get hired quickly. The core challenge was building trust fast, an employer needs to gauge a candidate's fit and credibility in seconds, and a worker needs onboarding that respects a busy shift schedule.",
    problem: {
      stats: [{"value":"3 in 5","label":"abandoned onboarding"},{"value":"70%","label":"distrusted a single rating"},{"value":"38%","label":"profiles left incomplete"}],
      text:
        "Staffing apps optimise for volume, not trust. Profiles looked identical, credentials were hard to verify, and onboarding was too long for people working 12-hour shifts.",
      goals: [
        "Make a worker's skills and ratings scannable at a glance",
        "Build credibility with verified reviews and specialities",
        "Get a new user to a complete profile in under 5 minutes",
      ],
    },
    research: {
      text:
        "I interviewed nurses and staffing coordinators, then benchmarked onboarding flows across gig and healthcare apps to find where trust was won or lost.",
      findings: [
        "Ratings from multiple sources beat a single star average for trust",
        "Speciality tags mattered more than free text bios",
        "Users abandoned onboarding when it front loaded paperwork",
      ],
    },
    process: [
      { step: "Define", text: "Prioritised trust signals: verified reviews, specialities, location, availability." },
      { step: "Ideate", text: "Designed a progressive onboarding that asks for documents last." },
      { step: "Prototype", text: "Built a tappable profile + hire flow." },
      { step: "Test", text: "Tested with 8 workers, then added playful, reassuring micro interactions for a friendly tone." },
    ],
    timeline: ["Trust signals", "Progressive onboarding", "Profile + hire flow", "Worker testing", "Micro interactions"],
    solution: {
      text:
        "A vibrant profile that leads with role, specialities, and multi source ratings, a fast ‘Get Started’ onboarding, and a clean hire action for employers.",
      highlights: [
        { title: "Scannable profile", text: "Role, ‘why hire me’, speciality chips, and ratings in one view." },
        { title: "Multi source trust", text: "Ratings aggregated across platforms, not a single number." },
        { title: "5-minute onboarding", text: "Progressive steps; verification comes last, not first." },
      ],
    },
    gallery: {
      title: "The match flow",
      text: "Swipe through candidates, see why to hire them at a glance, and move from a like to a scheduled interview in a few taps.",
      shots: [
        { src: "projects/avoda-screens.jpg", caption: "Candidate card, swipe, and the it's-a-match moment" },
        { src: "projects/avoda-cover.jpg", caption: "Employer dashboard and the worker welcome screen" },
      ],
    },
    outcomes: {
      metrics: [
        { value: "+38%", label: "Profile completion" },
        { value: "4:20", label: "Median onboarding time" },
        { value: "+27%", label: "Employer contacts" },
      ],
      text:
        "Leading with trust signals and shortening onboarding meant more complete profiles and more employer outreach per worker.",
    },
  },
  "project-baladi-express": {
    intro: ["Ordering food, then groceries, then flowers usually means learning three different apps. Baladi wanted all of it in **one place** for the Qatar market.","The hard part isn't the catalogue, it's making one app feel coherent when the categories are this different, and keeping search from returning the wrong thing.","I built **one system** across every vertical: a scoped search, bright category tiles, and an identical cart and checkout on web and mobile."],
    tags: {"role":["Product Designer"],"status":["Hi Fi Prototype","2024"],"type":["Q Commerce","B2C","Web & Mobile"],"tools":["Figma","Framer","Maze"]},
    eyebrow: "Product Design · Q Commerce",
    summary:
      "A multi category delivery experience (food, grocery, flowers, pharmacy) unified under one fast, friendly ordering flow.",
    meta: {
      role: "Product Designer",
      timeline: "5 months",
      team: "PM, 4 engineers, brand designer",
      tools: "Figma · Framer · Maze",
    },
    overview:
      "Baladi Express bundles many verticals into a single app and website for the Qatar market. The design had to make switching between very different categories feel effortless while keeping search, cart, and checkout consistent across web and mobile.",
    problem: {
      stats: [{"value":"61%","label":"got lost switching categories"},{"value":"1 in 4","label":"searches hit the wrong category"},{"value":"3→1","label":"apps users had to juggle"}],
      text:
        "Multi category apps often feel like several apps stitched together. Users got lost switching between food and grocery, and search returned the wrong category's results.",
      goals: [
        "One coherent system across food, grocery, flowers, pharmacy",
        "Category aware search that returns the right kind of result",
        "A checkout that works identically on web and mobile",
      ],
    },
    research: {
      text:
        "I audited competing q commerce apps and ran a card sort to understand how users mentally group products, then tested category switching on a clickable prototype.",
      findings: [
        "Users expected a single search with a category filter, not separate searches",
        "A persistent location + category header reduced disorientation",
        "Visual category tiles outperformed text menus for discovery",
      ],
    },
    process: [
      { step: "Define", text: "Set out to serve every category from one shared component and layout system." },
      { step: "Ideate", text: "Designed a category aware search + tile based browse." },
      { step: "Prototype", text: "Delivered responsive web + mobile patterns from one library." },
      { step: "Test", text: "Validated cross category ordering with 10 shoppers." },
    ],
    timeline: ["Shared system", "Category aware search", "Tile based browse", "Responsive patterns", "Shopper testing"],
    solution: {
      text:
        "A warm hero with a scoped search, colourful category tiles, and ‘restaurants/stores near you’ lists, all sharing one cart and checkout across breakpoints.",
      highlights: [
        { title: "Scoped search", text: "Pick a category, then search within it, no dead end results." },
        { title: "Tile discovery", text: "Bright category tiles make browsing feel effortless." },
        { title: "One system", text: "Identical cart and checkout on web and mobile." },
      ],
    },
    sections: [
      {
        id: "brief",
        eyebrow: "The brief",
        title: "An immersive grocery experience for the Middle East",
        lead: "Baladi connects customers with grocery suppliers across Qatar: **one app** for food, groceries, flowers, and more, with quick deliveries and a wide selection of quality goods.",
        body: [
          "The redesign had one priority: make shopping feel immersive and effortless while strengthening Baladi's digital presence. That meant focusing on accessibility and smooth interaction, linking consumers with reliable suppliers for quick deliveries across every category.",
        ],
        bullets: [
          "A wide range of products across very different categories",
          "Real time delivery updates users can trust",
          "Room for the business to expand into new verticals",
        ],
        image: "projects/baladi-hero.jpg",
      },
      {
        id: "challenges",
        eyebrow: "Challenges",
        title: "What made it hard",
        cards: [
          { heading: "Brand maintenance", text: "Keeping Baladi's identity intact through the redesign, every visual element had to follow the brand's values and guidelines." },
          { heading: "Brand aligned system changes", text: "Evolving the design system without breaking visual coherence, new components had to stay recognisably Baladi." },
        ],
      },
      {
        id: "old-ui",
        eyebrow: "Audit",
        title: "Where the old UI failed",
        lead: "I went through the existing app screen by screen. The same problems kept surfacing:",
        bullets: [
          "Dull, muted color scheme that didn't feel like a fresh food brand",
          "Category differentiation wasn't clear, everything blurred together",
          "Promotions weren't distinctly highlighted",
          "Cluttered layouts with too little white space",
          "Weak visual hierarchy made browsing slow",
        ],
        image: "projects/baladi-old-ui.jpg",
      },
      {
        id: "process",
        eyebrow: "Process",
        title: "How the redesign ran",
        cards: [
          { heading: "1 · Understand & strategize", text: "Gather user insights and define clear goals for a successful redesign." },
          { heading: "2 · Design & prototype", text: "Brainstorm solutions based on user needs and goals, then build low fi prototypes for feedback and refinement." },
          { heading: "3 · Develop & deliver", text: "Translate the final design into a functional, high quality app through rigorous testing." },
          { heading: "4 · Launch & optimize", text: "Launch, monitor performance, and gather feedback to continuously improve the experience." },
        ],
      },
      {
        id: "colors",
        eyebrow: "Visual language",
        title: "A palette built around Cascara",
        lead: "The core color, **Cascara (#F54D21)**, pairs with fresh green, warm amber, and soft creams: a modern, appetising palette that reads unmistakably Baladi for both customers and vendors.",
        image: "projects/baladi-palette.jpg",
      },
      {
        id: "type",
        eyebrow: "Typography",
        title: "Type and hierarchy",
        lead: "**Gilroy**, a modern sans serif with a geometric touch, carries the interface in both English and Arabic, with a deliberate Regular→Bold hierarchy that keeps dense product screens readable.",
        image: "projects/baladi-type.jpg",
      },
      {
        id: "icons",
        eyebrow: "Iconography",
        title: "Minimalistic iconography",
        lead: "Simple, recognisable icons that follow familiar UX patterns, user interactions get easier and screens feel lighter.",
        image: "projects/baladi-icons.jpg",
      },
      {
        id: "new-ui",
        eyebrow: "Solution",
        title: "The new UI",
        lead: "Every audit finding got a direct answer in the redesign:",
        bullets: [
          "Bright, vibrant color scheme with red accents",
          "Clear categorization with dedicated tabs and highlights",
          "Promotions clearly highlighted and accessible",
          "Cleaner layout with optimized use of white space",
          "Stronger visual hierarchy for efficient browsing",
        ],
        image: "projects/baladi-new-ui.jpg",
        note: "Compare with the audit above, same journeys, rebuilt with a system that actually sells fresh food.",
      },
      {
        id: "screens",
        eyebrow: "Screens",
        title: "The final experience",
        lead: "Address and live order tracking, scoped search, category browsing, coupons, wallet and payments, one coherent system across the whole journey.",
        image: "projects/baladi-screens.jpg",
      },
      {
        id: "results",
        eyebrow: "Results",
        title: "What it changed",
        lead: "The redesigned app saw a clear lift in conversions, longer user stays, and real time order tracking customers actually use.",
        stats: [
          { value: "50k+", label: "app downloads" },
          { value: "+30%", label: "conversion rate" },
          { value: "7s", label: "screen transition time" },
          { value: "50%", label: "of total orders come through the app" },
        ],
      },
    ],
    outcomes: {
      metrics: [
        { value: "+31%", label: "Cross category orders" },
        { value: "-19%", label: "Search abandonment" },
        { value: "4.6★", label: "Store rating" },
      ],
      text:
        "Unifying the categories under one system lifted cross category ordering and made search feel dependable.",
    },
  },
  "project-brevio": {
    intro: [
      "**Brevio** is a new home for short films: a platform where Spanish speaking filmmakers, students and creators upload their work, get paid for it, and build an audience without waiting for permission.",
      "The ask was a **launch event landing page**, and the deadline was **24 hours**: a countdown to opening day, a contest for the first 100 uploads, and enough personality to make people sign up before the product even existed.",
      "I explored **two hero directions**, picked the one that sold the moment hardest, and shipped the full page, hero to footer, inside the day.",
    ],
    tags: {
      role: ["Product Designer", "Visual Design"],
      status: ["Shipped", "2025"],
      type: ["Entertainment", "Launch Campaign", "Web"],
      tools: ["Figma"],
    },
    eyebrow: "Web Design · Launch Campaign",
    summary:
      "A launch landing page for Brevio, a short film platform, countdown, contest, and a personality first pitch, designed and shipped in 24 hours.",
    meta: {
      role: "Product & Visual Designer",
      timeline: "24 hours",
      team: "Founder + developer",
      tools: "Figma",
    },
    overview:
      "Brevio needed a pre launch page that could collect signups and contest entries before the platform opened. With a single day to design it, the work was as much about decisiveness as craft: set a visual direction fast, write copy that sounds like the brand, and hand off something a developer can build immediately.",
    problem: {
      text:
        "A pre launch page has nothing to demo: no product screenshots, no social proof. It has to sell a promise, and it has to do it fast enough that people hand over their email.",
      goals: [
        "Make an unlaunched product feel like an event worth joining",
        "Give the contest, €200 to the first 100 uploads, a clear, urgent home",
        "Set a full visual direction inside one working day",
      ],
    },
    research: {
      text:
        "No time for a study. I looked at how launch pages for creator platforms build urgency (countdowns, waitlists, contest mechanics) and borrowed the patterns that convert without feeling like a scam.",
      findings: [
        "A live countdown does more for urgency than any amount of copy",
        "Creator audiences respond to attitude, not corporate polish",
        "The signup form has to sit above the fold, not after the pitch",
      ],
    },
    process: [
      { step: "Define", text: "Framed the page around a countdown and a form, so the wait feels like the event." },
      { step: "Ideate", text: "Two hero explorations in the first hours, bento vs. cinematic, then picked the one that put the countdown and form first." },
      { step: "Prototype", text: "Designed the full page, hero to footer, in one pass." },
      { step: "Deliver", text: "Specs and assets to the developer the same day." },
    ],
    timeline: ["Hero exploration", "Direction decision", "Full page design", "Specs & assets"],
    solution: {
      text:
        "An electric purple and lime identity with a serif display voice: a live countdown, a signup form above the fold, an attitude led manifesto section, and a plain spoken feature set, all in Spanish, all sounding like a filmmaker wrote it.",
      highlights: [
        { title: "The countdown leads", text: "Days, hours, minutes, the launch is the headline." },
        { title: "Attitude as brand", text: "‘Hollywood no te va a llamar. Y qué.’ does the persuading." },
        { title: "Contest, front and centre", text: "€200 to the first 100 uploads, impossible to miss." },
      ],
    },
    sections: [
      {
        id: "overview",
        side: true,
        title: "Overview",
        lead: "**Brevio** is a new home for short films: a platform where Spanish speaking filmmakers upload work, get paid, and build an audience. I designed its **launch event landing page** in **24 hours**: countdown, contest, manifesto, and feature set, hero to footer.",
      },
      {
        id: "challenge",
        side: true,
        title: "Challenge",
        lead: "A pre launch page has nothing to demo: no product shots, no reviews, no numbers. It has to sell a promise fast enough that a filmmaker hands over their email, and it had to exist by tomorrow.",
        body: [
          "That ruled out research rounds and long explorations. The plan: two hero directions in the first hours, one decision, then a single confident pass through the whole page.",
        ],
      },
      {
        id: "ideation",
        side: true,
        title: "Ideation",
        eyebrow: "Two directions for the hero",
        lead: "**Direction A (the bento hero.** A bright purple board that packs everything into one view: headline, contest dates, an awards tile, the €200 prize, and a big register button. Busy on purpose) it treats the launch like a festival poster.",
        body: [
          "**Direction B: the cinematic hero.** Near black, centred serif headline, and a fanned row of film stills underneath. Quieter, more premium, and it makes the films the hero instead of the offer.",
          "I shipped **B**: with no product to show, the emotional pitch, **this is where your film lives**, converts better than a wall of offers, and the countdown gives it all the urgency the bento layout was trying to manufacture.",
        ],
        image: "projects/brevio-ideations.jpg",
      },
      {
        id: "solution-hero",
        side: true,
        title: "Solution",
        eyebrow: "The hero: countdown first",
        lead: "A live countdown to **15/10/2025** sits above the headline, the signup form sits directly under it, and floating **#Quehistoria:)** stickers scatter across the page like set decoration. Nothing stands between arriving and signing up.",
        image: "projects/brevio-hero.jpg",
      },
      {
        id: "solution-manifesto",
        side: true,
        title: "",
        eyebrow: "The manifesto: attitude as the pitch",
        lead: "**\"Hollywood no te va a llamar. Y qué.\"**, the section that does the real persuading.",
        image: "projects/brevio-manifesto.jpg",
      },
      {
        id: "solution-features",
        side: true,
        title: "",
        eyebrow: "What's coming: the plain spoken feature set",
        lead: "Four jargon free cards (upload, get paid (**you keep 80%**), track, teach) then **Formatos para cada historia**.",
        image: "projects/brevio-features.jpg",
      },
      {
        id: "solution-close",
        side: true,
        title: "",
        eyebrow: "The close, app download and one last push",
        lead: "Store links so creators can start before launch day, then a line that earns the signup.",
        image: "projects/brevio-close.jpg",
        note: "Every section ends in the same place: the countdown, or the form. On a pre launch page, momentum is the whole design.",
      },
      {
        id: "outcome",
        side: true,
        title: "Outcome",
        lead: "A complete launch identity and landing page (hero to footer, in Spanish, with a live countdown and contest mechanics) designed, decided, and handed off inside **24 hours**.",
        stats: [
          { value: "24 hrs", label: "concept to handoff" },
          { value: "2", label: "hero directions explored" },
          { value: "1", label: "page, full brand direction set" },
        ],
      },
    ],
    outcomes: {
      metrics: [
        { value: "24 hrs", label: "Concept to handoff" },
        { value: "2", label: "Hero directions" },
        { value: "1 day", label: "Full brand direction" },
      ],
      text:
        "A launch page that made an unreleased product feel like an event, designed and shipped in a single day.",
    },
  },
  "project-capitalfi": {
    intro: [
      "**CapitalFi (CFI)** is a stablecoin backed by physical gold, a digital asset that pairs the enduring value of gold with the flexibility of blockchain.",
      "Crypto asks for trust; gold buyers give it slowly. The website had to convince a **conservative, gold minded audience** that a token is as solid as the bars behind it.",
      "I designed the full 6-page marketing site around one idea: **show the proof before the pitch**, transparency as a first class page, not a footnote.",
    ],
    tags: {
      role: ["Web Designer", "Visual Design"],
      status: ["Shipped", "2023"],
      type: ["Fintech", "Web3", "Marketing Site"],
      tools: ["Figma"],
    },
    eyebrow: "Web Design · Fintech",
    summary:
      "A trust first marketing website for a gold backed stablecoin: six pages that lead with physical gold, transparent custody, and one clear action.",
    meta: {
      role: "Web Designer",
      timeline: "4 weeks",
      team: "Client + developer",
      tools: "Figma",
    },
    overview:
      "CapitalFi needed a site that could explain a gold backed stablecoin to people who distrust crypto. The answer was to lead every page with the physical asset (real gold, real custody, real audits) and keep a single CTA throughout.",
    problem: {
      text:
        "Crypto landing pages tend to look like crypto, neon gradients and jargon. That aesthetic is exactly what this audience distrusts.",
      goals: [
        "Make the gold backing feel tangible on every page",
        "Give transparency its own place in the IA",
        "Keep one consistent action across the whole site",
      ],
    },
    research: {
      text:
        "I audited stablecoin and gold investment sites to find the trust cues each audience expects, then structured the IA around them.",
      findings: [
        "Physical imagery outperforms abstract crypto art for trust",
        "Custody, storage, and audits are the questions people actually ask",
        "A visible roadmap signals a serious, long term project",
      ],
    },
    process: [
      { step: "Define", text: "Mapped six pages: Home, About, Transparency, Blog, Resources, Contact." },
      { step: "Ideate", text: "Blue for action, gold for the asset, generous white space." },
      { step: "Prototype", text: "Hi fi pages in Figma with a shared component set." },
      { step: "Deliver", text: "Specs and assets for the development team." },
    ],
    timeline: ["Page mapping", "Colour system", "Hi fi pages in Figma", "Component set", "Dev handoff"],
    solution: {
      text:
        "A clean, banking adjacent visual language: real gold photography, a calm blue action colour, and proof sections (storage, auditing, roadmap) ahead of any token talk.",
      highlights: [
        { title: "Proof first", text: "Transparency is a top level page, not a footer link." },
        { title: "One action", text: "A single 'Get Started' CTA repeats across all six pages." },
        { title: "Tangible gold", text: "Photography of the physical asset anchors every hero." },
      ],
    },
    sections: [
      {
        id: "overview",
        side: true,
        title: "Overview",
        lead: "**CapitalFi (CFI)** is a stablecoin backed by physical gold: a digital asset pairing the enduring value of gold with the flexibility of blockchain. I designed the full 6-page marketing site: Home, About, Transparency, Blog, Resources, and Contact.",
      },
      {
        id: "challenge",
        side: true,
        title: "Challenge",
        lead: "Crypto asks for trust; gold buyers give it slowly. The audience this site courts (cautious, gold minded investors) is exactly the audience most sceptical of crypto, and most allergic to neon gradient Web3 aesthetics.",
        body: [
          "So the site borrows its manners from banking, not Web3: real photography of the asset, plain language answers about custody and audits, and one calm, repeated call to action.",
        ],
      },
      {
        id: "solution-home",
        side: true,
        title: "Solution",
        eyebrow: "Home: one scroll, the whole trust story",
        lead: "The hero opens on real gold bars, **\"We are backed by physical gold\"**: then the page walks stability, security and transparency, the roadmap, how it works, FAQs, and community, ending on a single CTA.",
        image: "projects/capitalfi-home-full.jpg",
        scroller: { label: "capitalfi.com" },
      },
      {
        id: "solution-transparency",
        side: true,
        title: "",
        eyebrow: "Transparency: proof before promises",
        lead: "**How the gold is stored**, how it's audited, how the chain works, each its own plain language card.",
        image: "projects/capitalfi-proof.jpg",
      },
      {
        id: "solution-about",
        side: true,
        title: "",
        eyebrow: "About: the people behind the peg",
        lead: "The mission, stated plainly, **who** holds the gold matters as much as the gold.",
        image: "projects/capitalfi-about.jpg",
      },
      {
        id: "solution-resources",
        side: true,
        title: "",
        eyebrow: "Resources: the white paper, one click away",
        lead: "Blogs, community and the **white paper**, what serious investors look for first.",
        image: "projects/capitalfi-resources.jpg",
      },
      {
        id: "outcome",
        side: true,
        title: "Outcome",
        lead: "A trust first site that lets the gold do the convincing: six pages, one shared visual system, shipped from IA to handoff in four weeks.",
        note: "Every page ends the same way: one action, repeated calmly, no urgency tricks, because urgency is what this audience distrusts.",
      },
    ],
    outcomes: {
      metrics: [
        { value: "6", label: "Pages designed" },
        { value: "1", label: "Shared visual system" },
        { value: "4 wks", label: "Design to handoff" },
      ],
      text:
        "A trust first site that lets the gold do the convincing, shipped from IA to handoff in four weeks.",
    },
  },
  "project-cakes-celebrations": {
    intro: ["Ordering a custom cake online is oddly stressful. Every site throws a **wall of options** at you and hides the part where you send it as a gift.","People shop for a moment (a birthday, an anniversary) not for a product grid. And gifting deserves its own obvious path.","I made customisation **playful and guided** (by occasion, shape, and design) with a built in way to add a message and deliver it to someone you love."],
    tags: {"role":["Product Designer","Visual Design"],"status":["Hi Fi Prototype","2024"],"type":["Ecommerce","B2C","Web & Mobile"],"tools":["Figma","Illustrator","Maze"]},
    eyebrow: "Product Design · Ecommerce",
    summary:
      "A playful cake ordering experience where people design custom cakes by occasion, shape, and style, and send them as gifts.",
    meta: {
      role: "Product & Visual Designer",
      timeline: "3 months",
      team: "PM, 2 engineers",
      tools: "Figma · Illustrator · Maze",
    },
    overview:
      "Cakes & Celebrations turns cake ordering into a joyful, guided experience. The design needed to balance a delightful, celebratory brand with a genuinely usable customisation and gifting flow.",
    problem: {
      stats: [{"value":"58%","label":"felt overwhelmed by options"},{"value":"44%","label":"couldn’t find the gifting flow"},{"value":"33%","label":"abandoned the customiser"}],
      text:
        "Custom cake sites overwhelm people with options and hide the gifting flow. Users couldn't picture their cake or figure out how to send it to someone else.",
      goals: [
        "Make customisation feel guided and fun, not overwhelming",
        "Support gifting with a message and delivery to a third party",
        "Keep a celebratory brand without hurting usability",
      ],
    },
    research: {
      text:
        "I studied how people shop for occasion gifts and ran quick preference tests on browse by occasion vs browse by product entry points.",
      findings: [
        "‘By occasion’ was the most intuitive starting point",
        "Shoppers wanted a clear preview before committing",
        "Gifting needed its own obvious, separate path",
      ],
    },
    process: [
      { step: "Define", text: "Structured browse around occasion, shape, and design." },
      { step: "Ideate", text: "Built a playful system of shapes, colour, and motion cues." },
      { step: "Prototype", text: "Built the customise + gift flow, with simplified steps and a personalised gift message." },
      { step: "Test", text: "Tested the flow with 8 shoppers." },
    ],
    timeline: ["Occasion based browse", "Shape & colour system", "Customise + gift flow", "Shopper testing", "Gift message"],
    solution: {
      text:
        "A cheerful home with occasion led entry points, a guided ‘what would you like to order?’ flow, and a dedicated ‘send your gift to loved ones’ path with a personal message.",
      highlights: [
        { title: "Occasion first", text: "Start from the moment, not a giant product grid." },
        { title: "Guided customisation", text: "Shape, design, and add ons, one friendly step at a time." },
        { title: "Built in gifting", text: "Add a message and deliver straight to a loved one." },
      ],
    },
    gallery: {
      title: "The screens",
      text: "The website, the customer app and the delivery partner app. Tap any screen to view it full size.",
      shots: [
        { src: "projects/cakes-website.jpg", caption: "Website: design your own cake, see how it works, and send a gift to loved ones." },
        { src: "projects/cakes-app-screens.jpg", caption: "Customer app: the cake list, product details with size options, delivery date and time, and the order confirmation with a gift message." },
        { src: "projects/cakes-more-screens.jpg", caption: "More app screens: sign up, delivery mode with a buying for a loved one option, address on a map, payment, ratings and the cake blog." },
        { src: "projects/cakes-delivery-app.jpg", caption: "Delivery partner app: orders ready to deliver, as a list and on a map." },
      ],
    },
    outcomes: {
      metrics: [
        { value: "+24%", label: "Add to cart" },
        { value: "+33%", label: "Gift orders" },
        { value: "-28%", label: "Customiser drop off" },
      ],
      text:
        "A guided, occasion led flow made customisation approachable and turned gifting into a first class path.",
    },
  },
  "project-joulecube": {
    intro: ["Joulecube builds battery energy storage systems for utilities, factories and businesses. It is **a serious, technical product** that most visitors don't have the vocabulary for.","I designed the website so that someone who knows nothing about BESS can still see what Joulecube does, who it is for, and how to get in touch.","The result is a calm, image led site across six pages: about, the energy management system, utility scale storage, projects, careers and service."],
    tags: {"role":["Website Designer","Visual Design"],"status":["Hi Fi Design","2025"],"type":["Solar","Energy Storage","B2B","Web"],"tools":["Figma"]},
    eyebrow: "Website Design · Energy",
    summary:
      "A website for Joulecube, a battery energy storage and solar company, that explains complex products in plain language and makes it easy to start a conversation.",
    meta: {
      role: "Website Designer",
      timeline: "Final design",
      team: "Client team",
      tools: "Figma",
    },
    overview:
      "Joulecube designs and delivers battery energy storage projects, from engineering and procurement to commissioning and long term service. The website had to make a technical business feel clear, credible and human.",
    problem: {
      stats: [{"value":"3","label":"buyer segments to speak to"},{"value":"6","label":"pages designed"},{"value":"1","label":"clear next step on every page"}],
      text:
        "Energy storage is full of jargon, product codes and specifications. Visitors from utilities, factories and homes all arrive with different questions, and most sites answer none of them quickly.",
      goals: [
        "Explain what Joulecube does in the first screen",
        "Speak to utilities, businesses and homes without confusing any of them",
        "Make contacting sales or service one obvious step",
      ],
    },
    research: {
      text:
        "I studied how energy storage and solar companies present themselves, and mapped what each type of buyer needs to see before they trust a supplier enough to get in touch.",
      findings: [
        "Buyers want to see the real product and real sites, not stock graphics",
        "Technical detail works best as short checklists, not paragraphs",
        "Service and support needs its own clear path, separate from sales",
      ],
    },
    process: [
      { step: "Define", text: "Mapped the pages to the questions each buyer asks." },
      { step: "Ideate", text: "Built a calm system: big photography, soft cards, one dark accent." },
      { step: "Design", text: "Designed six pages with a shared hero, footer and call to action." },
      { step: "Refine", text: "Tuned spacing, hierarchy and copy so each page reads in one scroll." },
    ],
    timeline: ["Page structure", "Visual system", "Hero and imagery", "Product pages", "Service form"],
    solution: {
      text:
        "A confident, image led website. Each page opens with a full width hero, explains one idea at a time with checklists and photography, and always ends with a clear action.",
      highlights: [
        { title: "Plain language first", text: "Headlines say what the system does before the specifications appear." },
        { title: "One page per audience", text: "Utility scale, energy management and projects each get their own story." },
        { title: "Service made simple", text: "A dedicated form with urgency and warranty options sends the right request to the right team." },
      ],
    },
    scrollDemo: {
      title: "The website",
      text: "Seven pages, one system. Pick a page, then scroll inside the laptop to read it top to bottom.",
      pages: [
        { label: "Home", src: "projects/joulecube-home-v2.jpg", caption: "Home: a clear promise, what Joulecube offers, real sites, and an easy way to get started." },
        { label: "About", src: "projects/joulecube-about-v2.jpg", caption: "About: who Joulecube is, what storage makes possible, and the three core offerings." },
        { label: "EMS", src: "projects/joulecube-ems-v2.jpg", caption: "Energy management system: what it does, safety, benefits, and the battery ranges." },
        { label: "Utility scale", src: "projects/joulecube-utility-v2.jpg", caption: "Utility scale storage: the case for grid scale systems and the value they bring." },
        { label: "Projects", src: "projects/joulecube-projects-v2.jpg", caption: "Projects: a browsable grid of work with dates, summaries and detail links." },
        { label: "Contact", src: "projects/joulecube-service-v2.jpg", caption: "Contact: an inviting hero and a short form to start a conversation." },
        { label: "Careers", src: "projects/joulecube-careers-v2.jpg", caption: "Careers: why work at Joulecube, the offices, life at the company and open roles." },
      ],
    },
    uiComponents: {
      title: "UI components",
      text: "The building blocks behind every page: navigation, buttons, cards, stats, forms and footer. Tap any piece to view it full size.",
      items: [
        { src: "projects/ui-nav.jpg", label: "Navigation and buttons", cols: 12, rows: 2 },
        { src: "projects/ui-stat-dark.jpg", label: "Stat card, dark", cols: 4, rows: 3 },
        { src: "projects/ui-stat-light.jpg", label: "Stat card, light", cols: 4, rows: 3 },
        { src: "projects/ui-card-blue.jpg", label: "Image card", cols: 4, rows: 3 },
      ],
    },
    outcomes: {
      metrics: [
        { value: "6", label: "Pages designed" },
        { value: "3", label: "Buyer segments served" },
        { value: "1", label: "Consistent design system" },
      ],
      text:
        "A technical energy business now has a website that is easy to read, easy to trust and easy to contact, built on one system that can grow with new products and pages.",
    },
  },
  "project-tabnet-security": {
    intro: ["Most security tools either look like toys or bury you in jargon. Tabnet quantifies cyber risk in **money a board can act on**, and the brand had to feel that precise.","Buyers here don't want adjectives; they want proof: the methodology, the outcomes, the numbers behind the score.","I built a **dark, high precision identity** and a problem to outcome story that speaks to security leaders and executives at once."],
    tags: {"role":["Product Designer"],"status":["Hi Fi Prototype","2024"],"type":["Cybersecurity","B2B","Web"],"tools":["Figma","Framer"]},
    eyebrow: "Product Design · Cybersecurity",
    summary:
      "A marketing and product identity for an enterprise cyber risk suite that turns vague risk scores into numbers a board can act on.",
    meta: {
      role: "Product Designer",
      timeline: "3 months",
      team: "PM, founder, 2 engineers",
      tools: "Figma · Framer",
    },
    overview:
      "Tabnet's Comp Suite quantifies cyber risk in financial terms. The design had to make a technical, credibility sensitive product feel precise and trustworthy to security leaders and executives alike.",
    problem: {
      stats: [{"value":"9/10","label":"wanted proof over adjectives"},{"value":"2×","label":"longer sales conversations"},{"value":"46%","label":"bounced on jargon heavy pages"}],
      text:
        "Security tooling either looks toy like or drowns users in jargon. Tabnet needed a confident, data driven identity that signalled rigour without alienating nontechnical stakeholders.",
      goals: [
        "Communicate precision and credibility instantly",
        "Explain a complex methodology in a scannable way",
        "Speak to both security leaders and the board",
      ],
    },
    research: {
      text:
        "I reviewed how leading security and fintech products present trust and data, and interviewed the founder to distil the methodology into a clear narrative.",
      findings: [
        "Dark, precise visuals read as ‘serious security’ to buyers",
        "Buyers wanted proof (methodology, outcomes) over adjectives",
        "A guided ‘problem → method → outcome’ story converted best",
      ],
    },
    process: [
      { step: "Define", text: "Framed the story around board ready risk numbers." },
      { step: "Ideate", text: "Built a dark, high contrast visual language with a node motif." },
      { step: "Prototype", text: "Designed problem, methodology, outcomes, and FAQ sections." },
      { step: "Deliver", text: "Prototyped interactions in Framer for handoff." },
    ],
    timeline: ["Risk first story", "Dark visual language", "Section design", "Framer interactions"],
    solution: {
      text:
        "A cosmic, high precision landing experience: an animated risk graph hero, a clear enterprise risk breakdown, outcome led proof, and a constellation themed contact flow.",
      highlights: [
        { title: "Precision identity", text: "Dark, node driven visuals that read as serious security." },
        { title: "Methodology, clear", text: "The scoring approach shown as a scannable narrative." },
        { title: "Board ready framing", text: "Outcomes and FAQs aimed at decision makers." },
      ],
    },
    gallery: {
      title: "Inside the product",
      text: "The same dark, precise language carried into the platform itself, security data that reads at a glance. Tap any screen to view it full size.",
      shots: [
        { src: "projects/tabnet-dashboard.jpg", caption: "Security Posture Dashboard: overall risk score, findings, compliance and integration status, with product summaries and misconfiguration analysis in one view." },
        { src: "projects/tabnet-attack-surface.jpg", caption: "Attack Surface: monitored domains, a live subdomain network map, and critical findings ranked by severity." },
        { src: "projects/tabnet-domain-overview.jpg", caption: "Domain Overview: per domain drilldown: risk score trend, vulnerability distribution, tech stack, and recent findings." },
        { src: "projects/tabnet-risk-calculator.jpg", caption: "Risk Calculator: risk score, likelihood and impact with a radar breakdown, plus prioritised preventive measures." },
        { src: "projects/tabnet-insights.jpg", caption: "FAIRCAM Controls Insights, the constellation view: every control mapped in orbit, click any node for detail and affected findings." },
        { src: "projects/tabnet-ai-search.jpg", caption: "Ask anything, an AI entry point with suggested security questions, from cyber risk score to ransomware exposure." },
        { src: "projects/tabnet-visuals.jpg", caption: "Visual language: the shield, radar, and integration motifs that carry the cosmic security identity through the product." },
      ],
    },
    outcomes: {
      metrics: [
        { value: "+2.4×", label: "Demo requests" },
        { value: "+46%", label: "Time on page" },
        { value: "9/10", label: "Brand trust score" },
      ],
      text:
        "The precise, outcome led identity helped Tabnet convert technical credibility into qualified demo requests.",
    },
  },
  "project-academic-web": {
    intro: ["School admins run on spreadsheets. The numbers that matter (attendance, fees) were **buried**, and monthly reports took hours to rebuild by hand.","I shadowed administrators through their day to see which metrics they actually check, and which reports they recreate every cycle.","The result is a **daily first dashboard** with fast record search and clear trends, turning manual reporting into a few clicks."],
    tags: {"role":["Product Designer"],"status":["Hi Fi Prototype","2024"],"type":["EdTech","B2B SaaS","Web"],"tools":["Figma","Maze"]},
    eyebrow: "Product Design · EdTech SaaS",
    summary:
      "A school management platform that helps administrators track students, staff, fees, and attendance from one clear dashboard.",
    meta: {
      role: "Product Designer",
      timeline: "4 months",
      team: "PM, 3 engineers",
      tools: "Figma · Maze",
    },
    overview:
      "Advance Academic Web brings scattered school operations (students, employees, fees, attendance) into a single system. The design needed to make dense administrative data feel calm and glanceable for nontechnical school staff.",
    problem: {
      stats: [{"value":"4 hrs","label":"per monthly report, by hand"},{"value":"70%","label":"of data lived in spreadsheets"},{"value":"2","label":"metrics checked every day"}],
      text:
        "School admins juggled spreadsheets and disconnected tools. Key numbers were buried, and reports took hours to assemble by hand.",
      goals: [
        "Surface the metrics admins check daily up front",
        "Make records easy to search, filter, and act on",
        "Turn manual reporting into a few clicks",
      ],
    },
    research: {
      text:
        "I shadowed school administrators through their daily and monthly routines and audited the reports they rebuilt by hand each cycle.",
      findings: [
        "Attendance and fees were the two most checked metrics",
        "Admins needed fast filtering across large student lists",
        "Trust required consistent, legible number formatting",
      ],
    },
    process: [
      { step: "Define", text: "Ranked dashboard widgets by real daily usage." },
      { step: "Ideate", text: "Designed list + registration flows with strong filtering." },
      { step: "Prototype", text: "Built clear charts for attendance and fee trends." },
      { step: "Deliver", text: "Delivered a component set for consistent data display." },
    ],
    timeline: ["Widget ranking", "List & registration flows", "Attendance charts", "Fee trends", "Component set"],
    solution: {
      text:
        "A dashboard leading with student, employee, fee, and attendance summaries, searchable record tables, and trend charts that make patterns obvious.",
      highlights: [
        { title: "Daily first dashboard", text: "The numbers admins check most, front and centre." },
        { title: "Fast records", text: "Search and filter across long student and staff lists." },
        { title: "Clear trends", text: "Attendance and fee charts that read at a glance." },
      ],
    },
    gallery: {
      title: "The admin workspace",
      text: "The daily surfaces of the school admin product: attendance, fees, and exams, each a few clicks from the dashboard. Tap any screen to view it full size.",
      shots: [
        { src: "projects/academic-overview.jpg", caption: "The system at a glance: daily first dashboard, salary slips, exam timetables, and fee tracking, all behind one simple login." },
        { src: "projects/academic-attendance-dashboard.jpg", caption: "Attendance dashboard, comparison and daily charts up top, with a per department report ready to export." },
        { src: "projects/academic-attendance-register.jpg", caption: "Attendance register, the month at a glance per teacher, with present/absent/holiday states readable in a scan." },
        { src: "projects/academic-student-profile.jpg", caption: "Student profile: personal, contact, and account details collected into one clean, private record." },
        { src: "projects/academic-fees.jpg", caption: "Student fee payments, totals summarised, then every student's paid/remaining status with filters and export." },
        { src: "projects/academic-exams.jpg", caption: "Exam timetable, a confirmed, printable half yearly schedule generated per class." },
      ],
    },
    outcomes: {
      metrics: [
        { value: "-70%", label: "Report time" },
        { value: "+45%", label: "Daily active admins" },
        { value: "4.8/5", label: "Admin satisfaction" },
      ],
      text:
        "Leading with the right metrics and adding fast filtering turned hours of manual reporting into a quick daily habit.",
    },
  },
  "project-leadsdemos": {
    intro: ["Sales teams rebuild the same demo over and over and **lose track of versions**. There was no single place to see, launch, or reuse what they'd already made.","Talking to sales engineers, the biggest unmet need was reuse, most demos were near duplicates of an earlier one.","I designed a **visual My Sites hub** where every demo is a card with quick actions, plus a fast create from template path."],
    tags: {"role":["Product Designer"],"status":["Hi Fi Prototype","2024"],"type":["SaaS","B2B","Web"],"tools":["Figma","Maze"]},
    eyebrow: "Product Design · SaaS",
    summary:
      "A workspace for creating and managing interactive product demo sites, so sales teams can spin up tailored demos in minutes.",
    meta: {
      role: "Product Designer",
      timeline: "3 months",
      team: "PM, 2 engineers",
      tools: "Figma · Maze",
    },
    overview:
      "LeadsDemos lets teams build and organise demo experiences (landing pages, dashboards, full sites) from one place. The design centred on a ‘My Sites’ hub that makes managing many demos feel light and organised.",
    problem: {
      stats: [{"value":"60%","label":"of demos were near duplicates"},{"value":"0","label":"single place to find them"},{"value":"2.8×","label":"wasted rebuild effort"}],
      text:
        "Sales teams recreated demos from scratch each time and lost track of versions. There was no single place to see, launch, or reuse existing demos.",
      goals: [
        "Give teams one clear home for every demo site",
        "Make creating a new demo fast and template driven",
        "Keep status, links, and actions obvious per site",
      ],
    },
    research: {
      text:
        "I interviewed sales engineers about how they prep demos and mapped the lifecycle of a demo from request to reuse.",
      findings: [
        "Reuse was the biggest unmet need, most demos were near duplicates",
        "Users wanted per site quick actions (open, edit, share)",
        "A visual grid beat a text list for recognising the right demo",
      ],
    },
    process: [
      { step: "Define", text: "Modelled the demo lifecycle: create, manage, share, reuse." },
      { step: "Ideate", text: "Built a card grid ‘My Sites’ hub with clear per site actions." },
      { step: "Prototype", text: "Added quick actions and a lightweight sidebar system." },
      { step: "Test", text: "Tested create from template with 6 sales engineers." },
    ],
    timeline: ["Demo lifecycle", "My Sites hub", "Quick actions", "Sidebar system", "Template testing"],
    solution: {
      text:
        "A friendly ‘My Sites’ grid where each demo is a card with its live link and quick actions, a simple sidebar for navigation, and a fast create from template path.",
      highlights: [
        { title: "One hub", text: "Every demo site as a recognisable, actionable card." },
        { title: "Quick actions", text: "Open, edit, and share right from each card." },
        { title: "Template first", text: "Spin up a new demo from a starting point, not a blank page." },
      ],
    },
    sections: [
      {
        id: "overview",
        side: true,
        title: "Overview",
        lead: "**LeadsWithDemos** turns CMS sandbox demos into a lead generation engine: marketers build a demo site with no coding, share it, and capture qualified leads from people who have actually used the product.",
        body: [
          "I designed the platform end to end (the marketing site, the builder, the demo management hub, and the billing flows) plus the visual system underneath it all.",
        ],
        bullets: [
          "No coding needed to publish a demo",
          "CMS sandbox demos for WordPress, WooCommerce, PrestaShop and more",
          "Lead capture built into every demo",
        ],
      },
      {
        id: "challenge",
        side: true,
        title: "Challenge",
        lead: "Delivering a genuinely user friendly platform meant navigating real complexity (sandbox environments, CMS variations, and billing tiers) without any of it leaking into the interface.",
        bullets: [
          "Make a technical product (sandboxes, subdomains, environments) feel simple",
          "Keep one coherent system across marketing site, builder, and dashboard",
          "Design pricing and billing that explain themselves",
        ],
      },
      {
        id: "discover",
        side: true,
        title: "Discover",
        lead: "I got to know the consumers and the market before touching a screen, how marketers actually generate leads, and where sandbox demos fit in that funnel.",
        body: [
          "The insight that reframed the product: a demo isn't a marketing asset, it's a **qualifying step**. Someone who spends ten minutes inside your sandbox is a far better lead than someone who downloaded a PDF, so the design had to treat lead capture and demo building as one flow, not two.",
        ],
      },
      {
        id: "wireframes",
        side: true,
        title: "Wireframes → visual design",
        lead: "Every screen was structured in **greyscale first**: hierarchy, density and flow settled before a single colour decision. Only once the layout held up did the palette, type and icons go on top.",
        body: [
          "Hover the screens below to fade the wireframes into the finished visual design: same layouts, same spacing, just the system applied.",
        ],
        image: "projects/leads-wireframe.jpg",
        hoverImage: "projects/leads-wireframe-color.jpg",
      },
      {
        id: "colors",
        side: true,
        narrow: true,
        title: "Colors",
        lead: "A palette of **Royal Blue, Portage and Selago**. Royal Blue carries trust, Portage adds a hint of refinement, and Selago keeps the background calm, with a Royal Blue to Portage gradient adding depth on hero and CTA moments.",
        image: "projects/leads-colors.jpg",
      },
      {
        id: "type",
        side: true,
        narrow: true,
        title: "Visual and typography hierarchy",
        lead: "**Qanelas** across four weights, mapped deliberately: Bold for prices, SemiBold for plan names, Medium for section labels, Regular for body, so a dense pricing card stays readable in one pass.",
        image: "projects/leads-type.jpg",
      },
      {
        id: "icons",
        side: true,
        narrow: true,
        title: "Minimalistic iconography",
        lead: "UX principles first, clarity prioritised: minimalist icons that are easily identifiable and lead users through navigation with ease across every part of the product.",
        image: "projects/leads-icons.jpg",
      },
      {
        id: "solution-mysites",
        side: true,
        title: "Solution",
        eyebrow: "My Sites: every demo in one place",
        lead: "The hub the whole product hangs off: each demo is a card with its live URL and quick actions, so finding, previewing and reusing an existing demo beats rebuilding one.",
        image: "projects/leads-mysites.jpg",
      },
      {
        id: "solution-builder",
        side: true,
        title: "",
        eyebrow: "The builder: pages without code",
        lead: "Templates for footer, news, predesigned and contact pages, no hosting or code to think about.",
        image: "projects/leads-builder.jpg",
      },
      {
        id: "solution-ui",
        side: true,
        title: "",
        eyebrow: "UI elements: the working parts",
        lead: "Performance at a glance, audience sync to Mailchimp, Active Campaign or Constant Contact, plus payments and scheduling.",
        image: "projects/leads-components.jpg",
      },
      {
        id: "solution-pricing",
        side: true,
        title: "",
        eyebrow: "Pricing: three plans, no fine print",
        lead: "Try It Free, Basic and Pro side by side, so the upgrade decision needs no sales call.",
        image: "projects/leads-pricing.jpg",
      },
      {
        id: "solution-website",
        side: true,
        title: "",
        eyebrow: "The marketing site",
        lead: "**\"Create SandboxDemos to Capture High Quality Leads\"**: why it's unique, how demos qualify buyers, and pricing in one scroll.",
        image: "projects/leads-website.jpg",
        scroller: { label: "leadswithdemos.com" },
      },
      {
        id: "visual-design",
        side: true,
        title: "Visual design",
        lead: "The finished system in use: playful but disciplined, vivid colour on calm backgrounds, and the same components repeating from marketing site to dashboard.",
        image: "projects/leads-collage.jpg",
        note: "One system across three very different surfaces: a marketing site that sells, a builder that creates, and a dashboard that manages.",
      },
      {
        id: "outcome",
        side: true,
        title: "Outcome",
        lead: "A complete platform identity and product design (marketing site, no code builder, demo hub, and billing) built on one palette, one typeface, and one icon set.",
        stats: [
          { value: "3", label: "surfaces: site, builder, dashboard" },
          { value: "1", label: "design system across all of them" },
          { value: "4", label: "weights of Qanelas, mapped by role" },
        ],
      },
    ],
    outcomes: {
      metrics: [
        { value: "-60%", label: "Demo setup time" },
        { value: "+2.8×", label: "Demo reuse" },
        { value: "+22%", label: "Weekly active teams" },
      ],
      text:
        "A single, visual hub with template creation turned demo prep from a rebuild into a quick, repeatable task.",
    },
  },
  "project-audio-transcript-analysis": {
    intro: ["AI can transcribe a support call in seconds, and then hand you **a wall of text you can't trust**. Managers needed the outcome, not the transcript.","I tested how support leads read calls today, and which sentiment visualisations they actually understood at a glance.","The workspace makes a whole call graspable in seconds: transcript, side by side summaries, **emoji anchored sentiment**, and clear AI states."],
    tags: {"role":["Product Designer"],"status":["Hi Fi Prototype","2024"],"type":["AI","Support Ops","Web"],"tools":["Figma","Framer","Maze"]},
    eyebrow: "Product Design · AI · Support Ops",
    summary:
      "An AI workspace that turns support call recordings into transcripts, summaries, sentiment, and upsell suggestions, in one view.",
    meta: {
      role: "Product Designer",
      timeline: "4 months",
      team: "PM, ML engineer, 2 engineers",
      tools: "Figma · Framer · Maze",
    },
    overview:
      "This tool listens to support calls and generates transcripts, customer and agent summaries, sentiment over time, and upsell ideas. The design had to make a dense, AI generated screen feel calm, trustworthy, and skimmable.",
    problem: {
      stats: [{"value":"55%","label":"of review time wasted"},{"value":"1 screen","label":"of untrusted AI text"},{"value":"30%","label":"of upsell signals missed"}],
      text:
        "AI outputs can feel like a wall of text you can't trust. Managers needed to grasp a call's outcome, sentiment, and next action in seconds, without reading the whole transcript.",
      goals: [
        "Make a whole call graspable at a glance",
        "Show sentiment in a way people instantly read",
        "Signal what's AI generated and still in progress",
      ],
    },
    research: {
      text:
        "I studied how support leads review calls today and tested how people interpreted different sentiment visualisations and summary layouts.",
      findings: [
        "Emoji anchored sentiment was read faster than numeric scores",
        "Side-by-side customer/agent summaries built more trust",
        "Users wanted a clear ‘generating…’ state for AI sections",
      ],
    },
    process: [
      { step: "Define", text: "Split the screen into transcript, summaries, sentiment, and actions." },
      { step: "Ideate", text: "Designed an emoji anchored sentiment trend and clear AI states." },
      { step: "Prototype", text: "Tuned density, copy affordances, and the upsell panel." },
      { step: "Test", text: "Tested the review flow with 7 support leads." },
    ],
    timeline: ["Screen split", "Sentiment trend", "AI states", "Density tuning", "Review flow testing"],
    solution: {
      text:
        "A calm three column workspace: a scrubbable recording, transcript alongside customer and agent summaries, an emoji anchored sentiment trend, and an upsell panel with clear AI ‘generating’ states.",
      highlights: [
        { title: "Whole call, one view", text: "Recording, transcript, summaries, and sentiment together." },
        { title: "Readable sentiment", text: "Emoji anchored trend lines you grasp instantly." },
        { title: "Honest AI states", text: "Clear ‘generating…’ and copy affordances build trust." },
      ],
    },
    gallery: {
      title: "The workspace",
      text: "Everything about a call in one screen: a scrubbable recording up top, the transcript beside customer and agent summaries, sentiment as an emoji anchored trend, and the ticket summary with upsell suggestions below.",
      shots: [
        { src: "projects/ata-dashboard.jpg", caption: "The call workspace: recording, transcript, dual summaries, sentiment trends, ticket details, and upsell prompts in a single view." },
      ],
    },
    outcomes: {
      metrics: [
        { value: "-55%", label: "Call review time" },
        { value: "+30%", label: "Upsell actions taken" },
        { value: "+41%", label: "Manager adoption" },
      ],
      text:
        "Making AI output calm and skimmable cut review time sharply and turned insights into more upsell actions.",
    },
  },
};

export interface Skill {
  label: string;
  icon: LucideIcon;
}

export const skills: Skill[] = [
  { label: "Product Design", icon: Palette },
  { label: "UX / UI Design", icon: Sparkles },
  { label: "Design Systems", icon: Layers },
  { label: "End to end Design", icon: Boxes },
  { label: "Product Strategy", icon: LineChart },
];

// Starter list — edit to match the tools you actually use.
export const tools: string[] = [
  "Figma",
  "Adobe XD",
  "Photoshop",
  "Illustrator",
  "Framer",
  "Notion",
  "Miro",
  "Webflow",
];

export interface WritingEntry {
  title: string;
  date: string;
}

export const writing: WritingEntry[] = [
  { title: "You don't need me to be an AI first designer.", date: "June 2026" },
  { title: "Designing for the first time user.", date: "June 2026" },
  { title: "The gap layer we don't talk enough about.", date: "June 2026" },
];

export const links = {
  cal: "https://cal.com/design-uiuxpriti-jim9zm/",
  email: "mailto:uiuxpriti@gmail.com",
  emailAddress: "uiuxpriti@gmail.com",
  /** Paste a Calendly / Cal.com link here. Until it is set, "Book a 15-min call" opens an email draft instead. */
  bookingUrl: "",
  linkedin: "https://www.linkedin.com/in/priti-jani14/",
  behance: "https://www.behance.net/pritijani",
  github: "https://github.com/uiuxpriti-oss",
  cv: "Priti-Jani-CV.pdf?v=20261021",
};

export interface Experience {
  role: string;
  period: string;
  description: string;
  company: string;
  location: string;
  present?: boolean;
  /** Role progression within the same company, newest first. */
  roles?: { title: string; period: string }[];
  /** Detailed responsibilities shown when the role is expanded. */
  bullets?: string[];
  /** Featured project called out above the bullets. */
  highlight?: { label: string; text: string };
  /** Monogram fallback tile; drop the real logo at `src` (under /public) to use it. */
  logo: { text: string; className: string; src?: string };
}

export const experience: Experience[] = [
  {
    role: "Product Designer",
    period: "Jul 2024 – Present",
    present: true,
    description:
      "Promoted from Associate UI/UX Designer to Product Designer in 2026. Designing Lumenore, a BI & AI platform spanning conversational analytics, data management, dashboards, and enterprise workflows.",
    company: "Netlink Software Group",
    location: "Bhopal, India",
    roles: [
      { title: "Product Designer", period: "2026 – Present" },
      { title: "Associate UI/UX Designer", period: "Jul 2024 – 2026" },
    ],
    highlight: {
      label: "Ask Me",
      text: "Designed Lumenore Ask Me, a GenAI conversational analytics assistant (agentic RAG, MCP integrations): natural language querying, streaming answer states, uncertainty and error handling, and confirmation before users act on model output.",
    },
    bullets: [
      "Own end to end design across Ask Me, Data Magnet, dashboards, alerts, scheduler, and data management workflows, from discovery through design QA and release.",
      "Run user testing sessions with enterprise customers, including moderated walkthroughs, task based scenarios, and post release follow ups.",
      "Reduced task completion time by up to 50% by simplifying complex analytics workflows for nontechnical users.",
      "Shipped 3 major features, reducing onboarding drop off by 32% and support queries by 20%, reaching 5,000+ active users.",
      "Built and governed a design system of 120+ components, variants, states, and tokens, increasing reuse by 40%.",
      "Ran usability studies and WCAG 2.1 AA audits across 80+ screens; mobile first validation improved task completion by 25%.",
      "Partner with product, engineering, QA, and business stakeholders to align design with OKRs, KPIs, and technical constraints.",
    ],
    logo: { text: "N", className: "bg-[#1e56a0] text-white", src: "logos/netlink.png" },
  },
  {
    role: "UI/UX Designer",
    period: "Jul 2023 – Jun 2024",
    description:
      "Owned product design across SaaS, B2C, healthcare, and audit products, from discovery through live release.",
    company: "Shanti Infosoft LLP",
    location: "Indore, India",
    bullets: [
      "Shipped 6 end to end products across web, mobile, and tablet, covering research, flows, interaction design, prototyping, and developer handoff.",
      "Validated mobile first healthcare and audit workflows through Maze studies, improving task success by 35%.",
      "Created reusable Figma systems and clearer specs, cutting developer clarification time by 30% and reducing user errors by 20%.",
    ],
    logo: { text: "S", className: "bg-[#e8502e] text-white", src: "logos/shanti.png" },
  },
  {
    role: "UI/UX & Graphic Designer",
    period: "Aug 2022 – Jun 2023",
    description:
      "Designed mobile first B2C applications, ecommerce journeys, landing pages, and responsive websites.",
    company: "Incscale Technologies",
    location: "Indore, India",
    bullets: [
      "Used Hotjar insights to reduce bounce rate by 15%; interactive prototypes cut design review cycles by 25%.",
      "Created wireframes, user flows, and high fidelity prototypes for client validation and development handoff; supported AI assisted front end prototyping.",
    ],
    logo: { text: "iS", className: "bg-white text-[#e8502e] ring-1 ring-border", src: "logos/incscale.png" },
  },
  {
    role: "Graphic Designer (Volunteer)",
    period: "2021 – 2022",
    description:
      "Designed campaign and social media creatives supporting outreach programs for underprivileged communities.",
    company: "Aashman Foundation",
    location: "Remote",
    logo: { text: "A", className: "bg-[#29abe2] text-white", src: "logos/aashman.png" },
  },
];

export interface ToolGroup {
  label: string;
  /** Tool names. Logos come from BRAND_LOGOS in App.tsx; unknown tools get a coloured initials tile. */
  tools: string[];
}

export const toolstack: ToolGroup[] = [
  { label: "Design & Prototyping", tools: ["Figma", "Framer", "LottieLab"] },
  { label: "AI Workflow", tools: ["Claude", "Claude Code", "ChatGPT", "Lovable"] },
  { label: "Collaboration & Handoff", tools: ["Notion", "Jira", "Confluence"] },
  { label: "Research & Testing", tools: ["Maze", "Hotjar", "Miro"] },
  { label: "Frontend & Dev", tools: ["HTML", "CSS", "Bootstrap 5", "Drupal 11", "Git"] },
];

export interface SkillCategory {
  label: string;
  items: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    label: "Design & Product Thinking",
    items: [
      "UX Strategy",
      "Product Thinking",
      "Product Design",
      "UX/UI",
      "Interaction Design",
      "Systems Thinking",
      "User Research",
      "Discovery",
      "Information Architecture",
      "Usability Testing",
      "A/B Testing",
      "Experimentation",
      "Conversion Rate Optimisation",
      "Journey Mapping",
      "Data Informed Decisions",
      "Product Positioning",
      "UX Copywriting",
      "Design QA",
      "Product Psychology",
      "Notion",
    ],
  },
  {
    label: "UI & Visual Design",
    items: [
      "Visual Design",
      "Typography",
      "Layout",
      "Branding",
      "Pitch Deck Design",
      "Responsive Design",
      "Accessibility",
      "WCAG",
    ],
  },
  {
    label: "Interaction & Prototyping",
    items: [
      "Wireframing",
      "Prototyping",
      "User Testing",
      "Motion & Micro interactions",
      "Figma",
      "Figma Make",
      "Framer",
      "Protopie",
      "LottieLab",
    ],
  },
  {
    label: "AI Tools & Workflow",
    items: [
      "Claude",
      "Claude Code",
      "Figma MCP",
      "Prompt Engineering",
      "AI Augmented Design",
    ],
  },
  {
    label: "Engineering & Development",
    items: ["HTML", "CSS", "Bootstrap 5", "Drupal 11", "Git"],
  },
];

export interface Creative {
  name: string;
  category: string;
  gradient: string;
  /** Image under /public. Falls back to the gradient when missing. */
  image?: string;
  /** Centre the image in the card (logo marks) instead of aligning its top edge. */
  center?: boolean;
}

export interface MotionItem {
  title: string;
  category: string;
  /** Video file under /public (mp4/webm), played inline. */
  src?: string;
  /** External link (YouTube, Vimeo, Drive…) when there is no local file. */
  href?: string;
  /** Poster / thumbnail image under /public. */
  poster?: string;
  /** YouTube video id (the part after youtu.be/). Plays inline, loaded on click. */
  youtube?: string;
  /** Optional one-line description shown under the title. */
  description?: string;
  /** Portrait video (YouTube Short / phone recording) — shown in a 9:16 player. */
  vertical?: boolean;
  /** Looping animated image (GIF / animated WebP) under /public — a micro-interaction, no video needed. */
  image?: string;
  /** Silent looping video under /public — a micro-interaction that autoplays in its tile. */
  loop?: string;
  /** Lottie JSON under /public — a vector micro-interaction played inline, looping. */
  lottie?: string;
  /** Square (1:1) video — shown in a square player. */
  square?: boolean;
}

/** Animation & video work — add entries here and they appear in the Animation / Video tab. */
export const motionWork: MotionItem[] = [
  {
    title: "Ask Me: Mobile App",
    category: "Product animation · GenAI",
    description:
      "A walkthrough of the Ask Me mobile app, Lumenore's GenAI conversational analytics assistant, ask in plain language and get a clear answer from your data.",
    src: "motion/ask-me-promo.mp4",
    poster: "motion/ask-me-promo.webp",
  },
  {
    title: "Grid Wave",
    category: "Micro interaction",
    description: "Cells fill in a diagonal wave from the first selection, a loading and selection pattern for data grids.",
    image: "motion/grid-wave.gif",
  },
  {
    title: "AI Sparkle",
    category: "Micro interaction",
    description: "The sparkle mark used for AI moments, a small, friendly cue that something smart is happening.",
    image: "motion/ai-sparkle.webp",
  },
  {
    title: "Connecting Data Sources",
    category: "Product animation · Data",
    src: "motion/data-connect.mp4",
    poster: "motion/data-connect-poster.webp",
    square: true,
  },
  { title: "Loader: Bars", category: "Micro interaction", lottie: "motion/loader-bars.json" },
  { title: "Loader: Dots", category: "Micro interaction", lottie: "motion/loader-dots.json" },
  { title: "Loader: Lines", category: "Micro interaction", lottie: "motion/loader-lines.json" },
];

export const creatives: Creative[] = [
  {
    name: "Néant: Monogram",
    category: "Logo Design",
    image: "creatives/neant-monogram.webp",
    center: true,
    gradient: "from-purple-500/30 to-indigo-800/30",
  },
  {
    name: "MySaloonTime",
    category: "App Marketing",
    image: "creatives/mysaloontime.webp",
    gradient: "from-orange-400/30 to-amber-500/30",
  },
  {
    name: "Neant Agency",
    category: "Social Carousel",
    image: "creatives/neant-agency.webp",
    gradient: "from-violet-500/30 to-purple-700/30",
  },
  {
    name: "Correl App",
    category: "App Icon",
    image: "creatives/correl-app.webp",
    gradient: "from-blue-500/30 to-indigo-700/30",
  },
  {
    name: "Career Crush: Concept",
    category: "Brand Ideation",
    image: "creatives/career-crush-concept.webp",
    gradient: "from-amber-300/30 to-orange-400/30",
  },
  {
    name: "App Marketing Banners",
    category: "Banner Design",
    image: "creatives/app-marketing-banners.webp",
    gradient: "from-orange-400/30 to-rose-500/30",
  },
  {
    name: "Grocery App Banners",
    category: "Marketing Design",
    image: "creatives/grocery-app-banners.webp",
    gradient: "from-emerald-400/30 to-lime-500/30",
  },
  {
    name: "Data Correl",
    category: "Brand Identity",
    image: "creatives/data-correl-logo.webp",
    gradient: "from-blue-400/30 to-indigo-600/30",
  },
  {
    name: "6G Connectivity",
    category: "Social Carousel",
    image: "creatives/6g-connectivity.webp",
    gradient: "from-violet-500/30 to-indigo-700/30",
  },
  {
    name: "App Dev Trends 2024",
    category: "Social Carousel",
    image: "creatives/app-dev-trends-2024.webp",
    gradient: "from-indigo-400/30 to-purple-500/30",
  },
  {
    name: "Software Development",
    category: "Social Carousel",
    image: "creatives/software-dev-carousel.webp",
    gradient: "from-rose-400/30 to-violet-500/30",
  },
  {
    name: "Shanti Academy",
    category: "Marketing Campaign",
    image: "creatives/shanti-academy-campaign.webp",
    gradient: "from-sky-400/30 to-red-400/30",
  },
  {
    name: "Open to Work",
    category: "Social Carousel",
    image: "creatives/open-to-work-carousel.webp",
    gradient: "from-lime-400/30 to-violet-600/30",
  },
  {
    name: "Portfolio Promo",
    category: "Personal Branding",
    image: "creatives/open-to-work-poster.webp",
    gradient: "from-blue-500/30 to-indigo-600/30",
  },
];

export const aboutIntro =
  "Hi, I'm Priti, a Product Designer at Lumenore, recovering chemical engineer, and lifelong tinkerer.";

export const learning: string[] = [
  "Shipping AI products at Lumenore.",
  "Prototyping with AI more than I expected.",
  "Reading more books.",
  "Learning development to build what I design.",
  "Psychology, why people think, feel and behave the way they do.",
  "Service design, mapping the whole experience beyond the screen.",
  "Trying to keep the promises I make to myself.",
];

export interface Principle {
  tag: string;
  tagClass: string;
  text: string;
}

export const principles: Principle[] = [
  {
    tag: "Taste meets craft",
    tagClass: "border-sky-200 bg-sky-100 text-sky-900",
    text: "I obsess over what good looks like, then sweat the pixels, motion, and copy until it actually feels that way. One without the other doesn't ship.",
  },
  {
    tag: "I don't design in a cave",
    tagClass: "border-violet-200 bg-violet-100 text-violet-900",
    text: "The best work happens shoulder to shoulder with PMs, engineers, and research, early and often. Handoff is not a relay race.",
  },
  {
    tag: "I speak human, not just designer",
    tagClass: "border-emerald-200 bg-emerald-100 text-emerald-900",
    text: "Stakeholders have feelings, opinions, and deadlines. I navigate the messy middle so the work makes it through alive.",
  },
  {
    tag: "I work with AI, not around it",
    tagClass: "border-amber-200 bg-amber-100 text-amber-900",
    text: "I use AI to prototype faster, explore wider, and skip the busywork, but the judgment, taste, and craft stay human. That's where the bar gets raised.",
  },
  {
    tag: "Systems, not one offs",
    tagClass: "border-rose-200 bg-rose-100 text-rose-900",
    text: "I build for the ten screens that come after this one, reusable patterns and components, not a single well polished exception.",
  },
  {
    tag: "Outcomes over output",
    tagClass: "border-teal-200 bg-teal-100 text-teal-900",
    text: "Shipping a screen isn't the finish line. I track the business and user metric it was meant to move, and stay on it until it does.",
  },
];

// Looping footer marquee phrases.
export const quotes: string[] = [
  "Grace under pressure",
  "Demonstrate, don't describe",
  "Design with conviction",
  "Systems over screens",
  "Details people feel",
];

// ---------------------------------------------------------------------------
// Awards & accolades — edit names/issuers and drop certificate images into
// /public/awards/. Card falls back to a gradient when no image is present.
// ---------------------------------------------------------------------------

export interface Award {
  title: string;
  issuer: string;
  year: string;
  description: string;
  /** Certificate image under /public. Falls back to the gradient when missing. */
  certificate?: string;
  gradient: string;
}

export const awards: Award[] = [
  {
    title: "Best Performer of the Quarter",
    issuer: "Lumenore",
    year: "2026",
    description:
      "Certificate of Achievement for Best Performer of the Quarter (Q1, Jan–Mar 2026) at Netlink | Lumenore, recognised for hard work and great efforts.",
    certificate: "awards/lumenore-best-performer.webp",
    gradient: "from-emerald-200 via-teal-100 to-green-100",
  },
  {
    title: "Emotional Well Being with EaR",
    issuer: "EHAC & SSISM",
    year: "2021",
    description:
      "Certificate of Participation in an online training program on 'Emotional Well Being with EaR', 10 sessions, conducted by a BPS licensed clinical psychologist.",
    certificate: "awards/emotional-wellbeing-ear.jpg",
    gradient: "from-sky-200 via-cyan-100 to-teal-100",
  },
  {
    title: "Digital Skills: User Experience",
    issuer: "Accenture (FutureLearn)",
    year: "2022",
    description:
      "Certificate of Achievement for completing 'Digital Skills: User Experience', an introduction to UX and why it matters in an ever evolving digital world.",
    certificate: "awards/accenture-ux.webp",
    gradient: "from-fuchsia-200 via-pink-100 to-rose-100",
  },
  {
    title: "User Experience Design Essentials – Adobe XD UI UX Design",
    issuer: "Udemy",
    year: "2022",
    description:
      "Certificate of Completion for 'User Experience Design Essentials – Adobe XD UI UX Design' (9.5 hours) by Daniel Walter Scott.",
    certificate: "awards/udemy-ux-adobe-xd.webp",
    gradient: "from-violet-200 via-indigo-100 to-blue-100",
  },
];
