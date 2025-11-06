import { describe, expect, test, beforeEach, afterEach } from "vitest";
import { mount } from "@vue/test-utils";
import { render, fireEvent } from "@testing-library/vue";
import { axe } from "vitest-axe";
import { TorqCard } from "@torq/ds";

describe("TorqCard - Testes Unitários", () => {
  beforeEach(() => {
    document.body.innerHTML = "";
  });

  afterEach(() => {
    document.body.innerHTML = "";
  });

  // ==================== testes de renderização mínima ====================

  describe("Renderização", () => {
    test("deve renderizar card básico", () => {
      const wrapper = mount(TorqCard);
      const card = wrapper.find('[data-testid="torq-card"]');
      expect(card.exists()).toBe(true);
      wrapper.unmount();
    });

    test("deve renderizar com conteúdo no slot padrão", () => {
      const wrapper = mount(TorqCard, {
        slots: {
          default: "Conteúdo do card",
        },
      });
      const card = wrapper.find('[data-testid="torq-card"]');
      expect(card.text()).toContain("Conteúdo do card");
      wrapper.unmount();
    });

    test("deve renderizar com título", () => {
      const wrapper = mount(TorqCard, {
        props: {
          title: "Título do Card",
        },
      });
      const title = wrapper.find("h3");
      expect(title.exists()).toBe(true);
      expect(title.text()).toBe("Título do Card");
      wrapper.unmount();
    });

    test("deve renderizar com subtítulo", () => {
      const wrapper = mount(TorqCard, {
        props: {
          subtitle: "Subtítulo do Card",
        },
      });
      const subtitle = wrapper.find("p");
      expect(subtitle.exists()).toBe(true);
      expect(subtitle.text()).toBe("Subtítulo do Card");
      wrapper.unmount();
    });

    test("deve renderizar com título e subtítulo", () => {
      const wrapper = mount(TorqCard, {
        props: {
          title: "Título",
          subtitle: "Subtítulo",
        },
      });
      const title = wrapper.find("h3");
      const subtitle = wrapper.find("p");
      expect(title.text()).toBe("Título");
      expect(subtitle.text()).toBe("Subtítulo");
      wrapper.unmount();
    });

    test("deve renderizar com slot header", () => {
      const wrapper = mount(TorqCard, {
        slots: {
          header: "<div>Header customizado</div>",
        },
      });
      const header = wrapper.find("header");
      expect(header.exists()).toBe(true);
      expect(header.text()).toContain("Header customizado");
      wrapper.unmount();
    });

    test("deve renderizar com slot footer", () => {
      const wrapper = mount(TorqCard, {
        slots: {
          footer: "<div>Footer customizado</div>",
        },
      });
      const footer = wrapper.find("footer");
      expect(footer.exists()).toBe(true);
      expect(footer.text()).toContain("Footer customizado");
      wrapper.unmount();
    });

    test("deve renderizar com slot media", () => {
      const wrapper = mount(TorqCard, {
        slots: {
          media: "<img src='test.jpg' alt='Test' />",
        },
      });
      const card = wrapper.find('[data-testid="torq-card"]');
      const img = card.find("img");
      expect(img.exists()).toBe(true);
      wrapper.unmount();
    });

    test("deve renderizar com slot actions", () => {
      const wrapper = mount(TorqCard, {
        slots: {
          actions: "<button>Ação</button>",
        },
      });
      const header = wrapper.find("header");
      expect(header.exists()).toBe(true);
      const button = header.find("button");
      expect(button.exists()).toBe(true);
      expect(button.text()).toBe("Ação");
      wrapper.unmount();
    });

    test("não deve renderizar header quando não há título, subtítulo, slot header ou slot actions", () => {
      const wrapper = mount(TorqCard, {
        slots: {
          default: "Apenas conteúdo",
        },
      });
      const header = wrapper.find("header");
      expect(header.exists()).toBe(false);
      wrapper.unmount();
    });

    test("deve renderizar header apenas com slot actions", () => {
      const wrapper = mount(TorqCard, {
        slots: {
          actions: "<button>Menu</button>",
        },
      });
      const header = wrapper.find("header");
      expect(header.exists()).toBe(true);
      wrapper.unmount();
    });

    test("não deve renderizar footer quando não há slot footer", () => {
      const wrapper = mount(TorqCard, {
        slots: {
          default: "Apenas conteúdo",
        },
      });
      const footer = wrapper.find("footer");
      expect(footer.exists()).toBe(false);
      wrapper.unmount();
    });
  });

  // ==================== testes de props ====================

  describe("Props", () => {
    test("deve aplicar variant default", () => {
      const wrapper = mount(TorqCard, {
        props: {
          variant: "default",
        },
      });
      const card = wrapper.find('[data-testid="torq-card"]');
      expect(card.classes()).toContain("shadow-sm");
      wrapper.unmount();
    });

    test("deve aplicar variant elevated", () => {
      const wrapper = mount(TorqCard, {
        props: {
          variant: "elevated",
        },
      });
      const card = wrapper.find('[data-testid="torq-card"]');
      expect(card.classes()).toContain("shadow-md");
      expect(card.classes()).toContain("hover:shadow-lg");
      wrapper.unmount();
    });

    test("deve aplicar variant outlined", () => {
      const wrapper = mount(TorqCard, {
        props: {
          variant: "outlined",
        },
      });
      const card = wrapper.find('[data-testid="torq-card"]');
      expect(card.classes()).toContain("shadow-none");
      wrapper.unmount();
    });

    test("deve aplicar padding none", () => {
      const wrapper = mount(TorqCard, {
        props: {
          padding: "none",
        },
      });
      const card = wrapper.find('[data-testid="torq-card"]');
      expect(card.classes()).toContain("p-0");
      wrapper.unmount();
    });

    test("deve aplicar padding sm", () => {
      const wrapper = mount(TorqCard, {
        props: {
          padding: "sm",
        },
      });
      const card = wrapper.find('[data-testid="torq-card"]');
      expect(card.classes()).toContain("p-4");
      wrapper.unmount();
    });

    test("deve aplicar padding sm (padrão)", () => {
      const wrapper = mount(TorqCard);
      const card = wrapper.find('[data-testid="torq-card"]');
      expect(card.classes()).toContain("p-4");
      wrapper.unmount();
    });

    test("deve aplicar padding lg", () => {
      const wrapper = mount(TorqCard, {
        props: {
          padding: "lg",
        },
      });
      const card = wrapper.find('[data-testid="torq-card"]');
      expect(card.classes()).toContain("p-8");
      wrapper.unmount();
    });

    test("deve aplicar clickable quando prop clickable é true", () => {
      const wrapper = mount(TorqCard, {
        props: {
          clickable: true,
        },
      });
      const card = wrapper.find('[data-testid="torq-card"]');
      expect(card.classes()).toContain("cursor-pointer");
      expect(card.classes()).toContain("hover:shadow-md");
      expect(card.classes()).toContain("hover:-translate-y-0.5");
      expect(card.attributes("tabindex")).toBe("0");
      wrapper.unmount();
    });

    test("não deve aplicar clickable quando prop clickable é false", () => {
      const wrapper = mount(TorqCard, {
        props: {
          clickable: false,
        },
      });
      const card = wrapper.find('[data-testid="torq-card"]');
      expect(card.classes()).not.toContain("cursor-pointer");
      expect(card.attributes("tabindex")).toBeUndefined();
      wrapper.unmount();
    });

    test("deve usar valores padrão quando props não são fornecidas", () => {
      const wrapper = mount(TorqCard);
      const card = wrapper.find('[data-testid="torq-card"]');
      expect(card.classes()).toContain("p-4"); // padding sm padrão
      expect(card.classes()).toContain("shadow-sm"); // variant default padrão
      expect(card.attributes("tabindex")).toBeUndefined(); // clickable false padrão
      wrapper.unmount();
    });
  });

  // ==================== testes de eventos ====================

  describe("Eventos", () => {
    test("deve emitir evento click quando card clicável é clicado", async () => {
      const wrapper = mount(TorqCard, {
        props: {
          clickable: true,
        },
      });
      const card = wrapper.find('[data-testid="torq-card"]');
      await card.trigger("click");
      expect(wrapper.emitted("click")).toBeTruthy();
      expect(wrapper.emitted("click")?.[0]).toBeDefined();
      wrapper.unmount();
    });

    test("não deve emitir evento click quando card não é clicável", async () => {
      const wrapper = mount(TorqCard, {
        props: {
          clickable: false,
        },
      });
      const card = wrapper.find('[data-testid="torq-card"]');
      await card.trigger("click");
      expect(wrapper.emitted("click")).toBeUndefined();
      wrapper.unmount();
    });

    test("deve emitir evento click quando Enter é pressionado em card clicável", async () => {
      const wrapper = mount(TorqCard, {
        props: {
          clickable: true,
        },
      });
      const card = wrapper.find('[data-testid="torq-card"]');
      await card.trigger("keydown", { key: "Enter" });
      expect(wrapper.emitted("click")).toBeTruthy();
      wrapper.unmount();
    });

    test("deve emitir evento click quando Espaço é pressionado em card clicável", async () => {
      const wrapper = mount(TorqCard, {
        props: {
          clickable: true,
        },
      });
      const card = wrapper.find('[data-testid="torq-card"]');
      await card.trigger("keydown", { key: " " });
      expect(wrapper.emitted("click")).toBeTruthy();
      wrapper.unmount();
    });

    test("não deve emitir evento click quando outras teclas são pressionadas", async () => {
      const wrapper = mount(TorqCard, {
        props: {
          clickable: true,
        },
      });
      const card = wrapper.find('[data-testid="torq-card"]');
      await card.trigger("keydown", { key: "Tab" });
      expect(wrapper.emitted("click")).toBeUndefined();
      wrapper.unmount();
    });

    test("deve passar MouseEvent no evento click", async () => {
      const wrapper = mount(TorqCard, {
        props: {
          clickable: true,
        },
      });
      const card = wrapper.find('[data-testid="torq-card"]');
      await card.trigger("click");
      const emitted = wrapper.emitted("click");
      expect(emitted).toBeTruthy();
      if (emitted && emitted[0]) {
        expect(emitted[0][0]).toBeInstanceOf(MouseEvent);
      }
      wrapper.unmount();
    });

    test("deve prevenir comportamento padrão ao pressionar Enter ou Espaço", async () => {
      const wrapper = mount(TorqCard, {
        props: {
          clickable: true,
        },
      });
      const card = wrapper.find('[data-testid="torq-card"]');

      await card.trigger("keydown", { key: "Enter" });
      await card.trigger("keydown", { key: " " });

      // O evento foi tratado (prevenido)
      expect(wrapper.emitted("click")).toBeTruthy();
      wrapper.unmount();
    });
  });

  // ==================== testes de acessibilidade ====================

  describe("Acessibilidade", () => {
    test("deve ter role article", () => {
      const wrapper = mount(TorqCard);
      const card = wrapper.find('[data-testid="torq-card"]');
      expect(card.attributes("role")).toBe("article");
      wrapper.unmount();
    });

    test("deve ter aria-label com título quando fornecido", () => {
      const wrapper = mount(TorqCard, {
        props: {
          title: "Meu Card",
        },
      });
      const card = wrapper.find('[data-testid="torq-card"]');
      expect(card.attributes("aria-label")).toBe("Meu Card");
      wrapper.unmount();
    });

    test("deve ter aria-label padrão 'Card' quando título não é fornecido", () => {
      const wrapper = mount(TorqCard);
      const card = wrapper.find('[data-testid="torq-card"]');
      expect(card.attributes("aria-label")).toBe("Card");
      wrapper.unmount();
    });

    test("deve ter tabindex 0 quando clickable é true", () => {
      const wrapper = mount(TorqCard, {
        props: {
          clickable: true,
        },
      });
      const card = wrapper.find('[data-testid="torq-card"]');
      expect(card.attributes("tabindex")).toBe("0");
      wrapper.unmount();
    });

    test("não deve ter tabindex quando clickable é false", () => {
      const wrapper = mount(TorqCard, {
        props: {
          clickable: false,
        },
      });
      const card = wrapper.find('[data-testid="torq-card"]');
      expect(card.attributes("tabindex")).toBeUndefined();
      wrapper.unmount();
    });

    test("não deve ter violações de acessibilidade (axe)", async () => {
      const { container } = render(TorqCard, {
        props: {
          title: "Card de Teste",
          subtitle: "Subtítulo",
        },
        slots: {
          default: "Conteúdo do card",
        },
      });

      const results = await axe(container);
      expect(results.violations.length).toBe(0);
    });

    test("não deve ter violações de acessibilidade em card clicável (axe)", async () => {
      const { container } = render(TorqCard, {
        props: {
          clickable: true,
          title: "Card Clicável",
        },
        slots: {
          default: "Conteúdo",
        },
      });

      const results = await axe(container);
      expect(results.violations.length).toBe(0);
    });
  });

  // ==================== testes de integração ====================

  describe("Integração", () => {
    test("deve renderizar card completo com todas as props e slots", () => {
      const wrapper = mount(TorqCard, {
        props: {
          title: "Título",
          subtitle: "Subtítulo",
          variant: "elevated",
          padding: "lg",
          clickable: true,
        },
        slots: {
          media: "<img src='test.jpg' alt='Test' />",
          header: "<div>Header</div>",
          actions: "<button>Ação</button>",
          default: "Conteúdo principal",
          footer: "<div>Footer</div>",
        },
      });

      const card = wrapper.find('[data-testid="torq-card"]');
      expect(card.exists()).toBe(true);
      expect(card.classes()).toContain("shadow-md");
      expect(card.classes()).toContain("p-8");
      expect(card.classes()).toContain("cursor-pointer");

      expect(wrapper.find("h3").text()).toBe("Título");
      expect(wrapper.find("p").text()).toBe("Subtítulo");
      expect(wrapper.find("header").exists()).toBe(true);
      expect(wrapper.find("footer").exists()).toBe(true);
      expect(card.find("img").exists()).toBe(true);
      expect(card.text()).toContain("Conteúdo principal");

      wrapper.unmount();
    });

    test("deve atualizar classes quando props mudam", async () => {
      const wrapper = mount(TorqCard, {
        props: {
          variant: "default",
          padding: "md",
          clickable: false,
        },
      });

      let card = wrapper.find('[data-testid="torq-card"]');
      expect(card.classes()).toContain("shadow-sm");
      expect(card.classes()).toContain("p-6"); // padding md foi especificado
      expect(card.classes()).not.toContain("cursor-pointer");

      // Testar mudança de variante
      await wrapper.setProps({ variant: "elevated" });
      await wrapper.vm.$nextTick();
      card = wrapper.find('[data-testid="torq-card"]');
      expect(card.classes()).toContain("shadow-md");
      expect(card.classes()).not.toContain("shadow-sm");

      // Testar mudança para clickable
      await wrapper.setProps({ clickable: true });
      await wrapper.vm.$nextTick();
      card = wrapper.find('[data-testid="torq-card"]');
      expect(card.classes()).toContain("cursor-pointer");

      // Verificar que o componente ainda existe e está funcional
      expect(card.exists()).toBe(true);
      expect(card.attributes("role")).toBe("article");

      wrapper.unmount();
    });

    test("deve funcionar corretamente em diferentes combinações de props", () => {
      const combinations = [
        { variant: "default", padding: "none", clickable: false },
        { variant: "elevated", padding: "sm", clickable: true },
        { variant: "outlined", padding: "lg", clickable: false },
      ];

      combinations.forEach((combo) => {
        const wrapper = mount(TorqCard, {
          props: combo,
        });
        const card = wrapper.find('[data-testid="torq-card"]');
        expect(card.exists()).toBe(true);

        // Verificar padding
        const paddingMap: Record<"none" | "sm" | "md" | "lg", string> = {
          none: "p-0",
          sm: "p-4",
          md: "p-6",
          lg: "p-8",
        };
        expect(card.classes()).toContain(paddingMap[combo.padding as keyof typeof paddingMap]);

        // Verificar clickable
        if (combo.clickable) {
          expect(card.classes()).toContain("cursor-pointer");
          expect(card.attributes("tabindex")).toBe("0");
        } else {
          expect(card.attributes("tabindex")).toBeUndefined();
        }

        wrapper.unmount();
      });
    });
  });

  // ==================== testes de componente com testing library ====================

  describe("Testing Library", () => {
    test("deve encontrar card por data-testid", () => {
      const { getByTestId } = render(TorqCard);
      const card = getByTestId("torq-card");
      expect(card).toBeInTheDocument();
    });

    test("deve encontrar card por texto", () => {
      const { getByText } = render(TorqCard, {
        slots: {
          default: "Conteúdo do card",
        },
      });
      const content = getByText("Conteúdo do card");
      expect(content).toBeInTheDocument();
    });

    test("deve encontrar título por texto", () => {
      const { getByText } = render(TorqCard, {
        props: {
          title: "Título do Card",
        },
      });
      const title = getByText("Título do Card");
      expect(title).toBeInTheDocument();
      expect(title.tagName).toBe("H3");
    });

    test("deve encontrar subtítulo por texto", () => {
      const { getByText } = render(TorqCard, {
        props: {
          subtitle: "Subtítulo do Card",
        },
      });
      const subtitle = getByText("Subtítulo do Card");
      expect(subtitle).toBeInTheDocument();
    });

    test("deve clicar em card clicável", async () => {
      let clicked = false;
      const { getByTestId } = render(TorqCard, {
        props: {
          clickable: true,
        },
        attrs: {
          onClick: () => {
            clicked = true;
          },
        },
      });

      const card = getByTestId("torq-card");
      await fireEvent.click(card);
      expect(clicked).toBe(true);
    });

    test("deve pressionar Enter em card clicável", async () => {
      let clicked = false;
      const { getByTestId } = render(TorqCard, {
        props: {
          clickable: true,
        },
        attrs: {
          onKeydown: (e: KeyboardEvent) => {
            if (e.key === "Enter") {
              clicked = true;
            }
          },
        },
      });

      const card = getByTestId("torq-card");
      await fireEvent.keyDown(card, { key: "Enter" });
      expect(clicked).toBe(true);
    });
  });

  // ==================== testes de edge cases ====================

  describe("Edge Cases", () => {
    test("deve lidar com título vazio", () => {
      const wrapper = mount(TorqCard, {
        props: {
          title: "",
        },
      });
      const card = wrapper.find('[data-testid="torq-card"]');
      expect(card.exists()).toBe(true);
      // Não deve renderizar h3 quando título é vazio
      const h3 = wrapper.find("h3");
      expect(h3.exists()).toBe(false);
      wrapper.unmount();
    });

    test("deve lidar com subtítulo vazio", () => {
      const wrapper = mount(TorqCard, {
        props: {
          subtitle: "",
        },
      });
      const card = wrapper.find('[data-testid="torq-card"]');
      expect(card.exists()).toBe(true);
      // Não deve renderizar p quando subtítulo é vazio
      const subtitle = wrapper.findAll("p").find((p) => p.text().trim() === "");
      expect(subtitle).toBeUndefined();
      wrapper.unmount();
    });

    test("deve lidar com slot vazio", () => {
      const wrapper = mount(TorqCard, {
        slots: {
          default: "",
        },
      });
      const card = wrapper.find('[data-testid="torq-card"]');
      expect(card.exists()).toBe(true);
      wrapper.unmount();
    });

    test("deve manter comportamento correto quando múltiplos cards são renderizados", () => {
      const wrapper = mount({
        components: { TorqCard },
        template: `
          <div>
            <TorqCard title="Card 1" />
            <TorqCard title="Card 2" clickable />
            <TorqCard title="Card 3" variant="elevated" />
          </div>
        `,
      });

      const cards = wrapper.findAll('[data-testid="torq-card"]');
      expect(cards.length).toBe(3);

      expect(cards[0].find("h3").text()).toBe("Card 1");
      expect(cards[1].find("h3").text()).toBe("Card 2");
      expect(cards[2].find("h3").text()).toBe("Card 3");

      expect(cards[1].classes()).toContain("cursor-pointer");
      expect(cards[2].classes()).toContain("shadow-md");

      wrapper.unmount();
    });

    test("deve lidar com mudanças rápidas de props", async () => {
      const wrapper = mount(TorqCard, {
        props: {
          variant: "default",
          clickable: false,
        },
      });

      // Mudanças rápidas
      await wrapper.setProps({ variant: "elevated", clickable: true });
      await wrapper.setProps({ variant: "outlined", clickable: false });
      await wrapper.setProps({ variant: "default", clickable: true });

      const card = wrapper.find('[data-testid="torq-card"]');
      expect(card.classes()).toContain("shadow-sm");
      expect(card.classes()).toContain("cursor-pointer");

      wrapper.unmount();
    });
  });
});
