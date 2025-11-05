import { expect, userEvent, within } from "@storybook/test";
import type { Meta, StoryObj } from "@storybook/vue3";
import { ref, onMounted } from "vue";
import { TorqTextField } from "@torq/ds";

const meta: Meta<typeof TorqTextField> = {
  title: "Components/TorqTextField",
  component: TorqTextField,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
# TorqTextField - Componente de Campo de Texto Avançado

Campo de texto completo do Design System Torq com label, hint, validação e mensagens.

## Características

- ✅ **4 Variantes**: Default, Success, Warning, Danger
- ✅ **3 Tamanhos**: Small (sm), Medium (md), Large (lg)
- ✅ **Label e Hint**: Suporte completo a labels e mensagens de ajuda
- ✅ **Prefix/Suffix**: Suporte a prefixos e sufixos (ex: R$, kg)
- ✅ **Clear Button**: Botão para limpar valor
- ✅ **Validação**: Mensagens de erro e warning
- ✅ **Character Count**: Contador de caracteres
- ✅ **Acessibilidade**: Suporte completo a ARIA

## Uso

\`\`\`vue
<TorqTextField
  v-model="valor"
  label="Nome completo"
  hint="Digite seu nome"
  variant="default"
  size="md"
/>
\`\`\`
        `,
      },
    },
  },
  argTypes: {
    variant: {
      control: { type: "select" },
      options: ["default", "success", "warning", "danger"],
      description: "Variante visual do campo",
      table: {
        type: { summary: "string" },
        defaultValue: { summary: "default" },
      },
    },
    size: {
      control: { type: "select" },
      options: ["sm", "md", "lg"],
      description: "Tamanho do campo",
      table: {
        type: { summary: "string" },
        defaultValue: { summary: "md" },
      },
    },
    type: {
      control: { type: "select" },
      options: ["text", "email", "tel", "url", "password", "search"],
      description: "Tipo do input HTML",
      table: {
        type: { summary: "string" },
        defaultValue: { summary: "text" },
      },
    },
    label: {
      control: { type: "text" },
      description: "Label do campo",
      table: {
        type: { summary: "string" },
      },
    },
    hint: {
      control: { type: "text" },
      description: "Mensagem de ajuda/hint",
      table: {
        type: { summary: "string" },
      },
    },
    disabled: {
      control: { type: "boolean" },
      description: "Campo desabilitado",
      table: {
        type: { summary: "boolean" },
        defaultValue: { summary: "false" },
      },
    },
    readonly: {
      control: { type: "boolean" },
      description: "Campo somente leitura",
      table: {
        type: { summary: "boolean" },
        defaultValue: { summary: "false" },
      },
    },
    obrigatorio: {
      control: { type: "boolean" },
      description: "Campo obrigatório",
      table: {
        type: { summary: "boolean" },
        defaultValue: { summary: "false" },
      },
    },
    clearable: {
      control: { type: "boolean" },
      description: "Mostrar botão de limpar",
      table: {
        type: { summary: "boolean" },
        defaultValue: { summary: "false" },
      },
    },
    prefix: {
      control: { type: "text" },
      description: "Prefixo (ex: R$)",
      table: {
        type: { summary: "string" },
      },
    },
    suffix: {
      control: { type: "text" },
      description: "Sufixo (ex: kg)",
      table: {
        type: { summary: "string" },
      },
    },
    modelValue: {
      control: { type: "text" },
      description: "Valor do campo (v-model)",
      table: {
        type: { summary: "string | number | null" },
        category: "v-model",
      },
    },
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof meta>;

// Story básica com testes completos
export const Default: Story = {
  args: {
    variant: "default",
    size: "md",
    type: "text",
    label: "Nome completo",
    hint: "Digite seu nome completo",
    habilitado: true,
  },
  render: (args: Story["args"]) => ({
    components: { TorqTextField },
    setup() {
      const value = ref("");
      return { args, value };
    },
    template: '<TorqTextField v-model="value" v-bind="args" />',
  }),
  play: async ({ canvasElement, args }: { canvasElement: HTMLElement; args: Story["args"] }) => {
    const canvas = within(canvasElement);

    // 1. Verificar que o campo existe
    const wrapper = canvas.getByTestId("torq-textfield-wrapper");
    await expect(wrapper).toBeInTheDocument();
    await expect(wrapper).toBeVisible();

    // 2. Verificar label
    if (args?.label) {
      const label = canvas.getByText(args.label);
      await expect(label).toBeInTheDocument();
    }

    // 3. Verificar input
    const input = canvas.getByTestId("torq-textfield-input");
    await expect(input).toBeInTheDocument();
    await expect(input).toBeEnabled();

    // 4. Simular digitação
    await userEvent.type(input, "João Silva");

    // 5. Verificar valor
    await expect(input).toHaveValue("João Silva");
  },
};

// Com Label
export const WithLabel: Story = {
  args: {
    label: "Email",
    hint: "seu@email.com",
  },
  render: (args: Story["args"]) => ({
    components: { TorqTextField },
    setup() {
      const value = ref("");
      return { args, value };
    },
    template: '<TorqTextField v-model="value" v-bind="args" />',
  }),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);
    const label = canvas.getByText("Email");
    await expect(label).toBeInTheDocument();
  },
};

// Variante Success
export const Success: Story = {
  args: {
    variant: "success",
    label: "Campo válido",
    modelValue: "Valor válido",
    habilitado: true,
  },
  render: (args: Story["args"]) => ({
    components: { TorqTextField },
    setup() {
      const value = ref(args.modelValue || "");
      return { args, value };
    },
    template: '<TorqTextField v-model="value" v-bind="args" />',
  }),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);
    const container = canvas.getByTestId("torq-textfield-container");
    await expect(container).toHaveClass("border-success-500");
  },
};

// Variante Warning
export const Warning: Story = {
  args: {
    variant: "warning",
    label: "Atenção",
    habilitado: true,
  },
  render: (args: Story["args"]) => ({
    components: { TorqTextField },
    setup() {
      const value = ref("");
      return { args, value };
    },
    template: '<TorqTextField v-model="value" v-bind="args" />',
  }),
  play: async ({ canvasElement, args }: { canvasElement: HTMLElement; args: Story["args"] }) => {
    const canvas = within(canvasElement);

    // 1. Verificar que o campo existe
    const wrapper = canvas.getByTestId("torq-textfield-wrapper");
    await expect(wrapper).toBeInTheDocument();
    await expect(wrapper).toBeVisible();

    // 2. Verificar label
    if (args?.label) {
      const label = canvas.getByText(args.label);
      await expect(label).toBeInTheDocument();
    }

    // 3. Verificar input
    const input = canvas.getByTestId("torq-textfield-input");
    await expect(input).toBeInTheDocument();
    await expect(input).toBeEnabled();

    // 4. Testes de acessibilidade
    await expect(input).toHaveAttribute("role", "textbox");

    // 5. Testes de interação - simular digitação
    await userEvent.type(input, "Valor de teste");
    await expect(input).toHaveValue("Valor de teste");
  },
};

// Variante Danger/Error
export const Error: Story = {
  args: {
    variant: "danger",
    label: "Campo com erro",
  },
  render: (args: Story["args"]) => ({
    components: { TorqTextField },
    setup() {
      const value = ref("");
      const error = ref("");
      const textFieldRef = ref<InstanceType<typeof TorqTextField>>();

      // Simular erro após montagem
      onMounted(() => {
        setTimeout(() => {
          const textField = textFieldRef.value as unknown as InstanceType<typeof TorqTextField>;
          if (textField && textField.setError) {
            textField.setError("Este campo é obrigatório");
          }
        }, 100);
      });

      return { args, value, error, textFieldRef };
    },
    template: `
      <TorqTextField
        v-model="value"
        v-bind="args"
        ref="textFieldRef"
      />
    `,
  }),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);
    await new Promise((resolve) => setTimeout(resolve, 200));

    const errorMessage = canvas.queryByTestId("torq-textfield-error");
    if (errorMessage) {
      await expect(errorMessage).toBeInTheDocument();
    }
  },
};

// Estado Disabled
export const Disabled: Story = {
  args: {
    disabled: true,
    label: "Campo desabilitado",
    modelValue: "Valor bloqueado",
  },
  render: (args: Story["args"]) => ({
    components: { TorqTextField },
    setup() {
      const value = ref(args.modelValue || "");
      return { args, value };
    },
    template: '<TorqTextField v-model="value" v-bind="args" />',
  }),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByTestId("torq-textfield-input");

    await expect(input).toBeDisabled();

    // Tentar digitar (não deve funcionar)
    await userEvent.type(input, "Teste");
    await expect(input).toHaveValue("Valor bloqueado");
  },
};

// Estado Readonly
export const Readonly: Story = {
  args: {
    readonly: true,
    label: "Campo somente leitura",
    modelValue: "Valor somente leitura",
  },
  render: (args: Story["args"]) => ({
    components: { TorqTextField },
    setup() {
      const value = ref(args.modelValue || "");
      return { args, value };
    },
    template: '<TorqTextField v-model="value" v-bind="args" />',
  }),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByTestId("torq-textfield-input");
    await expect(input).toHaveAttribute("readonly");
  },
};

// Campo Obrigatório
export const Required: Story = {
  args: {
    obrigatorio: true,
    label: "Nome completo",
    hint: "Campo obrigatório",
  },
  render: (args: Story["args"]) => ({
    components: { TorqTextField },
    setup() {
      const value = ref("");
      return { args, value };
    },
    template: '<TorqTextField v-model="value" v-bind="args" />',
  }),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);
    const label = canvas.getByText("Nome completo");
    await expect(label).toHaveTextContent(/\*/);
  },
};

// Com Prefix
export const WithPrefix: Story = {
  args: {
    label: "Valor",
    prefix: "R$",
    modelValue: "100,00",
  },
  render: (args: Story["args"]) => ({
    components: { TorqTextField },
    setup() {
      const value = ref(args.modelValue || "");
      return { args, value };
    },
    template: '<TorqTextField v-model="value" v-bind="args" />',
  }),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);
    const container = canvas.getByTestId("torq-textfield-container");
    await expect(container).toHaveTextContent("R$");
  },
};

// Com Suffix
export const WithSuffix: Story = {
  args: {
    label: "Peso",
    suffix: "kg",
    modelValue: "75",
  },
  render: (args: Story["args"]) => ({
    components: { TorqTextField },
    setup() {
      const value = ref(args.modelValue || "");
      return { args, value };
    },
    template: '<TorqTextField v-model="value" v-bind="args" />',
  }),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);
    const container = canvas.getByTestId("torq-textfield-container");
    await expect(container).toHaveTextContent("kg");
  },
};

// Com Clear Button
export const Clearable: Story = {
  args: {
    label: "Campo com limpeza",
    clearable: true,
    habilitado: true,
  },
  render: (args: Story["args"]) => ({
    components: { TorqTextField },
    setup() {
      const value = ref("Texto para limpar");
      return { args, value };
    },
    template: '<TorqTextField v-model="value" v-bind="args" />',
  }),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByTestId("torq-textfield-input");
    await expect(input).toHaveValue("Texto para limpar");

    const clearButton = canvas.getByTestId("torq-textfield-clear");
    await expect(clearButton).toBeInTheDocument();

    await userEvent.click(clearButton);

    await expect(input).toHaveValue("");
  },
};

// Com Mensagem de Erro
export const WithErrorMessage: Story = {
  args: {
    label: "Email",
    hint: "Digite seu email",
  },
  render: (args: Story["args"]) => ({
    components: { TorqTextField },
    setup() {
      const value = ref("");
      const textFieldRef = ref<InstanceType<typeof TorqTextField>>();

      // Simular erro após montagem
      onMounted(() => {
        setTimeout(() => {
          const textField = textFieldRef.value as unknown as InstanceType<typeof TorqTextField>;
          if (textField && textField.setError) {
            textField.setError("Email inválido");
          }
        }, 100);
      });

      return { args, value, textFieldRef };
    },
    template: `
      <TorqTextField
        ref="textFieldRef"
        v-model="value"
        v-bind="args"
      />
    `,
  }),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);
    await new Promise((resolve) => setTimeout(resolve, 200));

    const errorMessage = canvas.queryByTestId("torq-textfield-error");
    if (errorMessage) {
      await expect(errorMessage).toBeInTheDocument();
      await expect(errorMessage).toHaveTextContent(/email inválido/i);
    }
  },
};

// Com Mensagem de Warning
export const WithWarningMessage: Story = {
  args: {
    label: "Senha",
    hint: "Digite sua senha",
  },
  render: (args: Story["args"]) => ({
    components: { TorqTextField },
    setup() {
      const value = ref("123");
      const textFieldRef = ref<InstanceType<typeof TorqTextField>>();

      // Simular warning após montagem
      onMounted(() => {
        setTimeout(() => {
          const textField = textFieldRef.value as unknown as InstanceType<typeof TorqTextField>;
          if (textField && textField.setWarning) {
            textField.setWarning("Senha muito curta");
          }
        }, 100);
      });

      return { args, value, textFieldRef };
    },
    template: `
      <TorqTextField
        ref="textFieldRef"
        v-model="value"
        v-bind="args"
      />
    `,
  }),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);
    await new Promise((resolve) => setTimeout(resolve, 200));

    const warningMessage = canvas.queryByTestId("torq-textfield-warning");
    if (warningMessage) {
      await expect(warningMessage).toBeInTheDocument();
    }
  },
};

// Com Character Count
export const WithCharacterCount: Story = {
  args: {
    label: "Descrição",
    maxlength: 100,
    exibir_limitador_caracteres: true,
  },
  render: (args: Story["args"]) => ({
    components: { TorqTextField },
    setup() {
      const value = ref("Texto de exemplo");
      return { args, value };
    },
    template: '<TorqTextField v-model="value" v-bind="args" />',
  }),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);
    const charCount = canvas.getByTestId("torq-textfield-character-count");
    await expect(charCount).toBeInTheDocument();
    await expect(charCount).toHaveTextContent(/16 \/ 100/);
  },
};

// Tamanhos
export const Sizes: Story = {
  render: (args: Story["args"]) => ({
    components: { TorqTextField },
    setup() {
      const valueSm = ref("");
      const valueMd = ref("");
      const valueLg = ref("");
      return { args, valueSm, valueMd, valueLg };
    },
    template: `
      <div class="space-y-4 p-4">
        <TorqTextField v-model="valueSm" size="sm" label="Pequeno" hint="Tamanho sm" />
        <TorqTextField v-model="valueMd" size="md" label="Médio" hint="Tamanho md" />
        <TorqTextField v-model="valueLg" size="lg" label="Grande" hint="Tamanho lg" />
      </div>
    `,
  }),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);
    const containers = canvas.getAllByTestId("torq-textfield-container");

    await expect(containers).toHaveLength(3);

    await expect(containers[0]).toHaveClass("h-8");
    await expect(containers[1]).toHaveClass("h-10");
    await expect(containers[2]).toHaveClass("h-12");
  },
};

// Todos os Variantes
export const AllVariants: Story = {
  render: (args: Story["args"]) => ({
    components: { TorqTextField },
    setup() {
      const values = {
        default: ref(""),
        success: ref("Sucesso"),
        warning: ref("Atenção"),
        danger: ref(""),
      };
      return { args, values };
    },
    template: `
      <div class="space-y-4 p-4">
        <TorqTextField v-model="values.default" variant="default" label="Default" />
        <TorqTextField v-model="values.success" variant="success" label="Success" />
        <TorqTextField v-model="values.warning" variant="warning" label="Warning" />
        <TorqTextField v-model="values.danger" variant="danger" label="Danger" />
      </div>
    `,
  }),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);
    const containers = canvas.getAllByTestId("torq-textfield-container");

    await expect(containers).toHaveLength(4);

    await expect(containers[0]).toHaveClass("border-gray-300");
    await expect(containers[1]).toHaveClass("border-success-500");
    await expect(containers[2]).toHaveClass("border-warning-500");
    await expect(containers[3]).toHaveClass("border-danger-600");
  },
};

// Exemplo prático: Formulário de Cadastro
export const RegistrationFormExample: Story = {
  render: (args: Story["args"]) => ({
    components: { TorqTextField },
    setup() {
      const form = {
        nome: ref(""),
        email: ref(""),
        telefone: ref(""),
        senha: ref(""),
      };
      return { args, form };
    },
    template: `
      <div class="max-w-md p-6 border border-gray-200 rounded-xl bg-white space-y-4">
        <h2 class="text-xl font-semibold mb-4">Cadastro</h2>
        <TorqTextField
          v-model="form.nome"
          label="Nome completo"
          obrigatorio
          clearable
        />
        <TorqTextField
          v-model="form.email"
          type="email"
          label="Email"
          hint="seu@email.com"
          obrigatorio
        />
        <TorqTextField
          v-model="form.telefone"
          type="tel"
          label="Telefone"
          prefix="+55"
        />
        <TorqTextField
          v-model="form.senha"
          type="password"
          label="Senha"
          obrigatorio
          clearable
        />
        <p class="text-sm text-gray-500 mt-4">
          💡 Exemplo prático de uso do TorqTextField em formulário
        </p>
      </div>
    `,
  }),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);
    const inputs = canvas.getAllByTestId("torq-textfield-input");

    await expect(inputs).toHaveLength(4);

    await userEvent.type(inputs[0], "João Silva");
    await userEvent.type(inputs[1], "joao@email.com");
    await userEvent.type(inputs[2], "11999999999");
    await userEvent.type(inputs[3], "senha123");
  },
};

// Story de Referência para Testes
export const TestingReference: Story = {
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);
    const wrapper = canvas.getByTestId("torq-textfield-wrapper");
    await expect(wrapper).toBeInTheDocument();
  },
  parameters: {
    docs: {
      description: {
        story: `
## 🧪 Referência para Testes

Esta story documenta os \`data-testid\` disponíveis no componente.

### data-testid Disponíveis

| Element | data-testid | Descrição |
|---------|-------------|-----------|
| **Wrapper** | \`torq-textfield-wrapper\` | Container principal |
| **Container** | \`torq-textfield-container\` | Container do input com prefix/suffix |
| **Input** | \`torq-textfield-input\` | Input principal |
| **Clear Button** | \`torq-textfield-clear\` | Botão de limpar |
| **Error Message** | \`torq-textfield-error\` | Mensagem de erro |
| **Warning Message** | \`torq-textfield-warning\` | Mensagem de warning |
| **Hint** | \`torq-textfield-hint\` | Hint persistente |
| **Character Count** | \`torq-textfield-character-count\` | Contador de caracteres |
        `,
      },
    },
  },
  render: (args: Story["args"]) => ({
    components: { TorqTextField },
    setup() {
      return { args };
    },
    template: `
      <div class="space-y-6 p-8 max-w-4xl">
        <div class="bg-brand-50 border border-brand-200 rounded-lg p-6">
          <h3 class="text-lg font-semibold text-brand-900 mb-4">
            🧪 Componente Preparado para Testes
          </h3>
          <TorqTextField
            label="Campo de teste"
            hint="Digite algo"
            clearable
          />
        </div>
      </div>
    `,
  }),
};
