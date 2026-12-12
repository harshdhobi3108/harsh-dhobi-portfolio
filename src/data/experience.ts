export type Experience = {
  company: string;
  role: string;
  type: string;
  description: string;
  highlights: string[];
  period: string;
  projectSlug?: string;
  projectTitle?: string;
};

export const experience: Experience[] = [
  {
    company: "The Developer Arena",
    role: "Data Science Intern",
    type: "Internship",
    description:
      "Worked on an enterprise predictive analytics and decision-support system, contributing to the development of an interface for presenting analytical insights.",
    highlights: [
      "Contributed to the Enterprise Predictive Analytics System.",
      "Worked with Python and Streamlit.",
      "Developed an interface for presenting analytical insights.",
    ],
    period: "10 January 2026 – 10 April 2026",
    projectSlug: "enterprise-predictive-analytics",
    projectTitle: "Enterprise Predictive Analytics System",
  },
  {
    company: "Techmicar IT Solutions",
    role: "Web Development Intern",
    type: "Internship",
    description:
      "Contributed to the development of EcoSage, an AI-powered sustainable e-commerce web application focused on making eco-friendly product discovery more accessible.",
    highlights: [
      "Developed responsive web interfaces using Next.js.",
      "Implemented backend functionality and database integration using MongoDB.",
      "Developed features for sustainable product browsing and product categorization.",
      "Integrated an AI-powered shopping assistant to support eco-friendly product recommendations.",
    ],
    period: "16 May 2025 – 16 June 2025",
    projectSlug: "ecosage",
    projectTitle: "EcoSage",
  },
];