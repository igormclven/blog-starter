import { defineConfig, devices } from "@playwright/test";

const port = 3100;
const baseURL = `http://127.0.0.1:${port}`;

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: false,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 2 : 0,
  // El laboratorio comparte una etiqueta de caché en el servidor: ejecutamos en serie
  // para que una prueba no invalide el sello que otra está comprobando.
  workers: 1,
  reporter: process.env.CI ? [["list"], ["html", { open: "never" }]] : "list",
  use: {
    baseURL,
    trace: "on-first-retry",
    locale: "es-ES",
    timezoneId: "UTC",
    permissions: ["clipboard-read", "clipboard-write"],
  },
  projects: [
    {
      name: "escritorio",
      use: { ...devices["Desktop Chrome"], colorScheme: "light" },
    },
    {
      name: "móvil",
      use: { ...devices["Pixel 7"], colorScheme: "light" },
    },
  ],
  webServer: {
    command: `npm run build && npm run start -- --hostname 127.0.0.1 --port ${port}`,
    url: baseURL,
    reuseExistingServer: !process.env.CI,
    timeout: 180_000,
  },
});
