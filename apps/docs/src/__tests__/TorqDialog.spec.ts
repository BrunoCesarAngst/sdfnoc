import { describe, expect, test, beforeEach, afterEach } from "vitest";
import { mount } from "@vue/test-utils";
import { render } from "@testing-library/vue";
import { axe } from "vitest-axe";
import { TorqDialog, useTorqDialog, type UseTorqDialogProps } from "@torq/ds";

describe("TorqDialog - Testes Unitários", () => {
  beforeEach(() => {
    document.body.innerHTML = "";
  });

  afterEach(() => {
    document.body.innerHTML = "";
    document.body.style.overflow = "";
  });

  // ==================== testes de renderização mínima ====================

  describe("Renderização", () => {
    test("deve renderizar dialog quando modelValue é true", async () => {
      const wrapper = mount(TorqDialog, {
        props: {
          modelValue: true,
          title: "Título do Dialog",
        },
        attachTo: document.body,
      });

      await wrapper.vm.$nextTick();

      const dialog = document.querySelector('[data-testid="torq-dialog"]');
      expect(dialog).toBeTruthy();
      wrapper.unmount();
    });

    test("não deve renderizar dialog quando modelValue é false", async () => {
      const wrapper = mount(TorqDialog, {
        props: {
          modelValue: false,
          title: "Título",
        },
        attachTo: document.body,
      });

      await wrapper.vm.$nextTick();
      await new Promise((resolve) => setTimeout(resolve, 100));

      // Com v-show, o elemento existe mas não está visível
      const dialog = document.querySelector('[data-testid="torq-dialog"]') as HTMLElement;
      if (dialog) {
        // Verificar que está oculto usando offsetParent (null ou undefined quando elemento não está visível)
        expect(dialog.offsetParent).toBeFalsy();
      } else {
        // Se não existe, também está correto
        expect(dialog).toBeFalsy();
      }
      wrapper.unmount();
    });

    test("deve renderizar título", async () => {
      const wrapper = mount(TorqDialog, {
        props: {
          modelValue: true,
          title: "Meu Título",
        },
        attachTo: document.body,
      });

      await wrapper.vm.$nextTick();

      const title = document.querySelector('[data-testid="torq-dialog-title"]');
      expect(title).toBeTruthy();
      expect(title?.textContent).toContain("Meu Título");
      wrapper.unmount();
    });

    test("deve renderizar conteúdo no slot", async () => {
      const wrapper = mount(TorqDialog, {
        props: {
          modelValue: true,
          title: "Título",
        },
        slots: {
          default: "<p>Conteúdo do dialog</p>",
        },
        attachTo: document.body,
      });

      await wrapper.vm.$nextTick();

      const content = document.querySelector('[data-testid="torq-dialog-content"]');
      expect(content?.textContent).toContain("Conteúdo do dialog");
      wrapper.unmount();
    });
  });

  // ==================== testes de props ====================

  describe("Props", () => {
    test("deve aplicar width customizado", async () => {
      const wrapper = mount(TorqDialog, {
        props: {
          modelValue: true,
          title: "Título",
          width: "800px",
        },
        attachTo: document.body,
      });

      await wrapper.vm.$nextTick();

      const dialog = document.querySelector('[data-testid="torq-dialog"]') as HTMLElement;
      expect(dialog?.style.getPropertyValue("--dialog-width")).toBe("800px");
      wrapper.unmount();
    });

    test("deve aplicar height customizado", async () => {
      const wrapper = mount(TorqDialog, {
        props: {
          modelValue: true,
          title: "Título",
          height: "600px",
        },
        attachTo: document.body,
      });

      await wrapper.vm.$nextTick();

      const dialog = document.querySelector('[data-testid="torq-dialog"]') as HTMLElement;
      expect(dialog?.style.getPropertyValue("--dialog-height")).toBe("600px");
      wrapper.unmount();
    });

    test("deve renderizar botões OK e Cancelar por padrão", async () => {
      const wrapper = mount(TorqDialog, {
        props: {
          modelValue: true,
          title: "Título",
        },
        attachTo: document.body,
      });

      await wrapper.vm.$nextTick();

      const okButton = document.querySelector('[data-testid="torq-dialog-btn-ok"]');
      const cancelButton = document.querySelector('[data-testid="torq-dialog-btn-cancelar"]');

      expect(okButton).toBeTruthy();
      expect(cancelButton).toBeTruthy();
      wrapper.unmount();
    });

    test("deve renderizar botões Sim/Não quando yesNo é true", async () => {
      const wrapper = mount(TorqDialog, {
        props: {
          modelValue: true,
          title: "Título",
          yesNo: true,
        },
        attachTo: document.body,
      });

      await wrapper.vm.$nextTick();

      const simButton = document.querySelector('[data-testid="torq-dialog-btn-sim"]');
      const naoButton = document.querySelector('[data-testid="torq-dialog-btn-nao"]');

      expect(simButton).toBeTruthy();
      expect(naoButton).toBeTruthy();
      wrapper.unmount();
    });

    test("deve renderizar somente OK quando onlyOk é true", async () => {
      const wrapper = mount(TorqDialog, {
        props: {
          modelValue: true,
          title: "Título",
          onlyOk: true,
        },
        attachTo: document.body,
      });

      await wrapper.vm.$nextTick();

      const okButton = document.querySelector('[data-testid="torq-dialog-btn-ok"]');
      const cancelButton = document.querySelector('[data-testid="torq-dialog-btn-cancelar"]');

      expect(okButton).toBeTruthy();
      expect(cancelButton).toBeFalsy();
      wrapper.unmount();
    });

    test("deve renderizar somente Cancelar quando onlyCancel é true", async () => {
      const wrapper = mount(TorqDialog, {
        props: {
          modelValue: true,
          title: "Título",
          onlyCancel: true,
        },
        attachTo: document.body,
      });

      await wrapper.vm.$nextTick();

      const okButton = document.querySelector('[data-testid="torq-dialog-btn-ok"]');
      const cancelButton = document.querySelector('[data-testid="torq-dialog-btn-cancelar"]');

      expect(okButton).toBeFalsy();
      expect(cancelButton).toBeTruthy();
      wrapper.unmount();
    });

    test("deve renderizar botão extra quando extraButton é fornecido", async () => {
      const wrapper = mount(TorqDialog, {
        props: {
          modelValue: true,
          title: "Título",
          extraButton: "Extra",
        },
        attachTo: document.body,
      });

      await wrapper.vm.$nextTick();

      const extraButton = document.querySelector('[data-testid="torq-dialog-btn-extra"]');
      expect(extraButton).toBeTruthy();
      expect(extraButton?.textContent).toContain("Extra");
      wrapper.unmount();
    });

    test("deve desabilitar botões quando disableButtons é true", async () => {
      const wrapper = mount(TorqDialog, {
        props: {
          modelValue: true,
          title: "Título",
          disableButtons: true,
        },
        attachTo: document.body,
      });

      await wrapper.vm.$nextTick();

      const okButton = document.querySelector(
        '[data-testid="torq-dialog-btn-ok"]',
      ) as HTMLButtonElement;
      expect(okButton?.disabled).toBe(true);
      wrapper.unmount();
    });

    test("deve renderizar HTML quando html prop é fornecido", async () => {
      const wrapper = mount(TorqDialog, {
        props: {
          modelValue: true,
          title: "Título",
          html: "<p>HTML customizado</p>",
        },
        attachTo: document.body,
      });

      await wrapper.vm.$nextTick();

      const dialog = document.querySelector('[data-testid="torq-dialog"]');
      expect(dialog?.innerHTML).toContain("HTML customizado");
      wrapper.unmount();
    });
  });

  // ==================== testes de eventos ====================

  describe("Eventos", () => {
    test("deve emitir update:modelValue false ao clicar em OK", async () => {
      const wrapper = mount(TorqDialog, {
        props: {
          modelValue: true,
          title: "Título",
        },
        attachTo: document.body,
      });

      await wrapper.vm.$nextTick();

      const okButton = document.querySelector(
        '[data-testid="torq-dialog-btn-ok"]',
      ) as HTMLButtonElement;
      await okButton?.click();

      expect(wrapper.emitted("click:ok")).toBeTruthy();
      expect(wrapper.emitted("update:modelValue")).toBeTruthy();
      expect(wrapper.emitted("update:modelValue")?.[0]).toEqual([false]);
      wrapper.unmount();
    });

    test("deve fechar dialog ao clicar em Cancelar", async () => {
      const wrapper = mount(TorqDialog, {
        props: {
          modelValue: true,
          title: "Título",
        },
        attachTo: document.body,
      });

      await wrapper.vm.$nextTick();

      const cancelButton = document.querySelector(
        '[data-testid="torq-dialog-btn-cancelar"]',
      ) as HTMLButtonElement;
      await cancelButton?.click();
      await wrapper.vm.$nextTick();
      await new Promise((resolve) => setTimeout(resolve, 50));

      // O botão cancelar chama state.close() que emite update:modelValue e close
      expect(wrapper.emitted("update:modelValue")).toBeTruthy();
      expect(wrapper.emitted("close")).toBeTruthy();
      wrapper.unmount();
    });

    test("deve emitir click:sim ao clicar em Sim", async () => {
      const wrapper = mount(TorqDialog, {
        props: {
          modelValue: true,
          title: "Título",
          yesNo: true,
        },
        attachTo: document.body,
      });

      await wrapper.vm.$nextTick();

      const simButton = document.querySelector(
        '[data-testid="torq-dialog-btn-sim"]',
      ) as HTMLButtonElement;
      await simButton?.click();

      expect(wrapper.emitted("click:sim")).toBeTruthy();
      expect(wrapper.emitted("click:sim")?.[0]).toEqual([true]);
      wrapper.unmount();
    });

    test("deve emitir click:nao ao clicar em Não", async () => {
      const wrapper = mount(TorqDialog, {
        props: {
          modelValue: true,
          title: "Título",
          yesNo: true,
        },
        attachTo: document.body,
      });

      await wrapper.vm.$nextTick();

      const naoButton = document.querySelector(
        '[data-testid="torq-dialog-btn-nao"]',
      ) as HTMLButtonElement;
      await naoButton?.click();

      expect(wrapper.emitted("click:nao")).toBeTruthy();
      expect(wrapper.emitted("click:nao")?.[0]).toEqual([false]);
      wrapper.unmount();
    });

    test("deve emitir click:extra ao clicar em botão extra", async () => {
      const wrapper = mount(TorqDialog, {
        props: {
          modelValue: true,
          title: "Título",
          extraButton: "Extra",
        },
        attachTo: document.body,
      });

      await wrapper.vm.$nextTick();

      const extraButton = document.querySelector(
        '[data-testid="torq-dialog-btn-extra"]',
      ) as HTMLButtonElement;
      await extraButton?.click();

      expect(wrapper.emitted("click:extra")).toBeTruthy();
      wrapper.unmount();
    });

    test("deve emitir close ao fechar dialog", async () => {
      const wrapper = mount(TorqDialog, {
        props: {
          modelValue: true,
          title: "Título",
        },
        attachTo: document.body,
      });

      await wrapper.vm.$nextTick();

      const cancelButton = document.querySelector(
        '[data-testid="torq-dialog-btn-cancelar"]',
      ) as HTMLButtonElement;
      await cancelButton?.click();

      expect(wrapper.emitted("close")).toBeTruthy();
      wrapper.unmount();
    });
  });

  // ==================== testes de composable ====================

  describe("useTorqDialog - Lógica", () => {
    test("deve fechar dialog quando não é persistent", () => {
      const emittedEvents: Array<[string, unknown[]]> = [];
      const emit = (event: string, ...args: unknown[]) => {
        emittedEvents.push([event, args]);
      };

      const props: UseTorqDialogProps = {
        modelValue: true,
        persistent: false,
      };

      const state = useTorqDialog(props, emit);

      state.close();

      expect(emittedEvents.some(([e]) => e === "update:modelValue")).toBe(true);
      expect(emittedEvents.some(([e]) => e === "close")).toBe(true);
    });

    test("não deve fechar dialog quando é persistent", () => {
      const emittedEvents: Array<[string, unknown[]]> = [];
      const emit = (event: string, ...args: unknown[]) => {
        emittedEvents.push([event, args]);
      };

      const props: UseTorqDialogProps = {
        modelValue: true,
        persistent: true,
      };

      const state = useTorqDialog(props, emit);

      state.close();

      expect(emittedEvents.length).toBe(0);
    });

    test("deve fechar ao clicar no overlay", () => {
      const emittedEvents: Array<[string, unknown[]]> = [];
      const emit = (event: string, ...args: unknown[]) => {
        emittedEvents.push([event, args]);
      };

      const props: UseTorqDialogProps = {
        modelValue: true,
        persistent: false,
      };

      const state = useTorqDialog(props, emit);

      const overlayElement = document.createElement("div");
      // Simular clique no mesmo elemento (overlay) - target e currentTarget são o mesmo
      const mockEvent = {
        target: overlayElement,
        currentTarget: overlayElement,
      } as unknown as MouseEvent;

      state.handleOverlayClick(mockEvent);

      expect(emittedEvents.some(([e]) => e === "update:modelValue")).toBe(true);
    });

    test("não deve fechar ao clicar dentro do dialog", () => {
      const emittedEvents: Array<[string, unknown[]]> = [];
      const emit = (event: string, ...args: unknown[]) => {
        emittedEvents.push([event, args]);
      };

      const props: UseTorqDialogProps = {
        modelValue: true,
        persistent: false,
      };

      const state = useTorqDialog(props, emit);

      const overlay = document.createElement("div");
      const dialog = document.createElement("div");
      overlay.appendChild(dialog);

      const mockEvent = {
        target: dialog,
        currentTarget: overlay,
      } as unknown as MouseEvent;

      state.handleOverlayClick(mockEvent);

      expect(emittedEvents.length).toBe(0);
    });
  });

  // ==================== testes de acessibilidade ====================

  describe("Acessibilidade", () => {
    test("deve ter role dialog", async () => {
      const wrapper = mount(TorqDialog, {
        props: {
          modelValue: true,
          title: "Título",
        },
        attachTo: document.body,
      });

      await wrapper.vm.$nextTick();

      const dialog = document.querySelector('[data-testid="torq-dialog"]');
      expect(dialog?.getAttribute("role")).toBe("dialog");
      wrapper.unmount();
    });

    test("deve ter aria-modal true", async () => {
      const wrapper = mount(TorqDialog, {
        props: {
          modelValue: true,
          title: "Título",
        },
        attachTo: document.body,
      });

      await wrapper.vm.$nextTick();

      const dialog = document.querySelector('[data-testid="torq-dialog"]');
      expect(dialog?.getAttribute("aria-modal")).toBe("true");
      wrapper.unmount();
    });

    test("deve ter aria-labelledby associado ao título", async () => {
      const wrapper = mount(TorqDialog, {
        props: {
          modelValue: true,
          title: "Título",
        },
        attachTo: document.body,
      });

      await wrapper.vm.$nextTick();

      const dialog = document.querySelector('[data-testid="torq-dialog"]');
      const titleId = dialog?.getAttribute("aria-labelledby");
      const title = document.querySelector(`#${titleId}`);

      expect(title).toBeTruthy();
      expect(title?.textContent).toContain("Título");
      wrapper.unmount();
    });

    test("não deve ter violações de acessibilidade (axe)", async () => {
      const { container } = render(TorqDialog, {
        props: {
          modelValue: true,
          title: "Título do Dialog",
        },
        slots: {
          default: "<p>Conteúdo do dialog</p>",
        },
      });

      await new Promise((resolve) => setTimeout(resolve, 100));

      const results = await axe(container);
      expect(results.violations.length).toBe(0);
    });
  });

  // ==================== testes de integração ====================

  describe("Integração", () => {
    test("deve bloquear scroll do body quando aberto", async () => {
      // Limpar estado anterior
      document.body.style.overflow = "";

      const wrapper = mount(TorqDialog, {
        props: {
          modelValue: false,
          title: "Título",
        },
        attachTo: document.body,
      });

      await wrapper.vm.$nextTick();

      // Mudar para true para disparar o watch
      await wrapper.setProps({ modelValue: true });
      await wrapper.vm.$nextTick();
      await new Promise((resolve) => setTimeout(resolve, 150));

      // Verificar que o overflow foi bloqueado
      expect(document.body.style.overflow).toBe("hidden");

      await wrapper.setProps({ modelValue: false });
      await wrapper.vm.$nextTick();
      await new Promise((resolve) => setTimeout(resolve, 150));

      // Verificar que o overflow foi restaurado
      expect(document.body.style.overflow).toBe("");
      wrapper.unmount();
    });

    test("deve fechar ao pressionar ESC quando não é persistent", async () => {
      const wrapper = mount(TorqDialog, {
        props: {
          modelValue: true,
          title: "Título",
          persistent: false,
        },
        attachTo: document.body,
      });

      await wrapper.vm.$nextTick();

      const escapeEvent = new KeyboardEvent("keydown", {
        key: "Escape",
        bubbles: true,
      });

      document.dispatchEvent(escapeEvent);
      await wrapper.vm.$nextTick();

      expect(wrapper.emitted("update:modelValue")).toBeTruthy();
      wrapper.unmount();
    });
  });

  // ==================== testes de componente com testing library ====================

  describe("Testing Library - Comportamento", () => {
    test("deve encontrar dialog por data-testid", async () => {
      const { getByTestId } = render(TorqDialog, {
        props: {
          modelValue: true,
          title: "Título",
        },
        container: document.body,
      });

      await new Promise((resolve) => setTimeout(resolve, 100));

      const dialog = getByTestId("torq-dialog");
      expect(dialog).toBeDefined();
      expect(dialog).toBeTruthy();
    });

    test("deve encontrar dialog por role", async () => {
      const { getByRole } = render(TorqDialog, {
        props: {
          modelValue: true,
          title: "Título",
        },
        container: document.body,
      });

      await new Promise((resolve) => setTimeout(resolve, 100));

      const dialog = getByRole("dialog");
      expect(dialog).toBeDefined();
      expect(dialog).toBeTruthy();
    });

    test("deve encontrar título por texto", async () => {
      const { getByText } = render(TorqDialog, {
        props: {
          modelValue: true,
          title: "Meu Título",
        },
        container: document.body,
      });

      await new Promise((resolve) => setTimeout(resolve, 100));

      const title = getByText("Meu Título");
      expect(title).toBeDefined();
      expect(title).toBeTruthy();
    });

    test("deve encontrar botão OK por texto", async () => {
      const { getByText } = render(TorqDialog, {
        props: {
          modelValue: true,
          title: "Título",
        },
        container: document.body,
      });

      await new Promise((resolve) => setTimeout(resolve, 100));

      const okButton = getByText(/ok/i);
      expect(okButton).toBeDefined();
      expect(okButton).toBeTruthy();
    });
  });
});
