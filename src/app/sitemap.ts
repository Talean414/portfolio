import type { MetadataRoute } from "next";
import { ENGINEERING_NOTES, PROJECTS, SITE_URL } from "@/data/portfolio";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    {
      url: SITE_URL,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/resume`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    ...PROJECTS.map((p) => ({
      url: `${SITE_URL}/projects/${p.slug}`,
      lastModified: new Date(p.repoMeta.pushedAt || now),
      changeFrequency: "monthly" as const,
      priority: 0.85,
    })),
    ...ENGINEERING_NOTES.map((n) => ({
      url: `${SITE_URL}/notes/${n.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
  ];
}
