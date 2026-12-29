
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
 * Shared between:
 * - Homepage toolkit section
 * - Dedicated skills page
 *
 * Keep this file as the single source of truth
 * for technologies displayed across the portfolio.
 */
export const skillCategories: SkillCategory[] = [
  {
    id: "programming",
    title: "Programming Languages",
    description:
      "Programming languages used for application development, scripting, and software problem-solving.",
    icon: "code",
    homeGroup: "programming",
    skills: [
      "C++",
      "JavaScript",
      "TypeScript",
      "Python",
      "PHP",
    ],
  },

  {
    id: "frontend",
    title: "Frontend Development",
    description:
      "Frontend technologies and frameworks used to build responsive, interactive, and component-based web applications.",
    icon: "monitor",
    homeGroup: "frontend",
    skills: [
      "HTML",
      "CSS",
      "React",
      "Next.js",
      "Tailwind CSS",
    ],
  },

  {
    id: "backend",
    title: "Backend Development",
    description:
      "Server-side technologies and libraries used to build APIs, manage application logic, process files, and generate documents.",
    icon: "terminal",
    homeGroup: "backend",
    skills: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "Mongoose",
      "Multer",
      "Sharp",
      "Nodemailer",
      "PHPMailer",
      "PDFKit",
    ],
  },

  {
    id: "authentication",
    title: "Authentication & Integrations",
    description:
      "Authentication systems, third-party services, payment gateways, and communication integrations used across applications.",
    icon: "layers",
    homeGroup: "backend",
    skills: [
      "JWT",
      "Google OAuth",
      "Clerk",
      "Stream Video SDK",
      "Razorpay",
      "Geoapify API",
    ],
  },

  {
    id: "databases",
    title: "Databases & Cloud Storage",
    description:
      "Relational and NoSQL database technologies, data modelling tools, and cloud storage services used to manage application data and digital assets.",
    icon: "database",
    homeGroup: "data",
    skills: [
      "MySQL",
      "MongoDB",
      "AWS S3",
    ],
  },

  {
    id: "analytics",
    title: "Data Science & Machine Learning",
    description:
      "Python libraries and frameworks used for data processing, customer analytics, predictive modelling, model explainability, and visualization.",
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
    title: "Developer Tools & Platforms",
    description:
      "Development environments, version control systems, deployment platforms, and package management tools used throughout the development workflow.",
    icon: "layers",
    homeGroup: "tools",
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "Vercel",
      "Composer",
    ],
  },

  {
    id: "web-integrations",
    title: "Web & Document Technologies",
    description:
      "Supporting technologies and libraries used for location-based functionality, interactive maps, and document generation.",
    icon: "monitor",
    homeGroup: "tools",
    skills: [
      "DOMPDF",
      "OpenStreetMap",
    ],
  },
];

/**
 * Homepage skill group configuration.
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
 * Generate homepage skill groups from central categories.
 * Duplicate technologies are automatically removed.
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

  // Backend Development
  "Node.js": "JS",
  "Express.js": "EX",
  "REST APIs": "API",
  Mongoose: "MG",
  Multer: "MU",
  Sharp: "SH",
  Nodemailer: "NM",
  PHPMailer: "PM",
  PDFKit: "PDF",

  // Authentication & Integrations
  JWT: "JWT",
  "Google OAuth": "GO",
  Clerk: "CL",
  "Stream Video SDK": "SV",
  Razorpay: "RP",
  "Geoapify API": "GA",

  // Databases & Cloud Storage
  MySQL: "SQL",
  MongoDB: "MDB",
  "AWS S3": "S3",

  // Data Science & Machine Learning
  Pandas: "PD",
  NumPy: "NP",
  "Scikit-learn": "SK",
  XGBoost: "XGB",
  SHAP: "SH",
  Joblib: "JB",
  Streamlit: "ST",
  Plotly: "PL",
  Matplotlib: "MP",

  // Developer Tools & Platforms
  Git: "Git",
  GitHub: "GH",
  "VS Code": "VS",
  Vercel: "V",
  Composer: "CP",

  // Web & Document Technologies
  DOMPDF: "PDF",
  OpenStreetMap: "OSM",
};
