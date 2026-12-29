import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const ROUTES = [
  { path: "/", name: "portada" },
  { path: "/articulos", name: "archivo" },
  {
    path: "/articulos/bienvenida-blog-starter-nextjs-16",
    name: "artículo",
  },
  { path: "/etiquetas", name: "temas" },
  { path: "/etiquetas/nextjs", name: "tema nextjs" },
  { path: "/autores/equipo-editorial", name: "autoría" },
  { path: "/guia", name: "guía" },
  { path: "/laboratorio", name: "laboratorio" },
  { path: "/no-existe", name: "404" },
];

async function auditPage(page: Page) {
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
    .analyze();
  return results.violations;
}

test.describe("Accesibilidad, desbordamiento y consola", () => {
  for (const route of ROUTES) {
    test(`${route.name} no tiene violaciones axe, desbordamiento ni errores de consola`, async ({
      page,
    }) => {
      const errors: string[] = [];
      page.on("console", (message) => {
        if (message.type() !== "error") return;
        const expected404 =
          route.path === "/no-existe" &&
          message.text().includes("Failed to load resource") &&
          message.text().includes("404");
        if (!expected404) errors.push(`console: ${message.text()}`);
      });
      page.on("pageerror", (error) =>
        errors.push(`pageerror: ${error.message}`),
      );

      await page.goto(route.path, { waitUntil: "networkidle" });
      if (route.path === "/laboratorio") {
        await expect(page.getByTestId("request-id")).toBeVisible();
      }

      expect(errors, errors.join("\n")).toEqual([]);
      const violations = await auditPage(page);
      expect(violations, JSON.stringify(violations, null, 2)).toEqual([]);
      const overflow = await page.evaluate(
        () =>
          document.documentElement.scrollWidth >
          document.documentElement.clientWidth,
      );
      expect(overflow).toBe(false);
    });
  }

  test("menú móvil abierto sin violaciones axe", async ({ page }) => {
    await page.goto("/");
    const menuButton = page.locator('button[aria-controls="menu-movil"]');
    if (!(await menuButton.isVisible())) {
      test.skip();
      return;
    }
    await menuButton.click();
    await expect(page.locator("#menu-movil")).toBeVisible();
    const violations = await auditPage(page);
    expect(violations, JSON.stringify(violations, null, 2)).toEqual([]);
  });

  test("archivo sin resultados y tema oscuro sin violaciones axe", async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });

    await page.goto("/articulos");
    await page.getByLabel("Buscar artículos").fill("zzzz");
    await expect(
      page.getByRole("heading", {
        name: "No encontramos artículos con esos filtros",
      }),
    ).toBeVisible();
    let violations = await auditPage(page);
    expect(violations, JSON.stringify(violations, null, 2)).toEqual([]);

    await page.goto("/");
    await page
      .getByRole("combobox", { name: "Tema de la interfaz" })
      .selectOption("dark");
    await expect(page.locator("html")).toHaveClass(/dark/);
    await page.waitForTimeout(350);
    violations = await auditPage(page);
    expect(violations, JSON.stringify(violations, null, 2)).toEqual([]);

    await page.goto("/articulos/contenido-tipado-content-collections-mdx", {
      waitUntil: "networkidle",
    });
    await expect(page.locator("html")).toHaveClass(/dark/);
    violations = await auditPage(page);
    expect(violations, JSON.stringify(violations, null, 2)).toEqual([]);
    expect(errors).toEqual([]);
  });

  test("índice móvil desplegado y estado vacío sin desbordamiento", async ({
    page,
  }) => {
    await page.goto("/articulos/bienvenida-blog-starter-nextjs-16");
    const details = page
      .locator("details")
      .filter({ hasText: "En este artículo" });
    if (await details.isVisible()) {
      await details.locator("summary").click();
      await expect(details.getByRole("navigation")).toBeVisible();
      const violations = await auditPage(page);
      expect(violations, JSON.stringify(violations, null, 2)).toEqual([]);
    }
    const overflow = await page.evaluate(
      () =>
        document.documentElement.scrollWidth >
        document.documentElement.clientWidth,
    );
    expect(overflow).toBe(false);
  });
});
