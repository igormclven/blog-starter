import type { MetadataRoute } from "next";

import { AUTHORS } from "@/lib/authors";
import { getPostSummaries, getTagOverviews } from "@/lib/posts";
import { absoluteUrl, getSiteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  const posts = getPostSummaries();
  const tags = getTagOverviews();
  const latestDate = posts[0]?.updatedAt ?? posts[0]?.date;

  const staticRoutes: Array<{
    path: string;
    priority: number;
    changeFrequency: "weekly" | "monthly";
  }> = [
    { path: "/", priority: 1, changeFrequency: "weekly" },
    { path: "/articulos", priority: 0.9, changeFrequency: "weekly" },
    { path: "/etiquetas", priority: 0.7, changeFrequency: "monthly" },
    { path: "/guia", priority: 0.7, changeFrequency: "monthly" },
    { path: "/laboratorio", priority: 0.5, changeFrequency: "monthly" },
  ];

  return [
    ...staticRoutes.map((route) => ({
      url: absoluteUrl(route.path, siteUrl),
      ...(latestDate ? { lastModified: latestDate } : {}),
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    ...posts.map((post) => ({
      url: absoluteUrl(`/articulos/${post.slug}`, siteUrl),
      lastModified: post.updatedAt ?? post.date,
      changeFrequency: "monthly" as const,
      priority: post.featured ? 0.9 : 0.8,
    })),
    ...tags.map(({ tag }) => ({
      url: absoluteUrl(`/etiquetas/${tag.slug}`, siteUrl),
      ...(latestDate ? { lastModified: latestDate } : {}),
      changeFrequency: "weekly" as const,
      priority: 0.6,
    })),
    ...AUTHORS.map((author) => ({
      url: absoluteUrl(`/autores/${author.slug}`, siteUrl),
      ...(latestDate ? { lastModified: latestDate } : {}),
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
  ];
}
