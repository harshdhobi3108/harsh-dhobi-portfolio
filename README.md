# Harsh Dhobi — Software Engineer & Full-Stack Developer

A personal portfolio built with Next.js and TypeScript, showcasing my software engineering projects, technical skills, professional experience, and approach to building practical digital solutions.

<p align="center">
  <a href="https://harshdhobi.vercel.app"><strong>Live Portfolio</strong></a>
  &nbsp; · &nbsp;
  <a href="https://github.com/harshdhobi3108">GitHub</a>
  &nbsp; · &nbsp;
  <a href="https://www.linkedin.com/in/harshdhobi/">LinkedIn</a>
  &nbsp; · &nbsp;
  <a href="mailto:harshdhobi31@gmail.com">Contact</a>
</p>

---

## Overview

I'm **Harsh Dhobi**, a Computer Engineering graduate from CHARUSAT, Gujarat, India, focused on software engineering and full-stack application development.

I enjoy building applications that combine thoughtful user experiences with reliable backend systems. My work spans full-stack web development, API design, database management, cloud integrations, authentication systems, payment workflows, and data-driven applications.

This portfolio brings together my selected projects, technical capabilities, professional experience, and educational background.

## Portfolio Highlights

- **Project Case Studies** — Detailed project descriptions, technical decisions, features, and screenshots.
- **Technical Skills** — Organized technologies across programming, frontend, backend, databases, cloud, and data science.
- **Professional Experience** — Internship experience and responsibilities.
- **Education & Certifications** — Academic background and professional learning.
- **Contact Form** — Server-side validation and email delivery through Resend.
- **Responsive Design** — Interfaces designed for desktop, tablet, and mobile.
- **Motion & Interactions** — Subtle animations with reduced-motion considerations.
- **SEO Foundations** — Metadata, Open Graph configuration, sitemap, and robots directives.
- **Resume Access** — Downloadable resume.

---

## Featured Projects

### 01. OptiPixel

**Cloud-Based Image Management & Collaboration Platform**

A full-stack application for uploading, organizing, managing, and sharing visual assets through dedicated workspaces.

**Key Features**
- Cloud image uploads and storage management.
- Workspace creation and image organization.
- Image validation and processing.
- Password-protected workspaces.
- Workspace invitations and role-based collaboration.
- Email and Google authentication.
- Razorpay subscription and storage management.

**Technology Stack:** React, JavaScript, React Router, Node.js, Express.js, MongoDB, Mongoose, AWS S3, Multer, Sharp, JWT, Google OAuth, Razorpay, Nodemailer.

**Links:** [Live Application](https://optipixelapp.vercel.app/) · [GitHub Repository](https://github.com/harshdhobi3108/OptiPixel)

### 02. HotelLux

**Full-Stack Hotel & Restaurant Management Platform**

A hospitality management application combining hotel reservations, restaurant ordering, payments, and administrative operations.

**Key Features**
- Hotel room browsing and reservation management.
- Online payment integration.
- PDF invoice generation.
- Role-based staff administration.
- Digital restaurant menus and table-specific QR ordering.
- Kitchen order management.
- Guest services, maintenance requests, and expense tracking.

**Technology Stack:** PHP, MySQL, JavaScript, HTML, CSS, Razorpay, Composer, DOMPDF, PHPMailer.

**Link:** [GitHub Repository](https://github.com/harshdhobi3108/hotel-booking-project)

### 03. CallBridge

**Real-Time Video Conferencing Platform**

A browser-based video conferencing application supporting instant and scheduled meetings with integrated real-time audio and video communication.

**Key Features**
- Instant meeting creation and joining.
- Meeting scheduling.
- Real-time audio and video communication.
- Participant and meeting controls.
- Recording management.

**Technology Stack:** Next.js, React, TypeScript, Clerk, Stream Video SDK, Tailwind CSS.

**Links:** [Live Application](https://callbridge-live.vercel.app/) · [GitHub Repository](https://github.com/harshdhobi3108/CallBridgeProject)

### 04. EcoSage

**Sustainable E-commerce Platform**

A full-stack e-commerce application focused on sustainable products and digital shopping workflows.

**Key Features**
- Product discovery and shopping workflows.
- User authentication.
- Order and payment management.
- Razorpay integration.
- PDF invoice generation.
- Location-based functionality.
- Email notifications and reminders.

**Technology Stack:** Next.js, React, TypeScript, Node.js, Express.js, MongoDB, Mongoose, Tailwind CSS, Clerk, Razorpay, PDFKit, Geoapify API, OpenStreetMap, Nodemailer.

**Links:** [Live Application](https://eco-sage.vercel.app/) · [GitHub Repository](https://github.com/harshdhobi3108/EcoSageProject)

### 05. InsightCore

**Data Analytics & Predictive Decision Support System**

A data analytics application built around the Olist Brazilian e-commerce dataset to explore business performance, customer behavior, and predictive insights.

**Key Features**
- Revenue and business performance analysis.
- RFM-based customer segmentation.
- Delivery risk prediction.
- Customer retention prediction.
- Machine learning model evaluation.
- Explainable model insights using SHAP.
- Interactive analytical visualizations.

**Technology Stack:** Python, Streamlit, Pandas, NumPy, Scikit-learn, XGBoost, SHAP, Joblib, Plotly, Matplotlib.

**Links:** [Live Application](https://insightcore.streamlit.app/) · [GitHub Repository](https://github.com/harshdhobi3108/Enterprise-Scale-Predictive-Analytics-and-Decision-Support-System)

---

## Technology Stack

| Category | Technologies |
|---|---|
| Framework | Next.js 16 |
| UI Library | React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS 4 |
| UI Components | Base UI, shadcn/ui |
| Animations | Motion |
| Icons | Lucide React |
| Validation | Zod |
| Email | Resend |
| Deployment | Vercel |
| Code Quality | ESLint |

## Project Structure

```text
harsh-dhobi-portfolio/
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

### Prerequisites

- Node.js 22 or a compatible version.
- npm.
- Git.

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/harshdhobi3108/harsh-dhobi-portfolio.git
```

**2. Navigate to the project directory**

```bash
cd harsh-dhobi-portfolio
```

**3. Install dependencies**

```bash
npm install
```

**4. Configure environment variables**

Create a `.env.local` file in the project root:

```env
RESEND_API_KEY=your_resend_api_key
CONTACT_TO_EMAIL=your_email@example.com
CONTACT_FROM_EMAIL=your_verified_sender_email
```

| Variable | Description |
|---|---|
| `RESEND_API_KEY` | API key used for sending emails through Resend. |
| `CONTACT_TO_EMAIL` | Email address that receives portfolio enquiries. |
| `CONTACT_FROM_EMAIL` | Verified sender address configured in Resend. |

Keep credentials private. Never commit API keys or secrets to the repository.

**5. Start the development server**

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the development server. |
| `npm run build` | Creates an optimized production build. |
| `npm run start` | Starts the production server. |
| `npm run lint` | Runs ESLint checks. |

## Contact API

The portfolio provides a server-side contact endpoint:

```http
POST /api/contact
```

The endpoint includes:

- Zod-based server-side input validation.
- Resend email delivery.
- Request content-type validation.
- Request body-size validation.
- Basic per-instance rate limiting.
- Structured JSON responses.

The contact endpoint requires the environment variables described above.

## Deployment

The portfolio is deployed using [Vercel](https://vercel.com/).

**Live Website:** [https://harshdhobi.vercel.app/](https://harshdhobi.vercel.app/)

To deploy your own instance:

1. Fork or clone the repository.
2. Import the repository into Vercel.
3. Configure the required environment variables.
4. Deploy the application.

For more information, refer to the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying).

## Connect

I'm open to discussing software engineering, full-stack development, interesting projects, and professional opportunities.

- **Portfolio:** [harshdhobi.vercel.app](https://harshdhobi.vercel.app/)
- **GitHub:** [github.com/harshdhobi3108](https://github.com/harshdhobi3108)
- **LinkedIn:** [linkedin.com/in/harshdhobi](https://www.linkedin.com/in/harshdhobi/)
- **Email:** [harshdhobi31@gmail.com](mailto:harshdhobi31@gmail.com)

**Location:** Gujarat, India  
**Availability:** Open to opportunities.

---

<p align="center">
  Designed and developed by <strong>Harsh Dhobi</strong>
  <br />
  <sub>© 2026 Harsh Dhobi. All rights reserved.</sub>
</p>
