// @vitest-environment node

import { describe, expect, it } from "vitest";

import { postSchema } from "../content-collections";

const VALID_POST = {
  title: "Un título válido para probar",
  description:
    "Una descripción suficientemente larga para superar la validación.",
  date: "2026-12-18",
  author: "equipo-editorial",
  tags: ["nextjs"],
  cover: "aurora",
  featured: false,
  draft: false,
  content: "Contenido del artículo.",
};

describe("esquema de contenido", () => {
  it("acepta un frontmatter válido y aplica los valores por defecto", () => {
    const { featured: _featured, draft: _draft, ...minimal } = VALID_POST;
    const parsed = postSchema.parse(minimal);
    expect(parsed.featured).toBe(false);
    expect(parsed.draft).toBe(false);
    expect(parsed.tags).toEqual(["nextjs"]);
  });

  it("rechaza etiquetas, autores y portadas desconocidos", () => {
    expect(
      postSchema.safeParse({ ...VALID_POST, tags: ["inexistente"] }).success,
    ).toBe(false);
    expect(
      postSchema.safeParse({ ...VALID_POST, author: "otra-persona" }).success,
    ).toBe(false);
    expect(
      postSchema.safeParse({ ...VALID_POST, cover: "estrellas" }).success,
    ).toBe(false);
  });

  it("rechaza fechas imposibles, descripciones cortas y demasiadas etiquetas", () => {
    expect(
      postSchema.safeParse({ ...VALID_POST, date: "2026-02-30" }).success,
    ).toBe(false);
    expect(
      postSchema.safeParse({ ...VALID_POST, description: "Corta" }).success,
    ).toBe(false);
    expect(
      postSchema.safeParse({
        ...VALID_POST,
        tags: ["nextjs", "mdx", "tailwind", "pruebas", "seo"],
      }).success,
    ).toBe(false);
    expect(postSchema.safeParse({ ...VALID_POST, content: "" }).success).toBe(
      false,
    );
  });

  it("permite fecha de actualización opcional", () => {
    expect(
      postSchema.safeParse({ ...VALID_POST, updatedAt: "2027-01-15" }).success,
    ).toBe(true);
  });
});
