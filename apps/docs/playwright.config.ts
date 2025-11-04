import { defineConfig, devices } from "@playwright/test";

/**
 * Configuração do Playwright para testes E2E
 * @see https://playwright.dev/docs/test-configuration
 */
export default defineConfig({
  testDir: "./e2e",
  /* Executar testes em arquivos em paralelo */
  fullyParallel: true,
  /* Falhar build em CI se você deixou test.only no código */
  forbidOnly: !!process.env.CI,
  /* Retry em CI */
  retries: process.env.CI ? 2 : 0,
  /* Limitar workers em CI */
  workers: process.env.CI ? 1 : undefined,
  /* Reporter para usar. Ver https://playwright.dev/docs/test-reporters */
  reporter: "html",
  /* Opções compartilhadas para todos os projetos */
  use: {
    /* Base URL para usar em ações como `await page.goto('/')`. */
    baseURL: process.env.PLAYWRIGHT_TEST_BASE_URL || "http://localhost:6006",
    /* Coletar trace quando retentar o teste falho. Ver https://playwright.dev/docs/trace-viewer */
    trace: "on-first-retry",
    screenshot: "only-on-failure",
  },

  /* Configurar projetos para navegadores principais */
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },

    {
      name: "firefox",
      use: { ...devices["Desktop Firefox"] },
    },

    {
      name: "webkit",
      use: { ...devices["Desktop Safari"] },
    },
  ],

  /* Executar servidor de desenvolvimento antes de iniciar os testes */
  webServer: {
    command: "pnpm storybook",
    url: "http://localhost:6006",
    reuseExistingServer: !process.env.CI,
    timeout: 120 * 1000,
  },
});

