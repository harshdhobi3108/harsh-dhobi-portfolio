# Harsh Dhobi | Software Engineer & Full-Stack Developer

A personal portfolio showcasing my software engineering projects, technical skills, professional experience, and approach to building practical digital solutions.

\<p align="center">   \<a href="[https://harshdhobi.vercel.app/](https://harshdhobi.vercel.app/)">\<strong>Live Portfolio\</strong>\</a>   \&nbsp; · \&nbsp;   \<a href="[https://github.com/harshdhobi3108](https://github.com/harshdhobi3108)">\<strong>GitHub\</strong>\</a>   \&nbsp; · \&nbsp;   \<a href="[https://www.linkedin.com/in/harshdhobi/](https://www.linkedin.com/in/harshdhobi/)">\<strong>LinkedIn\</strong>\</a>   \&nbsp; · \&nbsp;   \<a href="mailto\:harshdhobi31\@gmail.com">\<strong>Contact\</strong>\</a> \</p>

---

## Overview

I'm **Harsh Dhobi**, a Computer Engineering graduate from CHARUSAT, Gujarat, India, focused on software engineering and full-stack application development.

I enjoy designing and developing applications that combine thoughtful user experiences with reliable backend systems. My work spans full-stack web development, API design, database management, cloud integrations, authentication systems, payment workflows, and data-driven applications.

This portfolio brings together selected projects, technical capabilities, professional experience, and educational background in one place.

**Portfolio:** [https://harshdhobi.vercel.app/](https://harshdhobi.vercel.app/)

## Portfolio Features

- **Personal Introduction** — Professional overview, background, and development interests.
- **Project Showcase** — Selected software projects with individual case studies, technical details, and screenshots.
- **Technical Skills** — Organized technologies across programming, frontend, backend, databases, integrations, and data science.
- **Professional Experience** — Internship experience and responsibilities.
- **Education** — Academic background and qualifications.
- **Certifications** — Relevant certifications and completed learning.
- **Contact Form** — Server-side validated contact form with email delivery through Resend.
- **Responsive Interface** — Layouts designed for desktop, tablet, and mobile devices.
- **Motion & Interactions** — Subtle animations with consideration for reduced-motion preferences.
- **SEO Foundations** — Metadata, Open Graph configuration, sitemap, and robots directives.
- **Resume Access** — Downloadable resume.

## Featured Projects

The portfolio showcases five projects covering different areas of software development.

### 01. OptiPixel

**Cloud-Based Image Management & Collaboration Platform**

A full-stack application for uploading, organizing, managing, and sharing visual assets through dedicated workspaces.

Key capabilities:

- Cloud image uploads and storage management.
- Workspace creation and image organization.
- Image validation and processing.
- Password-protected workspaces.
- Workspace invitations and role-based collaboration.
- Email and Google authentication.
- Razorpay subscription and storage management.

**Technology Stack:** React 18, JavaScript, React Router, Node.js, Express.js, MongoDB, Mongoose, AWS S3, Multer, Sharp, JWT, Google OAuth, Razorpay, Nodemailer.

- [Live Application](https://optipixelapp.vercel.app/)
- [GitHub Repository](https://github.com/harshdhobi3108/OptiPixel)

### 02. HotelLux

**Full-Stack Hotel & Restaurant Management Platform**

A hospitality management application that brings hotel reservations, restaurant ordering, payments, and administrative operations together.

Key capabilities:

- Hotel room browsing and reservation management.
- Online payment integration.
- PDF invoice generation.
- Role-based staff administration.
- Restaurant digital menus and table-specific QR ordering.
- Kitchen order management.
- Guest services, maintenance requests, and expense tracking.

**Technology Stack:** PHP, MySQL, JavaScript, HTML, CSS, Razorpay, Composer, DOMPDF, PHPMailer.

- [GitHub Repository](https://github.com/harshdhobi3108/hotel-booking-project)

### 03. CallBridge

**Real-Time Video Conferencing Platform**

A browser-based video conferencing application supporting instant and scheduled meetings with integrated real-time audio and video communication.

Key capabilities:

- Instant meeting creation and joining.
- Meeting scheduling.
- Real-time audio and video communication.
- Participant and meeting controls.
- Recording management.

**Technology Stack:** Next.js, React, TypeScript, Clerk, Stream Video SDK, Tailwind CSS, Vercel.

- [Live Application](https://callbridge-live.vercel.app/)
- [GitHub Repository](https://github.com/harshdhobi3108/CallBridgeProject)

### 04. EcoSage

**Sustainable E-commerce Platform**

A full-stack e-commerce application focused on sustainable products and digital shopping workflows.

Key capabilities:

- Product discovery and shopping workflows.
- User authentication.
- Order and payment management.
- Razorpay integration.
- PDF invoice generation.
- Location-based functionality.
- Email notifications and reminders.

**Technology Stack:** Next.js, React, TypeScript, Node.js, Express.js, MongoDB, Mongoose, Tailwind CSS, Clerk, Razorpay, PDFKit, Geoapify API, OpenStreetMap, Nodemailer.

- [Live Application](https://eco-sage.vercel.app/)
- [GitHub Repository](https://github.com/harshdhobi3108/EcoSageProject)

### 05. InsightCore

**Data Analytics & Predictive Decision Support System**

A data analytics application built around the Olist Brazilian e-commerce dataset to explore business performance, customer behavior, and predictive insights.

Key capabilities:

- Revenue and business performance analysis.
- RFM-based customer segmentation.
- Delivery risk prediction.
- Customer retention prediction.
- Machine learning model evaluation.
- Explainable model insights using SHAP.
- Interactive analytical visualizations.

**Technology Stack:** Python, Streamlit, Pandas, NumPy, Scikit-learn, XGBoost, SHAP, Joblib, Plotly, Matplotlib.

- [Live Application](https://insightcore.streamlit.app/)
- [GitHub Repository](https://github.com/harshdhobi3108/Enterprise-Scale-Predictive-Analytics-and-Decision-Support-System)

---

## Technology Stack

The portfolio is built using the following technologies:

| Category             | Technologies       |
| -------------------- | ------------------ |
| Framework            | Next.js 16         |
| UI Library           | React 19           |
| Programming Language | TypeScript         |
| Styling              | Tailwind CSS 4     |
| UI Components        | Base UI, shadcn/ui |
| Animations           | Motion             |
| Icons                | Lucide React       |
| Form Validation      | Zod                |
| Email Integration    | Resend             |
| Deployment           | Vercel             |
| Code Quality         | ESLint             |

## Application Structure

The project follows a component-based architecture with centralized data modules for maintaining portfolio content.

```text
harsh-dhobi-portfolio/
│
├── public/
│   ├── images/
│   │   └── projects/
│   ├── profile.jpg
│   └── resume.pdf
│
├── src/
│   ├── app/
│   │   ├── about/
│   │   ├── contact/
│   │   ├── experience/
│   │   ├── projects/
│   │   ├── skills/
│   │   ├── api/
│   │   │   └── contact/
│   │   │       └── route.ts
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── globals.css
│   │
│   ├── components/
│   │   ├── contact-form.tsx
│   │   ├── project-gallery.tsx
│   │   ├── reveal.tsx
│   │   ├── site-footer.tsx
│   │   └── site-header.tsx
│   │
│   └── data/
│       ├── site.ts
│       ├── projects.ts
│       ├── experience.ts
│       └── skills.ts
│
├── .gitignore
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md
```

## Getting Started

Follow these instructions to run the project locally.

### Prerequisites

- Node.js 22 or a compatible version.
- npm.
- Git.

### 1. Clone the repository

```bash
git clone https://github.com/harshdhobi3108/harsh-dhobi-portfolio.git
```

### 2. Navigate to the project directory

```bash
cd harsh-dhobi-portfolio
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env.local` file in the project root.

```env
RESEND_API_KEY=your_resend_api_key
CONTACT_TO_EMAIL=your_email@example.com
CONTACT_FROM_EMAIL=your_verified_sender_email
```

| Variable             | Description                                      |
| -------------------- | ------------------------------------------------ |
| `RESEND_API_KEY`     | API key used to send emails through Resend.      |
| `CONTACT_TO_EMAIL`   | Email address that receives portfolio enquiries. |
| `CONTACT_FROM_EMAIL` | Verified sender address configured in Resend.    |

**Important:** Keep environment variables private. Never commit API keys or credentials to the repository.

### 5. Start the development server

```bash
npm run dev
```

Open the application at:

[http://localhost:3000](http://localhost:3000)

## Available Scripts

| Command         | Description                            |
| --------------- | -------------------------------------- |
| `npm run dev`   | Starts the Next.js development server. |
| `npm run build` | Creates an optimized production build. |
| `npm run start` | Starts the production server.          |
| `npm run lint`  | Runs ESLint checks.                    |

## Contact Form & API

The portfolio includes a server-side contact endpoint:

```text
POST /api/contact
```

The endpoint uses:

- **Zod** for server-side input validation.
- **Resend** for email delivery.
- Request content-type and body-size validation.
- Basic per-instance request rate limiting.
- Structured JSON responses for success and error states.

The contact form requires the environment variables described above.

## Deployment

The portfolio is deployed on [Vercel](https://vercel.com/).

**Live website:** [https://harshdhobi.vercel.app/](https://harshdhobi.vercel.app/)

To deploy your own instance:

1. Fork or clone the repository.
2. Import the repository into Vercel.
3. Configure the required environment variables.
4. Deploy the application.

For additional configuration details, refer to the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying).

## Connect With Me

I'm open to discussing software engineering, full-stack development, interesting projects, and professional opportunities.

| Platform  | Link                                                                  |
| --------- | --------------------------------------------------------------------- |
| Portfolio | [harshdhobi.vercel.app](https://harshdhobi.vercel.app/)               |
| GitHub    | [github.com/harshdhobi3108](https://github.com/harshdhobi3108)        |
| LinkedIn  | [linkedin.com/in/harshdhobi](https://www.linkedin.com/in/harshdhobi/) |
| Email     | [harshdhobi31@gmail.com](mailto\:harshdhobi31@gmail.com)              |

**Location:** Gujarat, India

**Availability:** Open to opportunities.

---

\<p align="center">
&#x20; Designed and developed by \<strong>Harsh Dhobi\</strong>
&#x20; \<br />
&#x20; \<sub>© 2026 Harsh Dhobi. All rights reserved.\</sub>
\</p>
