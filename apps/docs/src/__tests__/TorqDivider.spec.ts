import { describe, expect, test, beforeEach, afterEach } from "vitest";
import { mount } from "@vue/test-utils";
import { render } from "@testing-library/vue";
import { axe } from "vitest-axe";
import { TorqDivider } from "@torq/ds";

describe("TorqDivider - Testes Unitários", () => {
  beforeEach(() => {
    document.body.innerHTML = "";
  });

  afterEach(() => {
    document.body.innerHTML = "";
  });

  // ==================== testes de renderização ====================

  describe("Renderização", () => {
    test("deve renderizar divisor horizontal básico", () => {
      const wrapper = mount(TorqDivider);
      const divider = wrapper.find('[data-testid="torq-divider"]');
      expect(divider.exists()).toBe(true);
      expect(divider.attributes("aria-orientation")).toBe("horizontal");
      wrapper.unmount();
    });

    test("deve renderizar divisor vertical", () => {
      const wrapper = mount(TorqDivider, {
        props: {
          vertical: true,
        },
      });
      const divider = wrapper.find('[data-testid="torq-divider"]');
      expect(divider.exists()).toBe(true);
      expect(divider.attributes("aria-orientation")).toBe("vertical");
      wrapper.unmount();
    });

    test("deve renderizar divisor com texto", () => {
      const wrapper = mount(TorqDivider, {
        props: {
          text: "ou",
        },
      });
      const divider = wrapper.find('[data-testid="torq-divider"]');
      expect(divider.exists()).toBe(true);
      expect(divider.text()).toContain("ou");
      wrapper.unmount();
    });

    test("deve renderizar divisor sem texto quando text é vazio", () => {
      const wrapper = mount(TorqDivider, {
        props: {
          text: "",
        },
      });
      const divider = wrapper.find('[data-testid="torq-divider"]');
      expect(divider.exists()).toBe(true);
      // Não deve ter texto visível
      const textElements = wrapper.findAll(".text-gray-500");
      expect(textElements.length).toBe(0);
      wrapper.unmount();
    });
  });

  // ==================== testes de props ====================

  describe("Props", () => {
    test("deve aplicar thickness sm", () => {
      const wrapper = mount(TorqDivider, {
        props: {
          thickness: "sm",
        },
      });
      const divider = wrapper.find('[data-testid="torq-divider"]');
      const border = divider.find(".border-t");
      expect(border.exists()).toBe(true);
      expect(border.classes()).toContain("h-px");
      wrapper.unmount();
    });

    test("deve aplicar thickness md (padrão)", () => {
      const wrapper = mount(TorqDivider);
      const divider = wrapper.find('[data-testid="torq-divider"]');
      const border = divider.find(".border-t");
      expect(border.exists()).toBe(true);
      expect(border.classes()).toContain("h-0.5");
      wrapper.unmount();
    });

    test("deve aplicar thickness lg", () => {
      const wrapper = mount(TorqDivider, {
        props: {
          thickness: "lg",
        },
      });
      const divider = wrapper.find('[data-testid="torq-divider"]');
      const border = divider.find(".border-t");
      expect(border.exists()).toBe(true);
      expect(border.classes()).toContain("h-[2px]");
      wrapper.unmount();
    });

    test("deve aplicar thickness correto para divisor vertical", () => {
      const wrapper = mount(TorqDivider, {
        props: {
          vertical: true,
          thickness: "sm",
        },
      });
      const divider = wrapper.find('[data-testid="torq-divider"]');
      const border = divider.find(".border-l");
      expect(border.exists()).toBe(true);
      expect(border.classes()).toContain("w-px");
      wrapper.unmount();
    });
  });

  // ==================== testes de acessibilidade ====================

  describe("Acessibilidade", () => {
    test("deve ter role separator", () => {
      const wrapper = mount(TorqDivider);
      const divider = wrapper.find('[data-testid="torq-divider"]');
      expect(divider.attributes("role")).toBe("separator");
      wrapper.unmount();
    });

    test("deve ter aria-orientation horizontal por padrão", () => {
      const wrapper = mount(TorqDivider);
      const divider = wrapper.find('[data-testid="torq-divider"]');
      expect(divider.attributes("aria-orientation")).toBe("horizontal");
      wrapper.unmount();
    });

    test("deve ter aria-orientation vertical quando prop vertical é true", () => {
      const wrapper = mount(TorqDivider, {
        props: {
          vertical: true,
        },
      });
      const divider = wrapper.find('[data-testid="torq-divider"]');
      expect(divider.attributes("aria-orientation")).toBe("vertical");
      wrapper.unmount();
    });

    test("não deve ter violações de acessibilidade (axe)", async () => {
      const { container } = render(TorqDivider);

      const results = await axe(container);
      expect(results.violations.length).toBe(0);
    });

    test("não deve ter violações de acessibilidade em divisor com texto (axe)", async () => {
      const { container } = render(TorqDivider, {
        props: {
          text: "ou",
        },
      });

      const results = await axe(container);
      expect(results.violations.length).toBe(0);
    });
  });

  // ==================== testes de integração ====================

  describe("Integração", () => {
    test("deve funcionar dentro de um card", () => {
      const wrapper = mount({
        components: { TorqDivider },
        template: `
          <div class="p-4">
            <p>Conteúdo acima</p>
            <TorqDivider />
            <p>Conteúdo abaixo</p>
          </div>
        `,
      });

      const divider = wrapper.find('[data-testid="torq-divider"]');
      expect(divider.exists()).toBe(true);
      wrapper.unmount();
    });

    test("deve funcionar em layout flex vertical", () => {
      const wrapper = mount({
        components: { TorqDivider },
        template: `
          <div class="flex items-center gap-4 h-20">
            <span>Esquerda</span>
            <TorqDivider vertical />
            <span>Direita</span>
          </div>
        `,
      });

      const divider = wrapper.find('[data-testid="torq-divider"]');
      expect(divider.exists()).toBe(true);
      expect(divider.attributes("aria-orientation")).toBe("vertical");
      wrapper.unmount();
    });

    test("deve renderizar múltiplos divisores", () => {
      const wrapper = mount({
        components: { TorqDivider },
        template: `
          <div class="space-y-4">
            <TorqDivider />
            <TorqDivider text="ou" />
            <TorqDivider thickness="lg" />
          </div>
        `,
      });

      const dividers = wrapper.findAll('[data-testid="torq-divider"]');
      expect(dividers.length).toBe(3);
      wrapper.unmount();
    });
  });

  // ==================== testes de edge cases ====================

  describe("Edge Cases", () => {
    test("deve lidar com texto longo", () => {
      const wrapper = mount(TorqDivider, {
        props: {
          text: "Este é um texto muito longo para o divisor",
        },
      });
      const divider = wrapper.find('[data-testid="torq-divider"]');
      expect(divider.exists()).toBe(true);
      expect(divider.text()).toContain("Este é um texto muito longo");
      wrapper.unmount();
    });

    test("deve manter comportamento correto quando múltiplos divisores são renderizados", () => {
      const wrapper = mount({
        components: { TorqDivider },
        template: `
          <div>
            <TorqDivider />
            <TorqDivider vertical />
            <TorqDivider text="ou" />
          </div>
        `,
      });

      const dividers = wrapper.findAll('[data-testid="torq-divider"]');
      expect(dividers.length).toBe(3);

      expect(dividers[0].attributes("aria-orientation")).toBe("horizontal");
      expect(dividers[1].attributes("aria-orientation")).toBe("vertical");
      expect(dividers[2].text()).toContain("ou");

      wrapper.unmount();
    });
  });
});

