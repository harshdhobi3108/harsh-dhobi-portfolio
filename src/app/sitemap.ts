import type { MetadataRoute } from "next";

import { projects } from "@/data/projects";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    "",
    "/about",
    "/projects",
    "/skills",
    "/experience",
    "/contact",
  ];

  const pages: MetadataRoute.Sitemap = staticPages.map((page) => ({
    url: `${siteUrl}${page}`,
    lastModified: new Date("2026-12-13"),
    changeFrequency: page === "" ? "weekly" : "monthly",
    priority: page === "" ? 1 : 0.8,
  }));

  const projectPages: MetadataRoute.Sitemap = projects.map(
    (project) => ({
      url: `${siteUrl}/projects/${project.slug}`,
      lastModified: new Date("2026-12-13"),
      changeFrequency: "monthly",
      priority: 0.7,
    })
  );

  return [...pages, ...projectPages];
}