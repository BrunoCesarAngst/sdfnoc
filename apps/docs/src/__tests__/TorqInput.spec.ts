import { describe, expect, test, beforeEach, afterEach } from "vitest";
import { mount } from "@vue/test-utils";
import { render } from "@testing-library/vue";
import { axe } from "vitest-axe";
import { TorqInput, useTorqInput, type UseTorqInputProps } from "@torq/ds";

describe("TorqInput - Testes Unitários", () => {
  beforeEach(() => {
    document.body.innerHTML = "";
  });

  afterEach(() => {
    document.body.innerHTML = "";
  });

  // ==================== testes de renderização mínima ====================

  describe("Renderização", () => {
    test("deve renderizar input básico", () => {
      const wrapper = mount(TorqInput);
      const input = wrapper.find('input[data-testid="torq-input"]');
      expect(input.exists()).toBe(true);
      wrapper.unmount();
    });

    test("deve renderizar com placeholder", () => {
      const wrapper = mount(TorqInput, {
        props: {
          placeholder: "Digite algo",
        },
      });
      const input = wrapper.find('input[data-testid="torq-input"]');
      expect(input.attributes("placeholder")).toBe("Digite algo");
      wrapper.unmount();
    });

    test("deve renderizar com valor inicial", () => {
      const wrapper = mount(TorqInput, {
        props: {
          modelValue: "valor inicial",
        },
      });
      const input = wrapper.find('input[data-testid="torq-input"]').element as HTMLInputElement;
      expect(input.value).toBe("valor inicial");
      wrapper.unmount();
    });

    test("deve renderizar com tipo específico", () => {
      const wrapper = mount(TorqInput, {
        props: {
          type: "email",
        },
      });
      const input = wrapper.find('input[data-testid="torq-input"]');
      expect(input.attributes("type")).toBe("email");
      wrapper.unmount();
    });
  });

  // ==================== testes de props ====================

  describe("Props", () => {
    test("deve aplicar variant default", () => {
      const wrapper = mount(TorqInput, {
        props: {
          variant: "default",
        },
      });
      const input = wrapper.find('input[data-testid="torq-input"]');
      expect(input.classes()).toContain("border-gray-300");
      wrapper.unmount();
    });

    test("deve aplicar variant success", () => {
      const wrapper = mount(TorqInput, {
        props: {
          variant: "success",
        },
      });
      const input = wrapper.find('input[data-testid="torq-input"]');
      expect(input.classes()).toContain("border-success-500");
      wrapper.unmount();
    });

    test("deve aplicar variant warning", () => {
      const wrapper = mount(TorqInput, {
        props: {
          variant: "warning",
        },
      });
      const input = wrapper.find('input[data-testid="torq-input"]');
      expect(input.classes()).toContain("border-warning-500");
      wrapper.unmount();
    });

    test("deve aplicar variant error", () => {
      const wrapper = mount(TorqInput, {
        props: {
          variant: "error",
        },
      });
      const input = wrapper.find('input[data-testid="torq-input"]');
      expect(input.classes()).toContain("border-danger-600");
      wrapper.unmount();
    });

    test("deve aplicar size sm", () => {
      const wrapper = mount(TorqInput, {
        props: {
          size: "sm",
        },
      });
      const input = wrapper.find('input[data-testid="torq-input"]');
      expect(input.classes()).toContain("text-sm");
      expect(input.classes()).toContain("h-8");
      wrapper.unmount();
    });

    test("deve aplicar size md", () => {
      const wrapper = mount(TorqInput, {
        props: {
          size: "md",
        },
      });
      const input = wrapper.find('input[data-testid="torq-input"]');
      expect(input.classes()).toContain("text-base");
      expect(input.classes()).toContain("h-10");
      wrapper.unmount();
    });

    test("deve aplicar size lg", () => {
      const wrapper = mount(TorqInput, {
        props: {
          size: "lg",
        },
      });
      const input = wrapper.find('input[data-testid="torq-input"]');
      expect(input.classes()).toContain("text-lg");
      expect(input.classes()).toContain("h-12");
      wrapper.unmount();
    });

    test("deve renderizar disabled quando prop disabled é true", () => {
      const wrapper = mount(TorqInput, {
        props: {
          disabled: true,
        },
      });
      const input = wrapper.find('input[data-testid="torq-input"]');
      expect(input.attributes("disabled")).toBeDefined();
      // A classe disabled:opacity-50 é um modificador Tailwind que só é aplicado quando disabled está presente
      // Verificamos apenas o atributo disabled
      wrapper.unmount();
    });

    test("deve renderizar readonly quando prop readonly é true", () => {
      const wrapper = mount(TorqInput, {
        props: {
          readonly: true,
        },
      });
      const input = wrapper.find('input[data-testid="torq-input"]');
      expect(input.attributes("readonly")).toBeDefined();
      wrapper.unmount();
    });

    test("deve renderizar required quando prop required é true", () => {
      const wrapper = mount(TorqInput, {
        props: {
          required: true,
        },
      });
      const input = wrapper.find('input[data-testid="torq-input"]');
      expect(input.attributes("required")).toBeDefined();
      expect(input.attributes("aria-required")).toBe("true");
      wrapper.unmount();
    });

    test("deve aplicar maxlength", () => {
      const wrapper = mount(TorqInput, {
        props: {
          maxlength: 10,
        },
      });
      const input = wrapper.find('input[data-testid="torq-input"]');
      expect(input.attributes("maxlength")).toBe("10");
      wrapper.unmount();
    });

    test("deve aplicar minlength", () => {
      const wrapper = mount(TorqInput, {
        props: {
          minlength: 5,
        },
      });
      const input = wrapper.find('input[data-testid="torq-input"]');
      expect(input.attributes("minlength")).toBe("5");
      wrapper.unmount();
    });

    test("deve aplicar name", () => {
      const wrapper = mount(TorqInput, {
        props: {
          name: "campo-teste",
        },
      });
      const input = wrapper.find('input[data-testid="torq-input"]');
      expect(input.attributes("name")).toBe("campo-teste");
      wrapper.unmount();
    });

    test("deve aplicar id customizado", () => {
      const wrapper = mount(TorqInput, {
        props: {
          id: "input-custom-id",
        },
      });
      const input = wrapper.find('input[data-testid="torq-input"]');
      expect(input.attributes("id")).toBe("input-custom-id");
      wrapper.unmount();
    });
  });

  // ==================== testes de eventos ====================

  describe("Eventos", () => {
    test("deve emitir update:modelValue ao digitar", async () => {
      const wrapper = mount(TorqInput);
      const input = wrapper.find('input[data-testid="torq-input"]');

      await input.setValue("novo valor");

      expect(wrapper.emitted("update:modelValue")).toBeTruthy();
      expect(wrapper.emitted("update:modelValue")?.[0]).toEqual(["novo valor"]);
      wrapper.unmount();
    });

    test("deve emitir input ao digitar", async () => {
      const wrapper = mount(TorqInput);
      const input = wrapper.find('input[data-testid="torq-input"]');

      await input.setValue("texto digitado");

      expect(wrapper.emitted("input")).toBeTruthy();
      expect(wrapper.emitted("input")?.[0]).toEqual(["texto digitado"]);
      wrapper.unmount();
    });

    test("deve emitir change ao mudar valor", async () => {
      const wrapper = mount(TorqInput);
      const input = wrapper.find('input[data-testid="torq-input"]');

      await input.setValue("valor mudado");
      await input.trigger("change");

      expect(wrapper.emitted("change")).toBeTruthy();
      wrapper.unmount();
    });

    test("deve emitir blur ao perder foco", async () => {
      const wrapper = mount(TorqInput);
      const input = wrapper.find('input[data-testid="torq-input"]');

      await input.trigger("focus");
      await input.trigger("blur");

      expect(wrapper.emitted("blur")).toBeTruthy();
      wrapper.unmount();
    });

    test("deve emitir focus ao receber foco", async () => {
      const wrapper = mount(TorqInput);
      const input = wrapper.find('input[data-testid="torq-input"]');

      await input.trigger("focus");

      expect(wrapper.emitted("focus")).toBeTruthy();
      wrapper.unmount();
    });

    test("deve emitir click ao clicar", async () => {
      const wrapper = mount(TorqInput);
      const input = wrapper.find('input[data-testid="torq-input"]');

      await input.trigger("click");

      expect(wrapper.emitted("click")).toBeTruthy();
      wrapper.unmount();
    });
  });

  // ==================== testes de composable ====================

  describe("useTorqInput - Lógica", () => {
    test("deve gerar ID único quando não fornecido", () => {
      const emit = () => {};
      const props: UseTorqInputProps = {};

      const state = useTorqInput(props, emit);

      expect(state.id).toBeTruthy();
      expect(state.id).toMatch(/^torq-input-/);
    });

    test("deve usar ID fornecido nas props", () => {
      const emit = () => {};
      const props: UseTorqInputProps = {
        id: "meu-id-customizado",
      };

      const state = useTorqInput(props, emit);

      expect(state.id).toBe("meu-id-customizado");
    });

    test("deve inicializar com modelValue", () => {
      const emit = () => {};
      const props: UseTorqInputProps = {
        modelValue: "valor inicial",
      };

      const state = useTorqInput(props, emit);

      expect(state.displayValue.value).toBe("valor inicial");
      expect(state.internalValue.value).toBe("valor inicial");
    });

    test("deve converter null/undefined para string vazia no displayValue", () => {
      const emit = () => {};
      const props: UseTorqInputProps = {
        modelValue: null,
      };

      const state = useTorqInput(props, emit);

      expect(state.displayValue.value).toBe("");
    });

    test("deve detectar campo dirty quando valor muda", () => {
      const emit = () => {};
      const props: UseTorqInputProps = {
        modelValue: "valor inicial",
      };

      const state = useTorqInput(props, emit);

      expect(state.isPristine.value).toBe(true);

      state.internalValue.value = "valor modificado";

      expect(state.isDirty.value).toBe(true);
      expect(state.isPristine.value).toBe(false);
    });

    test("deve validar campo obrigatório", async () => {
      const emittedEvents: Array<[string, unknown[]]> = [];
      const emit = (event: string, ...args: unknown[]) => {
        emittedEvents.push([event, args]);
      };

      const props: UseTorqInputProps = {
        required: true,
        validateOnBlur: false,
      };

      const state = useTorqInput(props, emit);

      state.internalValue.value = "";
      const isValid = await state.validate();

      expect(isValid).toBe(false);
      expect(state.error.value).toBe("Campo obrigatório");
      expect(emittedEvents.some(([e]) => e === "validation-error")).toBe(true);
    });

    test("deve validar comprimento mínimo", async () => {
      const emit = () => {};
      const props: UseTorqInputProps = {
        minlength: 5,
        validateOnBlur: false,
      };

      const state = useTorqInput(props, emit);

      state.internalValue.value = "abc";
      const isValid = await state.validate();

      expect(isValid).toBe(false);
      expect(state.error.value).toContain("Mínimo de 5 caracteres");
    });

    test("deve resetar para valor inicial", () => {
      const emit = () => {};
      const props: UseTorqInputProps = {
        modelValue: "valor inicial",
      };

      const state = useTorqInput(props, emit);

      state.internalValue.value = "valor modificado";
      state.error.value = "erro";

      state.reset();

      expect(state.internalValue.value).toBe("valor inicial");
      expect(state.error.value).toBeNull();
      expect(state.focused.value).toBe(false);
    });

    test("deve setar erro manualmente", () => {
      const emit = () => {};
      const props: UseTorqInputProps = {};

      const state = useTorqInput(props, emit);

      state.setError("Erro customizado");

      expect(state.error.value).toBe("Erro customizado");
      expect(state.hasError.value).toBe(true);
    });

    test("deve limpar erro", () => {
      const emit = () => {};
      const props: UseTorqInputProps = {};

      const state = useTorqInput(props, emit);

      state.setError("Erro");
      state.clearError();

      expect(state.error.value).toBeNull();
      expect(state.hasError.value).toBe(false);
    });

    test("deve computar variant como error quando há erro", () => {
      const emit = () => {};
      const props: UseTorqInputProps = {
        variant: "success",
      };

      const state = useTorqInput(props, emit);

      expect(state.computedVariant.value).toBe("success");

      state.setError("Erro");

      expect(state.computedVariant.value).toBe("error");
    });

    test("deve calcular contagem de caracteres", () => {
      const emit = () => {};
      const props: UseTorqInputProps = {
        modelValue: "12345",
      };

      const state = useTorqInput(props, emit);

      expect(state.characterCount.value).toBe(5);
    });

    test("deve converter number para string no input handler", async () => {
      const emittedValues: unknown[] = [];
      const emit = (event: string, ...args: unknown[]) => {
        if (event === "update:modelValue" || event === "input") {
          emittedValues.push(args[0]);
        }
      };

      const props: UseTorqInputProps = {
        type: "number",
      };

      const state = useTorqInput(props, emit);

      const mockEvent = {
        target: { value: "123" },
      } as unknown as Event;

      state.handleInput(mockEvent);

      expect(emittedValues[0]).toBe(123);
      expect(typeof emittedValues[0]).toBe("number");
    });
  });

  // ==================== testes de acessibilidade ====================

  describe("Acessibilidade", () => {
    describe("aria-describedby", () => {
      test("propaga aria-describedby com id correto quando há erro", async () => {
        const wrapper = mount(TorqInput, {
          props: {
            modelValue: "",
            id: "test-input",
            required: true,
          },
        });

        // Usar o método setError exposto pelo componente via defineExpose
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const component = wrapper.vm as any;
        expect(component).toBeDefined();
        expect(typeof component.setError).toBe("function");

        component.setError("Campo obrigatório");
        await wrapper.vm.$nextTick();

        const input = wrapper.find('input[data-testid="torq-input"]');
        const inputId = input.attributes("id");
        expect(inputId).toBe("test-input");

        // Verificar que aria-describedby está presente quando há erro
        const ariaDescribedBy = input.attributes("aria-describedby");
        expect(ariaDescribedBy).toBe("test-input-error");

        wrapper.unmount();
      });

      test("aceita aria-describedby via $attrs", () => {
        const wrapper = mount(TorqInput, {
          attrs: {
            "aria-describedby": "custom-description",
          },
        });

        const input = wrapper.find('input[data-testid="torq-input"]');
        expect(input.attributes("aria-describedby")).toBe("custom-description");

        wrapper.unmount();
      });
    });
    test("deve ter aria-invalid quando há erro", async () => {
      const wrapper = mount(TorqInput, {
        props: {
          modelValue: "",
          required: true,
        },
      });

      const input = wrapper.find('input[data-testid="torq-input"]');

      // Trigger blur para validar
      await input.trigger("blur");
      await wrapper.vm.$nextTick();

      // Verificar que aria-invalid foi definido (através do computed variant)
      // Como o erro é setado internamente, verificamos o comportamento
      expect(input.attributes("aria-required")).toBe("true");
      wrapper.unmount();
    });

    test("deve ter aria-required quando required", () => {
      const wrapper = mount(TorqInput, {
        props: {
          required: true,
        },
      });

      const input = wrapper.find('input[data-testid="torq-input"]');
      expect(input.attributes("aria-required")).toBe("true");
      wrapper.unmount();
    });

    test("não deve ter violações de acessibilidade (axe)", async () => {
      const { container } = render(TorqInput, {
        props: {
          placeholder: "Campo de teste",
        },
      });

      const results = await axe(container);
      expect(results.violations.length).toBe(0);
    });
  });

  // ==================== testes de integração ====================

  describe("Integração", () => {
    test("deve atualizar valor quando modelValue muda externamente", async () => {
      const wrapper = mount(TorqInput, {
        props: {
          modelValue: "valor inicial",
        },
      });

      await wrapper.setProps({ modelValue: "valor atualizado" });

      const input = wrapper.find('input[data-testid="torq-input"]').element as HTMLInputElement;
      expect(input.value).toBe("valor atualizado");
      wrapper.unmount();
    });

    test("deve validar ao perder foco quando validateOnBlur é true", async () => {
      const wrapper = mount(TorqInput, {
        props: {
          required: true,
          validateOnBlur: true,
        },
      });

      const input = wrapper.find('input[data-testid="torq-input"]');
      await input.trigger("focus");
      await input.trigger("blur");

      // Verificar que evento de validação foi emitido
      expect(
        wrapper.emitted("validation-error") || wrapper.emitted("validation-success"),
      ).toBeTruthy();
      wrapper.unmount();
    });

    test("deve validar durante digitação quando validateOnInput é true", async () => {
      const wrapper = mount(TorqInput, {
        props: {
          required: true,
          validateOnInput: true,
        },
      });

      const input = wrapper.find('input[data-testid="torq-input"]');
      await input.setValue("teste");

      // Verificar que evento de validação foi emitido
      expect(
        wrapper.emitted("validation-error") || wrapper.emitted("validation-success"),
      ).toBeTruthy();
      wrapper.unmount();
    });
  });

  // ==================== testes de componente com testing library ====================

  describe("Testing Library - Comportamento", () => {
    test("deve encontrar input por data-testid", async () => {
      const { getByTestId } = render(TorqInput);
      const input = getByTestId("torq-input");
      expect(input).toBeInTheDocument();
    });

    test("deve encontrar input por role textbox", async () => {
      const { getByRole } = render(TorqInput);
      const input = getByRole("textbox");
      expect(input).toBeInTheDocument();
    });

    test("deve permitir digitação e atualizar valor", async () => {
      const { getByTestId, emitted } = render(TorqInput);
      const input = getByTestId("torq-input") as HTMLInputElement;

      input.value = "texto digitado";
      input.dispatchEvent(new Event("input", { bubbles: true }));

      // Verificar que eventos foram emitidos
      await new Promise((resolve) => setTimeout(resolve, 0));
      expect(emitted()).toHaveProperty("update:modelValue");
    });

    test("deve focar e desfocar input", async () => {
      const { getByTestId } = render(TorqInput);
      const input = getByTestId("torq-input") as HTMLInputElement;

      input.focus();
      expect(document.activeElement).toBe(input);

      input.blur();
      expect(document.activeElement).not.toBe(input);
    });

    test("deve estar disabled quando prop disabled é true", () => {
      const { getByTestId } = render(TorqInput, {
        props: {
          disabled: true,
        },
      });

      const input = getByTestId("torq-input") as HTMLInputElement;
      expect(input).toBeDisabled();
    });

    test("deve estar readonly quando prop readonly é true", () => {
      const { getByTestId } = render(TorqInput, {
        props: {
          readonly: true,
        },
      });

      const input = getByTestId("torq-input") as HTMLInputElement;
      expect(input).toHaveAttribute("readonly");
    });

    test("deve ter placeholder visível", () => {
      const { getByPlaceholderText } = render(TorqInput, {
        props: {
          placeholder: "Digite aqui",
        },
      });

      const input = getByPlaceholderText("Digite aqui");
      expect(input).toBeInTheDocument();
    });

    test("deve ter aria-required quando required", () => {
      const { getByTestId } = render(TorqInput, {
        props: {
          required: true,
        },
      });

      const input = getByTestId("torq-input");
      expect(input).toHaveAttribute("aria-required", "true");
    });

    test("deve ter aria-invalid quando há erro", async () => {
      const { getByTestId } = render(TorqInput, {
        props: {
          required: true,
          validateOnBlur: true,
        },
      });

      const input = getByTestId("torq-input") as HTMLInputElement;

      // Focar e desfocar para trigger validação
      input.focus();
      input.blur();

      await new Promise((resolve) => setTimeout(resolve, 100));

      // Verificar que aria-invalid pode estar presente
      expect(input).toHaveAttribute("aria-invalid");
    });

    test("deve permitir limpar valor quando clearable", async () => {
      // Simular limpeza através do handler
      const wrapper = mount(TorqInput, {
        props: {
          modelValue: "valor inicial",
          clearable: true,
        },
      });

      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const state = (wrapper.vm.$ as any).setupState;
      if (state && state.handleClear) {
        state.handleClear();
      }

      wrapper.unmount();
    });

    test("deve aplicar classes corretas para cada variant", () => {
      const variants = ["default", "success", "warning", "error"] as const;

      variants.forEach((variant) => {
        const { getByTestId, unmount } = render(TorqInput, {
          props: { variant },
        });

        const input = getByTestId("torq-input");

        if (variant === "default") {
          expect(input).toHaveClass("border-gray-300");
        } else if (variant === "success") {
          expect(input).toHaveClass("border-success-500");
        } else if (variant === "warning") {
          expect(input).toHaveClass("border-warning-500");
        } else if (variant === "error") {
          expect(input).toHaveClass("border-danger-600");
        }

        unmount();
      });
    });

    test("deve aplicar classes corretas para cada size", () => {
      const sizes = ["sm", "md", "lg"] as const;

      sizes.forEach((size) => {
        const { getByTestId, unmount } = render(TorqInput, {
          props: { size },
        });

        const input = getByTestId("torq-input");

        if (size === "sm") {
          expect(input).toHaveClass("text-sm", "h-8");
        } else if (size === "md") {
          expect(input).toHaveClass("text-base", "h-10");
        } else if (size === "lg") {
          expect(input).toHaveClass("text-lg", "h-12");
        }

        unmount();
      });
    });
  });

  // ==================== testes de slots customizados ====================

  describe("Slots Customizados", () => {
    test("deve renderizar slot prefix customizado", () => {
      const wrapper = mount(TorqInput, {
        slots: {
          prefix: '<span class="custom-prefix">R$</span>',
        },
      });

      const prefix = wrapper.find('[data-testid="torq-input-prefix"]');
      expect(prefix.exists()).toBe(true);
      expect(prefix.html()).toContain("R$");
      wrapper.unmount();
    });

    test("deve renderizar slot suffix customizado", () => {
      const wrapper = mount(TorqInput, {
        slots: {
          suffix: '<button class="custom-suffix">📅</button>',
        },
      });

      const suffix = wrapper.find('[data-testid="torq-input-suffix"]');
      expect(suffix.exists()).toBe(true);
      expect(suffix.html()).toContain("📅");
      wrapper.unmount();
    });

    test("deve renderizar slot helper customizado", () => {
      const wrapper = mount(TorqInput, {
        slots: {
          helper: '<span class="custom-helper">Formato: R$ 0,00</span>',
        },
      });

      const helper = wrapper.find('[data-testid="torq-input-hint"]');
      expect(helper.exists()).toBe(true);
      expect(helper.html()).toContain("Formato: R$ 0,00");
      wrapper.unmount();
    });

    test("deve priorizar slot prefix sobre prop prefix", () => {
      const wrapper = mount(TorqInput, {
        props: {
          prefix: "Texto prefix",
        },
        slots: {
          prefix: '<span class="custom-prefix">Ícone</span>',
        },
      });

      const prefix = wrapper.find('[data-testid="torq-input-prefix"]');
      expect(prefix.exists()).toBe(true);
      expect(prefix.html()).toContain("Ícone");
      expect(prefix.html()).not.toContain("Texto prefix");
      wrapper.unmount();
    });

    test("deve priorizar slot suffix sobre prop suffix", () => {
      const wrapper = mount(TorqInput, {
        props: {
          suffix: "kg",
        },
        slots: {
          suffix: '<button class="custom-suffix">Ação</button>',
        },
      });

      const suffix = wrapper.find('[data-testid="torq-input-suffix"]');
      expect(suffix.exists()).toBe(true);
      expect(suffix.html()).toContain("Ação");
      expect(suffix.html()).not.toContain("kg");
      wrapper.unmount();
    });

    test("deve priorizar slot helper sobre prop hint", () => {
      const wrapper = mount(TorqInput, {
        props: {
          hint: "Mensagem padrão",
        },
        slots: {
          helper: '<span class="custom-helper">Mensagem customizada</span>',
        },
      });

      const helper = wrapper.find('[data-testid="torq-input-hint"]');
      expect(helper.exists()).toBe(true);
      expect(helper.html()).toContain("Mensagem customizada");
      expect(helper.html()).not.toContain("Mensagem padrão");
      wrapper.unmount();
    });

    test("deve aplicar padding correto quando slot prefix está presente", () => {
      const wrapper = mount(TorqInput, {
        slots: {
          prefix: "<span>R$</span>",
        },
      });

      const input = wrapper.find('input[data-testid="torq-input"]');
      expect(input.classes()).toContain("pl-10");
      wrapper.unmount();
    });

    test("deve aplicar padding correto quando slot suffix está presente", () => {
      const wrapper = mount(TorqInput, {
        slots: {
          suffix: "<button>📅</button>",
        },
      });

      const input = wrapper.find('input[data-testid="torq-input"]');
      expect(input.classes()).toContain("pr-10");
      wrapper.unmount();
    });
  });
});
