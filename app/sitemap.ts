import type { MetadataRoute } from "next";
import { siteContent } from "@/content/site";
import { serviceDetails } from "@/content/services";
import { allSolutions } from "@/content/solutions";
import { industriesCatalog, technologiesCatalog } from "@/content/more";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteContent.seo.siteUrl.replace(/\/$/, "");
  const lastModified = new Date();

  const staticRoutes: Array<{ path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] }> = [
    { path: "/", priority: 1.0, changeFrequency: "weekly" },
    { path: "/about", priority: 0.8, changeFrequency: "monthly" },
    { path: "/services", priority: 0.9, changeFrequency: "monthly" },
    { path: "/solutions", priority: 0.9, changeFrequency: "weekly" },
    { path: "/more", priority: 0.7, changeFrequency: "monthly" },
    { path: "/more/technologies/all", priority: 0.8, changeFrequency: "monthly" },
    { path: "/more/industries/all", priority: 0.8, changeFrequency: "monthly" },
    { path: "/ai", priority: 0.8, changeFrequency: "weekly" },
    { path: "/careers", priority: 0.7, changeFrequency: "weekly" },
    { path: "/contact", priority: 0.8, changeFrequency: "monthly" },
    { path: "/privacy", priority: 0.4, changeFrequency: "yearly" },
    { path: "/terms", priority: 0.4, changeFrequency: "yearly" },
  ];

  const entries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: route.path === "/" ? `${baseUrl}/` : `${baseUrl}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  for (const service of serviceDetails) {
    entries.push({
      url: `${baseUrl}${service.href}`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.85,
    });
  }

  for (const solution of allSolutions) {
    entries.push({
      url: `${baseUrl}${solution.href}`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.85,
    });
  }

  for (const tech of technologiesCatalog) {
    entries.push({
      url: `${baseUrl}${tech.href}`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    });
  }

  for (const ind of industriesCatalog) {
    entries.push({
      url: `${baseUrl}${ind.href}`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    });
  }

  return entries;
}
