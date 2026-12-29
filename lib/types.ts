import type { Author } from "@/lib/authors";
import type { CoverVariant } from "@/lib/covers";
import type { Tag } from "@/lib/taxonomy";

export type PostStatus = "published" | "draft" | "scheduled";

export interface PostSummary {
  slug: string;
  title: string;
  description: string;
  date: string;
  updatedAt?: string | undefined;
  author: Author;
  tags: Tag[];
  cover: CoverVariant;
  featured: boolean;
  draft: boolean;
  status: PostStatus;
  readingTime: number;
  wordCount: number;
}
