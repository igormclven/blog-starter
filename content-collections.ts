import {
  createDefaultImport,
  defineCollection,
  defineConfig,
} from "@content-collections/core";
import type { MDXContent } from "mdx/types";
import { z } from "zod";

import { AUTHOR_SLUGS } from "./lib/authors";
import { COVER_VARIANTS } from "./lib/covers";
import { isValidDateKey, todayDateKey } from "./lib/dates";
import {
  calculateReadingTime,
  countWords,
  extractTableOfContents,
} from "./lib/markdown";
import { TAG_SLUGS } from "./lib/taxonomy";

const dateSchema = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Usa el formato AAAA-MM-DD")
  .refine(isValidDateKey, "La fecha no existe en el calendario");

const postSchema = z.object({
  title: z.string().trim().min(4, "El título es demasiado corto").max(110),
  description: z
    .string()
    .trim()
    .min(20, "La descripción es demasiado corta")
    .max(280),
  date: dateSchema,
  updatedAt: dateSchema.optional(),
  author: z.enum(AUTHOR_SLUGS),
  tags: z.array(z.enum(TAG_SLUGS)).min(1, "Añade al menos una etiqueta").max(4),
  cover: z.enum(COVER_VARIANTS),
  featured: z.boolean().default(false),
  draft: z.boolean().default(false),
  content: z.string().min(1),
});

const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

const posts = defineCollection({
  name: "posts",
  directory: "content/posts",
  include: "*.mdx",
  schema: postSchema,
  transform: ({ content, _meta, ...post }) => {
    if (!slugPattern.test(_meta.path)) {
      throw new Error(
        `El nombre de archivo «${_meta.path}» debe usar minúsculas, números y guiones (kebab-case).`,
      );
    }
    if (post.updatedAt && post.updatedAt < post.date) {
      throw new Error(
        `«${_meta.path}» tiene una fecha de actualización anterior a la de publicación.`,
      );
    }
    if (new Set(post.tags).size !== post.tags.length) {
      throw new Error(`«${_meta.path}» repite etiquetas en el frontmatter.`);
    }

    const mdxContent = createDefaultImport<MDXContent>(
      `@/content/posts/${_meta.filePath}`,
    );
    const status = post.draft
      ? "draft"
      : post.date > todayDateKey()
        ? "scheduled"
        : "published";

    return {
      ...post,
      slug: _meta.path,
      status,
      toc: extractTableOfContents(content),
      readingTime: calculateReadingTime(content),
      wordCount: countWords(content),
      mdxContent,
    };
  },
});

export { postSchema };

export default defineConfig({
  content: [posts],
});
