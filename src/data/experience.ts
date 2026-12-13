
export type ExperienceSection = {
  title: string;
  description: string;
  points: string[];
};

export type Experience = {
  company: string;
  role: string;
  type: string;
  description: string;
  highlights: string[];
  period: string;
  projectSlug?: string;
  projectTitle?: string;
  projectOverview: string;
  responsibilities: ExperienceSection[];
  technologies: string[];
  keyLearnings: string[];
};

export const experience: Experience[] = [
  {
    company: "The Developers Arena",
    role: "Data Science Intern",
    type: "Internship",
    period: "10 January 2026 – 10 April 2026",

    description:
      "Contributed to the development of an enterprise-scale predictive analytics and decision-support application. Worked across data preprocessing, feature engineering, machine learning workflows, customer segmentation, model evaluation, and interactive dashboard development to help transform complex e-commerce data into actionable business insights.",

    projectSlug: "enterprise-predictive-analytics",
    projectTitle: "InsightCore",

    projectOverview:
      "Worked on InsightCore, an enterprise predictive analytics and decision-support application built around e-commerce data. The project focused on organizing business data, identifying customer and operational patterns, exploring predictive modelling approaches, and presenting analytical findings through interactive dashboards and reports.",

    highlights: [
      "Processed and prepared structured e-commerce datasets for analytical workflows and machine learning tasks.",
      "Performed feature engineering to derive useful analytical variables from raw business data.",
      "Worked with machine learning workflows for predictive analytics and model evaluation.",
      "Contributed to customer segmentation and the interpretation of customer behaviour patterns.",
      "Used SHAP explainability techniques to help interpret model predictions and understand feature contributions.",
      "Developed interactive dashboards and data visualizations to communicate analytical findings.",
      "Generated analytical reports and business insights to support data-driven decision-making.",
    ],

    responsibilities: [
      {
        title: "Data Processing & Feature Engineering",
        description:
          "Worked with structured e-commerce datasets and prepared data for analytical and predictive workflows.",
        points: [
          "Performed data preprocessing and preparation for analysis and modelling.",
          "Worked on feature engineering to derive meaningful variables from available business data.",
          "Organized analytical data to support customer, revenue, and operational insights.",
        ],
      },
      {
        title: "Machine Learning & Predictive Analytics",
        description:
          "Contributed to machine learning workflows designed to explore business patterns and predictive use cases.",
        points: [
          "Worked with machine learning models and predictive analytics workflows.",
          "Participated in model evaluation and the interpretation of model outputs.",
          "Used SHAP explainability to examine feature contributions and improve the interpretability of predictions.",
        ],
      },
      {
        title: "Customer Segmentation & Business Insights",
        description:
          "Worked on analytical approaches for understanding customer groups and identifying useful business patterns.",
        points: [
          "Contributed to customer segmentation workflows.",
          "Explored customer behaviour and business performance indicators.",
          "Translated analytical findings into understandable business insights.",
        ],
      },
      {
        title: "Dashboard Development & Reporting",
        description:
          "Contributed to the presentation layer of the analytics application, making analytical results easier to explore.",
        points: [
          "Developed interactive analytical dashboard components using Streamlit.",
          "Created data visualizations to communicate patterns, trends, and model results.",
          "Worked on report generation to present analytical findings in a structured format.",
        ],
      },
    ],

    technologies: [
      "Python",
      "Streamlit",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "XGBoost",
      "SHAP",
      "Joblib",
      "Plotly",
      "Matplotlib",
    ],

    keyLearnings: [
      "Practical data preprocessing and feature engineering workflows.",
      "Machine learning model development, evaluation, and interpretability.",
      "Customer segmentation and business-oriented analytical thinking.",
      "Building interactive data applications and communicating analytical results.",
    ],
  },

  {
    company: "Techmicar IT Solutions",
    role: "Web Development Intern",
    type: "Internship",
    period: "16 May 2025 – 16 June 2025",

    description:
      "Contributed to the development of EcoSage, an AI-assisted sustainable e-commerce web application focused on improving eco-friendly product discovery. Worked across frontend development, backend functionality, MongoDB integration, authentication, API integrations, and interactive application features.",

    projectSlug: "ecosage",
    projectTitle: "EcoSage",

    projectOverview:
      "Worked on EcoSage, a sustainable e-commerce application designed to make eco-friendly product discovery more accessible. The application combines product browsing with supporting features such as an AI shopping assistant, calendar functionality, location-based information, and email notifications.",

    highlights: [
      "Developed responsive frontend interfaces using Next.js and modern web technologies.",
      "Worked on MongoDB integration and backend functionality to support application data.",
      "Contributed to sustainable product browsing and product categorization features.",
      "Integrated authentication to support user account functionality.",
      "Worked on an AI-assisted shopping experience for eco-friendly product discovery.",
      "Contributed to API integrations, map-related functionality, and interactive application features.",
      "Worked on calendar functionality and email notification features.",
    ],

    responsibilities: [
      {
        title: "Frontend Development",
        description:
          "Contributed to the development of the EcoSage user interface, focusing on responsive layouts and accessible application experiences.",
        points: [
          "Built and refined frontend components using Next.js and React.",
          "Developed responsive interfaces for product browsing and application features.",
          "Worked on organizing interface components for a consistent user experience.",
        ],
      },
      {
        title: "Backend & Database Integration",
        description:
          "Worked on application functionality and data integration to support the platform's features.",
        points: [
          "Integrated MongoDB for application data management.",
          "Contributed to backend functionality and application data flows.",
          "Worked with APIs to connect different application features.",
        ],
      },
      {
        title: "Product Discovery & AI Assistance",
        description:
          "Contributed to features intended to make sustainable product discovery more useful and accessible.",
        points: [
          "Worked on sustainable product browsing and product categorization.",
          "Contributed to the AI-assisted shopping experience.",
          "Worked on features supporting eco-friendly product discovery and recommendations.",
        ],
      },
      {
        title: "Application Integrations & Interactive Features",
        description:
          "Worked on integrations and supporting features that extended the platform beyond basic product browsing.",
        points: [
          "Contributed to authentication functionality.",
          "Worked on map-related functionality and location-based integrations.",
          "Contributed to calendar features and email notification workflows.",
        ],
      },
    ],

    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "MongoDB",
      "Tailwind CSS",
      "Clerk",
      "Geoapify API",
      "OpenStreetMap",
      "Nodemailer",
    ],

    keyLearnings: [
      "Building responsive web applications with Next.js and React.",
      "Connecting frontend applications with databases and backend functionality.",
      "Integrating authentication and external APIs into web applications.",
      "Developing interactive features and working across different parts of a full-stack application.",
    ],
  },
];