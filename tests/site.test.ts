import { describe, expect, it } from "vitest";

import {
  DEFAULT_SITE_URL,
  absoluteUrl,
  normalizeSiteUrl,
  ogImageMetadata,
  resolveSiteUrl,
} from "@/lib/site";

describe("configuración del sitio", () => {
  it("normaliza URLs válidas y añade https si falta el protocolo", () => {
    expect(normalizeSiteUrl("https://blog.example.com/")).toBe(
      "https://blog.example.com",
    );
    expect(normalizeSiteUrl("blog.example.com")).toBe(
      "https://blog.example.com",
    );
    expect(normalizeSiteUrl("http://localhost:3000")).toBe(
      "http://localhost:3000",
    );
  });

  it("rechaza protocolos, rutas, credenciales, query y hash no permitidos", () => {
    expect(normalizeSiteUrl("javascript:alert(1)")).toBeNull();
    expect(normalizeSiteUrl("ftp://blog.example.com")).toBeNull();
    expect(normalizeSiteUrl("https://blog.example.com/blog")).toBeNull();
    expect(normalizeSiteUrl("https://user:pass@blog.example.com")).toBeNull();
    expect(normalizeSiteUrl("https://blog.example.com?x=1")).toBeNull();
    expect(normalizeSiteUrl("   ")).toBeNull();
  });

  it("prioriza NEXT_PUBLIC_SITE_URL, luego Vercel y por último la URL por defecto", () => {
    expect(
      resolveSiteUrl({
        explicit: "https://mio.example",
        vercel: "blog-starter.vercel.app",
      }),
    ).toBe("https://mio.example");
    expect(
      resolveSiteUrl({ explicit: "", vercel: "blog-starter.vercel.app" }),
    ).toBe("https://blog-starter.vercel.app");
    expect(resolveSiteUrl({ explicit: "no válido", vercel: "" })).toBe(
      DEFAULT_SITE_URL,
    );
    expect(resolveSiteUrl({ explicit: undefined, vercel: undefined })).toBe(
      DEFAULT_SITE_URL,
    );
  });

  it("construye URLs absolutas y metadatos Open Graph coherentes", () => {
    expect(absoluteUrl("/articulos", "https://blog.example.com")).toBe(
      "https://blog.example.com/articulos",
    );
    const image = ogImageMetadata({
      title: "Título de prueba",
      description: "Descripción",
      variant: "trama",
    });
    expect(image).toMatchObject({
      width: 1200,
      height: 630,
      type: "image/png",
    });
    expect(image.url).toContain("/og?title=T%C3%ADtulo+de+prueba");
    expect(image.url).toContain("variant=trama");
  });
});
