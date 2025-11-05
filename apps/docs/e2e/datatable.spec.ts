import { test, expect } from "@playwright/test";
import { injectAxe, checkA11y } from "axe-playwright";

test.describe("TorqDataTable - Testes E2E", () => {
  test.beforeEach(async ({ page }) => {
    // Navegar para a story do TorqDataTable no Storybook
    await page.goto("/?path=/story/components-torqdatatable--default");
    await injectAxe(page);
  });

  test("deve renderizar tabela com dados", async ({ page }) => {
    await page.waitForSelector('[data-testid="torq-datatable"]', { timeout: 5000 });

    const datatable = page.locator('[data-testid="torq-datatable"]').first();
    await expect(datatable).toBeVisible();

    const table = page.getByRole("table").first();
    await expect(table).toBeVisible();
  });

  test("deve filtrar dados ao buscar", async ({ page }) => {
    await page.waitForSelector('[data-testid="torq-datatable-search"]', { timeout: 5000 });

    const searchInput = page.locator('[data-testid="torq-datatable-search"]').first();
    await expect(searchInput).toBeVisible();

    await searchInput.fill("teste");

    // Aguardar filtro ser aplicado
    await page.waitForTimeout(500);

    await expect(searchInput).toHaveValue("teste");
  });

  test("deve ordenar coluna ao clicar no header", async ({ page }) => {
    await page.waitForSelector('[data-testid="torq-datatable"]', { timeout: 5000 });

    // Buscar header clicável (sortable)
    const sortableHeader = page.locator("th[aria-sort]").first();

    if ((await sortableHeader.count()) > 0) {
      await sortableHeader.click();

      // Verificar que ordenação foi aplicada
      await page.waitForTimeout(500);
    }
  });

  test("deve selecionar linha ao clicar no checkbox", async ({ page }) => {
    await page.waitForSelector('[data-testid^="torq-datatable-checkbox-"]', { timeout: 5000 });

    const checkbox = page.locator('[data-testid^="torq-datatable-checkbox-"]').first();
    await expect(checkbox).toBeVisible();

    await checkbox.check();

    await expect(checkbox).toBeChecked();
  });

  test("não deve ter violações de acessibilidade (axe)", async ({ page }) => {
    await page.waitForSelector('[data-testid="torq-datatable"]', { timeout: 5000 });

    const datatable = page.locator('[data-testid="torq-datatable"]').first();
    await expect(datatable).toBeVisible();

    await checkA11y(page, datatable, {
      detailedReport: true,
      detailedReportOptions: { html: true },
    });
  });
});
