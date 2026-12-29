import { expect, test, type Page } from "@playwright/test";

async function expectSingleH1(page: Page) {
  await expect(page.locator("h1")).toHaveCount(1);
}

test.describe("Sitio, navegación y SEO", () => {
  test("la portada muestra la identidad, el destacado y los artículos", async ({
    page,
  }) => {
    const response = await page.goto("/");
    expect(response?.status()).toBe(200);

    await expect(page).toHaveTitle(
      "Blog Starter · Ideas claras para publicar mejor",
    );
    await expectSingleH1(page);
    await expect(
      page.getByRole("heading", {
        level: 1,
        name: "Ideas claras para publicar mejor.",
      }),
    ).toBeVisible();
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      "https://blog-starter-eight-tau.vercel.app",
    );
    const ogImage = page.locator('meta[property="og:image"]');
    await expect(ogImage).toHaveAttribute("content", /\/og\?title=/);
    await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute(
      "content",
      "summary_large_image",
    );

    await expect(page.locator("main article").first()).toBeVisible();
    expect(await page.locator("main article").count()).toBeGreaterThanOrEqual(
      6,
    );
    await expect(
      page
        .getByRole("link", {
          name: "Bienvenida a Blog Starter: un blog estático con Next.js 16",
        })
        .first(),
    ).toBeVisible();
  });

  test("incluye datos estructurados JSON-LD válidos", async ({ page }) => {
    await page.goto("/");
    const blocks = await page
      .locator('script[type="application/ld+json"]')
      .allTextContents();
    expect(blocks.length).toBeGreaterThanOrEqual(1);
    const parsed = blocks.map(
      (block) => JSON.parse(block) as Record<string, unknown>,
    );
    expect(parsed.some((item) => item["@type"] === "WebSite")).toBe(true);

    await page.goto("/articulos/bienvenida-blog-starter-nextjs-16");
    const articleBlocks = await page
      .locator('script[type="application/ld+json"]')
      .allTextContents();
    const types = articleBlocks.flatMap((block) => {
      const data = JSON.parse(block) as
        Record<string, unknown> | Array<Record<string, unknown>>;
      const items = Array.isArray(data) ? data : [data];
      return items.map((item) => item["@type"]);
    });
    expect(types).toContain("BlogPosting");
    expect(types).toContain("BreadcrumbList");
  });

  test("el enlace de salto aparece al tabular y mueve el foco al contenido", async ({
    page,
  }) => {
    await page.goto("/");
    await page.keyboard.press("Tab");
    const skipLink = page.getByRole("link", { name: "Saltar al contenido" });
    await expect(skipLink).toBeFocused();
    await expect(skipLink).toBeVisible();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/#contenido$/);
  });

  test("el menú móvil se abre, cierra con Escape y navega", async ({
    page,
  }) => {
    await page.goto("/");
    const menuButton = page.locator('button[aria-controls="menu-movil"]');
    if (!(await menuButton.isVisible())) {
      test.skip();
      return;
    }

    await menuButton.click();
    await expect(menuButton).toHaveAttribute("aria-expanded", "true");
    await expect(menuButton).toHaveAccessibleName("Cerrar menú");
    await expect(
      page.getByRole("navigation", { name: "Navegación móvil" }),
    ).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(menuButton).toHaveAttribute("aria-expanded", "false");
    await expect(menuButton).toHaveAccessibleName("Abrir menú");
    await expect(page.locator("#menu-movil")).toBeHidden();

    await menuButton.click();
    await page
      .getByRole("navigation", { name: "Navegación móvil" })
      .getByRole("link", { name: "Artículos" })
      .click();
    await expect(page).toHaveURL(/\/articulos$/);
    await expect(page.locator("#menu-movil")).toBeHidden();
  });

  test("el tema se aplica antes de pintar, persiste y se puede cambiar", async ({
    page,
  }) => {
    await page.goto("/");
    const themeSelect = page.getByRole("combobox", {
      name: "Tema de la interfaz",
    });
    await themeSelect.selectOption("dark");
    await expect(page.locator("html")).toHaveClass(/dark/);
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");

    await page.reload();
    await expect(page.locator("html")).toHaveClass(/dark/);
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    await expect(themeSelect).toHaveValue("dark");

    await themeSelect.selectOption("light");
    await expect(page.locator("html")).not.toHaveClass(/dark/);
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
    expect(
      await page.evaluate(() => localStorage.getItem("blog-starter:theme")),
    ).toBe("light");

    await themeSelect.selectOption("system");
    await expect(themeSelect).toHaveValue("system");
    expect(
      await page.evaluate(() => localStorage.getItem("blog-starter:theme")),
    ).toBe("system");
  });

  test("las rutas principales responden, tienen un solo h1 y canonical", async ({
    page,
  }) => {
    const routes: Array<{ path: string; h1: string }> = [
      { path: "/articulos", h1: "Todos los artículos" },
      { path: "/etiquetas", h1: "Explora por tema" },
      { path: "/etiquetas/nextjs", h1: "Next.js" },
      { path: "/autores/equipo-editorial", h1: "Equipo editorial" },
      { path: "/guia", h1: "Guía de inicio" },
      { path: "/laboratorio", h1: "Cache Components en vivo" },
    ];

    for (const route of routes) {
      const response = await page.goto(route.path);
      expect(response?.status(), route.path).toBe(200);
      await expectSingleH1(page);
      await expect(
        page.getByRole("heading", { level: 1, name: route.h1 }),
      ).toBeVisible();
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
        "href",
        `https://blog-starter-eight-tau.vercel.app${route.path}`,
      );
    }
  });

  test("los borradores no existen en producción ni en la navegación", async ({
    page,
    request,
  }) => {
    await page.goto("/articulos");
    await expect(
      page.getByText("Borrador: guía de estilo editorial"),
    ).toHaveCount(0);
    await expect(page.getByText("Borrador", { exact: true })).toHaveCount(0);

    const draftResponse = await request.get(
      "/articulos/borrador-guia-de-estilo",
    );
    expect(draftResponse.status()).toBe(404);

    const feed = await (await request.get("/feed.xml")).text();
    expect(feed).not.toContain("borrador-guia-de-estilo");
    const sitemap = await (await request.get("/sitemap.xml")).text();
    expect(sitemap).not.toContain("borrador-guia-de-estilo");
  });

  test("las rutas inexistentes devuelven 404 con una página propia", async ({
    page,
  }) => {
    for (const path of [
      "/no-existe",
      "/etiquetas/inexistente",
      "/autores/inexistente",
    ]) {
      const response = await page.goto(path);
      expect(response?.status(), path).toBe(404);
      await expect(
        page.getByRole("heading", { level: 1, name: "Esta página no existe" }),
      ).toBeVisible();
    }
  });

  test("RSS, sitemap, robots, manifest e imágenes Open Graph son válidos", async ({
    request,
  }) => {
    const feedResponse = await request.get("/feed.xml");
    expect(feedResponse.status()).toBe(200);
    expect(feedResponse.headers()["content-type"]).toContain(
      "application/rss+xml",
    );
    const feed = await feedResponse.text();
    expect(feed).toContain('<rss version="2.0"');
    expect(feed).toContain(
      "https://blog-starter-eight-tau.vercel.app/articulos/bienvenida-blog-starter-nextjs-16",
    );
    expect(feed.match(/<item>/g)?.length).toBe(7);
    expect(feed).not.toContain("<enclosure");

    const sitemapResponse = await request.get("/sitemap.xml");
    expect(sitemapResponse.status()).toBe(200);
    expect(sitemapResponse.headers()["content-type"]).toContain("xml");
    const sitemap = await sitemapResponse.text();
    expect(sitemap).toContain("/articulos/bienvenida-blog-starter-nextjs-16");
    expect(sitemap).toContain("/etiquetas/nextjs");
    expect(sitemap).toContain("/autores/equipo-editorial");
    expect(sitemap).not.toContain("borrador-guia-de-estilo");

    const robots = await (await request.get("/robots.txt")).text();
    expect(robots).toContain(
      "Sitemap: https://blog-starter-eight-tau.vercel.app/sitemap.xml",
    );
    expect(robots).toContain("Host: https://blog-starter-eight-tau.vercel.app");

    const manifestResponse = await request.get("/manifest.webmanifest");
    expect(manifestResponse.status()).toBe(200);
    const manifest = (await manifestResponse.json()) as {
      name: string;
      icons: unknown[];
    };
    expect(manifest.name).toContain("Blog Starter");
    expect(manifest.icons.length).toBeGreaterThanOrEqual(2);

    const homeResponse = await request.get("/");
    expect(homeResponse.headers()["x-content-type-options"]).toBe("nosniff");
    expect(homeResponse.headers()["x-frame-options"]).toBe("DENY");
    expect(homeResponse.headers()["referrer-policy"]).toBe(
      "strict-origin-when-cross-origin",
    );
    expect(homeResponse.headers()["x-powered-by"]).toBeUndefined();

    const ogResponse = await request.get(
      "/og?title=Prueba%20de%20portada&variant=trama",
    );
    expect(ogResponse.status()).toBe(200);
    expect(ogResponse.headers()["content-type"]).toContain("image/png");
    const body = await ogResponse.body();
    expect(body.byteLength).toBeGreaterThan(5000);

    const iconResponse = await request.get("/icons/icon-192.png");
    expect(iconResponse.status()).toBe(200);
  });
});
