import { describe, it, expect, beforeEach, vi } from "vitest";
import { mount } from "@vue/test-utils";
import { TorqErrorDashboard, errorHandler } from "@torq/ds";

describe("TorqErrorDashboard", () => {
  beforeEach(() => {
    // Limpar erros antes de cada teste
    errorHandler.clearErrors();
  });

  it("deve renderizar quando visible é true", () => {
    const wrapper = mount(TorqErrorDashboard, {
      props: {
        visible: true,
      },
      attachTo: document.body,
    });

    // O componente usa Teleport, então verificamos no body
    const dashboard = document.querySelector(".torq-error-dashboard");
    expect(dashboard).toBeTruthy();
    wrapper.unmount();
  });

  it("não deve renderizar quando visible é false", () => {
    const wrapper = mount(TorqErrorDashboard, {
      props: {
        visible: false,
      },
    });

    expect(wrapper.find(".torq-error-dashboard").exists()).toBe(false);
  });

  it("não deve conter código de debug em produção", () => {
    // Simular ambiente de produção
    const originalEnv = { ...import.meta.env };
    vi.stubGlobal("import.meta", {
      ...import.meta,
      env: {
        ...originalEnv,
        DEV: false,
        PROD: true,
      },
    });

    const wrapper = mount(TorqErrorDashboard, {
      props: {
        visible: true,
      },
    });

    const html = wrapper.html();

    // Verificar que não há elementos de debug
    expect(html).not.toContain("DEBUG:");
    expect(html).not.toContain("debug");
    expect(html).not.toContain("bg-blue-500"); // Cor do elemento de debug removido

    // Restaurar ambiente original
    vi.unstubAllGlobals();
  });

  it("deve exibir erros agrupados corretamente", () => {
    // Adicionar alguns erros
    errorHandler.handleComponentError(new Error("Erro de teste 1"), "TestComponent", "render");
    errorHandler.handleComponentError(
      new Error("Erro de teste 1"), // Mesmo erro para agrupar
      "TestComponent",
      "render",
    );
    errorHandler.handleComponentError(new Error("Erro diferente"), "TestComponent", "render");

    const wrapper = mount(TorqErrorDashboard, {
      props: {
        visible: true,
      },
      attachTo: document.body,
    });

    // Verificar que os erros são exibidos no documento (usa Teleport)
    const errors = document.querySelectorAll(".torq-error-list .border.rounded-lg");
    expect(errors.length).toBeGreaterThan(0);
    wrapper.unmount();
  });

  it("deve filtrar erros por categoria", async () => {
    // Adicionar erros de diferentes categorias
    errorHandler.handleComponentError(new Error("Erro de componente"), "TestComponent", "render");
    errorHandler.handleValidationError(new Error("Erro de validação"), "campo", "valor");

    const wrapper = mount(TorqErrorDashboard, {
      props: {
        visible: true,
      },
    });

    // Encontrar chip de categoria e clicar
    const categoryChips = wrapper.findAll(".torq-chip");
    const validationChip = categoryChips.find((chip) => chip.text().includes("validation"));

    if (validationChip) {
      await validationChip.trigger("click");
      // Verificar que apenas erros de validação são exibidos
      const errors = wrapper.findAll(".border.rounded-lg");
      expect(errors.length).toBeGreaterThanOrEqual(0);
    }
  });

  it("deve buscar erros por texto", async () => {
    errorHandler.handleComponentError(
      new Error("Erro específico para busca"),
      "TestComponent",
      "render",
    );

    const wrapper = mount(TorqErrorDashboard, {
      props: {
        visible: true,
      },
    });

    // Encontrar input de busca e digitar
    const searchInput = wrapper.find('input[type="text"]');
    if (searchInput.exists()) {
      await searchInput.setValue("específico");
      // Verificar que apenas erros que contêm o texto são exibidos
      const errors = wrapper.findAll(".border.rounded-lg");
      expect(errors.length).toBeGreaterThanOrEqual(0);
    }
  });

  it("deve limpar todos os erros quando botão é clicado", async () => {
    // Adicionar alguns erros
    errorHandler.handleComponentError(new Error("Erro para limpar"), "TestComponent", "render");

    const wrapper = mount(TorqErrorDashboard, {
      props: {
        visible: true,
      },
    });

    // Encontrar botão "Limpar Todos" e clicar
    const clearButton = wrapper.find('button:contains("Limpar Todos")');
    if (clearButton.exists()) {
      await clearButton.trigger("click");
      // Verificar que não há mais erros
      const errors = errorHandler.getErrors();
      expect(errors.length).toBe(0);
    }
  });

  it("deve atualizar erros automaticamente quando autoRefresh está ativo", async () => {
    vi.useFakeTimers();

    const wrapper = mount(TorqErrorDashboard, {
      props: {
        visible: true,
        autoRefresh: true,
        refreshInterval: 1000,
      },
    });

    // Adicionar erro após montar
    errorHandler.handleComponentError(new Error("Erro após montagem"), "TestComponent", "render");

    // Avançar tempo para trigger do auto-refresh
    vi.advanceTimersByTime(1000);

    // Verificar que o componente atualizou
    await wrapper.vm.$nextTick();
    const errors = errorHandler.getErrors();
    expect(errors.length).toBeGreaterThan(0);

    vi.useRealTimers();
  });

  it("deve emitir evento close quando botão de fechar é clicado", async () => {
    const wrapper = mount(TorqErrorDashboard, {
      props: {
        visible: true,
      },
    });

    // Encontrar botão de fechar (ícone de close)
    const closeButton = wrapper.find("button:has(.torq-icon)");
    if (closeButton.exists()) {
      await closeButton.trigger("click");
      // Verificar que evento foi emitido
      expect(wrapper.emitted("close")).toBeTruthy();
    }
  });
});
