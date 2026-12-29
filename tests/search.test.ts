import { describe, expect, it } from "vitest";

import { filterPosts, isPostSort, normalizeText } from "@/lib/search";
import { POSTS } from "./fixtures";

describe("búsqueda y filtros del archivo", () => {
  it("normaliza acentos, mayúsculas y espacios", () => {
    expect(normalizeText("  Accesibilidad y Pruebas  ")).toBe(
      "accesibilidad y pruebas",
    );
    expect(normalizeText("Diseño editorial")).toBe("diseno editorial");
  });

  it("encuentra artículos ignorando acentos y exige todos los términos", () => {
    expect(
      filterPosts(POSTS, { query: "accesibilidad teclado" }).map((p) => p.slug),
    ).toEqual(["alpha"]);
    expect(filterPosts(POSTS, { query: "nextjs" }).map((p) => p.slug)).toEqual([
      "alpha",
    ]);
    expect(filterPosts(POSTS, { query: "inexistente" })).toEqual([]);
  });

  it("filtra por etiqueta y combina con la búsqueda", () => {
    expect(filterPosts(POSTS, { tag: "pruebas" }).map((p) => p.slug)).toEqual([
      "alpha",
      "gamma",
    ]);
    expect(
      filterPosts(POSTS, { tag: "pruebas", query: "playwright" }).map(
        (p) => p.slug,
      ),
    ).toEqual(["gamma"]);
  });

  it("ordena por fecha, por lectura y no muta la lista original", () => {
    const original = [...POSTS];
    expect(filterPosts(POSTS).map((p) => p.slug)).toEqual([
      "alpha",
      "beta",
      "gamma",
    ]);
    expect(filterPosts(POSTS, { sort: "antiguos" }).map((p) => p.slug)).toEqual(
      ["gamma", "beta", "alpha"],
    );
    expect(filterPosts(POSTS, { sort: "lectura" }).map((p) => p.slug)).toEqual([
      "beta",
      "gamma",
      "alpha",
    ]);
    expect(POSTS).toEqual(original);
  });

  it("reconoce únicamente los órdenes permitidos", () => {
    expect(isPostSort("recientes")).toBe(true);
    expect(isPostSort("lectura")).toBe(true);
    expect(isPostSort("aleatorio")).toBe(false);
    expect(isPostSort(null)).toBe(false);
  });
});
