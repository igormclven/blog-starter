export const TAG_SLUGS = [
  "nextjs",
  "mdx",
  "tailwind",
  "accesibilidad",
  "rendimiento",
  "pruebas",
  "seo",
] as const;

export type TagSlug = (typeof TAG_SLUGS)[number];

export interface Tag {
  slug: TagSlug;
  name: string;
  description: string;
}

export const TAGS: readonly Tag[] = [
  {
    slug: "nextjs",
    name: "Next.js",
    description:
      "App Router, Server Components, caché y las decisiones que sostienen la plantilla.",
  },
  {
    slug: "mdx",
    name: "MDX",
    description:
      "Contenido tipado, componentes dentro de los artículos y un flujo de escritura cómodo.",
  },
  {
    slug: "tailwind",
    name: "Tailwind CSS",
    description:
      "Tokens de diseño, temas claro y oscuro y estilos que escalan sin ruido.",
  },
  {
    slug: "accesibilidad",
    name: "Accesibilidad",
    description:
      "Contraste, teclado, foco visible y movimiento reducido como parte del diseño.",
  },
  {
    slug: "rendimiento",
    name: "Rendimiento",
    description:
      "Páginas estáticas, JavaScript mínimo y activos ligeros para cargar rápido.",
  },
  {
    slug: "pruebas",
    name: "Pruebas",
    description:
      "Vitest, Testing Library, Playwright y axe-core para publicar con tranquilidad.",
  },
  {
    slug: "seo",
    name: "SEO",
    description:
      "Metadatos, datos estructurados, RSS, sitemap y Open Graph sin servicios externos.",
  },
];

export const TAGS_BY_SLUG = Object.fromEntries(
  TAGS.map((tag) => [tag.slug, tag]),
) as Record<TagSlug, Tag>;

export function isTagSlug(value: string): value is TagSlug {
  return (TAG_SLUGS as readonly string[]).includes(value);
}

export function getTag(slug: TagSlug): Tag {
  return TAGS_BY_SLUG[slug];
}
