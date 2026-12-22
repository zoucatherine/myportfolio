import praxisImage from "../assets/projects/praxis.png";
import applylensImage from "../assets/projects/applylens.png";
import studyboardImage from "../assets/projects/studyboard.png";

// ---------------------------------------------------------------------------
// Everything on the site is edited from this one file.
// Replace the placeholder links (email / github / linkedin) and the repository
// URLs below with your own.
// ---------------------------------------------------------------------------

export const site = {
  name: "Catherine Zou",
  school: "University of Illinois Urbana-Champaign",
  degree: "B.S. Statistics · Minors in Computer Science & Business",
  year: "Second year",
  location: "Urbana-Champaign, Illinois",
  seeking: "Software engineering · Data science · Research",
  // TODO: replace with your real address and handles
  email: "czou@illinois.edu",
  github: "https://github.com/zoucatherine",
  linkedin: "https://www.linkedin.com/in/czou4",
};

// To add a project, copy one block and change the fields.
// `number` is only a label — the order in this array sets the reading order.
export const projects = [
  {
    id: "praxis",
    number: "P.01",
    kind: "Software",
    name: "Praxis",
    description:
      "Randomized practice assessments with automated code grading for introductory programming.",
    tech: ["Python", "Flask", "React", "PostgreSQL"],
    image: praxisImage,
    alt: "Dithered pink and near-black artwork of overlapping terminal windows and a grid of code blocks",
    // Repository URL and technology stack need confirmation.
    href: null,
  },
  {
    id: "applylens",
    number: "P.02",
    kind: "Analytics",
    name: "ApplyLens",
    description:
      "A job application tracker that turns a scattered search into a readable set of numbers.",
    tech: ["React", "TypeScript", "SQL", "D3"],
    image: applylensImage,
    alt: "Dithered pink and near-black artwork of an enlarged bar chart and scatter plot over a data table",
    // Repository URL and technology stack need confirmation.
    href: null,
  },
  {
    id: "studyboard",
    number: "P.03",
    kind: "Study tool",
    name: "StudyBoard",
    description:
      "Spaced repetition and study planning in one board, built around a scheduling model instead of streaks.",
    tech: ["Next.js", "TypeScript", "Postgres", "Tailwind"],
    image: studyboardImage,
    alt: "Dithered pink and near-black artwork of stacked cards crossed by a single rising curve",
    // Repository URL and technology stack need confirmation.
    href: null,
  },
];

// Dates and descriptions need confirmation. Kumon's title was not available in the supplied files.
export const experience = [
  {
    period: "Aug 2026 — Present",
    role: "AI/ML Software Developer Intern",
    org: "ATLAS, University of Illinois",
    detail:
      "Evaluated knowledge base and RAG approaches, developed a document processing pipeline, and supported Docker-based deployment of an LLM chatbot.",
  },
  {
    period: "Nov 2025 — Aug 2026",
    role: "AI Data Annotator",
    org: "Handshake",
    detail:
      "Contributed to AI data annotation and quality review workflows.",
  },
  {
    period: "Aug 2026 — Present",
    role: "Vice President of Internal Affairs",
    org: "Illinois Art and Business Collective",
    detail:
      "Coordinate internal operations, organize general body meetings, track project progress, and maintain the organization's website.",
  },
  {
    period: "First Half 2025",
    role: "Mathematics & English Instructor",
    org: "Kumon",
    detail:
      "Supported students in mathematics through individualized instruction and academic practice.",
  },
];
// Suggested coursework; confirm completion before publishing.
export const coursework = [
  "STAT 107",
  "STAT 400",
  "STAT 410",
  "CS 225",
  "MATH 257",
];


export const interests = [
  "Statistical Machine Learning",
  "Bayesian Inference",
  "Computational Statistics",
  "Causal Inference",
  "Optimization & Stochastic Modeling",
];