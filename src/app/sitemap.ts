import type { MetadataRoute } from "next";
import { PROGRAMS, NEWS } from "@/lib/site-content";

const BASE = "https://pinehills.edu.pk";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = [
    "",
    "/about",
    "/academics",
    "/admissions",
    "/admissions/criteria",
    "/admissions/schedule",
    "/admissions/fees",
    "/admissions/apply",
    "/campus",
    "/news",
    "/careers",
    "/contact",
    "/qec",
  ].map((path) => ({
    url: `${BASE}${path}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : path.startsWith("/admissions") ? 0.9 : 0.7,
  }));

  const programPages = PROGRAMS.map((p) => ({
    url: `${BASE}/programs/${p.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const newsPages = NEWS.map((n) => ({
    url: `${BASE}/news/${n.slug}`,
    lastModified: new Date(n.date),
    changeFrequency: "yearly" as const,
    priority: 0.5,
  }));

  return [...staticPages, ...programPages, ...newsPages];
}
