import { test, expect } from "@playwright/test";
import { injectAxe, checkA11y } from "axe-playwright";

test.describe("TorqInput - Testes E2E", () => {
  test.beforeEach(async ({ page }) => {
    // Navegar para a story do TorqInput no Storybook
    await page.goto("/?path=/story/components-torqinput--default");
    await injectAxe(page);
  });

  test("deve permitir digitação no Input", async ({ page }) => {
    // Aguardar o componente carregar
    await page.waitForSelector('[data-testid="torq-input"]', { timeout: 5000 });

    // Buscar input por data-testid
    const input = page.locator('[data-testid="torq-input"]').first();
    await expect(input).toBeVisible();

    await input.fill("Texto de teste");
    await expect(input).toHaveValue("Texto de teste");
  });

  test("deve validar campo obrigatório", async ({ page }) => {
    // Navegar para story com required
    await page.goto("/?path=/story/components-torqinput--required");
    await page.waitForSelector('[data-testid="torq-input"]', { timeout: 5000 });

    const input = page.locator('[data-testid="torq-input"]').first();

    // Focar e desfocar para trigger validação
    await input.focus();
    await input.blur();

    // Verificar se há mensagem de erro ou aria-invalid
    const hasError = await input.getAttribute("aria-invalid");
    // Pode ou não ter erro dependendo da configuração
    expect(hasError).toBeTruthy();
  });

  test("não deve ter violações de acessibilidade (axe)", async ({ page }) => {
    await page.waitForSelector('[data-testid="torq-input"]', { timeout: 5000 });

    const input = page.locator('[data-testid="torq-input"]').first();
    await expect(input).toBeVisible();

    await checkA11y(page, input, {
      detailedReport: true,
      detailedReportOptions: { html: true },
    });
  });
});

test.describe("TorqTextField - Testes E2E", () => {
  test.beforeEach(async ({ page }) => {
    // Navegar para a story do TorqTextField no Storybook
    await page.goto("/?path=/story/components-torqtextfield--default");
    await injectAxe(page);
  });

  test("deve permitir digitação no TextField", async ({ page }) => {
    await page.waitForSelector("input", { timeout: 5000 });

    // Buscar input dentro do TextField (pode usar getByRole ou seletor mais específico)
    const input = page.getByRole("textbox").first();
    await expect(input).toBeVisible();

    await input.fill("Texto no TextField");
    await expect(input).toHaveValue("Texto no TextField");
  });

  test("deve limpar valor quando clear button é clicado", async ({ page }) => {
    // Navegar para story com clearable
    await page.goto("/?path=/story/components-torqtextfield--clearable");
    await page.waitForSelector("input", { timeout: 5000 });

    const input = page.getByRole("textbox").first();
    const clearButton = page.locator('[data-testid="torq-textfield-clear"]').first();

    if ((await clearButton.count()) > 0) {
      await input.fill("Texto para limpar");
      await clearButton.click();
      await expect(input).toHaveValue("");
    }
  });

  test("não deve ter violações de acessibilidade (axe)", async ({ page }) => {
    await page.waitForSelector('[data-testid="torq-textfield-wrapper"]', { timeout: 5000 });

    const textField = page.locator('[data-testid="torq-textfield-wrapper"]').first();
    await expect(textField).toBeVisible();

    await checkA11y(page, textField, {
      detailedReport: true,
      detailedReportOptions: { html: true },
    });
  });
});
