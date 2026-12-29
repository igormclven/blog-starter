export const AUTHOR_SLUGS = ["equipo-editorial"] as const;

export type AuthorSlug = (typeof AUTHOR_SLUGS)[number];

export interface Author {
  slug: AuthorSlug;
  name: string;
  role: string;
  bio: string;
  initials: string;
}

export const AUTHORS: readonly Author[] = [
  {
    slug: "equipo-editorial",
    name: "Equipo editorial",
    role: "Redacción de Blog Starter",
    bio: "Escribimos sobre cómo está construida esta plantilla, qué decisiones hay detrás de cada pieza y cómo adaptarla a un proyecto propio sin empezar de cero.",
    initials: "EE",
  },
];

export const AUTHORS_BY_SLUG = Object.fromEntries(
  AUTHORS.map((author) => [author.slug, author]),
) as Record<AuthorSlug, Author>;

export function isAuthorSlug(value: string): value is AuthorSlug {
  return (AUTHOR_SLUGS as readonly string[]).includes(value);
}

export function getAuthor(slug: AuthorSlug): Author {
  return AUTHORS_BY_SLUG[slug];
}
