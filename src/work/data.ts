export interface CaseCard {
  id: string;
  name: string;
  line: string;
  tags: string[];
  cover: string;
  width: number;
  height: number;
  /** Soft background behind the inside screens, as "r, g, b". */
  tone: string;
  /** Screens from inside the project, shown on hover. Leave out for case studies with a password. */
  screens?: string[];
}

/** Case studies page, in reading order: left to right, then down. */
export const CASES: CaseCard[] = [
  {
    id: "project-joulecube",
    name: "Joulecube",
    line: "A clear website for a battery storage company.",
    tags: ["Energy", "Website", "Visual design"],
    cover: "pieces/cover-joulecube.webp",
    width: 1600,
    height: 1300,
    tone: "206, 219, 233",
    screens: ["pieces/screen-joulecube-1.webp", "pieces/screen-joulecube-2.webp"],
  },
  {
    id: "project-avoda",
    name: "Avoda",
    line: "A hiring app that helps healthcare workers get hired fast.",
    tags: ["Healthcare", "Mobile app", "UX research"],
    cover: "projects/avoda-cover.jpg",
    width: 1600,
    height: 1200,
    tone: "215, 224, 217",
    screens: ["pieces/screen-avoda-1.webp", "pieces/screen-avoda-2.webp"],
  },
  {
    id: "project-brevio",
    name: "Brevio",
    line: "A launch page for a short film platform, shipped in 24 hours.",
    tags: ["Launch page", "Visual design", "Shipped"],
    cover: "projects/brevio.jpg",
    width: 1920,
    height: 1200,
    tone: "205, 197, 241",
    screens: ["pieces/screen-brevio-1.webp", "pieces/screen-brevio-2.webp"],
  },
  {
    id: "project-ask-me",
    name: "Ask Me",
    line: "Lumenore’s AI analytics, rebuilt into a guided flow.",
    tags: ["AI analytics", "B2B SaaS", "UX research"],
    cover: "projects/askme.jpg",
    width: 1600,
    height: 1000,
    tone: "202, 212, 236",
  },
  {
    id: "project-punjab-land-records",
    name: "Punjab Land Records",
    line: "Land records that citizens can use on their own.",
    tags: ["GovTech", "Lead designer", "UX research"],
    cover: "projects/punjab-land-records.jpg",
    width: 1400,
    height: 912,
    tone: "213, 230, 209",
    screens: ["pieces/screen-punjab-1.webp", "pieces/screen-punjab-2.webp"],
  },
  {
    id: "project-studycrux",
    name: "StudyCrux",
    line: "Six admin tools for an edtech platform, in one console.",
    tags: ["EdTech", "Admin platform", "B2B SaaS"],
    cover: "projects/studycrux-cover.jpg",
    width: 1440,
    height: 900,
    tone: "206, 218, 232",
  },
  {
    id: "project-academic-web",
    name: "Academic Web",
    line: "A dashboard that cuts manual reporting for school admins.",
    tags: ["EdTech", "B2B SaaS", "Web"],
    cover: "projects/academic-web.jpg",
    width: 1400,
    height: 841,
    tone: "232, 221, 206",
    screens: ["pieces/screen-academic-1.webp", "pieces/screen-academic-2.webp"],
  },
  {
    id: "project-baladi-express",
    name: "Baladi Express",
    line: "One delivery app for food, grocery and more.",
    tags: ["Quick commerce", "Web and mobile"],
    cover: "projects/baladi.jpg",
    width: 1400,
    height: 766,
    tone: "240, 220, 199",
  },
  {
    id: "project-tabnet-security",
    name: "Tabnet Security",
    line: "A trustworthy identity for a modern security product.",
    tags: ["Cybersecurity", "B2B", "Web"],
    cover: "projects/tabnet-security.jpg",
    width: 1400,
    height: 920,
    tone: "222, 197, 241",
  },
  {
    id: "project-leadsdemos",
    name: "LeadsDemos",
    line: "Scattered CRM workflows, brought into one clear surface.",
    tags: ["SaaS", "B2B", "Web"],
    cover: "projects/leadsdemos.jpg",
    width: 1400,
    height: 766,
    tone: "203, 209, 236",
  },
  {
    id: "project-cakes-celebrations",
    name: "Cakes & Celebrations",
    line: "A playful shop for custom cakes and gifts.",
    tags: ["Ecommerce", "Web and mobile", "Visual design"],
    cover: "projects/cakes.jpg",
    width: 1400,
    height: 766,
    tone: "241, 201, 197",
  },
  {
    id: "project-capitalfi",
    name: "CapitalFi",
    line: "A trust first website for a gold backed stablecoin.",
    tags: ["Fintech", "Web3", "Shipped"],
    cover: "projects/capitalfi.jpg",
    width: 1920,
    height: 1200,
    tone: "220, 225, 214",
  },
  {
    id: "project-audio-transcript-analysis",
    name: "Audio Transcripts",
    line: "Raw call transcripts turned into insight at a glance.",
    tags: ["AI", "Support ops", "Web"],
    cover: "projects/audio-transcript-analysis.jpg",
    width: 2800,
    height: 1532,
    tone: "210, 229, 213",
  },
];

export type Kind = "web" | "art" | "motion";

export interface Piece {
  kind: Kind;
  name: string;
  line: string;
  /** Picture on the globe. For a video, its poster. */
  image: string;
  /** Width divided by height. */
  ratio: number;
  /** Sharper picture for the large view. */
  full?: string;
  /** Silent looping video. */
  video?: string;
  /** Vector animation for the large view. */
  lottie?: string;
  /** Sits on pale blue instead of plain white. */
  soft?: boolean;
}

const web = (name: string, line: string, file: string, full: string, ratio: number): Piece => ({
  kind: "web",
  name,
  line,
  image: `pieces/page-${file}.webp`,
  full: `projects/${full}.jpg`,
  ratio,
});
const art = (name: string, line: string, file: string, ratio: number): Piece => ({
  kind: "art",
  name,
  line,
  image: `creatives/${file}.webp`,
  ratio,
});
const loader = (name: string, file: string): Piece => ({
  kind: "motion",
  name,
  line: "Micro interaction",
  image: `motion/${file}.gif`,
  lottie: `motion/${file}.json`,
  ratio: 1,
  soft: true,
});

/** Work page. Add a piece here and it joins the globe under its filter. */
export const PIECES: Piece[] = [
  web("Joulecube home", "Full website page", "joulecube-home", "joulecube-home-v2", 0.2263),
  web("Brevio launch page", "Website page", "brevio-hero", "brevio-hero", 1.7483),
  web("Joulecube about", "Full website page", "joulecube-about", "joulecube-about-v2", 0.3984),
  web(
    "Joulecube projects",
    "Full website page",
    "joulecube-projects",
    "joulecube-projects-v2",
    0.4114,
  ),
  web("Brevio features", "Website page", "brevio-features", "brevio-features", 0.9643),
  web(
    "Joulecube careers",
    "Full website page",
    "joulecube-careers",
    "joulecube-careers-v2",
    0.3038,
  ),
  web("Brevio first ideas", "Website exploration", "brevio-ideations", "brevio-ideations", 0.7364),
  web("Joulecube energy system", "Full website page", "joulecube-ems", "joulecube-ems-v2", 0.3573),
  art("Data Correl", "Brand identity", "data-correl-logo", 1.3333),
  art("Correl App", "App icon", "correl-app", 1.2853),
  art("Néant", "Logo design", "neant-monogram", 1),
  art("Neant Agency", "Social carousel", "neant-agency", 1.6639),
  art("App Banners", "Banner design", "app-marketing-banners", 0.505),
  art("Grocery Banners", "Marketing design", "grocery-app-banners", 1.3333),
  art("Career Crush", "Brand ideation", "career-crush-concept", 1.2005),
  art("6G Connectivity", "Social carousel", "6g-connectivity", 1.3333),
  art("App Dev Trends", "Social carousel", "app-dev-trends-2024", 1.443),
  art("Shanti Academy", "Marketing campaign", "shanti-academy-campaign", 1.2346),
  art("Software Development", "Social carousel", "software-dev-carousel", 1.2771),
  art("MySaloonTime", "App marketing", "mysaloontime", 1.4144),
  art("Open to Work", "Social carousel", "open-to-work-carousel", 1),
  art("Portfolio Promo", "Personal branding", "open-to-work-poster", 1),
  {
    kind: "motion",
    name: "Ask Me: Mobile App",
    line: "Product animation",
    image: "motion/ask-me-promo.webp",
    video: "motion/ask-me-promo.mp4",
    ratio: 1.7778,
  },
  {
    kind: "motion",
    name: "Connecting Data",
    line: "Product animation",
    image: "motion/data-connect-poster.webp",
    video: "motion/data-connect.mp4",
    ratio: 1,
    soft: true,
  },
  {
    kind: "motion",
    name: "AI Sparkle",
    line: "Micro interaction",
    image: "motion/ai-sparkle.webp",
    ratio: 1,
    soft: true,
  },
  {
    kind: "motion",
    name: "Grid Wave",
    line: "Micro interaction",
    image: "motion/grid-wave.gif",
    ratio: 1,
    soft: true,
  },
  loader("Loader: Bars", "loader-bars"),
  loader("Loader: Dots", "loader-dots"),
  loader("Loader: Lines", "loader-lines"),
];
