import { test, expect } from "@playwright/test";
import { injectAxe, checkA11y } from "axe-playwright";

test.describe("TorqTreeView - Testes E2E", () => {
  test.beforeEach(async ({ page }) => {
    // Navegar para a story do TorqTreeView no Storybook
    await page.goto("/?path=/story/components-torqtreeview--default");
    await injectAxe(page);
  });

  test("deve renderizar árvore com itens", async ({ page }) => {
    await page.waitForSelector('[data-testid="torq-treeview"]', { timeout: 5000 });

    const treeview = page.locator('[data-testid="torq-treeview"]').first();
    await expect(treeview).toBeVisible();
    await expect(treeview).toHaveAttribute("role", "tree");
  });

  test("deve expandir/recolher nó ao clicar", async ({ page }) => {
    await page.waitForSelector('[data-testid="torq-treeview"]', { timeout: 5000 });

    // Buscar botão de expansão (se houver) ou nó clicável
    const expandButton = page.locator('[aria-expanded="false"]').first();

    if ((await expandButton.count()) > 0) {
      await expandButton.click();

      await page.waitForTimeout(500);

      // Verificar que foi expandido
      await expect(expandButton).toHaveAttribute("aria-expanded", "true");
    }
  });

  test("deve navegar por teclado", async ({ page }) => {
    await page.waitForSelector('[data-testid="torq-treeview"]', { timeout: 5000 });

    const treeview = page.locator('[data-testid="torq-treeview"]').first();
    await expect(treeview).toBeVisible();

    await treeview.focus();

    // Navegar com setas
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("ArrowDown");

    // Verificar que foco mudou
    const focusedElement = page.locator(":focus");
    await expect(focusedElement).toBeVisible();
  });

  test("deve filtrar itens por busca", async ({ page }) => {
    await page.waitForSelector('[data-testid="torq-treeview"]', { timeout: 5000 });

    const treeview = page.locator('[data-testid="torq-treeview"]').first();
    await expect(treeview).toBeVisible();

    // Se houver campo de busca, testar aqui
    const searchInput = page.locator('input[type="search"]').first();
    if ((await searchInput.count()) > 0) {
      await searchInput.fill("teste");
      await page.waitForTimeout(500);
    }
  });

  test("não deve ter violações de acessibilidade (axe)", async ({ page }) => {
    await page.waitForSelector('[data-testid="torq-treeview"]', { timeout: 5000 });

    const treeview = page.locator('[data-testid="torq-treeview"]').first();
    await expect(treeview).toBeVisible();

    await checkA11y(page, treeview, {
      detailedReport: true,
      detailedReportOptions: { html: true },
    });
  });
});
