import { expect, test } from "@playwright/test";

test.describe("Archivo y búsqueda", () => {
  test("muestra todos los artículos publicados", async ({ page }) => {
    await page.goto("/articulos");
    await expect(
      page.getByRole("heading", { level: 1, name: "Todos los artículos" }),
    ).toBeVisible();
    await expect(page.getByRole("status")).toHaveText(
      "7 artículos publicados.",
    );
    await expect(page.locator("main article")).toHaveCount(7);
  });

  test("busca sin acentos, sincroniza la URL y sobrevive a la recarga", async ({
    page,
  }) => {
    await page.goto("/articulos");
    const search = page.getByLabel("Buscar artículos");

    await search.fill("accesibilidad axe");
    await expect(page.getByRole("status")).toHaveText(
      "Mostrando 1 de 7 artículos.",
    );
    await expect(page.locator("main article")).toHaveCount(1);
    await expect(
      page.getByRole("link", { name: /Accesibilidad y pruebas en un blog/ }),
    ).toBeVisible();
    await expect(page).toHaveURL(/\?q=accesibilidad\+axe$/);

    await page.reload();
    await expect(search).toHaveValue("accesibilidad axe");
    await expect(page.locator("main article")).toHaveCount(1);

    await search.fill("zzzz");
    await expect(page.getByRole("status")).toHaveText(
      "Mostrando 0 de 7 artículos.",
    );
    await expect(
      page.getByRole("heading", {
        name: "No encontramos artículos con esos filtros",
      }),
    ).toBeVisible();

    await page.getByRole("button", { name: "Ver todos los artículos" }).click();
    await expect(page.locator("main article")).toHaveCount(7);
    await expect(search).toHaveValue("");
    await expect(page).toHaveURL(/\/articulos$/);
  });

  test("el archivo muestra todos los artículos sin JavaScript", async ({
    browser,
  }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto("/articulos");
    await expect(page.locator("main article")).toHaveCount(7);
    await expect(page.getByRole("status")).toHaveText(
      "7 artículos publicados.",
    );
    await context.close();
  });

  test("filtra por etiqueta, ordena y conserva el estado en la URL", async ({
    page,
  }) => {
    await page.goto("/articulos");
    await page.getByRole("button", { name: /^MDX/ }).click();
    await expect(page.getByRole("status")).toHaveText(
      "Mostrando 3 de 7 artículos.",
    );
    await expect(page).toHaveURL(/\?etiqueta=mdx$/);

    await page.getByLabel("Ordenar por").selectOption("lectura");
    await expect(page).toHaveURL(/etiqueta=mdx&orden=lectura$/);
    const firstTitle = await page
      .locator("main article h2")
      .first()
      .innerText();
    expect(firstTitle).not.toContain("Escribir, revisar y publicar");

    await page.goto("/articulos?etiqueta=mdx&q=zod");
    await expect(page.getByRole("status")).toHaveText(
      "Mostrando 1 de 7 artículos.",
    );
    await expect(
      page.getByRole("link", {
        name: "Contenido tipado con Content Collections y MDX",
      }),
    ).toBeVisible();
    await expect(page.getByRole("button", { name: /^MDX/ })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
  });
});

test.describe("Página de artículo", () => {
  const slug = "bienvenida-blog-starter-nextjs-16";

  test("muestra artículo, metadatos, índice, código y relacionados", async ({
    page,
  }) => {
    const response = await page.goto(`/articulos/${slug}`);
    expect(response?.status()).toBe(200);

    await expect(page).toHaveTitle(/Bienvenida a Blog Starter/);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      `https://blog-starter-eight-tau.vercel.app/articulos/${slug}`,
    );
    await expect(page.locator('meta[property="og:type"]')).toHaveAttribute(
      "content",
      "article",
    );
    await expect(
      page.locator('meta[property="article:published_time"]'),
    ).toHaveAttribute("content", /2026-12-18/);

    await expect(
      page.getByRole("note", { name: "Empieza por la guía" }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Sobre la autoría" }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "También te puede interesar" }),
    ).toBeVisible();
    await expect(
      page.locator("section[aria-labelledby='relacionados-titulo'] article"),
    ).toHaveCount(3);

    const tocLink = page
      .locator('a[href="#un-artículo-tres-capas"]:visible')
      .first();
    await tocLink.click();
    await expect(page.locator("#un-artículo-tres-capas")).toBeVisible();
    expect(new URL(page.url()).hash).toContain("un-art");

    const copyButton = page.getByRole("button", { name: "Copiar" }).first();
    await copyButton.scrollIntoViewIfNeeded();
    await copyButton.click();
    await expect(
      page.getByRole("button", { name: "Copiado" }).first(),
    ).toBeVisible();
  });

  test("la barra de progreso avanza al hacer scroll", async ({ page }) => {
    await page.goto(`/articulos/${slug}`);
    const bar = page.getByTestId("reading-progress");
    await expect(bar).toHaveAttribute("aria-hidden", "true");
    await page.evaluate(() =>
      window.scrollTo(0, document.documentElement.scrollHeight),
    );
    await page.waitForTimeout(300);
    const scale = await bar.evaluate((element) => {
      const transform = getComputedStyle(element).transform;
      if (transform === "none") return 0;
      const values = transform.match(/matrix\(([^)]+)\)/)?.[1]?.split(",");
      return values ? Number(values[0]) : 0;
    });
    expect(scale).toBeGreaterThan(0.5);
  });

  test("navega al artículo anterior y al siguiente", async ({ page }) => {
    await page.goto("/articulos/contenido-tipado-content-collections-mdx");
    const previous = page.locator('a[rel="prev"]');
    const next = page.locator('a[rel="next"]');
    await expect(previous).toHaveCount(1);
    await expect(next).toHaveCount(1);

    await expect(previous).toHaveAttribute(
      "href",
      "/articulos/tailwind-css-4-tokens-temas",
    );
    await expect(next).toHaveAttribute(
      "href",
      "/articulos/bienvenida-blog-starter-nextjs-16",
    );

    await previous.click();
    await expect(page).toHaveURL(/\/articulos\/tailwind-css-4-tokens-temas$/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(
      "Tailwind CSS 4 en la práctica",
    );
  });

  test("un artículo inexistente devuelve 404", async ({ page }) => {
    const response = await page.goto("/articulos/no-existe-este-articulo");
    expect(response?.status()).toBe(404);
    await expect(
      page.getByRole("heading", { level: 1, name: "Esta página no existe" }),
    ).toBeVisible();
  });
});
