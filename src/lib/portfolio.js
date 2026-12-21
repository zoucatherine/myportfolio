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
  degree: "B.S. Statistics · Minor in Computer Science",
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
    href: "https://github.com/catherinezou/praxis",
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
    href: "https://github.com/catherinezou/applylens",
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
    href: "https://github.com/catherinezou/studyboard",
  },
];

// Placeholder entries — swap in your own roles, organizations and dates.
export const experience = [
  {
    period: "2026 — Present",
    role: "Course Assistant, STAT 400",
    org: "Department of Statistics, UIUC",
    detail:
      "Office hours and review sessions for probability and statistics coursework; grading problem sets and exam problems.",
  },
  {
    period: "2025 — Present",
    role: "Undergraduate Research Assistant",
    org: "Statistical learning research group, UIUC",
    detail:
      "Simulation studies and data preparation for ongoing work in statistical machine learning.",
  },
  {
    period: "2025",
    role: "Technology Chair",
    org: "Undergraduate statistics organization, UIUC",
    detail:
      "Maintains the group's site and tooling and organizes technical workshops for members.",
  },
];

export const coursework = [
  "Probability & Statistics",
  "Data Structures",
  "Linear Algebra",
  "Data Science",
];

export const tools = [
  "Python",
  "R",
  "Java",
  "SQL",
  "JavaScript",
  "React",
  "pandas",
  "scikit-learn",
  "Git",
  "LaTeX",
];

export const interests = [
  "Statistical Machine Learning",
  "Bayesian Inference",
  "Computational Statistics",
  "Applied Statistics",
  "Artificial Intelligence",
];