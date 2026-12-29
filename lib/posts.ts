import "server-only";

import type { MDXContent } from "mdx/types";
import { allPosts, type Post } from "content-collections";

import { getAuthor, isAuthorSlug, type Author } from "@/lib/authors";
import { getTag, isTagSlug } from "@/lib/taxonomy";
import {
  buildTagOverview,
  getRelatedPosts,
  selectVisiblePosts,
  sortPostsByDate,
  toSummary,
  type ContentPost,
  type TagOverview,
} from "@/lib/posts-core";
import type { TocItem } from "@/lib/markdown";
import type { PostSummary } from "@/lib/types";

export interface PostDetail extends PostSummary {
  toc: TocItem[];
  MdxContent: MDXContent;
}

function asContentPost(post: Post): ContentPost {
  return post as unknown as ContentPost;
}

export function includesUnpublished(): boolean {
  return process.env.NODE_ENV !== "production";
}

export function getVisiblePosts(): ContentPost[] {
  return sortPostsByDate(
    selectVisiblePosts(allPosts.map(asContentPost), {
      includeUnpublished: includesUnpublished(),
    }),
  );
}

export function getPostSummaries(): PostSummary[] {
  return getVisiblePosts().map(toSummary);
}

export function getPostBySlug(slug: string): PostDetail | null {
  const found = getVisiblePosts().find((post) => post.slug === slug);
  if (!found) return null;
  const summary = toSummary(found);
  return {
    ...summary,
    toc: found.toc,
    MdxContent: found.mdxContent as MDXContent,
  };
}

export function getFeaturedPost(): PostSummary | null {
  const posts = getPostSummaries();
  return posts.find((post) => post.featured) ?? posts[0] ?? null;
}

export function getLatestPosts(limit?: number): PostSummary[] {
  const posts = getPostSummaries();
  return typeof limit === "number" ? posts.slice(0, limit) : posts;
}

export function getRelated(slug: string, limit = 3): PostSummary[] {
  const posts = getVisiblePosts();
  const current = posts.find((post) => post.slug === slug);
  if (!current) return [];
  return getRelatedPosts(posts, current, limit);
}

export function getAdjacentPosts(slug: string): {
  previous: PostSummary | null;
  next: PostSummary | null;
} {
  const posts = getPostSummaries();
  const index = posts.findIndex((post) => post.slug === slug);
  if (index === -1) return { previous: null, next: null };
  return {
    previous: posts[index + 1] ?? null,
    next: posts[index - 1] ?? null,
  };
}

export function getTagOverviews(): TagOverview[] {
  return buildTagOverview(getVisiblePosts()).filter((item) => item.count > 0);
}

export function getTagData(slug: string): TagOverview | null {
  if (!isTagSlug(slug)) return null;
  const tag = getTag(slug);
  const posts = getVisiblePosts()
    .filter((post) => post.tags.includes(slug))
    .map(toSummary);
  if (posts.length === 0) return null;
  return { tag, count: posts.length, posts };
}

export function getAuthorData(slug: string): {
  author: Author;
  posts: PostSummary[];
} | null {
  if (!isAuthorSlug(slug)) return null;
  const author = getAuthor(slug);
  const posts = getVisiblePosts()
    .filter((post) => post.author === slug)
    .map(toSummary);
  if (posts.length === 0) return null;
  return { author, posts };
}
