
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Geist, Geist_Mono } from "next/font/google";

import "./globals.css";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://harshdhobi.vercel.app";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "Harsh Dhobi | Software Engineer",
    template: "%s | Harsh Dhobi",
  },

  description:
    "Harsh Dhobi is a Computer Engineering graduate and software developer building practical web applications, full-stack products, and data-driven software solutions.",

  applicationName: "Harsh Dhobi Portfolio",
  authors: [{ name: "Harsh Dhobi" }],
  creator: "Harsh Dhobi",
  publisher: "Harsh Dhobi",

  keywords: [
    "Harsh Dhobi",
    "Harsh Dhobi Portfolio",
    "Software Engineer",
    "Software Developer",
    "Full Stack Developer",
    "Web Developer",
    "Computer Engineering Graduate",
    "Next.js Developer",
    "React Developer",
    "TypeScript",
    "JavaScript",
    "PHP Developer",
    "Python Developer",
    "MongoDB",
    "MySQL",
  ],

  category: "technology",
  referrer: "strict-origin-when-cross-origin",

  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },

  openGraph: {
    type: "website",
    locale: "en_IN",
    title: "Harsh Dhobi | Software Engineer",
    description:
      "Explore the software projects, technical skills, professional experience, and development work of Harsh Dhobi.",
    siteName: "Harsh Dhobi Portfolio",
    images: [
      {
        url: "/profile.jpg",
        alt: "Harsh Dhobi - Software Engineer",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Harsh Dhobi | Software Engineer",
    description:
      "Explore my software projects, technical skills, and experience in full-stack development and application engineering.",
    images: ["/profile.jpg"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full antialiased">
        <SiteHeader />

        {children}

        <SiteFooter />
      </body>
    </html>
  );
}
