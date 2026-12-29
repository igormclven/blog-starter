import { describe, expect, it } from "vitest";

import { buildFeedXml } from "@/lib/feed";
import { makePost, POSTS } from "./fixtures";

describe("RSS", () => {
  it("genera un RSS 2.0 con enlaces absolutos, autores y categorías", () => {
    // El canal y los elementos usan la URL base recibida, no la del entorno.
    const xml = buildFeedXml({
      posts: [
        makePost({
          slug: "ejemplo",
          title: "Ejemplo & prueba",
          date: "2026-12-18",
          tags: [POSTS[0]!.tags[0]!, POSTS[0]!.tags[1]!],
        }),
      ],
      siteUrl: "https://blog.example.com",
    });

    expect(xml).toContain('<rss version="2.0"');
    expect(xml).toContain("<![CDATA[Ejemplo & prueba]]>");
    expect(xml).toContain("https://blog.example.com/articulos/ejemplo");
    expect(xml).toContain("<link>https://blog.example.com/</link>");
    expect(xml).toContain("<author>Equipo editorial</author>");
    expect(xml).toContain("<category>Next.js</category>");
    expect(xml).toContain("<language>es</language>");
    expect(xml).not.toContain("undefined");
    expect(xml).not.toContain("<enclosure");
  });

  it("funciona con una colección vacía sin romper la fecha", () => {
    const xml = buildFeedXml({
      posts: [],
      siteUrl: "https://blog.example.com",
    });
    expect(xml).toContain('<rss version="2.0"');
    expect(xml).toContain("Blog Starter");
  });
});
