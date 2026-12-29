import { Feed } from "feed";

import { parseDateKey } from "@/lib/dates";
import { absoluteUrl, SITE_DESCRIPTION, SITE_NAME } from "@/lib/site";
import type { PostSummary } from "@/lib/types";

interface BuildFeedOptions {
  posts: readonly PostSummary[];
  siteUrl: string;
  siteName?: string;
  description?: string;
}

export function buildFeedXml({
  posts,
  siteUrl,
  siteName = SITE_NAME,
  description = SITE_DESCRIPTION,
}: BuildFeedOptions): string {
  const latest = posts[0];
  const updated = latest ? parseDateKey(latest.date) : new Date(0);

  const feed = new Feed({
    title: `${siteName} · Artículos`,
    description,
    id: absoluteUrl("/", siteUrl),
    link: absoluteUrl("/", siteUrl),
    language: "es",
    copyright: `© 2026 ${siteName}`,
    updated: updated ?? new Date(0),
    feedLinks: {
      rss2: absoluteUrl("/feed.xml", siteUrl),
    },
    author: {
      name: "Equipo editorial",
      link: absoluteUrl("/autores/equipo-editorial", siteUrl),
    },
  });

  for (const post of posts) {
    const url = absoluteUrl(`/articulos/${post.slug}`, siteUrl);
    const date = parseDateKey(post.date);
    feed.addItem({
      title: post.title,
      id: url,
      link: url,
      description: post.description,
      content: post.description,
      date: date ?? new Date(0),
      author: [
        {
          name: post.author.name,
          link: absoluteUrl(`/autores/${post.author.slug}`, siteUrl),
        },
      ],
      category: post.tags.map((tag) => ({ name: tag.name, term: tag.slug })),
    });
  }

  return feed.rss2();
}
