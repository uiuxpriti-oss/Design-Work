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

export type Kind = "art" | "motion";

export interface Piece {
  kind: Kind;
  name: string;
  /** What it is, in two or three words. */
  line: string;
  /** One or two sentences, shown when the piece is open. */
  about: string;
  /** Short facts under the text, as [label, value]. */
  facts?: [string, string][];
  /** Picture on the page. For a video, its poster. */
  image: string;
  /** Width divided by height. */
  ratio: number;
  /** Drawn on plain white: the tile takes the place of the white. */
  onWhite?: boolean;
  /** Silent looping video. */
  video?: string;
  /** Vector animation for the large view. */
  lottie?: string;
  /** Still picture for people who turn animations off. */
  still?: string;
}

/** Playground page. A new piece also needs a place in LAYOUTS below. */
export const PIECES: Piece[] = [
  {
    kind: "art",
    name: "Data Correl",
    line: "Brand identity",
    about: "The D and C join into one mark. Shown on light, on dark, as an icon and on a sign.",
    facts: [["Includes", "Logo, colours, signage"]],
    image: "creatives/data-correl-logo.webp",
    ratio: 1.3333,
  },
  {
    kind: "motion",
    name: "Ask Me: mobile app",
    line: "Product animation",
    about: "A short film for the Ask Me app. Ask your data a question, get an answer.",
    facts: [["Made for", "Lumenore"]],
    image: "motion/ask-me-promo.webp",
    video: "motion/ask-me-promo.mp4",
    ratio: 1.7778,
  },
  {
    kind: "art",
    name: "Néant",
    line: "Logo design",
    about: "A rounded N drawn as one ribbon, in white and purple on deep navy.",
    image: "creatives/neant-monogram.webp",
    ratio: 1,
  },
  {
    kind: "art",
    name: "App Dev Trends",
    line: "Social carousel",
    about: "One trend on each slide: foldables, chatbots, XR, 5G and security.",
    facts: [["Topic", "Mobile app development, 2024"]],
    image: "creatives/app-dev-trends-2024.webp",
    ratio: 1.443,
  },
  {
    kind: "motion",
    name: "Loader: bars",
    onWhite: true,
    line: "Loading animation",
    about: "Four bars that rise and fall while something loads.",
    image: "motion/loader-bars.gif",
    still: "motion/loader-bars.webp",
    lottie: "motion/loader-bars.json",
    ratio: 1,
  },
  {
    kind: "art",
    name: "Correl App",
    line: "App icon",
    about: "Connected dots make one simple mark that stays clear at home screen size.",
    facts: [["Includes", "Wordmark, home screen"]],
    image: "creatives/correl-app.webp",
    ratio: 1.2853,
  },
  {
    kind: "art",
    name: "Grocery Banners",
    line: "Marketing design",
    about: "Offer banners for a grocery app. One product, one short line, one button.",
    image: "creatives/grocery-app-banners.webp",
    ratio: 1.3333,
  },
  {
    kind: "motion",
    name: "Connecting data",
    onWhite: true,
    line: "Product animation",
    about: "Files and databases flow into one place and become a chart.",
    facts: [["Shows", "Many sources, one answer"]],
    image: "motion/data-connect-poster.webp",
    video: "motion/data-connect.mp4",
    ratio: 1,
  },
  {
    kind: "art",
    name: "6G Connectivity",
    line: "Social carousel",
    about: "Dark slides that explain the key benefits of 6G, one at a time.",
    facts: [["Topic", "The future of connectivity"]],
    image: "creatives/6g-connectivity.webp",
    ratio: 1.3333,
  },
  {
    kind: "art",
    name: "Career Crush",
    line: "Brand ideation",
    about: "The idea behind the logo, sketched: progress, direction and continuity become one mark.",
    facts: [["Includes", "Concept sketch"]],
    image: "creatives/career-crush-concept.webp",
    ratio: 1.2005,
  },
  {
    kind: "motion",
    name: "AI sparkle",
    onWhite: true,
    line: "Micro interaction",
    about: "A small sign that AI is at work.",
    facts: [["Style", "Blue gradient"]],
    image: "motion/ai-sparkle.webp",
    ratio: 1,
  },
  {
    kind: "art",
    name: "MySaloonTime",
    line: "App marketing",
    about: "Three panels for salon and spa owners: what the app does and how it helps.",
    image: "creatives/mysaloontime.webp",
    ratio: 1.4144,
  },
  {
    kind: "art",
    name: "App Banners",
    line: "Banner design",
    about: "Eight app banners shown on a dark and a light background.",
    facts: [["Includes", "Fruit, meat, bakery, health, drinks"]],
    image: "creatives/app-marketing-banners.webp",
    ratio: 0.505,
  },
  {
    kind: "art",
    name: "Neant Agency",
    line: "Social carousel",
    about: "Slides that introduce the agency and its services in the Neant purple.",
    image: "creatives/neant-agency.webp",
    ratio: 1.6639,
  },
  {
    kind: "motion",
    name: "Loader: dots",
    onWhite: true,
    line: "Loading animation",
    about: "A grid of nine dots that light up in turn.",
    image: "motion/loader-dots.gif",
    still: "motion/loader-dots.webp",
    lottie: "motion/loader-dots.json",
    ratio: 1,
  },
  {
    kind: "art",
    name: "Shanti Academy",
    line: "Marketing campaign",
    about: "Course and free session posts for coding and digital marketing, in one shared look.",
    image: "creatives/shanti-academy-campaign.webp",
    ratio: 1.2346,
  },
  {
    kind: "art",
    name: "Portfolio Promo",
    line: "Personal branding",
    about: "A poster to say hello and show my portfolio.",
    facts: [["Made for", "Myself"]],
    image: "creatives/open-to-work-poster.webp",
    ratio: 1,
  },
  {
    kind: "motion",
    name: "Grid wave",
    onWhite: true,
    line: "Micro interaction",
    about: "Tiles that change shade in a wave.",
    image: "motion/grid-wave.gif",
    still: "motion/grid-wave.webp",
    ratio: 1,
  },
  {
    kind: "art",
    name: "Software Development",
    line: "Social carousel",
    about: "Line drawings and purple shapes for posts about learning software development.",
    facts: [["Topic", "Learning to code"]],
    image: "creatives/software-dev-carousel.webp",
    ratio: 1.2771,
  },
  {
    kind: "art",
    name: "Open to Work",
    line: "Social carousel",
    about: "A post for hiring managers, with my photo and what I do.",
    facts: [["Made for", "Myself"]],
    image: "creatives/open-to-work-carousel.webp",
    ratio: 1,
  },
  {
    kind: "motion",
    name: "Loader: lines",
    onWhite: true,
    line: "Loading animation",
    about: "Thin lines that move while something loads.",
    image: "motion/loader-lines.gif",
    still: "motion/loader-lines.webp",
    lottie: "motion/loader-lines.json",
    ratio: 1,
  },
];

/** Row on the Playground page: two tiles, one wide tile, one tile with its text, or small squares. */
export type Row = ["pair" | "wide" | "story" | "squares", ...string[]];

/** Reading order for each filter. Every piece appears once. */
export const LAYOUTS: Record<Kind | "", Row[]> = {
  "": [
    ["pair", "Connecting data", "Néant"],
    ["wide", "MySaloonTime"],
    ["story", "Ask Me: mobile app"],
    ["story", "Data Correl"],
    ["pair", "Correl App", "Career Crush"],
    ["wide", "App Dev Trends"],
    ["story", "Grocery Banners"],
    ["pair", "Shanti Academy", "Software Development"],
    ["story", "6G Connectivity"],
    ["wide", "Neant Agency"],
    ["pair", "App Banners", "Open to Work"],
    ["squares", "Loader: bars", "AI sparkle", "Loader: dots", "Grid wave", "Loader: lines", "Portfolio Promo"],
  ],
  art: [
    ["pair", "Néant", "Portfolio Promo"],
    ["wide", "MySaloonTime"],
    ["story", "Data Correl"],
    ["pair", "Correl App", "Career Crush"],
    ["wide", "App Dev Trends"],
    ["story", "Grocery Banners"],
    ["pair", "Shanti Academy", "Software Development"],
    ["story", "6G Connectivity"],
    ["wide", "Neant Agency"],
    ["pair", "App Banners", "Open to Work"],
  ],
  motion: [
    ["pair", "Connecting data", "AI sparkle"],
    ["story", "Ask Me: mobile app"],
    ["squares", "Loader: bars", "Loader: dots", "Loader: lines"],
    ["wide", "Grid wave"],
  ],
};
