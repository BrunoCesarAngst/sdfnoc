import { describe, expect, test, beforeEach, afterEach } from "vitest";
import { mount } from "@vue/test-utils";
import { render, fireEvent } from "@testing-library/vue";
import { axe } from "vitest-axe";
import { TorqTextField, useTorqTextField, type UseTorqTextFieldProps } from "@torq/ds";

describe("TorqTextField - Testes Unitários", () => {
  beforeEach(() => {
    document.body.innerHTML = "";
  });

  afterEach(() => {
    document.body.innerHTML = "";
  });

  // ==================== testes de renderização mínima ====================

  describe("Renderização", () => {
    test("deve renderizar textfield básico", () => {
      const wrapper = mount(TorqTextField);
      const wrapperEl = wrapper.find('[data-testid="torq-textfield-wrapper"]');
      expect(wrapperEl.exists()).toBe(true);
      wrapper.unmount();
    });

    test("deve renderizar com label", () => {
      const wrapper = mount(TorqTextField, {
        props: {
          label: "Nome",
        },
      });
      const label = wrapper.find("label");
      expect(label.exists()).toBe(true);
      expect(label.text()).toContain("Nome");
      wrapper.unmount();
    });

    test("deve renderizar com hint", () => {
      const wrapper = mount(TorqTextField, {
        props: {
          hint: "Digite seu nome completo",
        },
      });
      const input = wrapper.find('input');
      expect(input.attributes("placeholder")).toBe("Digite seu nome completo");
      wrapper.unmount();
    });

    test("deve renderizar com valor inicial", () => {
      const wrapper = mount(TorqTextField, {
        props: {
          modelValue: "valor inicial",
        },
      });
      const input = wrapper.find('input').element as HTMLInputElement;
      expect(input.value).toBe("valor inicial");
      wrapper.unmount();
    });
  });

  // ==================== testes de props ====================

  describe("Props", () => {
    test("deve aplicar variant default", () => {
      const wrapper = mount(TorqTextField, {
        props: {
          variant: "default",
        },
      });
      const container = wrapper.find('[data-testid="torq-textfield-container"]');
      expect(container.classes()).toContain("border-gray-300");
      wrapper.unmount();
    });

    test("deve aplicar variant success", () => {
      const wrapper = mount(TorqTextField, {
        props: {
          variant: "success",
        },
      });
      const container = wrapper.find('[data-testid="torq-textfield-container"]');
      expect(container.classes()).toContain("border-success-500");
      wrapper.unmount();
    });

    test("deve aplicar variant warning", () => {
      const wrapper = mount(TorqTextField, {
        props: {
          variant: "warning",
        },
      });
      const container = wrapper.find('[data-testid="torq-textfield-container"]');
      expect(container.classes()).toContain("border-warning-500");
      wrapper.unmount();
    });

    test("deve aplicar variant danger/error", () => {
      const wrapper = mount(TorqTextField, {
        props: {
          variant: "danger",
        },
      });
      const container = wrapper.find('[data-testid="torq-textfield-container"]');
      expect(container.classes()).toContain("border-danger-600");
      wrapper.unmount();
    });

    test("deve aplicar size sm", () => {
      const wrapper = mount(TorqTextField, {
        props: {
          size: "sm",
        },
      });
      const container = wrapper.find('[data-testid="torq-textfield-container"]');
      expect(container.classes()).toContain("h-8");
      wrapper.unmount();
    });

    test("deve aplicar size md", () => {
      const wrapper = mount(TorqTextField, {
        props: {
          size: "md",
        },
      });
      const container = wrapper.find('[data-testid="torq-textfield-container"]');
      expect(container.classes()).toContain("h-10");
      wrapper.unmount();
    });

    test("deve aplicar size lg", () => {
      const wrapper = mount(TorqTextField, {
        props: {
          size: "lg",
        },
      });
      const container = wrapper.find('[data-testid="torq-textfield-container"]');
      expect(container.classes()).toContain("h-12");
      wrapper.unmount();
    });

    test("deve renderizar disabled quando prop disabled é true", () => {
      const wrapper = mount(TorqTextField, {
        props: {
          disabled: true,
        },
      });
      const input = wrapper.find('input');
      expect(input.attributes("disabled")).toBeDefined();
      wrapper.unmount();
    });

    test("deve renderizar readonly quando prop readonly é true", () => {
      const wrapper = mount(TorqTextField, {
        props: {
          readonly: true,
        },
      });
      const input = wrapper.find('input');
      expect(input.attributes("readonly")).toBeDefined();
      wrapper.unmount();
    });

    test("deve renderizar obrigatório quando obrigatorio é true", () => {
      const wrapper = mount(TorqTextField, {
        props: {
          label: "Campo Teste",
          obrigatorio: true,
        },
      });
      const label = wrapper.find("label");
      expect(label.exists()).toBe(true);
      expect(label.text()).toContain("*");
      wrapper.unmount();
    });

    test("deve renderizar prefix", () => {
      const wrapper = mount(TorqTextField, {
        props: {
          prefix: "R$",
        },
      });
      const prefix = wrapper.find('[data-testid="torq-textfield-container"]').text();
      expect(prefix).toContain("R$");
      wrapper.unmount();
    });

    test("deve renderizar suffix", () => {
      const wrapper = mount(TorqTextField, {
        props: {
          suffix: "kg",
        },
      });
      const suffix = wrapper.find('[data-testid="torq-textfield-container"]').text();
      expect(suffix).toContain("kg");
      wrapper.unmount();
    });

    test("deve renderizar clear button quando clearable e há valor", async () => {
      const wrapper = mount(TorqTextField, {
        props: {
          modelValue: "valor",
          clearable: true,
          habilitado: true,
          readonly: false,
        },
      });

      await wrapper.vm.$nextTick();
      await new Promise((resolve) => setTimeout(resolve, 100));

      const clearButton = wrapper.find('[data-testid="torq-textfield-clear"]');
      expect(clearButton.exists()).toBe(true);
      wrapper.unmount();
    });
  });

  // ==================== testes de mensagens ====================

  describe("Mensagens de Erro e Warning", () => {
    test("deve exibir mensagem de erro quando há erro", async () => {
      const wrapper = mount(TorqTextField, {
        props: {
          modelValue: "",
        },
      });

      // Simular erro através do método setError
      const textField = wrapper.vm as any;
      if (textField.setError) {
        textField.setError("Campo obrigatório");
      }

      await wrapper.vm.$nextTick();

      const errorMessage = wrapper.find('[data-testid="torq-textfield-error"]');
      expect(errorMessage.exists()).toBe(true);
      expect(errorMessage.text()).toContain("Campo obrigatório");
      wrapper.unmount();
    });

    test("deve exibir mensagem de warning quando há warning", async () => {
      const wrapper = mount(TorqTextField, {
        props: {
          modelValue: "",
        },
      });

      // Simular warning através do método setWarning
      const textField = wrapper.vm as any;
      if (textField.setWarning) {
        textField.setWarning("Atenção necessária");
      }

      await wrapper.vm.$nextTick();

      const warningMessage = wrapper.find('[data-testid="torq-textfield-warning"]');
      expect(warningMessage.exists()).toBe(true);
      expect(warningMessage.text()).toContain("Atenção necessária");
      wrapper.unmount();
    });

    test("deve exibir hint persistente quando persistentHint é true", () => {
      const wrapper = mount(TorqTextField, {
        props: {
          hint: "Dica do campo",
          persistentHint: true,
        },
      });
      const hint = wrapper.find('[data-testid="torq-textfield-hint"]');
      expect(hint.exists()).toBe(true);
      expect(hint.text()).toContain("Dica do campo");
      wrapper.unmount();
    });

    test("deve exibir contador de caracteres quando exibir_limitador_caracteres é true", () => {
      const wrapper = mount(TorqTextField, {
        props: {
          modelValue: "12345",
          maxlength: 10,
          exibir_limitador_caracteres: true,
        },
      });
      const charCount = wrapper.find('[data-testid="torq-textfield-character-count"]');
      expect(charCount.exists()).toBe(true);
      expect(charCount.text()).toContain("5 / 10");
      wrapper.unmount();
    });
  });

  // ==================== testes de eventos ====================

  describe("Eventos", () => {
    test("deve emitir update:modelValue ao digitar", async () => {
      const wrapper = mount(TorqTextField);
      const input = wrapper.find('input');

      // Verificar que o input existe
      expect(input.exists()).toBe(true);

      // Definir valor e disparar evento input diretamente no DOM
      const inputElement = input.element as HTMLInputElement;
      inputElement.value = "novo valor";
      inputElement.dispatchEvent(new Event('input', { bubbles: true }));

      await wrapper.vm.$nextTick();
      await new Promise((resolve) => setTimeout(resolve, 50));

      expect(wrapper.emitted("update:modelValue")).toBeTruthy();
      expect(wrapper.emitted("update:modelValue")?.[0]).toEqual(["novo valor"]);
      wrapper.unmount();
    });

    test("deve emitir input ao digitar", async () => {
      const wrapper = mount(TorqTextField);
      const input = wrapper.find('input');

      // Verificar que o input existe
      expect(input.exists()).toBe(true);

      // Definir valor e disparar evento input diretamente no DOM
      const inputElement = input.element as HTMLInputElement;
      inputElement.value = "texto digitado";
      inputElement.dispatchEvent(new Event('input', { bubbles: true }));

      await wrapper.vm.$nextTick();
      await new Promise((resolve) => setTimeout(resolve, 50));

      expect(wrapper.emitted("input")).toBeTruthy();
      wrapper.unmount();
    });

    test("deve emitir change ao mudar valor", async () => {
      const wrapper = mount(TorqTextField);
      const input = wrapper.find('input');

      // Verificar que o input existe
      expect(input.exists()).toBe(true);

      // Definir valor e disparar evento change diretamente no DOM
      const inputElement = input.element as HTMLInputElement;
      inputElement.value = "valor mudado";
      inputElement.dispatchEvent(new Event('change', { bubbles: true }));

      await wrapper.vm.$nextTick();
      await new Promise((resolve) => setTimeout(resolve, 50));

      expect(wrapper.emitted("change")).toBeTruthy();
      wrapper.unmount();
    });

    test("deve emitir blur ao perder foco", async () => {
      const wrapper = mount(TorqTextField);
      const input = wrapper.find('input');

      // Verificar que o input existe
      expect(input.exists()).toBe(true);

      // Disparar eventos diretamente no elemento DOM
      const inputElement = input.element as HTMLInputElement;
      inputElement.dispatchEvent(new FocusEvent('focus', { bubbles: true }));
      await wrapper.vm.$nextTick();

      inputElement.dispatchEvent(new FocusEvent('blur', { bubbles: true }));
      await wrapper.vm.$nextTick();
      await new Promise((resolve) => setTimeout(resolve, 50));

      expect(wrapper.emitted("blur")).toBeTruthy();
      wrapper.unmount();
    });

    test("deve emitir focus ao receber foco", async () => {
      const wrapper = mount(TorqTextField);
      const input = wrapper.find('input');

      // Verificar que o input existe
      expect(input.exists()).toBe(true);

      // Disparar evento focus diretamente no elemento DOM
      const inputElement = input.element as HTMLInputElement;
      inputElement.dispatchEvent(new FocusEvent('focus', { bubbles: true }));

      await wrapper.vm.$nextTick();
      await new Promise((resolve) => setTimeout(resolve, 50));

      expect(wrapper.emitted("focus")).toBeTruthy();
      wrapper.unmount();
    });

    test("deve emitir clear ao clicar no botão de limpar", async () => {
      const wrapper = mount(TorqTextField, {
        props: {
          modelValue: "valor",
          clearable: true,
          habilitado: true,
          readonly: false,
        },
      });

      await wrapper.vm.$nextTick();
      await new Promise((resolve) => setTimeout(resolve, 100));

      const clearButton = wrapper.find('[data-testid="torq-textfield-clear"]');

      // Verificar se o botão existe antes de clicar
      expect(clearButton.exists()).toBe(true);

      await clearButton.trigger("click");

      expect(wrapper.emitted("clear")).toBeTruthy();
      wrapper.unmount();
    });
  });

  // ==================== testes de composable ====================

  describe("useTorqTextField - Lógica", () => {
    test("deve gerar ID único quando não fornecido", () => {
      const emit = () => {};
      const props: UseTorqTextFieldProps = {};

      const state = useTorqTextField(props, emit);

      expect(state.id).toBeTruthy();
      expect(state.id).toMatch(/^torq-textfield-/);
    });

    test("deve inicializar com modelValue", () => {
      const emit = () => {};
      const props: UseTorqTextFieldProps = {
        modelValue: "valor inicial",
      };

      const state = useTorqTextField(props, emit);

      expect(state.displayValue.value).toBe("valor inicial");
      expect(state.internalValue.value).toBe("valor inicial");
    });

    test("deve inicializar com value (legacy)", () => {
      const emit = () => {};
      const props: UseTorqTextFieldProps = {
        value: "valor legacy",
      };

      const state = useTorqTextField(props, emit);

      expect(state.displayValue.value).toBe("valor legacy");
    });

    test("deve detectar campo dirty quando valor muda", () => {
      const emit = () => {};
      const props: UseTorqTextFieldProps = {
        modelValue: "valor inicial",
      };

      const state = useTorqTextField(props, emit);

      expect(state.isPristine.value).toBe(true);

      state.internalValue.value = "valor modificado";

      expect(state.isDirty.value).toBe(true);
      expect(state.isPristine.value).toBe(false);
    });

    test("deve setar erro manualmente", () => {
      const emit = () => {};
      const props: UseTorqTextFieldProps = {};

      const state = useTorqTextField(props, emit);

      state.setError("Erro customizado");

      expect(state.error.value).toBe("Erro customizado");
    });

    test("deve setar warning manualmente", () => {
      const emit = () => {};
      const props: UseTorqTextFieldProps = {};

      const state = useTorqTextField(props, emit);

      state.setWarning("Atenção");

      expect(state.warning.value).toBe("Atenção");
    });

    test("deve limpar erro", () => {
      const emit = () => {};
      const props: UseTorqTextFieldProps = {};

      const state = useTorqTextField(props, emit);

      state.setError("Erro");
      state.clearError();

      expect(state.error.value).toBe("");
    });

    test("deve limpar warning", () => {
      const emit = () => {};
      const props: UseTorqTextFieldProps = {};

      const state = useTorqTextField(props, emit);

      state.setWarning("Atenção");
      state.clearWarning();

      expect(state.warning.value).toBe("");
    });

    test("deve computar variant como danger quando há erro", () => {
      const emit = () => {};
      const props: UseTorqTextFieldProps = {
        // Não passar variant para que o erro tenha precedência
      };

      const state = useTorqTextField(props, emit);

      // Inicialmente deve ser "default"
      expect(state.computedVariant.value).toBe("default");

      // Quando há erro, deve ser "danger"
      state.setError("Erro");
      expect(state.computedVariant.value).toBe("danger");
    });

    test("variant prop deve ter precedência sobre erro", () => {
      const emit = () => {};
      const props: UseTorqTextFieldProps = {
        variant: "success",
      };

      const state = useTorqTextField(props, emit);

      // Quando variant está definido, sempre retorna o variant, mesmo com erro
      expect(state.computedVariant.value).toBe("success");

      state.setError("Erro");
      // Com variant definido, ainda retorna "success" (variant tem precedência)
      expect(state.computedVariant.value).toBe("success");
    });

    test("deve calcular contagem de caracteres", () => {
      const emit = () => {};
      const props: UseTorqTextFieldProps = {
        modelValue: "12345",
      };

      const state = useTorqTextField(props, emit);

      expect(state.characterCount.value).toBe(5);
    });

    test("deve mostrar contador quando exibir_limitador_caracteres e maxlength estão definidos", () => {
      const emit = () => {};
      const props: UseTorqTextFieldProps = {
        maxlength: 10,
        exibir_limitador_caracteres: true,
      };

      const state = useTorqTextField(props, emit);

      expect(state.showCharacterCount.value).toBe(true);
    });

    test("deve resetar para valor inicial", () => {
      const emit = () => {};
      const props: UseTorqTextFieldProps = {
        modelValue: "valor inicial",
      };

      const state = useTorqTextField(props, emit);

      state.internalValue.value = "valor modificado";
      state.error.value = "erro";

      state.reset();

      expect(state.internalValue.value).toBe("valor inicial");
      expect(state.error.value).toBe("");
    });
  });

  // ==================== testes de acessibilidade ====================

  describe("Acessibilidade", () => {
    test("deve associar label ao input via for/id", () => {
      const wrapper = mount(TorqTextField, {
        props: {
          label: "Nome completo",
        },
      });

      const label = wrapper.find("label");
      const input = wrapper.find('input');

      expect(label.attributes("for")).toBe(input.attributes("id"));
      wrapper.unmount();
    });

    test("deve associar mensagem de erro ao input via aria-describedby", async () => {
      const wrapper = mount(TorqTextField, {
        props: {
          modelValue: "",
        },
      });

      const textField = wrapper.vm as any;
      if (textField.setError) {
        textField.setError("Erro");
      }

      await wrapper.vm.$nextTick();

      const input = wrapper.find('input');
      const errorMessage = wrapper.find('[data-testid="torq-textfield-error"]');

      expect(errorMessage.exists()).toBe(true);
      expect(input.attributes("aria-invalid")).toBeDefined();
      wrapper.unmount();
    });

    test("não deve ter violações de acessibilidade (axe)", async () => {
      const { container } = render(TorqTextField, {
        props: {
          label: "Campo de teste",
          hint: "Digite algo",
        },
      });

      const results = await axe(container);
      expect(results.violations.length).toBe(0);
    });
  });

  // ==================== testes de integração ====================

  describe("Integração", () => {
    test("deve atualizar valor quando modelValue muda externamente", async () => {
      const wrapper = mount(TorqTextField, {
        props: {
          modelValue: "valor inicial",
        },
      });

      await wrapper.setProps({ modelValue: "valor atualizado" });

      const input = wrapper.find('input').element as HTMLInputElement;
      expect(input.value).toBe("valor atualizado");
      wrapper.unmount();
    });

    test("deve limpar valor quando clear button é clicado", async () => {
      const wrapper = mount(TorqTextField, {
        props: {
          modelValue: "valor",
          clearable: true,
          habilitado: true,
          readonly: false, // Garantir que não está readonly
        },
      });

      await wrapper.vm.$nextTick();
      await new Promise((resolve) => setTimeout(resolve, 100)); // Aguardar renderização completa

      const clearButton = wrapper.find('[data-testid="torq-textfield-clear"]');

      // Verificar se o botão existe
      expect(clearButton.exists()).toBe(true);

      // Verificar o valor inicial
      const inputBefore = wrapper.find('input').element as HTMLInputElement;
      expect(inputBefore.value).toBe("valor");

      await clearButton.trigger("click");
      await wrapper.vm.$nextTick();
      await new Promise((resolve) => setTimeout(resolve, 50)); // Aguardar atualização

      // Verificar se o evento clear foi emitido
      expect(wrapper.emitted("clear")).toBeTruthy();

      // Verificar se o valor interno foi atualizado
      const inputAfter = wrapper.find('input').element as HTMLInputElement;
      expect(inputAfter.value).toBe("");

      wrapper.unmount();
    });
  });

  // ==================== testes de componente com testing library ====================

  describe("Testing Library - Comportamento", () => {
    test("deve encontrar textfield por data-testid", () => {
      const { getByTestId } = render(TorqTextField);
      const wrapper = getByTestId("torq-textfield-wrapper");
      expect(wrapper).toBeDefined();
      expect(wrapper).toBeTruthy();
    });

    test("deve encontrar input por role", () => {
      const { getByRole } = render(TorqTextField);
      const input = getByRole("textbox");
      expect(input).toBeDefined();
      expect(input).toBeTruthy();
    });

    test("deve encontrar input por label", () => {
      const { getByLabelText } = render(TorqTextField, {
        props: {
          label: "Nome",
        },
      });

      const input = getByLabelText(/nome/i);
      expect(input).toBeDefined();
      expect(input).toBeTruthy();
    });

    test("deve permitir digitação e atualizar valor", async () => {
      const { getByRole, emitted } = render(TorqTextField);

      // Buscar input por role (mais confiável que data-testid neste caso)
      const input = getByRole("textbox") as HTMLInputElement;

      // Simular digitação - definir valor e disparar evento input
      input.value = "texto digitado";
      await fireEvent.input(input);

      await new Promise((resolve) => setTimeout(resolve, 100));
      expect(emitted()).toHaveProperty("update:modelValue");
    });

    test("deve exibir mensagem de erro quando há erro", async () => {
      const wrapper = mount(TorqTextField, {
        props: {
          modelValue: "",
        },
      });

      await wrapper.vm.$nextTick();

      // Usar o método setError exposto pelo componente
      const textFieldInstance = wrapper.vm as any;
      if (textFieldInstance.setError) {
        textFieldInstance.setError("Campo obrigatório");
      }

      await wrapper.vm.$nextTick();

      // Verificar que erro foi exibido
      const errorElement = wrapper.find('[data-testid="torq-textfield-error"]');
      expect(errorElement.exists()).toBe(true);
      expect(errorElement.text()).toContain("Campo obrigatório");

      wrapper.unmount();
    });

    test("deve aplicar classes corretas para cada variant", () => {
      const variants = ["default", "success", "warning", "danger"] as const;

      variants.forEach((variant) => {
        const { getByTestId, unmount } = render(TorqTextField, {
          props: { variant },
        });

        const container = getByTestId("torq-textfield-container");
        const classList = container.className;

        if (variant === "default") {
          expect(classList).toContain("border-gray-300");
        } else if (variant === "success") {
          expect(classList).toContain("border-success-500");
        } else if (variant === "warning") {
          expect(classList).toContain("border-warning-500");
        } else if (variant === "danger") {
          expect(classList).toContain("border-danger-600");
        }

        unmount();
      });
    });
  });
});

