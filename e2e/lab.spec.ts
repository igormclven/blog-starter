import { expect, test } from "@playwright/test";

test.describe.configure({ mode: "serial" });

test.describe("Laboratorio de Next.js 16", () => {
  test("el sello cacheado persiste y cambia tras la Server Action", async ({
    page,
  }) => {
    await page.goto("/laboratorio");
    const cachedId = page.getByTestId("cached-seal-id");
    const requestId = page.getByTestId("request-id");
    await expect(cachedId).toBeVisible();
    const initialSeal = (await cachedId.innerText()).trim();
    const initialRequest = (await requestId.innerText()).trim();
    expect(initialSeal.length).toBeGreaterThan(10);

    await page.reload();
    await expect(cachedId).toBeVisible();
    await expect(cachedId).toHaveText(initialSeal);
    const secondRequest = (await requestId.innerText()).trim();
    expect(secondRequest).not.toBe(initialRequest);

    await page.getByRole("button", { name: "Renovar sello cacheado" }).click();
    await expect(page.getByRole("status")).toContainText("Sello renovado");
    await expect(cachedId).not.toHaveText(initialSeal);
    const renewedSeal = (await cachedId.innerText()).trim();
    expect(renewedSeal.length).toBeGreaterThan(10);

    await page.reload();
    await expect(cachedId).toHaveText(renewedSeal);
    await expect(
      page.getByRole("heading", { name: "Qué demuestra cada pieza" }),
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: "guía de inicio" }),
    ).toHaveAttribute("href", "/guia#laboratorio");
  });

  test("el formulario del sello funciona sin JavaScript", async ({
    browser,
  }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto("/laboratorio");
    const cachedId = page.getByTestId("cached-seal-id");
    await expect(cachedId).toBeVisible();
    const initialSeal = (await cachedId.innerText()).trim();

    await page.getByRole("button", { name: "Renovar sello cacheado" }).click();
    await page.waitForLoadState("networkidle");
    await expect(cachedId).toBeVisible();
    const renewedSeal = (await cachedId.innerText()).trim();
    expect(renewedSeal).not.toBe(initialSeal);
    await expect(page.getByRole("status")).toContainText("Sello renovado");
    await context.close();
  });
});
