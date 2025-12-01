/**
 * Testes E2E de Acessibilidade para TorqBtn usando Playwright + axe-core
 *
 * DIFERENÇA ENTRE TESTES UNITÁRIOS E E2E:
 * ========================================
 *
 * TESTES UNITÁRIOS (vitest-axe):
 * - Testam o componente isolado
 * - Mais rápidos
 * - Não testam interações reais do navegador
 *
 * TESTES E2E (axe-playwright):
 * - Testam o componente no navegador real
 * - Mais lentos, mas mais realistas
 * - Testam interações reais (clique, hover, etc)
 * - Verificam acessibilidade em contexto real
 */

import { test, expect } from "@playwright/test";
import { injectAxe, checkA11y } from "axe-playwright";

test.describe("TorqBtn - Testes E2E de Acessibilidade", () => {
  test.beforeEach(async ({ page }) => {
    // Navegar para a story do TorqBtn no Storybook
    await page.goto("/?path=/story/components-torqbtn--default");

    // Injetar o axe-core no navegador
    // Isso adiciona a biblioteca axe ao contexto da página
    await injectAxe(page);
  });

  /**
   * TESTE 1: Verificação básica de acessibilidade no navegador
   *
   * O que acontece:
   * 1. Navega para a página do Storybook
   * 2. Injeta o axe-core no navegador
   * 3. Encontra o botão na página
   * 4. O axe-core analisa o botão renderizado
   * 5. Verifica todas as regras WCAG
   */
  test("não deve ter violações de acessibilidade (axe)", async ({ page }) => {
    // Aguardar o componente carregar
    await page.waitForSelector('[data-testid="torq-btn"]', { timeout: 5000 });

    const button = page.locator('[data-testid="torq-btn"]').first();
    await expect(button).toBeVisible();

    // checkA11y analisa o elemento e falha o teste se houver violações
    await checkA11y(page, button, {
      detailedReport: true, // Relatório detalhado se houver problemas
      detailedReportOptions: { html: true }, // Inclui HTML no relatório
    });
  });

  /**
   * TESTE 2: Verificar contraste em diferentes variantes
   *
   * Navega para diferentes stories e verifica contraste
   */
  test("deve ter contraste adequado em todas as variantes", async ({ page }) => {
    const variants = ["primary", "secondary", "danger", "success", "warning", "info", "ghost"];

    for (const variant of variants) {
      // Navegar para story específica
      await page.goto(`/?path=/story/components-torqbtn--${variant}`);
      await page.waitForSelector('[data-testid="torq-btn"]', { timeout: 5000 });

      const button = page.locator('[data-testid="torq-btn"]').first();

      // Verificar acessibilidade (inclui verificação de contraste)
      await checkA11y(page, button, {
        detailedReport: true,
      });
    }
  });

  /**
   * TESTE 3: Verificar botões só com ícone
   */
  test("botões só com ícone devem ter aria-label", async ({ page }) => {
    await page.goto("/?path=/story/components-torqbtn--icon-only");
    await page.waitForSelector('[data-testid="torq-btn"]', { timeout: 5000 });

    const buttons = page.locator('[data-testid="torq-btn"]');
    const count = await buttons.count();

    for (let i = 0; i < count; i++) {
      const button = buttons.nth(i);

      // Verificar que todos têm aria-label
      const ariaLabel = await button.getAttribute("aria-label");
      expect(ariaLabel).toBeTruthy();

      // Verificar acessibilidade
      await checkA11y(page, button, {
        detailedReport: true,
      });
    }
  });

  /**
   * TESTE 4: Verificar estados interativos (hover, focus, active)
   *
   * Testa acessibilidade em diferentes estados do botão
   */
  test("deve manter acessibilidade em estados interativos", async ({ page }) => {
    await page.goto("/?path=/story/components-torqbtn--default");
    await page.waitForSelector('[data-testid="torq-btn"]', { timeout: 5000 });

    const button = page.locator('[data-testid="torq-btn"]').first();

    // Estado normal
    await checkA11y(page, button, { detailedReport: true });

    // Estado hover
    await button.hover();
    await checkA11y(page, button, { detailedReport: true });

    // Estado focus
    await button.focus();
    await checkA11y(page, button, { detailedReport: true });
  });
});
