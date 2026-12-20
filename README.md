# Harsh Dhobi — Personal Portfolio

A personal portfolio showcasing my projects, technical skills, experience, and journey as a software developer.

🌐 **Live Website:** [harshdhobi.vercel.app](https://harshdhobi.vercel.app/)

## About

Hi, I'm **Harsh Dhobi**, a Computer Engineering graduate from CHARUSAT, Gujarat, India.

I enjoy building modern, scalable, and user-focused applications that solve real-world problems. My interests include full-stack development, software engineering, and data-driven applications.

This portfolio highlights my work, technical capabilities, and the projects I've built.

## Features

- **Modern Design** — Premium dark-themed interface with violet accents.
- **Responsive Layout** — Optimized for desktop, tablet, and mobile.
- **Project Showcase** — Detailed project pages with case studies and screenshots.
- **About Section** — Education, background, and development approach.
- **Skills & Technologies** — Organized overview of my technical skills.
- **Experience** — Internship experience and professional contributions.
- **Contact Form** — Integrated contact form powered by Resend.
- **Animations** — Smooth scroll-based animations with reduced-motion support.
- **SEO Optimized** — Metadata, sitemap, and robots configuration.
- **Resume Download** — Direct access to my CV.

## Tech Stack

| Category | Technologies |
|---|---|
| Framework | Next.js 16 |
| Library | React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS 4 |
| UI Components | Base UI, shadcn/ui |
| Animations | Motion |
| Icons | Lucide React |
| Form Validation | Zod |
| Email Service | Resend |
| Deployment | Vercel |

## Featured Projects

### 1. HotelLux
**Full-Stack Hotel & Restaurant Management Platform**

A hospitality management platform combining hotel reservations, online payments, invoice generation, staff operations, and restaurant ordering through unique table QR codes.

- Technologies: PHP, MySQL, JavaScript, HTML, CSS, Razorpay.
- [GitHub Repository](https://github.com/harshdhobi3108/hotel-booking-project)

### 2. CallBridge
**Real-Time Video Conferencing Platform**

A video conferencing application supporting instant and scheduled meetings, real-time audio/video communication, participant controls, and recording management.

- Technologies: Next.js, React, TypeScript, Clerk, Stream Video, Tailwind CSS.
- [Live Demo](https://callbridge-live.vercel.app)
- [GitHub Repository](https://github.com/harshdhobi3108/CallBridgeProject)

### 3. EcoSage
**Full-Stack Sustainable E-commerce Platform**

A sustainable e-commerce application featuring product discovery, authentication, Razorpay payments, order management, and downloadable PDF invoices.

- Technologies: Next.js, React, TypeScript, MongoDB, Clerk, Razorpay.
- [Live Demo](https://eco-sage.vercel.app)
- [GitHub Repository](https://github.com/harshdhobi3108/EcoSageProject)

### 4. InsightCore
**Enterprise Predictive Analytics & Decision Support System**

An analytics platform built around the Olist Brazilian e-commerce dataset, featuring customer segmentation, revenue intelligence, delivery risk prediction, and customer retention analysis.

- Technologies: Python, Machine Learning, Streamlit, Pandas, Scikit-learn, SHAP.
- [Live Demo](https://insightcore.streamlit.app)
- [GitHub Repository](https://github.com/harshdhobi3108/Enterprise-Scale-Predictive-Analytics-and-Decision-Support-System)

## Getting Started

Follow these steps to run the portfolio locally.

### Prerequisites

- Node.js 22 or compatible version
- npm
- Git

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

Create a `.env.local` file in the root directory:

```env
RESEND_API_KEY=your_resend_api_key
CONTACT_TO_EMAIL=your_email@example.com
```

Replace the values with your actual credentials.

**5. Start the development server**

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Build the production application |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |

## Project Structure

```text
harsh-dhobi-portfolio/
│
├── public/
│   ├── profile.jpg
│   ├── resume.pdf
│   └── project-assets/
│
├── src/
│   ├── app/
│   │   ├── about/
│   │   ├── contact/
│   │   ├── experience/
│   │   ├── projects/
│   │   ├── skills/
│   │   ├── api/
│   │   ├── layout.tsx
│   │   └── page.tsx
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
├── .env.example
├── next.config.ts
├── package.json
├── tsconfig.json
└── README.md
```

## Contact

I'm always interested in discussing software development, collaboration, and new opportunities.

- **Email:** [harshdhobi31@gmail.com](mailto:harshdhobi31@gmail.com)
- **GitHub:** [github.com/harshdhobi3108](https://github.com/harshdhobi3108)
- **LinkedIn:** [linkedin.com/in/harshdhobi](https://linkedin.com/in/harshdhobi/)

## Deployment

The portfolio is deployed using [Vercel](https://vercel.com/).

To deploy your own version:

1. Fork this repository.
2. Import the repository into Vercel.
3. Configure the required environment variables.
4. Deploy the application.

---

**Designed and developed by Harsh Dhobi.**

© 2026 Harsh Dhobi. All rights reserved.
