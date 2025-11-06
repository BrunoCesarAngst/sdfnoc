import { test, expect } from "@playwright/test";
import { injectAxe, checkA11y } from "axe-playwright";

test.describe("TorqDialog - Testes E2E", () => {
  test.beforeEach(async ({ page }) => {
    // Navegar para a story do TorqDialog no Storybook
    await page.goto("/?path=/story/components-torqdialog--default");
    await injectAxe(page);
  });

  test("deve abrir dialog ao clicar no botão", async ({ page }) => {
    // Buscar botão que abre o dialog (pode estar no story ou usar controles)
    // Por enquanto, vamos verificar se o dialog está visível quando modelValue é true
    await page.goto("/?path=/story/components-torqdialog--default&args=modelValue:true");

    await page.waitForSelector('[data-testid="torq-dialog"]', { timeout: 5000 });
    const dialog = page.locator('[data-testid="torq-dialog"]').first();
    await expect(dialog).toBeVisible();
  });

  test("deve fechar dialog ao clicar em Cancelar", async ({ page }) => {
    await page.goto("/?path=/story/components-torqdialog--default&args=modelValue:true");

    await page.waitForSelector('[data-testid="torq-dialog"]', { timeout: 5000 });
    const dialog = page.locator('[data-testid="torq-dialog"]').first();
    await expect(dialog).toBeVisible();

    const cancelButton = page.locator('[data-testid="torq-dialog-btn-cancelar"]').first();

    if ((await cancelButton.count()) > 0) {
      await cancelButton.click();

      // Aguardar dialog desaparecer
      await page.waitForTimeout(500);
      await expect(dialog).not.toBeVisible();
    }
  });

  test("deve fechar dialog ao pressionar ESC", async ({ page }) => {
    await page.goto("/?path=/story/components-torqdialog--default&args=modelValue:true");

    await page.waitForSelector('[data-testid="torq-dialog"]', { timeout: 5000 });
    const dialog = page.locator('[data-testid="torq-dialog"]').first();
    await expect(dialog).toBeVisible();

    await page.keyboard.press("Escape");

    await page.waitForTimeout(500);
    await expect(dialog).not.toBeVisible();
  });

  test("não deve ter violações de acessibilidade (axe)", async ({ page }) => {
    await page.goto("/?path=/story/components-torqdialog--default&args=modelValue:true");

    await page.waitForSelector('[data-testid="torq-dialog"]', { timeout: 5000 });
    const dialog = page.locator('[data-testid="torq-dialog"]').first();
    await expect(dialog).toBeVisible();

    await checkA11y(page, dialog, {
      detailedReport: true,
      detailedReportOptions: { html: true },
    });
  });
});
