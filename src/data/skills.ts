export type SkillIcon =
  | "code"
  | "monitor"
  | "terminal"
  | "database"
  | "layers"
  | "chart";

export type SkillCategory = {
  id: string;
  title: string;
  description: string;
  icon: SkillIcon;
  skills: string[];
  homeGroup: "programming" | "frontend" | "backend" | "data" | "tools";
};

export type HomeSkillGroup = {
  number: string;
  id: string;
  title: string;
  subtitle: string;
  icon: SkillIcon;
  technologies: string[];
};

/**
 * Central skill categories.
 *
 * This data is shared between:
 * - Homepage toolkit section
 * - Dedicated skills page
 *
 * Add or update technologies here instead of maintaining
 * separate skill lists in individual pages.
 */
export const skillCategories: SkillCategory[] = [
  {
    id: "programming",
    title: "Programming Languages",
    description:
      "Languages used for application development, scripting, and problem-solving.",
    icon: "code",
    homeGroup: "programming",
    skills: ["C++", "JavaScript", "TypeScript", "Python", "PHP"],
  },
  {
    id: "frontend",
    title: "Frontend Development",
    description:
      "Technologies for building responsive, interactive, and component-based web applications.",
    icon: "monitor",
    homeGroup: "frontend",
    skills: ["HTML", "CSS", "React", "Next.js", "Tailwind CSS"],
  },
  {
    id: "backend",
    title: "Backend Development & Integrations",
    description:
      "Technologies and services used for application logic, authentication, APIs, payments, and server-side functionality.",
    icon: "terminal",
    homeGroup: "backend",
    skills: [
      "Node.js",
      "REST APIs",
      "Clerk",
      "Stream Video SDK",
      "Razorpay",
      "Geoapify API",
      "Nodemailer",
      "PHPMailer",
    ],
  },
  {
    id: "databases",
    title: "Databases",
    description:
      "Relational and NoSQL database systems used for storing and managing application data.",
    icon: "database",
    homeGroup: "data",
    skills: ["MySQL", "MongoDB"],
  },
  {
    id: "analytics",
    title: "Data Science & Analytics",
    description:
      "Libraries and frameworks used for data processing, machine learning, predictive modelling, and analytical visualization.",
    icon: "chart",
    homeGroup: "data",
    skills: [
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "XGBoost",
      "SHAP",
      "Joblib",
      "Streamlit",
      "Plotly",
      "Matplotlib",
    ],
  },
  {
    id: "tools",
    title: "Tools & Platforms",
    description:
      "Development tools, deployment platforms, and supporting technologies used across application and data projects.",
    icon: "layers",
    homeGroup: "tools",
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "Vercel",
      "Composer",
      "DOMPDF",
      "OpenStreetMap",
    ],
  },
];

/**
 * Homepage skill group configuration.
 *
 * The technologies for each group are generated automatically
 * from skillCategories using the homeGroup property.
 */
const homeGroupConfig: Omit<HomeSkillGroup, "technologies">[] = [
  {
    number: "01",
    id: "programming",
    title: "Programming",
    subtitle: "Languages & problem solving",
    icon: "code",
  },
  {
    number: "02",
    id: "frontend",
    title: "Frontend",
    subtitle: "Interface development",
    icon: "monitor",
  },
  {
    number: "03",
    id: "backend",
    title: "Backend",
    subtitle: "Application development & integrations",
    icon: "terminal",
  },
  {
    number: "04",
    id: "data",
    title: "Data",
    subtitle: "Databases & analytics",
    icon: "database",
  },
  {
    number: "05",
    id: "tools",
    title: "Workflow",
    subtitle: "Tools & platforms",
    icon: "layers",
  },
];

/**
 * Homepage skill groups.
 *
 * Categories sharing the same homeGroup are combined.
 * Set prevents duplicate technologies from appearing.
 */
export const homeSkillGroups: HomeSkillGroup[] = homeGroupConfig.map(
  (group) => ({
    ...group,
    technologies: [
      ...new Set(
        skillCategories
          .filter((category) => category.homeGroup === group.id)
          .flatMap((category) => category.skills)
      ),
    ],
  })
);

/**
 * Total number of unique technologies across all categories.
 */
export const totalSkills = new Set(
  skillCategories.flatMap((category) => category.skills)
).size;

/**
 * Short technology labels used in homepage skill cards.
 */
export const technologyMarks: Record<string, string> = {
  // Programming Languages
  "C++": "C++",
  JavaScript: "JS",
  TypeScript: "TS",
  Python: "Py",
  PHP: "PHP",

  // Frontend Development
  HTML: "5",
  CSS: "3",
  React: "Re",
  "Next.js": "N",
  "Tailwind CSS": "TW",

  // Backend Development & Integrations
  "Node.js": "JS",
  "REST APIs": "API",
  Clerk: "CL",
  "Stream Video SDK": "SV",
  Razorpay: "RP",
  "Geoapify API": "GA",
  Nodemailer: "NM",
  PHPMailer: "PM",

  // Databases
  MySQL: "SQL",
  MongoDB: "MDB",

  // Data Science & Analytics
  Pandas: "PD",
  NumPy: "NP",
  "Scikit-learn": "SK",
  XGBoost: "XGB",
  SHAP: "SH",
  Joblib: "JB",
  Streamlit: "ST",
  Plotly: "PL",
  Matplotlib: "MP",

  // Tools & Platforms
  Git: "Git",
  GitHub: "GH",
  "VS Code": "VS",
  Vercel: "V",
  Composer: "CP",
  DOMPDF: "PDF",
  OpenStreetMap: "OSM",
};