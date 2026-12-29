import { describe, expect, it } from "vitest";

import {
  buildTagOverview,
  getRelatedPosts,
  resolveTags,
  selectVisiblePosts,
  sortPostsByDate,
  toSummary,
  type ContentPost,
} from "@/lib/posts-core";

function makeContentPost(overrides: Partial<ContentPost> = {}): ContentPost {
  return {
    slug: "base",
    title: "Artículo base",
    description: "Descripción de prueba para el artículo base.",
    date: "2026-12-01",
    author: "equipo-editorial",
    tags: ["nextjs"],
    cover: "aurora",
    featured: false,
    draft: false,
    status: "published",
    readingTime: 4,
    wordCount: 700,
    toc: [{ id: "inicio", text: "Inicio", depth: 2 }],
    mdxContent: () => null,
    ...overrides,
  };
}

const POSTS: ContentPost[] = [
  makeContentPost({
    slug: "publicado-reciente",
    date: "2026-12-20",
    tags: ["nextjs", "mdx"],
  }),
  makeContentPost({
    slug: "publicado-antiguo",
    date: "2026-11-01",
    tags: ["nextjs"],
  }),
  makeContentPost({
    slug: "borrador",
    date: "2026-12-25",
    status: "draft",
    draft: true,
  }),
  makeContentPost({
    slug: "programado",
    date: "2027-01-10",
    status: "scheduled",
  }),
];

describe("lógica de contenido", () => {
  it("oculta borradores y programados salvo que se pida incluirlos", () => {
    expect(selectVisiblePosts(POSTS).map((p) => p.slug)).toEqual([
      "publicado-reciente",
      "publicado-antiguo",
    ]);
    expect(
      selectVisiblePosts(POSTS, { includeUnpublished: true }),
    ).toHaveLength(4);
  });

  it("ordena de más reciente a más antiguo sin mutar la entrada", () => {
    const input = [POSTS[1]!, POSTS[0]!];
    expect(sortPostsByDate(input).map((p) => p.slug)).toEqual([
      "publicado-reciente",
      "publicado-antiguo",
    ]);
    expect(input[0]?.slug).toBe("publicado-antiguo");
  });

  it("resuelve autor y etiquetas y falla con slugs desconocidos", () => {
    const summary = toSummary(POSTS[0]!);
    expect(summary.author.name).toBe("Equipo editorial");
    expect(summary.tags.map((tag) => tag.name)).toEqual(["Next.js", "MDX"]);
    expect(() => resolveTags(["inexistente"])).toThrow("Etiqueta desconocida");
  });

  it("prioriza artículos relacionados con más etiquetas en común", () => {
    const candidates: ContentPost[] = [
      makeContentPost({
        slug: "actual",
        tags: ["nextjs", "mdx"],
        date: "2026-12-10",
      }),
      makeContentPost({
        slug: "dos-comunes",
        tags: ["nextjs", "mdx"],
        date: "2026-11-01",
      }),
      makeContentPost({
        slug: "un-comun",
        tags: ["nextjs"],
        date: "2026-12-15",
      }),
      makeContentPost({ slug: "ninguno", tags: ["seo"], date: "2026-12-20" }),
    ];
    expect(
      getRelatedPosts(candidates, candidates[0]!, 2).map((p) => p.slug),
    ).toEqual(["dos-comunes", "un-comun"]);
  });

  it("construye el resumen de temas con sus artículos ordenados", () => {
    const overview = buildTagOverview(
      POSTS.filter((post) => post.status === "published"),
    );
    const nextjs = overview.find((item) => item.tag.slug === "nextjs");
    expect(nextjs?.count).toBe(2);
    expect(nextjs?.posts.map((post) => post.slug)).toEqual([
      "publicado-reciente",
      "publicado-antiguo",
    ]);
    expect(overview.find((item) => item.tag.slug === "seo")?.count).toBe(0);
  });
});
