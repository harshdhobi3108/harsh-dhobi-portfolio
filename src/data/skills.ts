export type SkillCategory = {
  title: string;
  description: string;
  skills: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    title: "Programming Languages",
    description:
      "Languages used for application development, scripting, and problem-solving.",
    skills: [
      "C++",
      "JavaScript",
      "TypeScript",
      "Python",
      "PHP",
    ],
  },
  {
    title: "Frontend Development",
    description:
      "Technologies for building responsive and interactive web experiences.",
    skills: [
      "HTML",
      "CSS",
      "React",
      "Next.js",
      "Tailwind CSS",
    ],
  },
  {
    title: "Backend Development",
    description:
      "Technologies and concepts for application logic and API development.",
    skills: [
      "Node.js",
      "REST APIs",
    ],
  },
  {
    title: "Databases",
    description:
      "Working with relational and NoSQL database systems.",
    skills: [
      "MySQL",
      "MongoDB",
    ],
  },
  {
    title: "Data & Analytics",
    description:
      "Tools for analytical applications and presenting data-driven insights.",
    skills: [
      "Streamlit",
      "Predictive Analytics",
    ],
  },
  {
    title: "Tools & Platforms",
    description:
      "Tools used for development, version control, and deployment.",
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "Vercel",
    ],
  },
];