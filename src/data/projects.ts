export type ProjectScreenshot = {
  src: string;
  alt: string;
  caption: string;
};

export type ProjectCaseStudySection = {
  title: string;
  description: string;
  points: string[];
};

export type Project = {
  slug: string;
  title: string;
  category: string;
  description: string;
  overview: string;
  technologies: string[];
  github: string;
  liveDemo?: string;
  featured: boolean;
  year: string;
  screenshots: ProjectScreenshot[];
  caseStudy?: {
    role: string;
    problem: string;
    objective: string;
    solution: string;
    features: ProjectCaseStudySection[];
    technicalHighlights: ProjectCaseStudySection[];
    challenges: ProjectCaseStudySection[];
  };
};

export const projects: Project[] = [
  // ==========================================================
  // HOTEL LUX
  // ==========================================================
  {
    slug: "hotellux",
    title: "HotelLux",
    category: "Full-Stack Web Application",
    description:
      "A hotel booking and management platform with customer reservations, online payments, invoices, and role-based administrative operations.",
    overview:
      "HotelLux is a hotel booking and management platform designed around practical hospitality workflows. It combines a customer-facing reservation experience with administrative tools for managing bookings, payments, staff operations, maintenance requests, and guest services.",
    technologies: [
      "PHP",
      "MySQL",
      "JavaScript",
      "HTML",
      "CSS",
      "Razorpay",
      "Composer",
      "DOMPDF",
      "PHPMailer",
    ],
    github: "https://github.com/harshdhobi3108/hotel-booking-project",
    featured: true,
    year: "2026",
    caseStudy: {
      role: "Full-Stack Developer",
      problem:
        "Hotel operations involve several connected workflows, including room reservations, payment processing, customer records, staff responsibilities, and maintenance. Managing these activities independently can make information difficult to track and operational processes harder to coordinate.",
      objective:
        "Build a centralized hotel booking and management application that supports customer reservations while giving hotel staff structured tools to manage daily operations.",
      solution:
        "Developed HotelLux as a PHP and MySQL-based web application with separate customer-facing and administrative workflows. The system connects reservations, payment processing, invoices, staff permissions, and operational modules through a centralized database.",
      features: [
        {
          title: "Customer Booking Experience",
          description:
            "A customer-facing workflow for exploring rooms and managing hotel reservations.",
          points: [
            "Room browsing and booking workflows.",
            "Customer account and booking management.",
            "Reservation status tracking.",
          ],
        },
        {
          title: "Online Payment and Invoices",
          description:
            "Integrated payment and invoice workflows to support the reservation lifecycle.",
          points: [
            "Razorpay payment gateway integration.",
            "Payment order creation and verification.",
            "PDF invoice generation using DOMPDF.",
          ],
        },
        {
          title: "Role-Based Administration",
          description:
            "Administrative access is organized around staff responsibilities.",
          points: [
            "Admin, manager, receptionist, housekeeping, and accountant roles.",
            "Permission-based access to administrative modules.",
            "Staff-specific operational workflows.",
          ],
        },
        {
          title: "Hotel Operations Management",
          description:
            "Additional modules support operational activities beyond reservations.",
          points: [
            "Maintenance request reporting and tracking.",
            "Guest service request management.",
            "Expense management and administrative reporting.",
            "Customer contact messages and administrative replies.",
          ],
        },
      ],
      technicalHighlights: [
        {
          title: "Reservation and Availability Logic",
          description:
            "Booking availability is determined using reservation records rather than relying only on a room's stored status.",
          points: [
            "Pending reservations use a 15-minute temporary hold.",
            "Expired pending holds are excluded from active availability checks.",
            "Checkout dates are handled as exclusive reservation boundaries.",
          ],
        },
        {
          title: "Access Control",
          description:
            "Administrative operations are protected through role and permission checks.",
          points: [
            "Separate permissions for viewing and managing modules.",
            "Role-aware staff workflows.",
            "CSRF protection for administrative form submissions.",
          ],
        },
        {
          title: "Database and Application Structure",
          description:
            "The application uses a centralized MySQL database and organized PHP application modules.",
          points: [
            "Database-driven booking and operational records.",
            "Transaction-based handling for critical maintenance updates.",
            "Environment-based application configuration.",
          ],
        },
      ],
      challenges: [
        {
          title: "Maintaining Accurate Room Availability",
          description:
            "A room's stored status alone cannot reliably represent availability when reservations can be pending, expired, or completed.",
          points: [
            "Availability checks account for active booking records.",
            "Temporary pending reservations are handled using an expiration window.",
            "Conflicting reservations are checked before confirming operational changes.",
          ],
        },
        {
          title: "Managing Different Staff Responsibilities",
          description:
            "Different hotel staff members require different levels of access to operational information.",
          points: [
            "Introduced role-based permissions.",
            "Restricted sensitive modules according to staff responsibilities.",
            "Separated module access from individual update permissions.",
          ],
        },
      ],
    },
    screenshots: [
      {
        src: "/images/projects/hotellux/01-homepage.png",
        alt: "HotelLux homepage",
        caption: "Customer-facing hotel experience",
      },
      {
        src: "/images/projects/hotellux/02-booking.png",
        alt: "HotelLux booking interface",
        caption: "Room booking experience",
      },
      {
        src: "/images/projects/hotellux/03-AI.png",
        alt: "HotelLux AI interface",
        caption: "HotelLux AI",
      },
      {
        src: "/images/projects/hotellux/04-admin-dashboard.png",
        alt: "HotelLux administration dashboard",
        caption: "Administrative dashboard",
      },
    ],
  },

  // ==========================================================
  // CALLBRIDGE
  // ==========================================================
  {
    slug: "callbridge",
    title: "CallBridge",
    category: "Video Conferencing Web Application",
    description:
      "A Zoom-inspired video conferencing web application designed to bring people together through browser-based online meetings and digital communication.",
    overview:
      "CallBridge is a modern video communication web application inspired by platforms such as Zoom. It focuses on making online meetings accessible through a browser-based experience, with a communication-oriented interface developed using Next.js, React, and TypeScript.",
    technologies: ["Next.js", "React", "TypeScript"],
    github: "https://github.com/harshdhobi3108/CallBridgeProject",
    liveDemo: "https://call-bridge-project.vercel.app",
    featured: true,
    year: "2025",
    caseStudy: {
      role: "Full-Stack Developer",
      problem:
        "Remote communication has become an essential part of modern work and collaboration. People need a convenient way to connect through online meetings without depending on traditional in-person communication.",
      objective:
        "Develop a browser-based video communication platform that provides users with a simple and accessible experience for online meetings and real-time communication.",
      solution:
        "CallBridge is a Zoom-inspired web application designed around online video meetings. It focuses on providing a modern meeting experience through a clean interface and browser-based communication workflows.",
      features: [
        {
          title: "Online Video Meetings",
          description:
            "A browser-based meeting experience designed for real-time visual communication.",
          points: [
            "Video conferencing interface.",
            "Online meeting experience through the web application.",
            "User-focused meeting interface.",
          ],
        },
        {
          title: "Audio and Video Communication",
          description:
            "Communication-focused interface designed around audio and video interactions.",
          points: [
            "Audio communication experience.",
            "Video communication experience.",
            "Meeting-focused user controls.",
          ],
        },
        {
          title: "Meeting Experience",
          description:
            "An interface designed to make online communication straightforward and accessible.",
          points: [
            "Browser-based application experience.",
            "Clean and organized interface.",
            "Meeting-oriented user workflow.",
          ],
        },
        {
          title: "Modern Web Interface",
          description:
            "A responsive web application interface built using a modern frontend stack.",
          points: [
            "Component-based React architecture.",
            "Next.js application framework.",
            "TypeScript-based development.",
          ],
        },
      ],
      technicalHighlights: [
        {
          title: "Frontend Architecture",
          description:
            "The application uses a modern React-based architecture to organize its interface and application components.",
          points: [
            "Next.js framework.",
            "Reusable React components.",
            "TypeScript for application development.",
          ],
        },
        {
          title: "Communication-Focused Design",
          description:
            "The interface is organized around the needs of users participating in online meetings.",
          points: [
            "Meeting-oriented interface structure.",
            "Clear visual hierarchy.",
            "Communication-focused user experience.",
          ],
        },
        {
          title: "Web Application Development",
          description:
            "The project demonstrates the development of a modern browser-based application.",
          points: [
            "Modern frontend development workflow.",
            "Structured application components.",
            "Responsive interface considerations.",
          ],
        },
      ],
      challenges: [
        {
          title: "Designing an Intuitive Meeting Experience",
          description:
            "Video communication applications need an interface that users can understand without unnecessary complexity.",
          points: [
            "Organizing meeting-related interface elements.",
            "Maintaining a clear visual hierarchy.",
            "Keeping the user experience focused on communication.",
          ],
        },
        {
          title: "Building a Structured Web Application",
          description:
            "A modern communication interface requires a maintainable frontend structure.",
          points: [
            "Organizing reusable components.",
            "Using TypeScript for structured development.",
            "Building with the Next.js framework.",
          ],
        },
      ],
    },
    screenshots: [
      {
        src: "/images/projects/callbridge/01-homepage.png",
        alt: "CallBridge homepage",
        caption: "CallBridge application overview",
      },
      {
        src: "/images/projects/callbridge/02-main-feature.png",
        alt: "CallBridge main feature",
        caption: "Core application functionality",
      },
      {
        src: "/images/projects/callbridge/03-interface.png",
        alt: "CallBridge interface",
        caption: "Application interface",
      },
      {
        src: "/images/projects/callbridge/04-settings.png",
        alt: "CallBridge settings interface",
        caption: "Application settings",
      },
    ],
  },

  // ==========================================================
  // ECOSAGE
  // ==========================================================
  {
    slug: "ecosage",
    title: "EcoSage",
    category: "AI-Powered Sustainable E-commerce",
    description:
      "An AI-powered sustainable e-commerce platform that combines product discovery, eco-friendly lifestyle tracking, location-based features, and personalized environmental assistance.",
    overview:
      "EcoSage is a full-stack sustainable e-commerce web application developed during a web development internship at Tech Micra. The platform combines a shopping-oriented experience with sustainability-focused features, including product cards, an AI assistant, an eco calendar, location integration, and automated email reminders. Built with Next.js, React, and MongoDB, EcoSage explores how modern web technologies can make environmentally conscious digital experiences more accessible.",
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
      "Vercel",
    ],
    github: "https://github.com/harshdhobi3108/EcoSageProject",
    liveDemo: "https://eco-sage.vercel.app",
    featured: true,
    year: "2025",
    caseStudy: {
      role: "Full-Stack Web Developer",
      problem:
        "Online shopping platforms primarily focus on product discovery and convenience, while environmental awareness is often treated separately. Users may find it difficult to organize sustainable shopping activities, track product-related dates, access relevant environmental information, and receive timely reminders in one place.",
      objective:
        "Develop a sustainability-focused e-commerce web application that brings product discovery, user-specific eco activities, AI-powered assistance, location-based functionality, and environmental reminders together in a unified digital experience.",
      solution:
        "Developed EcoSage as a full-stack web application using Next.js, React, and MongoDB. The platform combines a product browsing experience with user authentication, an eco calendar, an AI assistant, interactive maps, and an email reminder system. The application is designed to make sustainability-related activities easier to access and manage through a modern, responsive interface.",
      features: [
        {
          title: "Sustainable Product Cards",
          description:
            "A shopping-oriented product display experience designed to present sustainable products through structured product cards.",
          points: [
            "Product cards for displaying sustainable products.",
            "Organized product information in a visual browsing layout.",
            "Product-focused interface for exploring eco-conscious options.",
            "Reusable frontend components for consistent product presentation.",
          ],
        },
        {
          title: "AI-Powered Eco Assistant",
          description:
            "An AI-oriented assistant experience designed to help users interact with the platform and access sustainability-related assistance.",
          points: [
            "AI assistant integrated into the application experience.",
            "Interactive user assistance interface.",
            "Sustainability-focused digital assistance concept.",
          ],
        },
        {
          title: "Eco Calendar",
          description:
            "A calendar-based feature that helps users organize eco-related activities and keep track of important dates.",
          points: [
            "Track purchase-related activities.",
            "Keep track of product expiry dates.",
            "Organize important dates through a calendar interface.",
            "Support better management of sustainability-related activities.",
          ],
        },
        {
          title: "Location-Based Features and Interactive Maps",
          description:
            "Location integration and map functionality provide a geographic component to the platform.",
          points: [
            "Geoapify API integration for location-related functionality.",
            "Interactive map powered by OpenStreetMap.",
            "Location-aware application experience.",
            "Map-based visual interaction.",
          ],
        },
        {
          title: "EcoDay Email Reminders",
          description:
            "An email reminder system designed to keep users informed about relevant dates and activities.",
          points: [
            "Automated email reminder functionality.",
            "Nodemailer integration for email delivery.",
            "Reminder-oriented user experience.",
            "Helps users stay aware of important eco-calendar dates.",
          ],
        },
        {
          title: "Authentication and User Profiles",
          description:
            "User authentication and protected profile functionality provide a personalized application experience.",
          points: [
            "Clerk-based user authentication.",
            "Protected user-specific pages.",
            "Authorized user profile experience.",
            "Session-based authentication management.",
          ],
        },
      ],
      technicalHighlights: [
        {
          title: "Next.js and React Application Architecture",
          description:
            "Built the application using the Next.js framework and React component-based development approach.",
          points: [
            "Next.js application framework.",
            "Reusable React components.",
            "Structured frontend application development.",
            "Responsive interface using Tailwind CSS.",
          ],
        },
        {
          title: "MongoDB Database Integration",
          description:
            "Integrated MongoDB as the database layer to support the application's data-driven functionality.",
          points: [
            "MongoDB-backed application architecture.",
            "Database integration for application data.",
            "Backend data management.",
            "Connection between frontend functionality and persistent data.",
          ],
        },
        {
          title: "Authentication and Route Protection",
          description:
            "Used Clerk to manage user authentication and access to protected application areas.",
          points: [
            "Clerk authentication integration.",
            "User session management.",
            "Protected application routes.",
            "Authorized user profile access.",
          ],
        },
        {
          title: "Location and Map Integration",
          description:
            "Integrated external location services and map technology to introduce geographic functionality.",
          points: [
            "Geoapify API integration.",
            "OpenStreetMap integration.",
            "Location-related application functionality.",
            "Interactive map experience.",
          ],
        },
        {
          title: "Email Reminder Architecture",
          description:
            "Integrated an email delivery workflow to support the EcoDay reminder functionality.",
          points: [
            "Nodemailer integration.",
            "Email-based reminder functionality.",
            "Calendar-related reminder experience.",
          ],
        },
        {
          title: "Deployment and Web Application Delivery",
          description:
            "Prepared and deployed the application as a publicly accessible web experience.",
          points: [
            "Vercel deployment.",
            "Production web application environment.",
            "Responsive browser-based interface.",
          ],
        },
      ],
      challenges: [
        {
          title: "Combining E-commerce with Sustainability",
          description:
            "Creating a product-focused experience while keeping environmental awareness central to the application's purpose required a balance between familiar shopping patterns and sustainability-oriented functionality.",
          points: [
            "Designing a sustainable shopping-oriented application.",
            "Organizing product information into clear product cards.",
            "Connecting product discovery with the broader sustainability concept.",
          ],
        },
        {
          title: "Managing Multiple Application Features",
          description:
            "The application combines product browsing, authentication, calendar functionality, maps, AI assistance, and email reminders. Bringing these independent features into one consistent experience required structured application development.",
          points: [
            "Organizing different application modules.",
            "Maintaining consistency across user-facing features.",
            "Integrating multiple technologies into one application.",
          ],
        },
        {
          title: "Integrating External Services",
          description:
            "The application depends on external services for authentication, location functionality, mapping, and email delivery. Integrating these services required coordinating different APIs and application workflows.",
          points: [
            "Integrating Clerk authentication.",
            "Working with Geoapify and OpenStreetMap.",
            "Configuring email functionality with Nodemailer.",
          ],
        },
        {
          title: "Database-Driven Application Functionality",
          description:
            "Building a full-stack application requires reliable communication between the frontend and database. Maintaining consistent data availability is important for features that depend on stored application records.",
          points: [
            "Connecting application functionality with MongoDB.",
            "Managing database-dependent application data.",
            "Understanding the importance of production database configuration and availability.",
          ],
        },
      ],
    },
    screenshots: [
      {
        src: "/images/projects/ecosage/01-homepage.png",
        alt: "EcoSage homepage",
        caption: "Sustainable e-commerce platform",
      },
      {
        src: "/images/projects/ecosage/02-dashboard.png",
        alt: "EcoSage dashboard",
        caption: "Personalized EcoSage dashboard",
      },
      {
        src: "/images/projects/ecosage/03-feature.png",
        alt: "EcoSage feature interface",
        caption: "Platform features and functionality",
      },
      {
        src: "/images/projects/ecosage/04-results.png",
        alt: "EcoSage application interface",
        caption: "EcoSage application experience",
      },
    ],
  },

  // ==========================================================
  // INSIGHTCORE
  // ==========================================================
  {
    slug: "enterprise-predictive-analytics",
    title: "InsightCore",
    category: "Enterprise Predictive Analytics & Decision Support",
    description:
      "An enterprise-style analytics and decision-support platform combining customer segmentation, revenue intelligence, delivery-risk prediction, and customer retention analysis using the Olist Brazilian e-commerce dataset.",
    overview:
      "InsightCore is a Python and Streamlit-based analytics application developed during an internship at Developer Arena. It transforms the Olist Brazilian e-commerce dataset into customer intelligence and operational insights through interactive dashboards. The platform includes RFM-based customer segmentation, revenue contribution analysis, delivery-risk prediction, customer retention analysis, and SHAP-based prediction explanations. It combines data engineering, machine learning workflows, and business-oriented visual reporting in one application.",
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
    github:
      "https://github.com/harshdhobi3108/Enterprise-Scale-Predictive-Analytics-and-Decision-Support-System",
    liveDemo: "https://insightcore.streamlit.app",
    featured: true,
    year: "2026",
    caseStudy: {
      role: "Data Analytics & Machine Learning Developer",
      problem:
        "E-commerce datasets contain valuable information about customer purchases, payments, reviews, and order delivery. However, raw transaction records do not directly explain customer value, purchasing behavior, revenue contribution, delivery risks, or customer retention patterns. Business users need structured analytical views to interpret this information and support better decisions.",
      objective:
        "Build an interactive decision-support application that converts e-commerce data into customer-level intelligence and operational insights. The goal was to bring customer segmentation, revenue analytics, predictive workflows, and explainable analysis together in one accessible dashboard.",
      solution:
        "Developed InsightCore as a modular Python and Streamlit analytics application using the Olist Brazilian e-commerce dataset. The platform loads and processes multiple related datasets, builds customer-level analytical features, identifies customer segments using RFM metrics and business rules, analyzes revenue contribution, and provides machine-learning-based delivery and retention analysis interfaces. Plotly and Matplotlib are used to present analytical results through interactive visualizations.",
      features: [
        {
          title: "Enterprise Analytics Command Center",
          description:
            "A consolidated dashboard that presents high-level operational indicators and rule-based business insights.",
          points: [
            "Delivery risk indicator calculated from delayed-order records.",
            "Revenue risk indicator based on payment-value distribution.",
            "Customer risk proxy based on installment information.",
            "Combined custom health score and risk distribution visualization.",
            "Rule-based executive insights and recommended actions.",
          ],
        },
        {
          title: "RFM Customer Segmentation",
          description:
            "Customer-level analysis using Recency, Frequency, and Monetary metrics to organize customers into meaningful business categories.",
          points: [
            "Calculates customer recency from purchase history.",
            "Measures purchase frequency and monetary value.",
            "Uses log-transformed features and StandardScaler for K-Means analysis.",
            "Applies business rules to classify VIP, Loyal, High Potential, New, Regular, and Lost customers.",
            "Provides segment-oriented strategic recommendations.",
          ],
        },
        {
          title: "Customer Revenue Intelligence",
          description:
            "Analyzes how revenue is distributed across customer segments and individual customers.",
          points: [
            "Total customer and revenue summaries.",
            "Average customer value analysis.",
            "VIP segment revenue contribution.",
            "Segment distribution and revenue visualizations.",
            "Individual customer RFM metrics and revenue percentile.",
            "Customer contribution percentage and segment comparison.",
          ],
        },
        {
          title: "Delivery Risk Prediction",
          description:
            "A prediction interface that estimates delivery-delay probability from selected order-related input features.",
          points: [
            "Uses purchase hour, day of week, purchase month, payment value, and payment installments as prediction inputs.",
            "Loads a serialized machine-learning model and its feature configuration.",
            "Calculates delay probability using predict_proba.",
            "Displays a risk score, prediction category, and operational suggestions.",
            "Uses a configurable prediction threshold.",
          ],
        },
        {
          title: "Customer Retention Intelligence",
          description:
            "A customer-level retention analysis workflow built around historical customer behavior and future purchase activity.",
          points: [
            "Builds customer-level frequency, recency, and lifetime features.",
            "Derives spending and average order value indicators from payment records.",
            "Includes average review score as a customer feature.",
            "Creates a future-period retention target from subsequent purchase activity.",
            "Displays retention probability and customer-level risk classification.",
            "Highlights customers with higher predicted retention probability.",
          ],
        },
        {
          title: "Explainable Machine Learning",
          description:
            "A SHAP-based explanation workflow designed to show which input features contribute to an individual retention prediction.",
          points: [
            "Uses a dedicated RetentionExplainer class.",
            "Supports tree-based SHAP explanation with a general explainer fallback.",
            "Transforms input features through the configured preprocessing stage when available.",
            "Builds a feature-named explanation dataset.",
            "Displays an individual prediction waterfall visualization when explanation generation succeeds.",
          ],
        },
      ],
      technicalHighlights: [
        {
          title: "Data Loading and Preparation",
          description:
            "A reusable data-loading layer organizes multiple related Olist CSV datasets and prepares them for analytical workflows.",
          points: [
            "Loads orders, customers, order items, payments, reviews, products, and sellers datasets.",
            "Validates the raw data directory and required CSV files.",
            "Uses Pandas for data loading and transformation.",
            "Parses order timestamps and logs dataset shapes.",
            "Uses a reusable DataLoader class to separate data access from dashboard logic.",
          ],
        },
        {
          title: "RFM Feature Engineering and Segmentation",
          description:
            "Customer-level RFM metrics are engineered from order and payment records before analytical segmentation.",
          points: [
            "Aggregates payment values by order.",
            "Calculates Recency, Frequency, and Monetary metrics per customer.",
            "Derives customer tenure, average order value, and revenue percentile.",
            "Applies log transformations and StandardScaler before K-Means.",
            "Uses K-Means with four clusters as an analytical layer.",
            "Assigns named customer segments through explicit business rules rather than directly mapping K-Means cluster IDs.",
          ],
        },
        {
          title: "Machine Learning Workflows",
          description:
            "The application includes separate prediction-oriented workflows for delivery risk and customer retention analysis.",
          points: [
            "Uses serialized model artifacts through Joblib.",
            "Uses predict_proba for probability-based predictions.",
            "Includes an XGBoost-based retention training function with class-imbalance handling.",
            "Includes a separate Random Forest retention training pipeline with numeric and categorical preprocessing.",
            "Uses feature lists to align dashboard input data with model expectations.",
            "Provides configurable threshold-based classification.",
          ],
        },
        {
          title: "Analytics and Visualization",
          description:
            "Interactive dashboards present analytical results in business-oriented visual formats.",
          points: [
            "Streamlit for dashboard development.",
            "Plotly charts for segment, revenue, and risk visualization.",
            "Matplotlib for SHAP waterfall rendering.",
            "Customer-level drill-down and selection.",
            "Dashboard metrics and rule-based insight summaries.",
          ],
        },
      ],
      challenges: [
        {
          title: "Transforming Multiple Datasets into Customer-Level Intelligence",
          description:
            "The Olist dataset is distributed across multiple related CSV files. Customer analysis requires joining order, payment, review, and customer records while preserving consistent customer identifiers.",
          points: [
            "Created a reusable data-loading component.",
            "Connected customer identifiers across related datasets.",
            "Aggregated order and payment records for customer-level analysis.",
            "Prepared reusable feature-engineering functions.",
          ],
        },
        {
          title: "Designing Meaningful Customer Segments",
          description:
            "Customer value cannot be understood through a single metric. The application combines purchase recency, frequency, monetary value, and business rules to distinguish customer groups.",
          points: [
            "Engineered RFM metrics from historical purchase records.",
            "Applied feature scaling and log transformations.",
            "Added K-Means clustering as an analytical layer.",
            "Introduced explicit business rules for named customer categories.",
          ],
        },
        {
          title: "Building Customer Retention Features",
          description:
            "Retention analysis requires a distinction between historical customer behavior and subsequent purchasing activity. The training workflow uses a time-based cutoff to construct historical features and a future-period target.",
          points: [
            "Separated past and future orders using a purchase-date cutoff.",
            "Built customer features from the historical order period.",
            "Created a retention label from customer activity in the future period.",
            "Used customer-level feature alignment for dashboard predictions.",
          ],
        },
        {
          title: "Making Predictive Results Easier to Interpret",
          description:
            "Probability scores alone do not explain why a model produces a particular result. The application includes a SHAP explanation workflow to provide additional visibility into individual retention predictions.",
          points: [
            "Created a reusable SHAP explanation class.",
            "Added preprocessing support for pipeline-based models.",
            "Prepared feature names for explanation output.",
            "Integrated a waterfall visualization into the retention dashboard.",
          ],
        },
      ],
    },
    screenshots: [
      {
        src: "/images/projects/enterprise-predictive-analytics/01-dashboard.png",
        alt: "InsightCore enterprise analytics command center",
        caption: "Enterprise analytics command center",
      },
      {
        src: "/images/projects/enterprise-predictive-analytics/02-analytics.png",
        alt: "InsightCore customer segmentation and revenue analytics",
        caption: "Customer segmentation and revenue intelligence",
      },
      {
        src: "/images/projects/enterprise-predictive-analytics/03-predictions.png",
        alt: "InsightCore predictive analytics interface",
        caption: "Predictive analytics and customer intelligence",
      },
      {
        src: "/images/projects/enterprise-predictive-analytics/04-reports.png",
        alt: "InsightCore analytics reporting interface",
        caption: "Business analytics and reporting",
      },
    ],
  },
];