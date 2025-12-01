import { expect, userEvent, within } from "@storybook/test";
import type { Meta, StoryObj } from "@storybook/vue3";
import { ref } from "vue";
import { TorqInput } from "@torq/ds";

const meta: Meta<typeof TorqInput> = {
  title: "Components/TorqInput",
  component: TorqInput,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
# TorqInput - Componente de Input Base

Campo de entrada de texto padronizado do Design System Torq.

## Características

- ✅ **4 Variantes**: Default, Success, Warning, Error
- ✅ **3 Tamanhos**: Small (sm), Medium (md), Large (lg)
- ✅ **Estados**: Normal, Disabled, Readonly, Required
- ✅ **Validação**: Integração com Zod, validação on blur/input
- ✅ **Acessibilidade**: Suporte completo a ARIA e navegação por teclado
- ✅ **Eventos**: Input, Change, Blur, Focus, Click
- ✅ **Slots Customizados**: Prefix, Suffix, Helper para máxima flexibilidade
- ✅ **UX Aprimorada**: Espaço fixo reservado para mensagens (sem jumps de layout)

## Uso

\`\`\`vue
<TorqInput
  v-model="valor"
  placeholder="Digite algo"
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
      options: ["default", "success", "warning", "error"],
      description: "Variante visual do input",
      table: {
        type: { summary: "string" },
        defaultValue: { summary: "default" },
      },
    },
    size: {
      control: { type: "select" },
      options: ["sm", "md", "lg"],
      description: "Tamanho do input",
      table: {
        type: { summary: "string" },
        defaultValue: { summary: "md" },
      },
    },
    type: {
      control: { type: "select" },
      options: ["text", "email", "password", "number", "tel", "url", "search"],
      description: "Tipo do input HTML",
      table: {
        type: { summary: "string" },
        defaultValue: { summary: "text" },
      },
    },
    disabled: {
      control: { type: "boolean" },
      description: "Input desabilitado",
      table: {
        type: { summary: "boolean" },
        defaultValue: { summary: "false" },
      },
    },
    readonly: {
      control: { type: "boolean" },
      description: "Input somente leitura",
      table: {
        type: { summary: "boolean" },
        defaultValue: { summary: "false" },
      },
    },
    required: {
      control: { type: "boolean" },
      description: "Campo obrigatório",
      table: {
        type: { summary: "boolean" },
        defaultValue: { summary: "false" },
      },
    },
    placeholder: {
      control: { type: "text" },
      description: "Texto placeholder",
      table: {
        type: { summary: "string" },
      },
    },
    modelValue: {
      control: { type: "text" },
      description: "Valor do input (v-model)",
      table: {
        type: { summary: "string | number | null" },
        category: "v-model",
      },
    },
    validateOnBlur: {
      control: { type: "boolean" },
      description: "Validar ao perder foco",
      table: {
        type: { summary: "boolean" },
        defaultValue: { summary: "true" },
      },
    },
    validateOnInput: {
      control: { type: "boolean" },
      description: "Validar durante digitação",
      table: {
        type: { summary: "boolean" },
        defaultValue: { summary: "false" },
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
    disabled: false,
    readonly: false,
    required: false,
    placeholder: "Digite algo...",
  },
  render: (args: Story["args"]) => ({
    components: { TorqInput },
    setup() {
      const value = ref("");
      return { args, value };
    },
    template: '<TorqInput v-model="value" v-bind="args" />',
  }),
  play: async ({ canvasElement, args }: { canvasElement: HTMLElement; args: Story["args"] }) => {
    const canvas = within(canvasElement);

    // 1. Verificar que o input existe e está visível
    const input = canvas.getByTestId("torq-input");
    await expect(input).toBeInTheDocument();
    await expect(input).toBeVisible();

    // 2. Verificar estado inicial (habilitado)
    await expect(input).toBeEnabled();
    await expect(input).not.toHaveAttribute("disabled");

    // 3. Verificar placeholder
    if (args?.placeholder) {
      await expect(input).toHaveAttribute("placeholder", args.placeholder);
    }

    // 4. Verificar tipo
    await expect(input).toHaveAttribute("type", args?.type || "text");

    // 5. Testes de acessibilidade
    await expect(input).toHaveAttribute("role", "textbox");

    // Verificar que não está required (já que args.required é false)
    if (!args?.required) {
      await expect(input).not.toHaveAttribute("aria-required", "true");
    }

    // 6. Testes de interação - simular digitação
    await userEvent.type(input, "Teste");
    await expect(input).toHaveValue("Teste");

    // 7. Testes de navegação por teclado
    await userEvent.tab(); // Sair do campo
    await new Promise((resolve) => setTimeout(resolve, 100));
  },
};

// Variante Success
export const Success: Story = {
  args: {
    variant: "success",
    placeholder: "Campo válido",
  },
  render: (args: Story["args"]) => ({
    components: { TorqInput },
    setup() {
      const value = ref("Valor válido");
      return { args, value };
    },
    template: '<TorqInput v-model="value" v-bind="args" />',
  }),
  play: async ({ canvasElement, args }: { canvasElement: HTMLElement; args: Story["args"] }) => {
    const canvas = within(canvasElement);

    // 1. Verificar que o input existe e está visível
    const input = canvas.getByTestId("torq-input");
    await expect(input).toBeInTheDocument();
    await expect(input).toBeVisible();

    // 2. Verificar estado inicial (habilitado)
    await expect(input).toBeEnabled();
    await expect(input).not.toHaveAttribute("disabled");

    // 3. Verificar placeholder
    if (args?.placeholder) {
      await expect(input).toHaveAttribute("placeholder", args.placeholder);
    }

    // 4. Verificar variante success
    await expect(input).toHaveClass(/success/);

    // 5. Testes de acessibilidade
    await expect(input).toHaveAttribute("role", "textbox");
    await expect(input).toHaveAttribute("type", args?.type || "text");

    // 6. Testes de interação - simular digitação
    await userEvent.clear(input);
    await userEvent.type(input, "Valor atualizado");
    await expect(input).toHaveValue("Valor atualizado");
  },
};

// Variante Warning
export const Warning: Story = {
  args: {
    variant: "warning",
    placeholder: "Atenção necessária",
  },
  render: (args: Story["args"]) => ({
    components: { TorqInput },
    setup() {
      const value = ref("");
      return { args, value };
    },
    template: '<TorqInput v-model="value" v-bind="args" />',
  }),
  play: async ({ canvasElement, args }: { canvasElement: HTMLElement; args: Story["args"] }) => {
    const canvas = within(canvasElement);

    // 1. Verificar que o input existe e está visível
    const input = canvas.getByTestId("torq-input");
    await expect(input).toBeInTheDocument();
    await expect(input).toBeVisible();

    // 2. Verificar estado inicial (habilitado)
    await expect(input).toBeEnabled();
    await expect(input).not.toHaveAttribute("disabled");

    // 3. Verificar placeholder
    if (args?.placeholder) {
      await expect(input).toHaveAttribute("placeholder", args.placeholder);
    }

    // 4. Verificar variante warning
    await expect(input).toHaveClass(/warning/);

    // 5. Testes de acessibilidade
    await expect(input).toHaveAttribute("role", "textbox");
    await expect(input).toHaveAttribute("type", args?.type || "text");

    // 6. Testes de interação - simular digitação
    await userEvent.type(input, "Teste warning");
    await expect(input).toHaveValue("Teste warning");
  },
};

// Variante Error
export const Error: Story = {
  args: {
    variant: "error",
    placeholder: "Campo com erro",
  },
  render: (args: Story["args"]) => ({
    components: { TorqInput },
    setup() {
      const value = ref("");
      return { args, value };
    },
    template: '<TorqInput v-model="value" v-bind="args" />',
  }),
  play: async ({ canvasElement, args }: { canvasElement: HTMLElement; args: Story["args"] }) => {
    const canvas = within(canvasElement);

    // 1. Verificar que o input existe e está visível
    const input = canvas.getByTestId("torq-input");
    await expect(input).toBeInTheDocument();
    await expect(input).toBeVisible();

    // 2. Verificar estado inicial (habilitado)
    await expect(input).toBeEnabled();
    await expect(input).not.toHaveAttribute("disabled");

    // 3. Verificar placeholder
    if (args?.placeholder) {
      await expect(input).toHaveAttribute("placeholder", args.placeholder);
    }

    // 4. Verificar variante error
    await expect(input).toHaveClass(/error/);

    // 5. Testes de acessibilidade
    await expect(input).toHaveAttribute("role", "textbox");
    await expect(input).toHaveAttribute("type", args?.type || "text");
    await expect(input).toHaveAttribute("aria-invalid", "true");

    // 6. Testes de interação - simular digitação
    await userEvent.type(input, "Teste error");
    await expect(input).toHaveValue("Teste error");
  },
};

// Estado Disabled
export const Disabled: Story = {
  args: {
    disabled: true,
    placeholder: "Campo desabilitado",
    modelValue: "Valor bloqueado",
  },
  render: (args: Story["args"]) => ({
    components: { TorqInput },
    setup() {
      const value = ref(args.modelValue || "");
      return { args, value };
    },
    template: '<TorqInput v-model="value" v-bind="args" />',
  }),
  play: async ({ canvasElement, args }: { canvasElement: HTMLElement; args: Story["args"] }) => {
    const canvas = within(canvasElement);

    // 1. Verificar que o input existe e está visível
    const input = canvas.getByTestId("torq-input");
    await expect(input).toBeInTheDocument();
    await expect(input).toBeVisible();

    // 2. Verificar estado desabilitado
    await expect(input).toBeDisabled();
    await expect(input).toHaveAttribute("disabled");

    // 3. Testes de acessibilidade para estado disabled
    await expect(input).toHaveAttribute("role", "textbox");
    await expect(input).toHaveAttribute("aria-disabled", "true");

    // 4. Verificar placeholder se existir
    if (args?.placeholder) {
      await expect(input).toHaveAttribute("placeholder", args.placeholder);
    }

    // 5. Testes de interação - tentar digitar (não deve funcionar)
    await userEvent.type(input, "Teste");
    await expect(input).toHaveValue("Valor bloqueado");
  },
};

// Estado Readonly
export const Readonly: Story = {
  args: {
    readonly: true,
    modelValue: "Valor somente leitura",
  },
  render: (args: Story["args"]) => ({
    components: { TorqInput },
    setup() {
      const value = ref(args.modelValue || "");
      return { args, value };
    },
    template: '<TorqInput v-model="value" v-bind="args" />',
  }),
  play: async ({ canvasElement, args }: { canvasElement: HTMLElement; args: Story["args"] }) => {
    const canvas = within(canvasElement);

    // 1. Verificar que o input existe e está visível
    const input = canvas.getByTestId("torq-input");
    await expect(input).toBeInTheDocument();
    await expect(input).toBeVisible();

    // 2. Verificar estado readonly
    await expect(input).toHaveAttribute("readonly");
    await expect(input).toBeEnabled(); // Readonly ainda está habilitado (não é disabled)

    // 3. Verificar valor inicial
    if (args.modelValue) {
      await expect(input).toHaveValue(args.modelValue);
    }

    // 4. Testes de acessibilidade
    await expect(input).toHaveAttribute("role", "textbox");
    await expect(input).toHaveAttribute("type", args?.type || "text");
    await expect(input).toHaveAttribute("aria-readonly", "true");

    // 5. Testes de interação - tentar digitar (não deve alterar valor)
    const initialValue = (input as HTMLInputElement).value;
    await userEvent.type(input, "Tentativa de alterar");
    await expect(input).toHaveValue(initialValue);
  },
};

// Estado Required
export const Required: Story = {
  args: {
    required: true,
    placeholder: "Campo obrigatório *",
  },
  render: (args: Story["args"]) => ({
    components: { TorqInput },
    setup() {
      const value = ref("");
      return { args, value };
    },
    template: '<TorqInput v-model="value" v-bind="args" />',
  }),
  play: async ({ canvasElement, args }: { canvasElement: HTMLElement; args: Story["args"] }) => {
    const canvas = within(canvasElement);

    // 1. Verificar que o input existe e está visível
    const input = canvas.getByTestId("torq-input");
    await expect(input).toBeInTheDocument();
    await expect(input).toBeVisible();

    // 2. Verificar estado inicial (habilitado)
    await expect(input).toBeEnabled();
    await expect(input).not.toHaveAttribute("disabled");

    // 3. Verificar placeholder
    if (args?.placeholder) {
      await expect(input).toHaveAttribute("placeholder", args.placeholder);
    }

    // 4. Verificar atributo required
    await expect(input).toHaveAttribute("required");
    await expect(input).toHaveAttribute("aria-required", "true");

    // 5. Testes de acessibilidade
    await expect(input).toHaveAttribute("role", "textbox");
    await expect(input).toHaveAttribute("type", args?.type || "text");

    // 6. Testes de interação - simular digitação e blur para validação
    await userEvent.type(input, "Valor teste");
    await expect(input).toHaveValue("Valor teste");
    await userEvent.tab(); // Sair do campo (trigger blur)
    await new Promise((resolve) => setTimeout(resolve, 200)); // Aguardar validação
  },
};

// Tamanhos
export const Sizes: Story = {
  render: () => ({
    components: { TorqInput },
    setup() {
      const valueSm = ref("");
      const valueMd = ref("");
      const valueLg = ref("");
      return { valueSm, valueMd, valueLg };
    },
    template: `
      <div class="space-y-4 p-4">
        <TorqInput v-model="valueSm" size="sm" placeholder="Pequeno (sm)" />
        <TorqInput v-model="valueMd" size="md" placeholder="Médio (md)" />
        <TorqInput v-model="valueLg" size="lg" placeholder="Grande (lg)" />
      </div>
    `,
  }),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);
    const inputs = canvas.getAllByTestId("torq-input");

    await expect(inputs).toHaveLength(3);

    await expect(inputs[0]).toHaveClass("text-sm", "h-8");
    await expect(inputs[1]).toHaveClass("text-base", "h-10");
    await expect(inputs[2]).toHaveClass("text-lg", "h-12");
  },
};

// Todos os Variantes
export const AllVariants: Story = {
  render: () => ({
    components: { TorqInput },
    setup() {
      const values = {
        default: ref(""),
        success: ref("Sucesso"),
        warning: ref("Atenção"),
        error: ref(""),
      };
      return { values };
    },
    template: `
      <div class="space-y-4 p-4">
        <TorqInput v-model="values.default" variant="default" placeholder="Default" />
        <TorqInput v-model="values.success" variant="success" placeholder="Success" />
        <TorqInput v-model="values.warning" variant="warning" placeholder="Warning" />
        <TorqInput v-model="values.error" variant="error" placeholder="Error" />
      </div>
    `,
  }),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);
    const inputs = canvas.getAllByTestId("torq-input");

    await expect(inputs).toHaveLength(4);

    await expect(inputs[0]).toHaveClass("border-gray-300");
    await expect(inputs[1]).toHaveClass("border-success-500");
    await expect(inputs[2]).toHaveClass("border-warning-500");
    await expect(inputs[3]).toHaveClass("border-danger-600");
  },
};

// Tipos de Input
export const InputTypes: Story = {
  render: () => ({
    components: { TorqInput },
    setup() {
      const values = {
        text: ref(""),
        email: ref(""),
        password: ref(""),
        number: ref(""),
        tel: ref(""),
        url: ref(""),
        search: ref(""),
      };
      return { values };
    },
    template: `
      <div class="space-y-4 p-4 max-w-md">
        <TorqInput v-model="values.text" type="text" placeholder="Texto" />
        <TorqInput v-model="values.email" type="email" placeholder="Email" />
        <TorqInput v-model="values.password" type="password" placeholder="Senha" />
        <TorqInput v-model="values.number" type="number" placeholder="Número" />
        <TorqInput v-model="values.tel" type="tel" placeholder="Telefone" />
        <TorqInput v-model="values.url" type="url" placeholder="URL" />
        <TorqInput v-model="values.search" type="search" placeholder="Buscar" />
      </div>
    `,
  }),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);
    const inputs = canvas.getAllByTestId("torq-input");

    await expect(inputs).toHaveLength(7);

    await expect(inputs[0]).toHaveAttribute("type", "text");
    await expect(inputs[1]).toHaveAttribute("type", "email");
    await expect(inputs[2]).toHaveAttribute("type", "password");
    await expect(inputs[3]).toHaveAttribute("type", "number");
  },
};

// Validação com Required
export const ValidationRequired: Story = {
  args: {
    required: true,
    validateOnBlur: true,
    placeholder: "Campo obrigatório",
  },
  render: (args: Story["args"]) => ({
    components: { TorqInput },
    setup() {
      const value = ref("");
      const error = ref("");
      const handleValidationError = (err: string) => {
        error.value = err;
      };
      const handleValidationSuccess = () => {
        error.value = "";
      };
      return { args, value, error, handleValidationError, handleValidationSuccess };
    },
    template: `
      <div class="space-y-2">
        <TorqInput
          v-model="value"
          v-bind="args"
          @validation-error="handleValidationError"
          @validation-success="handleValidationSuccess"
        />
        <div v-if="error" class="text-sm text-red-600">{{ error }}</div>
      </div>
    `,
  }),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByTestId("torq-input");

    // Focar e desfocar sem valor (deve validar)
    await userEvent.click(input);
    await userEvent.tab();

    // Verificar que erro foi exibido
    const errorMessage = canvas.queryByText(/obrigatório/i);
    await expect(errorMessage).toBeInTheDocument();
  },
};

// Exemplo prático: Formulário de Login
export const LoginFormExample: Story = {
  render: () => ({
    components: { TorqInput },
    setup() {
      const email = ref("");
      const password = ref("");
      return { email, password };
    },
    template: `
      <div class="max-w-md p-6 border border-gray-200 rounded-xl bg-white space-y-4">
        <h2 class="text-xl font-semibold mb-4">Login</h2>
        <TorqInput
          v-model="email"
          type="email"
          placeholder="seu@email.com"
          required
          validateOnBlur
        />
        <TorqInput
          v-model="password"
          type="password"
          placeholder="Sua senha"
          required
          validateOnBlur
        />
        <p class="text-sm text-gray-500 mt-4">
          💡 Exemplo prático de uso do TorqInput em formulário
        </p>
      </div>
    `,
  }),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);
    const inputs = canvas.getAllByTestId("torq-input");

    await expect(inputs).toHaveLength(2);
    await expect(inputs[0]).toHaveAttribute("type", "email");
    await expect(inputs[1]).toHaveAttribute("type", "password");

    await userEvent.type(inputs[0], "usuario@email.com");
    await userEvent.type(inputs[1], "senha123");
  },
};

// ==================== Slots Customizados ====================

// Slot Prefix Customizado
export const CustomPrefixSlot: Story = {
  parameters: {
    docs: {
      description: {
        story: `
## 🎨 Slot Prefix Customizado

Use o slot \`prefix\` para adicionar ícones, símbolos ou elementos customizados antes do input.

### Casos de Uso:
- Ícone de moeda (R$, $, €)
- Ícone de busca
- Ícone de usuário
- Qualquer elemento customizado

### Exemplo:
\`\`\`vue
<TorqInput>
  <template #prefix>
    <TorqIcon icon="mdi:currency-usd" />
  </template>
</TorqInput>
\`\`\`
        `,
      },
    },
  },
  render: () => ({
    components: { TorqInput },
    setup() {
      const value = ref("");
      return { value };
    },
    template: `
      <div class="max-w-md space-y-4">
        <TorqInput v-model="value" placeholder="Valor em dólares">
          <template #prefix>
            <span class="text-gray-600 dark:text-gray-400">$</span>
          </template>
        </TorqInput>
        <p class="text-sm text-gray-500">
          💡 O slot prefix permite customização completa do elemento antes do input
        </p>
      </div>
    `,
  }),
};

// Slot Suffix Customizado
export const CustomSuffixSlot: Story = {
  parameters: {
    docs: {
      description: {
        story: `
## 🎨 Slot Suffix Customizado

Use o slot \`suffix\` para adicionar botões, ações ou elementos customizados depois do input.

### Casos de Uso:
- Botão de calendário para date picker
- Botão de busca
- Botão de ação secundária
- Qualquer controle customizado

### Exemplo:
\`\`\`vue
<TorqInput>
  <template #suffix>
    <button @click="openCalendar">📅</button>
  </template>
</TorqInput>
\`\`\`
        `,
      },
    },
  },
  render: () => ({
    components: { TorqInput },
    setup() {
      const value = ref("");
      const openCalendar = () => {
        alert("Abrir calendário");
      };
      return { value, openCalendar };
    },
    template: `
      <div class="max-w-md space-y-4">
        <TorqInput v-model="value" placeholder="Selecione uma data">
          <template #suffix>
            <button
              @click="openCalendar"
              class="pointer-events-auto flex items-center justify-center rounded text-gray-400 transition-colors hover:text-gray-600 focus:ring-2 focus:ring-primary-500 focus:ring-offset-1 focus:outline-none dark:hover:text-gray-300"
              aria-label="Abrir calendário"
            >
              📅
            </button>
          </template>
        </TorqInput>
        <p class="text-sm text-gray-500">
          💡 O slot suffix permite adicionar controles interativos customizados
        </p>
      </div>
    `,
  }),
};

// Slot Helper Customizado
export const CustomHelperSlot: Story = {
  parameters: {
    docs: {
      description: {
        story: `
## 🎨 Slot Helper Customizado

Use o slot \`helper\` para adicionar mensagens de ajuda customizadas, formatters ou qualquer conteúdo abaixo do input.

### Casos de Uso:
- Formato de entrada (ex: "Formato: R$ 0,00")
- Mensagens dinâmicas
- Formatters visuais
- Links de ajuda

### Exemplo:
\`\`\`vue
<TorqInput>
  <template #helper>
    <span>Formato: R$ 0,00</span>
  </template>
</TorqInput>
\`\`\`
        `,
      },
    },
  },
  render: () => ({
    components: { TorqInput },
    setup() {
      const value = ref("");
      return { value };
    },
    template: `
      <div class="max-w-md space-y-4">
        <TorqInput v-model="value" placeholder="Digite o valor">
          <template #helper>
            <span class="text-sm text-gray-500">
              Formato: <strong>R$ 0,00</strong>
            </span>
          </template>
        </TorqInput>
        <p class="text-sm text-gray-500">
          💡 O slot helper permite mensagens de ajuda completamente customizadas
        </p>
      </div>
    `,
  }),
};

// Exemplo Completo: Input de Moeda com Slots
export const CurrencyInputExample: Story = {
  parameters: {
    docs: {
      description: {
        story: `
## 💰 Exemplo Completo: Input de Moeda

Demonstração de como usar múltiplos slots para criar um input de moeda completo com formatação visual.

### Características:
- Slot prefix com símbolo de moeda
- Slot helper com formato de exemplo
- Validação e formatação
        `,
      },
    },
  },
  render: () => ({
    components: { TorqInput },
    setup() {
      const value = ref("");
      return { value };
    },
    template: `
      <div class="max-w-md space-y-4">
        <TorqInput
          v-model="value"
          type="text"
          placeholder="0,00"
          label="Valor"
        >
          <template #prefix>
            <span class="text-gray-600 dark:text-gray-400 font-medium">R$</span>
          </template>
          <template #helper>
            <span class="text-sm text-gray-500">
              Formato: <strong>R$ 0,00</strong>
            </span>
          </template>
        </TorqInput>
        <div v-if="value" class="bg-gray-50 dark:bg-gray-800 p-3 rounded-lg">
          <p class="text-sm text-gray-600 dark:text-gray-400">
            Valor digitado: <strong class="text-gray-900 dark:text-gray-100">{{ value }}</strong>
          </p>
        </div>
      </div>
    `,
  }),
};

// Exemplo Completo: Input de Data com Botão
export const DateInputExample: Story = {
  parameters: {
    docs: {
      description: {
        story: `
## 📅 Exemplo Completo: Input de Data

Demonstração de como usar o slot suffix para adicionar um botão de calendário.

### Características:
- Slot suffix com botão de calendário
- Placeholder formatado
- Ação customizada no botão
        `,
      },
    },
  },
  render: () => ({
    components: { TorqInput },
    setup() {
      const value = ref("");
      const openCalendar = () => {
        alert("Abrir seletor de data");
      };
      return { value, openCalendar };
    },
    template: `
      <div class="max-w-md space-y-4">
        <TorqInput
          v-model="value"
          type="text"
          placeholder="DD/MM/AAAA"
          label="Data de Nascimento"
        >
          <template #suffix>
            <button
              @click="openCalendar"
              class="pointer-events-auto flex items-center justify-center rounded text-gray-400 transition-colors hover:text-gray-600 focus:ring-2 focus:ring-primary-500 focus:ring-offset-1 focus:outline-none dark:hover:text-gray-300"
              aria-label="Abrir calendário"
              type="button"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </button>
          </template>
          <template #helper>
            <span class="text-sm text-gray-500">
              Clique no ícone para selecionar uma data
            </span>
          </template>
        </TorqInput>
      </div>
    `,
  }),
};

// Story de Referência para Testes
export const TestingReference: Story = {
  parameters: {
    docs: {
      description: {
        story: `
## 🧪 Referência para Testes

Esta story documenta os \`data-testid\` disponíveis no componente para facilitar a escrita de testes.

### data-testid Disponíveis

| Element | data-testid | Descrição | Quando Usar |
|---------|-------------|-----------|-------------|
| **Input** | \`torq-input\` | Elemento principal do input | ✅ **Sempre** - Para encontrar e interagir com o input |

### Attributes Adicionais

| Attribute | Valores | Descrição |
|-----------|---------|-----------|
| \`type\` | \`text\` | \`email\` | \`password\` | \`number\` | \`tel\` | \`url\` | \`search\` | Tipo do input HTML |
| \`aria-required\` | \`true\` | \`false\` | Campo obrigatório |
| \`aria-invalid\` | \`true\` | \`false\` | Campo com erro |

### 📖 Exemplos de Uso em Testes

#### Teste com Testing Library

\`\`\`typescript
import { render } from '@testing-library/vue'
import TorqInput from '@torq/ds/TorqInput.vue'

it('deve encontrar input por data-testid', () => {
  const { getByTestId } = render(TorqInput)
  const input = getByTestId('torq-input')
  expect(input).toBeInTheDocument()
})
\`\`\`
        `,
      },
    },
  },
  render: () => ({
    components: { TorqInput },
    template: `
      <div class="space-y-6 p-8 max-w-4xl">
        <div class="bg-brand-50 border border-brand-200 rounded-lg p-6">
          <h3 class="text-lg font-semibold text-brand-900 mb-4">
            🧪 Componente Preparado para Testes
          </h3>
          <TorqInput data-testid="torq-input" placeholder="Campo de teste" />
        </div>
      </div>
    `,
  }),
};
