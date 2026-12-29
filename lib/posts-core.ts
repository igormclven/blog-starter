import { getAuthor, isAuthorSlug, type Author } from "@/lib/authors";
import { getTag, isTagSlug, TAGS, type Tag } from "@/lib/taxonomy";
import type { CoverVariant } from "@/lib/covers";
import type { TocItem } from "@/lib/markdown";
import type { PostStatus, PostSummary } from "@/lib/types";

export interface ContentPost {
  slug: string;
  title: string;
  description: string;
  date: string;
  updatedAt?: string | undefined;
  author: string;
  tags: string[];
  cover: CoverVariant;
  featured: boolean;
  draft: boolean;
  status: PostStatus;
  readingTime: number;
  wordCount: number;
  toc: TocItem[];
  mdxContent: unknown;
}

export interface TagOverview {
  tag: Tag;
  count: number;
  posts: PostSummary[];
}

export function isPostPublished(status: PostStatus): boolean {
  return status === "published";
}

export function selectVisiblePosts(
  posts: readonly ContentPost[],
  options: { includeUnpublished?: boolean } = {},
): ContentPost[] {
  const includeUnpublished = options.includeUnpublished ?? false;
  return posts.filter(
    (post) => includeUnpublished || isPostPublished(post.status),
  );
}

export function sortPostsByDate(posts: readonly ContentPost[]): ContentPost[] {
  return [...posts].sort(
    (a, b) =>
      b.date.localeCompare(a.date) || a.title.localeCompare(b.title, "es"),
  );
}

export function resolveAuthor(slug: string): Author {
  if (!isAuthorSlug(slug)) throw new Error(`Autor desconocido: ${slug}`);
  return getAuthor(slug);
}

export function resolveTags(slugs: readonly string[]): Tag[] {
  const result: Tag[] = [];
  for (const slug of slugs) {
    if (!isTagSlug(slug)) throw new Error(`Etiqueta desconocida: ${slug}`);
    result.push(getTag(slug));
  }
  return result;
}

export function toSummary(post: ContentPost): PostSummary {
  return {
    slug: post.slug,
    title: post.title,
    description: post.description,
    date: post.date,
    updatedAt: post.updatedAt,
    author: resolveAuthor(post.author),
    tags: resolveTags(post.tags),
    cover: post.cover,
    featured: post.featured,
    draft: post.draft,
    status: post.status,
    readingTime: post.readingTime,
    wordCount: post.wordCount,
  };
}

export function getRelatedPosts(
  posts: readonly ContentPost[],
  current: Pick<ContentPost, "slug" | "author" | "tags" | "featured">,
  limit = 3,
): PostSummary[] {
  const currentTags = new Set(current.tags);
  return posts
    .filter((post) => post.slug !== current.slug)
    .map((post) => {
      const sharedTags = post.tags.filter((tag) => currentTags.has(tag)).length;
      const score =
        sharedTags * 10 +
        (post.author === current.author ? 2 : 0) +
        (post.featured ? 1 : 0);
      return { post, score };
    })
    .sort(
      (a, b) =>
        b.score - a.score ||
        b.post.date.localeCompare(a.post.date) ||
        a.post.title.localeCompare(b.post.title, "es"),
    )
    .slice(0, limit)
    .map(({ post }) => toSummary(post));
}

export function buildTagOverview(posts: readonly ContentPost[]): TagOverview[] {
  return TAGS.map((tag) => {
    const tagPosts = sortPostsByDate(
      posts.filter((post) => post.tags.includes(tag.slug)),
    ).map(toSummary);
    return { tag, count: tagPosts.length, posts: tagPosts };
  });
}
