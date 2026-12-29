import type { Author } from "@/lib/authors";
import type { Tag } from "@/lib/taxonomy";
import type { PostSummary } from "@/lib/types";

export const AUTHOR: Author = {
  slug: "equipo-editorial",
  name: "Equipo editorial",
  role: "Redacción de Blog Starter",
  bio: "Bio de prueba.",
  initials: "EE",
};

export const TAGS: Record<string, Tag> = {
  nextjs: {
    slug: "nextjs",
    name: "Next.js",
    description: "Artículos sobre Next.js.",
  },
  mdx: {
    slug: "mdx",
    name: "MDX",
    description: "Artículos sobre MDX.",
  },
  pruebas: {
    slug: "pruebas",
    name: "Pruebas",
    description: "Artículos sobre pruebas.",
  },
};

export function makePost(overrides: Partial<PostSummary> = {}): PostSummary {
  return {
    slug: "articulo-de-prueba",
    title: "Artículo de prueba",
    description:
      "Una descripción de prueba lo bastante larga para las tarjetas y el SEO.",
    date: "2026-12-01",
    author: AUTHOR,
    tags: [TAGS.nextjs!],
    cover: "aurora",
    featured: false,
    draft: false,
    status: "published",
    readingTime: 4,
    wordCount: 800,
    ...overrides,
  };
}

export const POSTS: PostSummary[] = [
  makePost({
    slug: "alpha",
    title: "Componentes accesibles en Next.js",
    description: "Buenas prácticas de accesibilidad y teclado.",
    date: "2026-12-20",
    tags: [TAGS.nextjs!, TAGS.pruebas!],
    readingTime: 6,
    featured: true,
  }),
  makePost({
    slug: "beta",
    title: "Contenido tipado con MDX",
    description: "Validación de frontmatter con Zod.",
    date: "2026-12-10",
    tags: [TAGS.mdx!],
    readingTime: 3,
  }),
  makePost({
    slug: "gamma",
    title: "Pruebas de extremo a extremo",
    description: "Playwright y axe-core para un blog.",
    date: "2026-11-28",
    tags: [TAGS.pruebas!],
    readingTime: 5,
  }),
];
