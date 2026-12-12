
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
  // HOTEL LUX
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
    github:
      "https://github.com/harshdhobi3108/hotel-booking-project",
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

  // CALLBRIDGE
  {
    slug: "callbridge",
    title: "CallBridge",
    category: "Video Conferencing Web Application",
    description:
      "A Zoom-inspired video conferencing web application designed to bring people together through browser-based online meetings and digital communication.",
    overview:
      "CallBridge is a modern video communication web application inspired by platforms such as Zoom. It focuses on making online meetings accessible through a browser-based experience, with a communication-oriented interface developed using Next.js, React, and TypeScript.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
    ],
    github:
      "https://github.com/harshdhobi3108/CallBridgeProject",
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

  // ECOSAGE
  {
    slug: "ecosage",
    title: "EcoSage",
    category: "AI-Powered Sustainable E-commerce",
    description:
      "An AI-powered sustainable e-commerce web application designed to connect technology with environmentally conscious shopping.",
    overview:
      "EcoSage is a full-stack sustainable e-commerce project developed during a web development internship at Tech Micra. Built with Next.js and MongoDB, the application explores how modern web technologies and AI-powered experiences can support more environmentally conscious online shopping.",
    technologies: [
      "Next.js",
      "React",
      "MongoDB",
    ],
    github:
      "https://github.com/harshdhobi3108/EcoSageProject",
    liveDemo: "https://eco-sage.vercel.app",
    featured: true,
    year: "2025",
    caseStudy: {
      role: "Full-Stack Web Developer",
      problem:
        "Traditional e-commerce experiences primarily focus on product discovery and purchasing. Making sustainability an important part of the online shopping experience requires a platform that brings environmental awareness into the digital experience.",
      objective:
        "Develop an AI-powered sustainable e-commerce application that combines a modern shopping-oriented web experience with a database-backed architecture.",
      solution:
        "Built EcoSage using Next.js, React, and MongoDB. The application explores a technology-driven approach to sustainable e-commerce, combining a modern frontend experience with backend data management and AI-oriented functionality.",
      features: [
        {
          title: "Sustainable E-commerce Experience",
          description:
            "A web application concept focused on bringing sustainability into the online shopping experience.",
          points: [
            "Environment-focused e-commerce application.",
            "Shopping-oriented user experience.",
            "Sustainability-focused product concept.",
          ],
        },
        {
          title: "AI-Powered Application",
          description:
            "AI-powered functionality forms part of the application's approach to a more informed digital shopping experience.",
          points: [
            "AI-oriented application functionality.",
            "Technology-driven sustainable shopping experience.",
            "Integration of AI concepts into a web application.",
          ],
        },
        {
          title: "Modern User Interface",
          description:
            "A modern frontend developed using the React ecosystem and Next.js.",
          points: [
            "Next.js application framework.",
            "React component-based development.",
            "Structured web application interface.",
          ],
        },
        {
          title: "Database-Backed Application",
          description:
            "MongoDB provides the database layer for the full-stack application.",
          points: [
            "MongoDB database integration.",
            "Backend data management.",
            "Full-stack application architecture.",
          ],
        },
      ],
      technicalHighlights: [
        {
          title: "Next.js and React Architecture",
          description:
            "The application uses Next.js and React to build a modern, component-based web experience.",
          points: [
            "Next.js framework.",
            "Reusable React components.",
            "Structured frontend development.",
          ],
        },
        {
          title: "MongoDB Integration",
          description:
            "MongoDB is used as the database technology within the application's full-stack architecture.",
          points: [
            "Database-backed application structure.",
            "MongoDB integration.",
            "Backend data management.",
          ],
        },
        {
          title: "AI-Oriented Application Development",
          description:
            "The project explores the use of AI-powered functionality in a sustainability-focused e-commerce application.",
          points: [
            "AI-powered application concept.",
            "Sustainable e-commerce use case.",
            "Integration of modern web technologies.",
          ],
        },
      ],
      challenges: [
        {
          title: "Combining E-commerce with Sustainability",
          description:
            "Building a sustainability-focused e-commerce experience requires balancing familiar shopping patterns with an environmental purpose.",
          points: [
            "Establishing a clear sustainability-focused application direction.",
            "Designing an experience around environmentally conscious shopping.",
            "Bringing the project concept into a modern web application.",
          ],
        },
        {
          title: "Building a Full-Stack Application",
          description:
            "Developing a maintainable application requires coordinating the frontend, backend, and database layers.",
          points: [
            "Working with the Next.js and React ecosystem.",
            "Connecting the application with MongoDB.",
            "Organizing the project as a full-stack web application.",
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
        caption: "EcoSage application dashboard",
      },
      {
        src: "/images/projects/ecosage/03-feature.png",
        alt: "EcoSage feature interface",
        caption: "Application functionality",
      },
      {
        src: "/images/projects/ecosage/04-results.png",
        alt: "EcoSage results interface",
        caption: "Application results",
      },
    ],
  },

  // ENTERPRISE PREDICTIVE ANALYTICS
  {
    slug: "enterprise-predictive-analytics",
    title: "Enterprise Predictive Analytics System",
    category: "Customer Segmentation & Revenue Analytics",
    description:
      "A customer analytics and decision-support application that analyzes a real-time dataset to identify Loyal, VIP, and Lost customers and understand customer-level revenue contribution.",
    overview:
      "Developed during an internship at Developer Arena, the Enterprise Predictive Analytics System is a Python and Streamlit-based analytics application. It works with a customer dataset to identify different customer segments, including Loyal, VIP, and Lost customers, while analyzing how much revenue individual customers contribute to the business. The application helps turn customer data into meaningful business insights through an interactive analytics interface.",
    technologies: [
      "Python",
      "Streamlit",
    ],
    github:
      "https://github.com/harshdhobi3108/Enterprise-Scale-Predictive-Analytics-and-Decision-Support-System",
    liveDemo: "https://insightcore.streamlit.app",
    featured: true,
    year: "2026",
    caseStudy: {
      role: "Data Analytics Developer",
      problem:
        "Businesses generate large amounts of customer and transaction data, but raw records alone do not clearly explain customer value or purchasing behavior. Without organized customer segmentation and revenue analysis, identifying high-value customers, loyal customers, and customers who may have been lost becomes difficult.",
      objective:
        "Develop an interactive analytics application that analyzes a customer dataset, categorizes customers into meaningful segments such as Loyal, VIP, and Lost, and provides visibility into revenue generated by individual customers.",
      solution:
        "Developed a Python and Streamlit-based analytics application that works with customer data to identify customer segments and analyze revenue contribution. The application transforms dataset information into structured business insights through dashboard visualizations and customer-level analytical views.",
      features: [
        {
          title: "Customer Segmentation",
          description:
            "Identifies different customer categories to help understand customer behavior and engagement.",
          points: [
            "Identifies Loyal customers.",
            "Highlights VIP customers.",
            "Identifies Lost customers.",
            "Organizes customer data into meaningful segments.",
          ],
        },
        {
          title: "Customer-Level Revenue Analysis",
          description:
            "Analyzes revenue contribution at the individual customer level.",
          points: [
            "Identifies revenue generated by individual customers.",
            "Supports customer-wise revenue analysis.",
            "Helps understand the contribution of different customers to business revenue.",
          ],
        },
        {
          title: "Interactive Analytics Dashboard",
          description:
            "Presents customer and revenue insights through an interactive web-based analytics interface.",
          points: [
            "Customer analytics dashboard.",
            "Segment-oriented data insights.",
            "Revenue analysis and visualizations.",
          ],
        },
        {
          title: "Business Decision Support",
          description:
            "Converts customer dataset information into insights that can support business analysis.",
          points: [
            "Helps identify high-value customer segments.",
            "Provides visibility into customer revenue contribution.",
            "Supports customer retention and business planning decisions.",
          ],
        },
      ],
      technicalHighlights: [
        {
          title: "Customer Dataset Analysis",
          description:
            "Works with customer data to organize records and generate customer-level analytical insights.",
          points: [
            "Analysis of customer dataset records.",
            "Customer-level data organization.",
            "Identification of different customer segments.",
          ],
        },
        {
          title: "Customer Segmentation Logic",
          description:
            "Uses customer data to distinguish between Loyal, VIP, and Lost customer categories.",
          points: [
            "Loyal customer identification.",
            "VIP customer identification.",
            "Lost customer identification.",
            "Segment-based customer analysis.",
          ],
        },
        {
          title: "Revenue Aggregation and Analysis",
          description:
            "Analyzes customer revenue contribution to make financial patterns easier to understand.",
          points: [
            "Customer-wise revenue calculation.",
            "Revenue contribution analysis.",
            "Business-oriented analytical summaries.",
          ],
        },
        {
          title: "Python and Streamlit Application",
          description:
            "Uses Python for data analysis and Streamlit to present analytical information through a web interface.",
          points: [
            "Python-based analytics development.",
            "Streamlit application interface.",
            "Interactive presentation of analytical insights.",
          ],
        },
      ],
      challenges: [
        {
          title: "Turning Raw Customer Data into Useful Segments",
          description:
            "Customer datasets contain individual records that need to be interpreted and organized before meaningful customer groups can be identified.",
          points: [
            "Organizing customer information for analysis.",
            "Distinguishing Loyal, VIP, and Lost customer categories.",
            "Presenting segment information in an understandable format.",
          ],
        },
        {
          title: "Understanding Customer Revenue Contribution",
          description:
            "Total business revenue does not explain how much each customer contributes individually. Customer-level analysis is needed to understand revenue distribution.",
          points: [
            "Analyzing revenue at the customer level.",
            "Understanding differences in customer contribution.",
            "Presenting revenue insights for business interpretation.",
          ],
        },
        {
          title: "Presenting Analytical Results Clearly",
          description:
            "Analytical results need to be presented in a way that makes customer and revenue patterns easier to interpret.",
          points: [
            "Structuring analytical information.",
            "Building an interactive Streamlit dashboard.",
            "Making customer insights accessible through visual reporting.",
          ],
        },
      ],
    },
    screenshots: [
      {
        src: "/images/projects/enterprise-predictive-analytics/01-dashboard.png",
        alt: "Enterprise customer analytics dashboard",
        caption: "Customer analytics dashboard",
      },
      {
        src: "/images/projects/enterprise-predictive-analytics/02-analytics.png",
        alt: "Customer segmentation and revenue analytics",
        caption: "Customer segmentation and revenue insights",
      },
      {
        src: "/images/projects/enterprise-predictive-analytics/03-predictions.png",
        alt: "Customer analytics results",
        caption: "Customer analysis results",
      },
      {
        src: "/images/projects/enterprise-predictive-analytics/04-reports.png",
        alt: "Enterprise analytics reports",
        caption: "Business analytics reporting",
      },
    ],
  },
];