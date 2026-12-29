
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
    category: "Full-Stack Hotel & Restaurant Management Platform",
    description:
      "A full-stack hospitality management platform combining hotel reservations, online payments, invoices, staff operations, and dine-in restaurant ordering through unique table QR codes.",
    overview:
      "HotelLux is a hotel and hospitality management platform designed around practical hotel and restaurant workflows. It combines a customer-facing hotel reservation experience with administrative tools for managing bookings, payments, invoices, staff operations, maintenance requests, guest services, and expenses. The platform also includes a digital QR ordering system that allows restaurant guests to scan table-specific QR codes, browse the digital menu, place food orders, and follow order progress while restaurant staff manage incoming orders through a centralized dashboard.",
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
        "Hotel and restaurant operations involve several connected workflows, including room reservations, payment processing, customer records, staff responsibilities, maintenance requests, and restaurant orders. Managing these activities independently can make information difficult to track and operational processes harder to coordinate.",
      objective:
        "Build a centralized hospitality management application that supports customer reservations, hotel administration, and dine-in restaurant operations through an integrated digital platform.",
      solution:
        "Developed HotelLux as a PHP and MySQL-based web application with customer-facing and administrative workflows. The platform connects hotel reservations, payment processing, invoices, staff permissions, operational modules, and a table-based digital QR ordering system through a centralized application architecture.",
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
            "Integrated payment and invoice workflows to support the hotel reservation lifecycle.",
          points: [
            "Razorpay payment gateway integration.",
            "Payment order creation and verification.",
            "PDF invoice generation using DOMPDF.",
          ],
        },
        {
          title: "Digital Restaurant QR Ordering",
          description:
            "A dine-in restaurant ordering experience that connects physical restaurant tables with a mobile-friendly digital menu through unique table QR codes.",
          points: [
            "Unique QR codes associated with individual restaurant tables.",
            "Guests scan a table QR code to access the digital restaurant menu.",
            "Mobile-friendly menu browsing and food item selection.",
            "Cart and checkout workflow for placing restaurant orders.",
            "Kitchen dashboard for receiving and managing incoming orders.",
            "Order status tracking throughout the preparation process.",
            "Restaurant menu and table management.",
            "QR-code-based access to the restaurant ordering experience.",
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
            "Additional modules support operational activities beyond reservations and restaurant ordering.",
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
          title: "Table-Based QR Ordering Architecture",
          description:
            "The restaurant ordering workflow connects physical restaurant tables with digital menus and centralized order management.",
          points: [
            "Unique QR identification for restaurant tables.",
            "Table-specific digital menu access.",
            "Customer cart and checkout workflow.",
            "Centralized restaurant order management.",
            "Kitchen-facing order management workflow.",
            "Restaurant table and menu administration.",
          ],
        },
        {
          title: "Kitchen and Order Management",
          description:
            "Restaurant staff can manage incoming dine-in orders through a dedicated kitchen-facing workflow.",
          points: [
            "Incoming restaurant order management.",
            "Order preparation status management.",
            "Centralized view of restaurant order activity.",
            "Staff-oriented order management workflow.",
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
            "Structured restaurant menu, table, and order data.",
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
          title: "Connecting Physical Tables with Digital Ordering",
          description:
            "A restaurant QR ordering system needs to associate a customer's digital ordering session with the correct physical table.",
          points: [
            "Created unique QR identification for restaurant tables.",
            "Connected QR scanning with table-specific menu access.",
            "Organized the customer journey around menu browsing, cart management, and checkout.",
            "Designed the workflow around dine-in restaurant ordering.",
          ],
        },
        {
          title: "Coordinating Restaurant Orders with Kitchen Operations",
          description:
            "Orders placed by restaurant guests need to reach staff in a manageable format and move through a clear preparation workflow.",
          points: [
            "Organized incoming orders through a kitchen dashboard.",
            "Provided a staff-facing order management workflow.",
            "Connected customer ordering with restaurant order handling.",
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
        alt: "HotelLux hotel homepage showing the customer-facing hotel website",
        caption: "01 — Hotel Homepage",
      },
      {
        src: "/images/projects/hotellux/02-booking.png",
        alt: "HotelLux room booking interface showing the hotel reservation experience",
        caption: "02 — Room Booking Experience",
      },
      {
        src: "/images/projects/hotellux/03-AI.png",
        alt: "HotelLux AI-powered feature interface",
        caption: "03 — AI-Powered Feature",
      },
      {
        src: "/images/projects/hotellux/04-admin-dashboard.png",
        alt: "HotelLux administrative dashboard for hotel management",
        caption: "04 — Admin Dashboard",
      },
      {
        src: "/images/projects/hotellux/05-restaurant-qr.png",
        alt: "HotelLux restaurant table QR code for accessing digital food ordering",
        caption: "05 — Scan the Restaurant QR Code",
      },
      {
        src: "/images/projects/hotellux/06-restaurant-welcome.png",
        alt: "HotelLux restaurant welcome page displayed after scanning the table QR code",
        caption: "06 — Restaurant Welcome Page",
      },
      {
        src: "/images/projects/hotellux/07-restaurant-menu.png",
        alt: "HotelLux digital restaurant menu showing available food items and menu categories",
        caption: "07 — Explore the Digital Menu",
      },
      {
        src: "/images/projects/hotellux/08-order-checkout.png",
        alt: "HotelLux restaurant checkout page showing selected food items and order details",
        caption: "08 — Review Your Order & Checkout",
      },
      {
        src: "/images/projects/hotellux/09-order-tracking.png",
        alt: "HotelLux restaurant order tracking page showing order progress",
        caption: "09 — Track Your Restaurant Order",
      },
      {
        src: "/images/projects/hotellux/10-kitchen-display.png",
        alt: "HotelLux kitchen display dashboard showing incoming restaurant orders",
        caption: "10 — Kitchen Order Display",
      },
    ],
  },

  // ==========================================================
  // CALLBRIDGE
  // ==========================================================
  {
    slug: "callbridge",
    title: "CallBridge",
    category: "Real-Time Video Conferencing Platform",
    description:
      "A full-stack video conferencing platform with instant and scheduled meetings, real-time audio and video communication, participant controls, and meeting recording management.",
    overview:
      "CallBridge is a browser-based video conferencing application built to simplify online communication and meeting management. It combines Clerk authentication with the Stream Video SDK to provide real-time meetings, meeting scheduling, invitation-based joining, participant controls, and recording management. Users can create instant meetings, organize upcoming sessions, access previous meetings, and manage saved recordings through a dedicated dashboard.",
    technologies: [
      "Next.js 14",
      "React",
      "TypeScript",
      "Clerk",
      "Stream Video SDK",
      "Tailwind CSS",
      "Vercel",
    ],
    github: "https://github.com/harshdhobi3108/CallBridgeProject",
    liveDemo: "https://callbridge-live.vercel.app",
    featured: true,
    year: "2025",
    caseStudy: {
      role: "Full-Stack Developer",
      problem:
        "Online communication requires more than a basic video call interface. Users need a convenient way to create meetings, invite participants, manage scheduled sessions, control their audio and video, and access recordings after meetings. Keeping these workflows accessible in one application can improve the overall meeting experience.",
      objective:
        "Build a browser-based video conferencing platform that brings real-time communication and meeting management together. The application should support authenticated users, instant and scheduled meetings, participant controls, and access to meeting recordings.",
      solution:
        "Developed CallBridge using Next.js 14, React, and TypeScript. Clerk handles user authentication, while the Stream Video SDK powers the real-time meeting experience. The application provides meeting creation and joining workflows, upcoming and previous meeting views, participant controls, and a dedicated recordings dashboard with playback, link sharing, and deletion functionality.",
      features: [
        {
          title: "Instant and Scheduled Meetings",
          description:
            "Meeting creation workflows allow users to start a meeting immediately or organize a session for a later time.",
          points: [
            "Create instant video meetings.",
            "Schedule meetings for a selected date and time.",
            "Generate meeting links for sharing.",
            "Join meetings through their meeting links.",
          ],
        },
        {
          title: "Real-Time Video Conferencing",
          description:
            "The Stream Video SDK powers the live audio and video meeting experience inside the application.",
          points: [
            "Real-time audio and video communication.",
            "Microphone and camera controls.",
            "Participant management interface.",
            "Meeting layout and interaction controls.",
            "Option to end a call for all participants.",
          ],
        },
        {
          title: "Meeting Management",
          description:
            "Dedicated meeting views help users organize their meeting activity.",
          points: [
            "Upcoming meetings overview.",
            "Previous meetings overview.",
            "Meeting-specific joining workflows.",
            "Personal meeting room access.",
          ],
        },
        {
          title: "Recording Management",
          description:
            "A dedicated recordings dashboard provides access to saved meeting recordings and related actions.",
          points: [
            "View available meeting recordings.",
            "Play saved recordings.",
            "Copy recording links for sharing.",
            "Delete recordings from the dashboard.",
            "Display recording timestamps and participant information.",
          ],
        },
        {
          title: "Authentication and User Access",
          description:
            "Clerk provides the authentication layer for accessing the application's meeting experience.",
          points: [
            "Clerk-based user authentication.",
            "Authenticated application experience.",
            "User profile integration.",
          ],
        },
      ],
      technicalHighlights: [
        {
          title: "Next.js Application Architecture",
          description:
            "The application uses Next.js 14, React, and TypeScript to structure its frontend and application workflows.",
          points: [
            "Next.js 14 application framework.",
            "Component-based React development.",
            "TypeScript for structured application code.",
            "Tailwind CSS for interface styling.",
          ],
        },
        {
          title: "Real-Time Communication Integration",
          description:
            "Stream Video SDK provides the underlying video communication capabilities used by the meeting interface.",
          points: [
            "Stream Video SDK integration.",
            "Meeting creation and joining workflows.",
            "Audio and video interaction controls.",
            "Participant-focused meeting experience.",
          ],
        },
        {
          title: "Authentication Integration",
          description:
            "Clerk is integrated to handle user authentication within the application.",
          points: [
            "Clerk authentication integration.",
            "User identity and session handling.",
            "Authenticated access to application workflows.",
          ],
        },
        {
          title: "Recording Workflow",
          description:
            "The application includes a dedicated interface for managing recordings associated with meetings.",
          points: [
            "Recording listing and timestamp display.",
            "Recording playback action.",
            "Recording link copying.",
            "Recording deletion functionality.",
          ],
        },
        {
          title: "Deployment",
          description:
            "The application is deployed as a publicly accessible web application.",
          points: [
            "Vercel deployment.",
            "Browser-based application access.",
            "Production web application experience.",
          ],
        },
      ],
      challenges: [
        {
          title: "Integrating Real-Time Video Communication",
          description:
            "A video conferencing application requires more than rendering a meeting screen. It needs to coordinate meeting access, participant interactions, and audio and video controls through a real-time communication service.",
          points: [
            "Integrating the Stream Video SDK.",
            "Building meeting creation and joining workflows.",
            "Connecting participant interactions with the meeting interface.",
            "Organizing meeting controls into an accessible layout.",
          ],
        },
        {
          title: "Connecting Authentication with Meeting Workflows",
          description:
            "The application needs an authentication layer that works alongside its meeting-related features and user-facing pages.",
          points: [
            "Integrating Clerk authentication.",
            "Connecting authenticated users with application workflows.",
            "Organizing the experience around user access.",
          ],
        },
        {
          title: "Managing Meeting Recordings",
          description:
            "Recordings need a separate management experience so users can find saved sessions and perform actions without navigating through individual meeting screens.",
          points: [
            "Creating a dedicated recordings dashboard.",
            "Displaying recording timestamps and participant information.",
            "Providing playback and copy-link actions.",
            "Adding recording deletion functionality.",
          ],
        },
        {
          title: "Organizing Different Meeting States",
          description:
            "Users interact with meetings at different stages, from creating or scheduling a session to joining it and reviewing previous activity.",
          points: [
            "Separating upcoming and previous meeting views.",
            "Providing instant meeting creation.",
            "Supporting scheduled meeting workflows.",
            "Maintaining a consistent meeting-focused interface.",
          ],
        },
      ],
    },
    screenshots: [
      {
        src: "/images/projects/callbridge/01-homepage.png",
        alt: "CallBridge application dashboard",
        caption: "Meeting dashboard and application overview",
      },
      {
        src: "/images/projects/callbridge/02-live-meeting.png",
        alt: "CallBridge live video meeting interface with participant controls",
        caption: "Live meeting with audio, video and participant controls",
      },
      {
        src: "/images/projects/callbridge/03-recordings.png",
        alt: "CallBridge recordings dashboard showing saved recordings and management actions",
        caption: "Recording dashboard with playback, sharing and deletion",
      },
      {
        src: "/images/projects/callbridge/04-upcoming-meetings.png",
        alt: "CallBridge upcoming meetings interface",
        caption: "Upcoming and scheduled meeting management",
      },
    ],
  },

  // ==========================================================
  // ECOSAGE
  // ==========================================================
  {
    slug: "ecosage",
    title: "EcoSage",
    category: "Full-Stack Sustainable E-commerce Platform",
    description:
      "A full-stack sustainable e-commerce platform featuring product discovery, secure authentication, Razorpay payments, customer order management, and downloadable PDF invoices.",
    overview:
      "EcoSage is a full-stack sustainable e-commerce platform developed during a web development internship at Tech Micra. It combines a modern shopping experience with customer authentication, product browsing, cart and checkout workflows, Razorpay payment integration, order tracking, and downloadable PDF invoices. Customers can manage their orders through a dedicated account area, review payment and delivery details, and download invoices for eligible paid orders. The platform also includes sustainability-focused features such as an Eco Calendar, location-based functionality, and environmental reminders.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "Tailwind CSS",
      "Clerk",
      "Razorpay",
      "PDFKit",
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
        "Building a reliable e-commerce experience involves more than displaying products. Customers need a connected journey covering product discovery, cart management, secure checkout, payment confirmation, order history, delivery information, and access to purchase documents. These workflows must work together while maintaining authenticated access to customer-specific information.",
      objective:
        "Develop a sustainability-focused e-commerce platform that combines convenient online shopping with secure customer accounts, payment processing, order management, and professional invoice generation, while retaining sustainability-focused functionality.",
      solution:
        "Developed EcoSage using Next.js, React, TypeScript, Node.js, Express.js, and MongoDB. Clerk handles customer authentication, while Razorpay supports online payments. The customer account area provides searchable and filterable order history, pagination, detailed order information, and PDF invoice downloads. The backend manages order data, payment references, invoice metadata, and authenticated invoice access. Sustainability-oriented features complement the core shopping experience.",
      features: [
        {
          title: "Sustainable Product Discovery",
          description:
            "A shopping experience designed to help customers browse and explore products through a clean, responsive storefront.",
          points: [
            "Product browsing and discovery.",
            "Structured product cards and product information.",
            "Product-focused shopping interface.",
            "Responsive layouts for different screen sizes.",
          ],
        },
        {
          title: "Shopping Cart and Checkout",
          description:
            "A connected shopping workflow that allows customers to manage selected products and proceed through checkout.",
          points: [
            "Add products to the shopping cart.",
            "Manage selected products and quantities.",
            "Review cart items before checkout.",
            "Checkout workflow with order information.",
            "Integration with the customer purchasing journey.",
          ],
        },
        {
          title: "Online Payment Integration",
          description:
            "Razorpay integration supports the online payment workflow and connects payment information with customer orders.",
          points: [
            "Razorpay payment gateway integration.",
            "Payment order and transaction references.",
            "Payment status associated with customer orders.",
            "Order and payment information available in the customer account.",
          ],
        },
        {
          title: "Customer Order Management",
          description:
            "A dedicated customer order area provides access to previous purchases and order-related information.",
          points: [
            "Authenticated customer order history.",
            "Order search using order identifiers.",
            "Order status and payment status filters.",
            "Paginated order listing.",
            "Individual order details.",
            "Delivery address and purchased product information.",
            "Order totals and payment breakdown.",
          ],
        },
        {
          title: "Digital Invoice Generation",
          description:
            "Customers can access professional PDF invoices for eligible paid orders directly from their order history.",
          points: [
            "Persistent invoice numbers and issue dates.",
            "Automatic invoice metadata creation for eligible paid orders.",
            "PDF invoice generation using PDFKit.",
            "Order-specific invoice download endpoint.",
            "Invoice details including seller, customer, order, payment, and purchased items.",
            "Subtotal, shipping, discount, and total paid breakdown.",
            "Authenticated access with order ownership verification.",
          ],
        },
        {
          title: "Authentication and Customer Security",
          description:
            "Clerk authentication connects customer identity with protected shopping and account workflows.",
          points: [
            "Clerk-based customer authentication.",
            "Authenticated API requests using user tokens.",
            "Protected customer account functionality.",
            "Customer-specific order access.",
            "Backend verification of invoice ownership.",
          ],
        },
        {
          title: "Sustainability Features",
          description:
            "Additional features extend the shopping experience with tools focused on environmentally conscious activities.",
          points: [
            "Eco Calendar for organizing important dates.",
            "Product-related expiry and activity tracking.",
            "Location-related functionality using Geoapify.",
            "Interactive maps powered by OpenStreetMap.",
            "Email reminders using Nodemailer.",
          ],
        },
        {
          title: "AI-Powered Assistance",
          description:
            "An additional assistant experience provides sustainability-oriented assistance within the platform.",
          points: [
            "AI assistant interface.",
            "Interactive user assistance experience.",
            "Sustainability-focused assistance functionality.",
          ],
        },
      ],
      technicalHighlights: [
        {
          title: "Full-Stack Application Architecture",
          description:
            "The application separates the customer-facing frontend from backend APIs and persistent data management.",
          points: [
            "Next.js, React, and TypeScript frontend.",
            "Node.js and Express.js backend.",
            "MongoDB database with Mongoose.",
            "API-based communication between frontend and backend.",
            "Environment-based application configuration.",
          ],
        },
        {
          title: "Authentication and Authorization",
          description:
            "Clerk provides customer identity and authentication, while backend authorization checks protect customer-specific resources.",
          points: [
            "Clerk authentication integration.",
            "Bearer-token-based authenticated API requests.",
            "Backend authentication middleware.",
            "Order ownership verification.",
            "Protected invoice download functionality.",
          ],
        },
        {
          title: "Payment and Order Management",
          description:
            "The backend connects payment information with persistent order records and customer-facing order workflows.",
          points: [
            "Razorpay payment integration.",
            "Order and payment reference management.",
            "Stored order and payment status.",
            "Customer-specific order retrieval.",
            "Search, filters, and paginated order history.",
            "Detailed order information retrieval.",
          ],
        },
        {
          title: "Invoice Lifecycle and PDF Generation",
          description:
            "The invoice workflow maintains persistent invoice metadata and generates downloadable documents from stored order information.",
          points: [
            "Invoice number and issue date stored with order records.",
            "Automatic issuance of missing invoice metadata for eligible paid orders.",
            "Year-based invoice numbering with a generated unique suffix.",
            "PDFKit-based PDF generation.",
            "Clerk-authenticated invoice requests.",
            "MongoDB order ownership validation.",
            "Paid-order eligibility checks.",
            "Invoice downloads reuse stored invoice metadata rather than issuing new numbers.",
          ],
        },
        {
          title: "Database and Backend Integration",
          description:
            "MongoDB and Mongoose support persistent application records and backend data workflows.",
          points: [
            "MongoDB database integration.",
            "Mongoose-based data modelling.",
            "Persistent customer order records.",
            "Stored payment and invoice metadata.",
            "Backend API integration with the frontend.",
          ],
        },
        {
          title: "External Service Integrations",
          description:
            "The platform integrates external services for payments, authentication, maps, location functionality, and email delivery.",
          points: [
            "Clerk for authentication.",
            "Razorpay for online payments.",
            "Geoapify for location-related functionality.",
            "OpenStreetMap for interactive maps.",
            "Nodemailer for email delivery.",
          ],
        },
      ],
      challenges: [
        {
          title: "Connecting the Complete E-commerce Journey",
          description:
            "A shopping application needs to maintain consistency between product selection, cart contents, checkout, payment, and order creation.",
          points: [
            "Organizing the customer shopping journey.",
            "Connecting cart and checkout workflows.",
            "Integrating Razorpay into the purchasing process.",
            "Associating payment information with order records.",
          ],
        },
        {
          title: "Building Secure Customer Order Access",
          description:
            "Customer order information must remain accessible only to the authenticated customer who owns the order.",
          points: [
            "Integrating Clerk authentication with backend APIs.",
            "Passing authenticated user tokens from the frontend.",
            "Verifying customer identity on protected endpoints.",
            "Restricting order details to their authorized owner.",
          ],
        },
        {
          title: "Implementing Reliable Invoice Management",
          description:
            "Invoice generation requires persistent identification and consistent document information. Generating a new invoice number on every download would make invoice records unreliable.",
          points: [
            "Storing invoice numbers and issue dates with order records.",
            "Automatically issuing missing invoice metadata for eligible paid orders.",
            "Keeping invoice numbering consistent across downloads.",
            "Restricting invoice generation to eligible paid orders.",
            "Verifying order ownership before providing PDF documents.",
            "Generating structured PDF invoices using PDFKit.",
          ],
        },
        {
          title: "Managing Order History at Scale",
          description:
            "Customer order history becomes difficult to navigate when multiple purchases and different order or payment states are involved.",
          points: [
            "Implementing paginated order retrieval.",
            "Adding order identifier search.",
            "Providing order status and payment status filters.",
            "Creating a dedicated order details experience.",
          ],
        },
        {
          title: "Integrating Multiple External Services",
          description:
            "The platform combines multiple third-party services, each with its own authentication, configuration, and integration requirements.",
          points: [
            "Integrating Clerk and Razorpay.",
            "Connecting location and map services.",
            "Configuring Nodemailer for email delivery.",
            "Managing service configuration through environment variables.",
          ],
        },
        {
          title: "Balancing Shopping with Sustainability",
          description:
            "The application needed to retain its sustainability-focused identity while expanding into a more complete e-commerce experience.",
          points: [
            "Maintaining sustainability-oriented product presentation.",
            "Organizing shopping and eco-related modules.",
            "Keeping the customer experience consistent.",
            "Integrating supporting features into the wider platform.",
          ],
        },
      ],
    },
    screenshots: [
      {
        src: "/images/projects/ecosage/01-homepage.png",
        alt: "EcoSage sustainable e-commerce homepage",
        caption: "01 — Sustainable E-commerce Homepage",
      },
      {
        src: "/images/projects/ecosage/02-shop.png",
        alt: "EcoSage shop page displaying sustainable products",
        caption: "02 — Product Discovery and Shopping",
      },
      {
        src: "/images/projects/ecosage/03-product-details.png",
        alt: "EcoSage product details and shopping interface",
        caption: "03 — Product Details",
      },
      {
        src: "/images/projects/ecosage/04-cart-checkout.png",
        alt: "EcoSage shopping cart and checkout experience",
        caption: "04 — Shopping Cart and Checkout",
      },
      {
        src: "/images/projects/ecosage/05-orders.png",
        alt: "EcoSage customer order history with search and filters",
        caption: "05 — Customer Order Management",
      },
      {
        src: "/images/projects/ecosage/06-order-details.png",
        alt: "EcoSage customer order details showing purchased products and payment information",
        caption: "06 — Order Details and Payment Information",
      },
      {
        src: "/images/projects/ecosage/07-invoice.png",
        alt: "EcoSage downloadable PDF invoice showing order and payment details",
        caption: "07 — Professional PDF Invoice",
      },
      {
        src: "/images/projects/ecosage/08-ai-assistant.png",
        alt: "EcoSage AI assistant interface providing sustainability-focused assistance",
        caption: "08 — AI-Powered Eco Assistant",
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

    // ==========================================================
  // OPTIPIXEL
  // ==========================================================
  {
    slug: "optipixel",
    title: "OptiPixel",
    category: "Full-Stack Image Management & Creative Workspace Platform",
    description:
      "A full-stack image management platform for uploading and organizing visual assets, protecting project workspaces, collaborating through role-based access, and managing cloud storage subscriptions.",
    overview:
      "OptiPixel is a cloud-based image management and creative workspace platform designed to help individuals and teams organize their visual assets in one place. Users can upload and manage images, create dedicated workspaces, monitor cloud storage usage, and protect private projects. The platform also supports team collaboration through email invitations and role-based access control, allowing workspace owners to manage editors and viewers. Built with React, Node.js, Express, and MongoDB, OptiPixel integrates AWS S3 for cloud image storage, Sharp for image processing, Google OAuth and JWT-based authentication, and Razorpay for subscription management.",
    technologies: [
      "React 18",
      "JavaScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "AWS S3",
      "Multer",
      "Sharp",
      "JWT",
      "Google OAuth",
      "Razorpay",
      "Nodemailer",
      "Vercel",
    ],
    github: "https://github.com/harshdhobi3108/OptiPixel",
    liveDemo: "https://optipixelapp.vercel.app/",
    featured: true,
    year: "2026",
    caseStudy: {
      role: "Full-Stack Developer",
      problem:
        "Managing visual assets across multiple projects can become difficult when files are scattered across different storage locations and collaboration tools. Teams also need a structured way to organize project images, control access to private workspaces, monitor storage consumption, and collaborate without compromising workspace security.",
      objective:
        "Build a centralized image management and creative workspace platform that combines cloud-based image storage, project organization, secure workspace access, team collaboration, and subscription-based storage management in one application.",
      solution:
        "Developed OptiPixel as a full-stack web application using React for the frontend and Node.js with Express.js for backend APIs. MongoDB and Mongoose manage user accounts, workspace records, image metadata, memberships, and subscription information. AWS S3 handles cloud image storage, while Multer and Sharp support upload handling and image validation. The platform includes JWT-based authentication, Google OAuth, password-protected workspaces, invitation-based collaboration, role-based permissions, and Razorpay subscription integration.",
      features: [
        {
          title: "Image Management & Cloud Storage",
          description:
            "A centralized image management experience that allows users to upload, organize, and manage visual assets through cloud storage.",
          points: [
            "Upload JPG, PNG, and WebP images.",
            "Cloud-based image storage using AWS S3.",
            "Organize uploaded images inside dedicated workspaces.",
            "View image information and upload metadata.",
            "Track individual image sizes and total storage consumption.",
            "Manage uploaded images through the application dashboard.",
          ],
        },
        {
          title: "Workspace Organization",
          description:
            "Dedicated workspaces help users separate visual assets according to projects and organizational requirements.",
          points: [
            "Create and manage multiple workspaces.",
            "Organize images inside individual workspaces.",
            "Access workspace-specific image collections.",
            "Manage workspace information.",
            "Support private workspace access.",
          ],
        },
        {
          title: "Password-Protected Workspaces",
          description:
            "Workspace owners can add an additional layer of protection to private project spaces.",
          points: [
            "Enable password protection for individual workspaces.",
            "Require workspace unlocking before accessing protected content.",
            "Securely validate workspace passwords.",
            "Restrict access after leaving a protected workspace.",
            "Apply temporary protection against repeated unsuccessful unlock attempts.",
          ],
        },
        {
          title: "Team Collaboration & Invitations",
          description:
            "Workspace owners can invite other users to collaborate and manage access through defined membership roles.",
          points: [
            "Invite collaborators through email.",
            "Support Owner, Editor, and Viewer workspace roles.",
            "Manage workspace membership.",
            "Provide invitation acceptance and rejection workflows.",
            "Use invitation-based access to join shared workspaces.",
            "Control workspace access according to assigned permissions.",
          ],
        },
        {
          title: "Authentication & Account Security",
          description:
            "The application provides authenticated access through email-based authentication and Google OAuth.",
          points: [
            "Email-based user authentication.",
            "Google OAuth integration.",
            "JWT-based authentication.",
            "HTTP-only authentication cookies.",
            "Protected application routes and backend endpoints.",
            "Authenticated access to personal and shared workspaces.",
          ],
        },
        {
          title: "Subscription & Storage Management",
          description:
            "Subscription plans provide different cloud storage allowances and connect account upgrades with Razorpay payment workflows.",
          points: [
            "Free plan with 500 MB storage.",
            "Pro plan with 5 GB storage.",
            "Business plan with 20 GB storage.",
            "Monthly and yearly subscription options.",
            "Razorpay subscription integration.",
            "Track storage usage against the account's storage allowance.",
            "Synchronize subscription status with the backend.",
          ],
        },
      ],
      technicalHighlights: [
        {
          title: "Full-Stack Application Architecture",
          description:
            "OptiPixel uses a separate React frontend and Express backend connected through API endpoints, with MongoDB providing persistent application data.",
          points: [
            "React 18 frontend application.",
            "React Router for client-side navigation.",
            "Node.js and Express.js backend.",
            "MongoDB database with Mongoose models.",
            "Organized backend routes and middleware.",
            "Environment-based application configuration.",
          ],
        },
        {
          title: "Cloud Image Storage & Processing",
          description:
            "The image pipeline combines upload handling, image validation, processing, metadata management, and cloud storage.",
          points: [
            "AWS S3 integration for persistent image storage.",
            "Multer for multipart file upload handling.",
            "Sharp for image processing and validation.",
            "Support for JPG, PNG, and WebP formats.",
            "Upload size and file type validation.",
            "Image metadata and storage usage management.",
          ],
        },
        {
          title: "Authentication & Protected Access",
          description:
            "Authentication and authorization mechanisms protect user accounts, application routes, and workspace resources.",
          points: [
            "JWT-based authentication.",
            "HTTP-only cookie-based access tokens.",
            "Google OAuth integration.",
            "Backend authentication middleware.",
            "Protected workspace and user operations.",
            "Role-aware access to shared workspace resources.",
          ],
        },
        {
          title: "Workspace Security",
          description:
            "Password-protected workspaces introduce an additional access-control layer beyond normal account authentication.",
          points: [
            "Individual workspace protection settings.",
            "Secure password hashing and verification.",
            "Temporary workspace unlock sessions.",
            "Unlock protection against repeated failed attempts.",
            "Workspace access validation on protected operations.",
          ],
        },
        {
          title: "Invitation & Collaboration Workflow",
          description:
            "The collaboration system connects workspace membership, email invitations, invitation validation, and role-based permissions.",
          points: [
            "Email-based workspace invitations.",
            "Secure invitation token validation.",
            "Invitation expiration handling.",
            "Owner and collaborator membership management.",
            "Viewer and Editor permission levels.",
            "Workspace access based on membership and permissions.",
          ],
        },
        {
          title: "Subscription Lifecycle Integration",
          description:
            "Razorpay subscription workflows connect external payment provider status with the application's internal account plan and storage allowance.",
          points: [
            "Razorpay subscription creation.",
            "Subscription verification.",
            "Backend subscription synchronization.",
            "Webhook-based subscription event handling.",
            "Monthly and yearly billing intervals.",
            "Account plan and storage allowance management.",
          ],
        },
        {
          title: "Deployment & External Services",
          description:
            "The application integrates cloud infrastructure and external services to support its core platform workflows.",
          points: [
            "Frontend deployment on Vercel.",
            "Backend API deployment on Vercel.",
            "MongoDB database connectivity.",
            "AWS S3 cloud storage integration.",
            "Razorpay payment integration.",
            "Email service integration for account and collaboration workflows.",
          ],
        },
      ],
      challenges: [
        {
          title: "Building a Reliable Cloud Image Management System",
          description:
            "Image management requires more than accepting file uploads. The application needs to validate uploaded files, store them reliably, maintain metadata, and keep account storage usage consistent.",
          points: [
            "Integrated Multer for upload handling.",
            "Used Sharp for image validation and processing.",
            "Connected uploaded assets with AWS S3 storage.",
            "Maintained image metadata in MongoDB.",
            "Implemented storage usage tracking.",
            "Organized uploaded assets around individual workspaces.",
          ],
        },
        {
          title: "Implementing Secure Workspace Protection",
          description:
            "Normal account authentication does not always provide enough separation for private project workspaces. An additional protection mechanism was required to control access to individual workspaces.",
          points: [
            "Implemented workspace-level password protection.",
            "Added secure password verification.",
            "Introduced temporary workspace unlock sessions.",
            "Added protection against repeated failed unlock attempts.",
            "Connected workspace protection with protected application routes.",
          ],
        },
        {
          title: "Designing Role-Based Collaboration",
          description:
            "Shared workspaces require different permission levels so collaborators can access project resources without automatically receiving owner-level control.",
          points: [
            "Designed workspace membership around defined roles.",
            "Implemented Owner, Editor, and Viewer access levels.",
            "Created email invitation workflows.",
            "Added invitation validation and expiration handling.",
            "Connected membership permissions with workspace access.",
          ],
        },
        {
          title: "Synchronizing Subscription and Storage Information",
          description:
            "Subscription information exists both within the payment provider and the application's database. Keeping the account's plan, subscription status, and storage allowance consistent requires reliable verification and synchronization.",
          points: [
            "Integrated Razorpay subscription workflows.",
            "Connected subscription verification with backend records.",
            "Implemented subscription synchronization.",
            "Added webhook-based subscription event handling.",
            "Associated subscription plans with storage allowances.",
            "Supported monthly and yearly billing options.",
          ],
        },
        {
          title: "Connecting Multiple External Services",
          description:
            "The platform depends on several external services, each with its own configuration and integration requirements. These services need to work together across authentication, storage, payments, and email workflows.",
          points: [
            "Integrated AWS S3 for image storage.",
            "Connected Google OAuth for authentication.",
            "Integrated Razorpay for subscriptions.",
            "Configured email delivery for invitations and account workflows.",
            "Managed service credentials through environment variables.",
            "Configured frontend and backend communication for deployment.",
          ],
        },
      ],
    },
    
    screenshots: [
      {
        src: "/images/projects/optipixel/01-homepage.png",
        alt: "OptiPixel homepage showcasing the cloud-based image management platform.",
        caption: "OptiPixel — Website Homepage",
      },
      {
        src: "/images/projects/optipixel/02-login.png",
        alt: "OptiPixel authentication interface with secure login options.",
        caption: "Authentication & Login",
      },
      {
        src: "/images/projects/optipixel/03-dashboard.png",
        alt: "OptiPixel dashboard displaying the user's image management overview.",
        caption: "Personal Dashboard",
      },
      {
        src: "/images/projects/optipixel/04-workspace.png",
        alt: "OptiPixel workspace interface for organizing project assets.",
        caption: "Workspace Management",
      },
      {
        src: "/images/projects/optipixel/05-image-collection.png",
        alt: "OptiPixel image collection displaying uploaded visual assets.",
        caption: "Image Collection",
      },
      {
        src: "/images/projects/optipixel/06-storage-capacity.png",
        alt: "OptiPixel storage usage interface showing used and available capacity.",
        caption: "Storage Usage & Capacity",
      },
      {
        src: "/images/projects/optipixel/07-subscription.png",
        alt: "OptiPixel subscription page showing available pricing plans.",
        caption: "Subscription & Pricing",
      },
      {
        src: "/images/projects/optipixel/08-protected-workspace.png",
        alt: "OptiPixel protected workspace password unlock interface.",
        caption: "Protected Workspace Access",
      },
      {
        src: "/images/projects/optipixel/09-share-workspace.png",
        alt: "OptiPixel workspace sharing interface for inviting collaborators.",
        caption: "Workspace Sharing & Collaboration",
      },
    ],
  },
];
