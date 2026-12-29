import { links } from "../data/content";

interface Answer {
  /** Shown as a button when set. */
  question?: string;
  /** Words that lead to this answer. A longer match wins. */
  words: string[];
  text: string;
  /** Names one project, so it beats general words such as "case study". */
  project?: true;
}

const mail = links.emailAddress;

/** Ready answers, all taken from the site and the resume. The first four open the chat. */
const ANSWERS: Answer[] = [
  {
    question: "What do you do at Lumenore?",
    words: ["lumenore", "netlink", "current job", "current role", "currently", "right now", "abhi"],
    text: "I’m a Senior Product Designer at Lumenore, an AI and data platform. I design Ask Me, where people ask their data questions in plain language, along with dashboards, alerts and data management. I take the work from research all the way to release.",
  },
  {
    question: "Which projects should I see first?",
    words: [
      "project",
      "projects",
      "work",
      "portfolio",
      "case study",
      "case studies",
      "best",
      "proud",
      "favourite",
      "favorite",
      "kaam",
    ],
    text: "Start with Ask Me, an AI analytics tool I rebuilt into a guided flow. Then see Joulecube, a website that makes battery storage easy to understand, and Brevio, a launch page I designed and shipped in 24 hours. They’re all under Case studies in the menu.",
  },
  {
    question: "How do you use AI in your work?",
    words: ["ai", "claude", "chatgpt", "artificial intelligence", "prompt", "llm", "figma mcp"],
    text: "I use AI to explore more ideas, prototype faster and build the front end. The judgment stays mine: I check everything it makes before it shapes a decision. I also design AI products, so I think a lot about how they should behave when they’re unsure.",
  },
  {
    question: "Are you open to work?",
    words: [
      "open to work",
      "hire",
      "hiring",
      "available",
      "availability",
      "freelance",
      "full time",
      "job",
      "role",
      "remote",
      "relocate",
      "opportunity",
      "naukri",
    ],
    text: `Yes. I’m open to product design and design engineering roles, freelance or full time, and remote works well for me. Tell me what you’re building at ${mail}.`,
  },
  {
    question: "What is your design process?",
    words: [
      "process",
      "approach",
      "method",
      "how do you work",
      "how do you design",
      "research",
      "testing",
      "user testing",
    ],
    text: "I keep asking until I know what people really need, then sort it out and find the real problem. I design the flow, prototype it with AI and build it. If people prove me wrong in testing, I go back and fix it.",
  },
  {
    question: "Can you code what you design?",
    words: [
      "code",
      "coding",
      "developer",
      "development",
      "front end",
      "frontend",
      "html",
      "css",
      "engineer",
      "build",
      "programming",
    ],
    text: "Yes, I build the front end too. I work with HTML, CSS, Bootstrap, Drupal and Git, and I use Claude Code to go from Figma to a working product. I check all of it myself.",
  },
  {
    question: "How much experience do you have?",
    words: [
      "experience",
      "years",
      "career",
      "background",
      "company",
      "companies",
      "worked before",
      "shanti",
      "incscale",
      "kitna experience",
    ],
    text: "I have 4+ years in product design. I’ve been at Lumenore since July 2024. Before that I designed SaaS, healthcare and audit products at Shanti Infosoft, and mobile apps and shops at Incscale Technologies.",
  },
  {
    question: "Which tools do you use?",
    words: ["tool", "tools", "software", "figma", "framer", "skill", "skills", "maze", "hotjar"],
    text: "Mostly Figma and Framer for design, LottieLab for motion, and Claude and Claude Code for exploring and building. For research I use Maze, Hotjar and Miro.",
  },
  {
    project: true,
    words: ["ask me", "analytics", "conversational"],
    text: "Ask Me is Lumenore’s AI analytics tool. People type a question in plain language and get an answer from their own data. I rebuilt it into a guided, data first flow. The full case study has a password, so write to me and I’ll share it.",
  },
  {
    project: true,
    words: ["studycrux", "admin"],
    text: "StudyCrux is an edtech platform. I brought six separate admin tools into one console, so the team can see in one place what needs a decision.",
  },
  {
    project: true,
    words: ["joulecube", "battery"],
    text: "Joulecube is a battery energy storage company. I designed a website that makes a complex product easy to understand and trust.",
  },
  {
    project: true,
    words: ["tabnet", "security", "cyber"],
    text: "Tabnet is a cyber risk platform. I led the redesign across UI and UX, and moved the product from a light theme to a dark one so the risk dashboards read more clearly.",
  },
  {
    project: true,
    words: ["brevio", "24 hours", "landing page", "short film"],
    text: "Brevio is a short film platform. I designed and shipped its launch page in 24 hours.",
  },
  {
    words: ["design system", "design systems", "components", "tokens"],
    text: "At Lumenore I built and look after a design system of more than 120 components, variants, states and tokens. I like patterns that still work for the next ten screens, not only for this one.",
  },
  {
    words: ["accessibility", "wcag", "a11y"],
    text: "I’ve run usability studies and WCAG 2.1 AA audits across more than 80 screens at Lumenore. I treat access as part of the design, not a check at the end.",
  },
  {
    words: [
      "education",
      "study",
      "studied",
      "degree",
      "college",
      "university",
      "certificate",
      "certificates",
      "award",
      "awards",
    ],
    text: "I have a Diploma in Design from ITEG and a Bachelor of Computer Applications from Vikram University. I also hold Google’s UX Design certificate, and I was Best Performer of the Quarter at Lumenore in early 2026.",
  },
  {
    words: [
      "contact",
      "email",
      "mail",
      "reach",
      "linkedin",
      "call",
      "meeting",
      "talk",
      "phone",
      "number",
    ],
    text: `The best way is email: ${mail}. You can also book a 15 minute call or find me on LinkedIn from the home page.`,
  },
  {
    words: ["resume", "cv"],
    text: "My resume opens from the Resume button at the top of the page, and you can download the PDF there too.",
  },
  {
    words: [
      "where",
      "location",
      "based",
      "city",
      "country",
      "live",
      "timezone",
      "language",
      "languages",
      "kahan",
    ],
    text: "I’m based in Bhopal, India, and open to working remotely with teams anywhere. I speak English and Hindi.",
  },
  {
    words: [
      "who are you",
      "about you",
      "about yourself",
      "introduce",
      "your name",
      "who is priti",
      "kaun",
    ],
    text: "I’m Priti Jani, a design engineer. I design AI products, then build the front end too. I work at Lumenore and have 4+ years of experience in SaaS, AI and data products.",
  },
  {
    words: ["salary", "rate", "charge", "price", "cost", "notice period", "ctc", "budget"],
    text: `I’d rather talk about that in person. Write to me at ${mail} and I’ll reply myself.`,
  },
  {
    words: ["hi", "hello", "hey", "namaste", "hola"],
    text: "Hi, good to meet you! Ask me about my projects, how I work or whether I’m free for new work.",
  },
  {
    words: ["thanks", "thank you", "shukriya", "dhanyavad"],
    text: `You’re welcome. If you want to talk more, I’m at ${mail}.`,
  },
];

export const QUESTIONS = ANSWERS.flatMap((a) => a.question ?? []);

const UNKNOWN = `I don’t have a ready answer for that one. Write to me at ${mail} and I’ll reply myself.`;

export function readyAnswer(question: string): string {
  const exact = ANSWERS.find((a) => a.question === question);
  if (exact) return exact.text;
  const asked = ` ${question
    .toLowerCase()
    .replace(/[^\p{L}\p{M}\p{N}]+/gu, " ")
    .trim()} `;
  let best = "";
  let score = 0;
  for (const a of ANSWERS) {
    const s = a.words.reduce((n, w) => (asked.includes(` ${w} `) ? n + w.length ** 1.5 : n), 0);
    const points = a.project ? s * 3 : s;
    if (points > score) [score, best] = [points, a.text];
  }
  return best || UNKNOWN;
}
