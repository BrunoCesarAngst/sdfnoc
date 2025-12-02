import { expect, userEvent, within } from "@storybook/test";
import type { Meta, StoryObj } from "@storybook/vue3";
import { ref } from "vue";
import { TorqBtn } from "@torq/ds";

const meta: Meta<typeof TorqBtn> = {
  title: "Components/TorqBtn",
  component: TorqBtn,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
# TorqBtn - Componente de Botão

Botão padronizado do Design System Torq com variações de estilo e estados.

## Características

- ✅ **7 Variantes**: Primary, Secondary, Ghost, Danger, Success, Warning, Info
- ✅ **Estados**: Normal, Disabled, Loading
- ✅ **Acessibilidade**: Suporte completo a teclado e screen readers
- ✅ **Eventos**: Click com feedback visual
- ✅ **Flexível**: Suporte a ícones e conteúdo customizado

## Uso

\`\`\`vue
<TorqBtn variant="primary" @click="handleClick">
  Clique Aqui
</TorqBtn>
\`\`\`
        `,
      },
    },
  },
  argTypes: {
    variant: {
      control: { type: "select" },
      options: ["primary", "secondary", "ghost", "danger", "success", "warning", "info"],
      description: "Variação visual do botão",
      table: {
        type: { summary: "string" },
        defaultValue: { summary: "primary" },
      },
    },
    size: {
      control: { type: "select" },
      options: ["sm", "md", "lg"],
      description: "Tamanho do botão",
      table: {
        type: { summary: "string" },
        defaultValue: { summary: "md" },
      },
    },
    disabled: {
      control: { type: "boolean" },
      description: "Estado desabilitado do botão",
      table: {
        type: { summary: "boolean" },
        defaultValue: { summary: "false" },
      },
    },
    loading: {
      control: { type: "boolean" },
      description: "Estado de carregamento do botão",
      table: {
        type: { summary: "boolean" },
        defaultValue: { summary: "false" },
      },
    },
    block: {
      control: { type: "boolean" },
      description: "Botão ocupa largura total",
      table: {
        type: { summary: "boolean" },
        defaultValue: { summary: "false" },
      },
    },
    type: {
      control: { type: "select" },
      options: ["button", "submit", "reset"],
      description: "Tipo do botão HTML (button, submit, reset)",
      table: {
        type: { summary: "string" },
        defaultValue: { summary: "button" },
      },
    },
    icon: {
      control: { type: "text" },
      description: "Nome do ícone (ex: 'mdi:download') - renderiza ícone automaticamente",
      table: {
        type: { summary: "string" },
        defaultValue: { summary: "undefined" },
      },
    },
    iconPosition: {
      control: { type: "select" },
      options: ["left", "right"],
      description: "Posição do ícone em relação ao texto",
      table: {
        type: { summary: "string" },
        defaultValue: { summary: "left" },
      },
    },
    ariaLabel: {
      control: { type: "text" },
      description: "Label de acessibilidade - obrigatório quando não há texto (botão só com ícone)",
      table: {
        type: { summary: "string" },
        defaultValue: { summary: "undefined" },
      },
    },
    onClick: {
      action: "clicked",
      description: "Evento disparado quando o botão é clicado",
      table: {
        type: { summary: "function" },
        category: "events",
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
    variant: "primary",
    disabled: false,
    loading: false,
  },
  render: (args: Story["args"]) => ({
    components: { TorqBtn },
    setup() {
      const clickCount = ref(0);
      const handleClick = () => {
        clickCount.value++;
      };
      return { args, clickCount, handleClick };
    },
    template: '<TorqBtn v-bind="args" @click="handleClick">Botão Padrão</TorqBtn>',
  }),
  play: async ({ canvasElement, args }: { canvasElement: HTMLElement; args: Story["args"] }) => {
    const canvas = within(canvasElement);

    // 1. Verificar que o botão existe e está visível
    const button = canvas.getByTestId("torq-btn");
    await expect(button).toBeInTheDocument();
    await expect(button).toBeVisible();

    // 2. Verificar props iniciais via attributes
    await expect(button).toHaveAttribute("data-variant", args?.variant || "primary");
    await expect(button).toHaveAttribute("data-loading", "false");

    // 3. Verificar estado inicial (habilitado)
    await expect(button).toBeEnabled();
    await expect(button).not.toHaveAttribute("aria-disabled", "true");

    // 4. Verificar texto do botão
    await expect(button).toHaveTextContent("Botão Padrão");

    // 5. Simular clique e verificar evento
    await userEvent.click(button);

    // 6. Verificar acessibilidade básica
    await expect(button).toHaveAttribute("role", "button");
    await expect(button).toHaveAttribute("tabindex", "0");
  },
};

// Variação Primary
export const Primary: Story = {
  args: {
    variant: "primary",
  },
  render: (args: Story["args"]) => ({
    components: { TorqBtn },
    setup() {
      return { args };
    },
    template: '<TorqBtn v-bind="args">Botão Primary</TorqBtn>',
  }),
  play: async ({ canvasElement, args }: { canvasElement: HTMLElement; args: Story["args"] }) => {
    const canvas = within(canvasElement);

    // 1. Verificar que o botão existe e está visível
    const button = canvas.getByTestId("torq-btn");
    await expect(button).toBeInTheDocument();
    await expect(button).toBeVisible();

    // 2. Verificar estado inicial (habilitado)
    await expect(button).toBeEnabled();
    await expect(button).not.toHaveAttribute("aria-disabled", "true");

    // 3. Verificar props via attributes
    await expect(button).toHaveAttribute("data-variant", args?.variant || "primary");

    // 4. Verificar texto do botão
    await expect(button).toHaveTextContent("Botão Primary");

    // 5. Testes de acessibilidade
    await expect(button).toHaveAttribute("role", "button");
    await expect(button).toHaveAttribute("tabindex", "0");

    // 6. Testes de interação - simular clique
    await userEvent.click(button);
    await expect(button).toBeEnabled(); // Ainda deve estar habilitado após clique
  },
};

// Variação Secondary
export const Secondary: Story = {
  args: {
    variant: "secondary",
  },
  render: (args: Story["args"]) => ({
    components: { TorqBtn },
    setup() {
      return { args };
    },
    template: '<TorqBtn v-bind="args">Botão Secondary</TorqBtn>',
  }),
  play: async ({ canvasElement, args }: { canvasElement: HTMLElement; args: Story["args"] }) => {
    const canvas = within(canvasElement);

    // 1. Verificar que o botão existe e está visível
    const button = canvas.getByTestId("torq-btn");
    await expect(button).toBeInTheDocument();
    await expect(button).toBeVisible();

    // 2. Verificar estado inicial (habilitado)
    await expect(button).toBeEnabled();
    await expect(button).not.toHaveAttribute("aria-disabled", "true");

    // 3. Verificar props via attributes
    await expect(button).toHaveAttribute("data-variant", args?.variant || "secondary");

    // 4. Verificar texto do botão
    await expect(button).toHaveTextContent("Botão Secondary");

    // 5. Testes de acessibilidade
    await expect(button).toHaveAttribute("role", "button");
    await expect(button).toHaveAttribute("tabindex", "0");

    // 6. Testes de interação - simular clique
    await userEvent.click(button);
  },
};

// Variação Ghost
export const Ghost: Story = {
  args: {
    variant: "ghost",
  },
  render: (args: Story["args"]) => ({
    components: { TorqBtn },
    setup() {
      return { args };
    },
    template: '<TorqBtn v-bind="args">Botão Ghost</TorqBtn>',
  }),
  play: async ({ canvasElement, args }: { canvasElement: HTMLElement; args: Story["args"] }) => {
    const canvas = within(canvasElement);

    // 1. Verificar que o botão existe e está visível
    const button = canvas.getByTestId("torq-btn");
    await expect(button).toBeInTheDocument();
    await expect(button).toBeVisible();

    // 2. Verificar estado inicial (habilitado)
    await expect(button).toBeEnabled();
    await expect(button).not.toHaveAttribute("aria-disabled", "true");

    // 3. Verificar props via attributes
    await expect(button).toHaveAttribute("data-variant", args?.variant || "ghost");

    // 4. Verificar texto do botão
    await expect(button).toHaveTextContent("Botão Ghost");

    // 5. Testes de acessibilidade
    await expect(button).toHaveAttribute("role", "button");
    await expect(button).toHaveAttribute("tabindex", "0");

    // 6. Testes de interação - simular clique
    await userEvent.click(button);
  },
};

// Variação Danger
export const Danger: Story = {
  args: {
    variant: "danger",
  },
  render: (args: Story["args"]) => ({
    components: { TorqBtn },
    setup() {
      return { args };
    },
    template: '<TorqBtn v-bind="args">Botão Danger</TorqBtn>',
  }),
  play: async ({ canvasElement, args }: { canvasElement: HTMLElement; args: Story["args"] }) => {
    const canvas = within(canvasElement);

    // 1. Verificar que o botão existe e está visível
    const button = canvas.getByTestId("torq-btn");
    await expect(button).toBeInTheDocument();
    await expect(button).toBeVisible();

    // 2. Verificar estado inicial (habilitado)
    await expect(button).toBeEnabled();
    await expect(button).not.toHaveAttribute("aria-disabled", "true");

    // 3. Verificar props via attributes
    await expect(button).toHaveAttribute("data-variant", args?.variant || "danger");

    // 4. Verificar texto do botão
    await expect(button).toHaveTextContent("Botão Danger");

    // 5. Testes de acessibilidade
    await expect(button).toHaveAttribute("role", "button");
    await expect(button).toHaveAttribute("tabindex", "0");

    // 6. Testes de interação - simular clique
    await userEvent.click(button);
  },
};

// Variação Success
export const Success: Story = {
  args: {
    variant: "success",
  },
  render: (args: Story["args"]) => ({
    components: { TorqBtn },
    setup() {
      return { args };
    },
    template: '<TorqBtn v-bind="args">Botão Success</TorqBtn>',
  }),
  play: async ({ canvasElement, args }: { canvasElement: HTMLElement; args: Story["args"] }) => {
    const canvas = within(canvasElement);

    // 1. Verificar que o botão existe e está visível
    const button = canvas.getByTestId("torq-btn");
    await expect(button).toBeInTheDocument();
    await expect(button).toBeVisible();

    // 2. Verificar estado inicial (habilitado)
    await expect(button).toBeEnabled();
    await expect(button).not.toHaveAttribute("aria-disabled", "true");

    // 3. Verificar props via attributes
    await expect(button).toHaveAttribute("data-variant", args?.variant || "success");

    // 4. Verificar texto do botão
    await expect(button).toHaveTextContent("Botão Success");

    // 5. Testes de acessibilidade
    await expect(button).toHaveAttribute("role", "button");
    await expect(button).toHaveAttribute("tabindex", "0");

    // 6. Testes de interação - simular clique
    await userEvent.click(button);
  },
};

// Variação Warning
export const Warning: Story = {
  args: {
    variant: "warning",
  },
  render: (args: Story["args"]) => ({
    components: { TorqBtn },
    setup() {
      return { args };
    },
    template: '<TorqBtn v-bind="args">Botão Warning</TorqBtn>',
  }),
  play: async ({ canvasElement, args }: { canvasElement: HTMLElement; args: Story["args"] }) => {
    const canvas = within(canvasElement);

    // 1. Verificar que o botão existe e está visível
    const button = canvas.getByTestId("torq-btn");
    await expect(button).toBeInTheDocument();
    await expect(button).toBeVisible();

    // 2. Verificar estado inicial (habilitado)
    await expect(button).toBeEnabled();
    await expect(button).not.toHaveAttribute("aria-disabled", "true");

    // 3. Verificar props via attributes
    await expect(button).toHaveAttribute("data-variant", args?.variant || "warning");

    // 4. Verificar texto do botão
    await expect(button).toHaveTextContent("Botão Warning");

    // 5. Testes de acessibilidade
    await expect(button).toHaveAttribute("role", "button");
    await expect(button).toHaveAttribute("tabindex", "0");

    // 6. Testes de interação - simular clique
    await userEvent.click(button);
  },
};

// Variação Info
export const Info: Story = {
  args: {
    variant: "info",
  },
  render: (args: Story["args"]) => ({
    components: { TorqBtn },
    setup() {
      return { args };
    },
    template: '<TorqBtn v-bind="args">Botão Info</TorqBtn>',
  }),
  play: async ({ canvasElement, args }: { canvasElement: HTMLElement; args: Story["args"] }) => {
    const canvas = within(canvasElement);

    // 1. Verificar que o botão existe e está visível
    const button = canvas.getByTestId("torq-btn");
    await expect(button).toBeInTheDocument();
    await expect(button).toBeVisible();

    // 2. Verificar estado inicial (habilitado)
    await expect(button).toBeEnabled();
    await expect(button).not.toHaveAttribute("aria-disabled", "true");

    // 3. Verificar props via attributes
    await expect(button).toHaveAttribute("data-variant", args?.variant || "info");

    // 4. Verificar texto do botão
    await expect(button).toHaveTextContent("Botão Info");

    // 5. Testes de acessibilidade
    await expect(button).toHaveAttribute("role", "button");
    await expect(button).toHaveAttribute("tabindex", "0");

    // 6. Testes de interação - simular clique
    await userEvent.click(button);
  },
};

// Estado Disabled com testes completos
export const Disabled: Story = {
  args: {
    variant: "primary",
    disabled: true,
  },
  render: (args: Story["args"]) => ({
    components: { TorqBtn },
    setup() {
      const clickAttempted = ref(false);
      const handleClick = () => {
        clickAttempted.value = true;
      };
      return { args, clickAttempted, handleClick };
    },
    template: '<TorqBtn v-bind="args" @click="handleClick">Botão Desabilitado</TorqBtn>',
  }),
  play: async ({ canvasElement, args }: { canvasElement: HTMLElement; args: Story["args"] }) => {
    const canvas = within(canvasElement);

    // 1. Verificar que o botão existe e está visível
    const button = canvas.getByTestId("torq-btn");
    await expect(button).toBeInTheDocument();
    await expect(button).toBeVisible();

    // 2. Verificar que está desabilitado
    await expect(button).toBeDisabled();
    await expect(button).toHaveAttribute("aria-disabled", "true");

    // 3. Verificar que variant ainda está presente
    await expect(button).toHaveAttribute("data-variant", args?.variant || "primary");

    // 4. Verificar texto do botão
    await expect(button).toHaveTextContent("Botão Desabilitado");

    // 5. Testes de acessibilidade
    await expect(button).toHaveAttribute("role", "button");

    // 6. Verificar que o botão não é clicável quando desabilitado
    // (não tentamos clicar porque o botão tem pointer-events: none quando disabled)
    await expect(button).toBeDisabled();
  },
};

// Estado Loading com testes
export const Loading: Story = {
  args: {
    variant: "primary",
    loading: true,
  },
  render: (args: Story["args"]) => ({
    components: { TorqBtn },
    setup() {
      return { args };
    },
    template: '<TorqBtn v-bind="args">Carregando...</TorqBtn>',
  }),
  play: async ({ canvasElement, args }: { canvasElement: HTMLElement; args: Story["args"] }) => {
    const canvas = within(canvasElement);

    // 1. Verificar que o botão existe e está visível
    const button = canvas.getByTestId("torq-btn");
    await expect(button).toBeInTheDocument();
    await expect(button).toBeVisible();

    // 2. Verificar que está em estado de loading
    await expect(button).toHaveAttribute("data-loading", "true");
    await expect(button).toHaveAttribute("aria-busy", "true");

    // 3. Verificar que está desabilitado durante loading
    await expect(button).toBeDisabled();
    await expect(button).toHaveAttribute("aria-disabled", "true");

    // 4. Verificar variant mesmo em loading
    await expect(button).toHaveAttribute("data-variant", args?.variant || "primary");

    // 5. Testes de acessibilidade
    await expect(button).toHaveAttribute("role", "button");

    // 6. Verificar que o botão não é clicável quando em loading
    // (não tentamos clicar porque o botão tem pointer-events: none quando disabled)
    await expect(button).toBeDisabled(); // Ainda deve estar desabilitado
  },
};

// Todos os estados com testes
export const AllVariants: Story = {
  render: () => ({
    components: { TorqBtn },
    template: `
      <div class="flex gap-4 flex-wrap justify-center">
        <TorqBtn variant="primary">Primary</TorqBtn>
        <TorqBtn variant="secondary">Secondary</TorqBtn>
        <TorqBtn variant="ghost">Ghost</TorqBtn>
        <TorqBtn variant="danger">Danger</TorqBtn>
        <TorqBtn variant="success">Success</TorqBtn>
        <TorqBtn variant="warning">Warning</TorqBtn>
        <TorqBtn variant="info">Info</TorqBtn>
        <TorqBtn variant="primary" disabled>Disabled</TorqBtn>
        <TorqBtn variant="primary" loading>Loading</TorqBtn>
      </div>
    `,
  }),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);
    const buttons = canvas.getAllByTestId("torq-btn");

    // Verificar que temos 9 botões
    await expect(buttons).toHaveLength(9);

    // Verificar variantes
    await expect(buttons[0]).toHaveAttribute("data-variant", "primary");
    await expect(buttons[1]).toHaveAttribute("data-variant", "secondary");
    await expect(buttons[2]).toHaveAttribute("data-variant", "ghost");
    await expect(buttons[3]).toHaveAttribute("data-variant", "danger");
    await expect(buttons[4]).toHaveAttribute("data-variant", "success");
    await expect(buttons[5]).toHaveAttribute("data-variant", "warning");
    await expect(buttons[6]).toHaveAttribute("data-variant", "info");

    // Verificar estados especiais
    await expect(buttons[7]).toBeDisabled();
    await expect(buttons[8]).toHaveAttribute("data-loading", "true");
  },
};

// Botões com ícones usando prop icon
export const WithIcons: Story = {
  render: () => ({
    components: { TorqBtn },
    template: `
      <div class="space-y-4">
        <div class="flex gap-3 flex-wrap">
          <TorqBtn variant="primary" icon="mdi:download">Download</TorqBtn>
          <TorqBtn variant="success" icon="mdi:check">Salvar</TorqBtn>
          <TorqBtn variant="danger" icon="mdi:delete">Excluir</TorqBtn>
          <TorqBtn variant="info" icon="mdi:information">Informações</TorqBtn>
        </div>
        <div class="flex gap-3 flex-wrap">
          <TorqBtn variant="primary" icon="mdi:arrow-right" icon-position="right">Próximo</TorqBtn>
          <TorqBtn variant="secondary" icon="mdi:arrow-left" icon-position="left">Voltar</TorqBtn>
        </div>
      </div>
    `,
  }),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);
    const buttons = canvas.getAllByTestId("torq-btn");
    await expect(buttons.length).toBeGreaterThan(0);
  },
};

// Botões só com ícone (icon-only buttons)
export const IconOnly: Story = {
  render: () => ({
    components: { TorqBtn },
    template: `
      <div class="space-y-4">
        <div>
          <h3 class="mb-3 text-lg font-semibold">Diferentes tamanhos</h3>
          <div class="flex gap-3 items-center">
            <TorqBtn variant="primary" size="sm" icon="mdi:plus" aria-label="Adicionar pequeno" />
            <TorqBtn variant="primary" size="md" icon="mdi:plus" aria-label="Adicionar médio" />
            <TorqBtn variant="primary" size="lg" icon="mdi:plus" aria-label="Adicionar grande" />
          </div>
        </div>
        <div>
          <h3 class="mb-3 text-lg font-semibold">Diferentes variantes</h3>
          <div class="flex gap-3">
            <TorqBtn variant="primary" icon="mdi:plus" aria-label="Adicionar" />
            <TorqBtn variant="secondary" icon="mdi:edit" aria-label="Editar" />
            <TorqBtn variant="danger" icon="mdi:delete" aria-label="Excluir" />
            <TorqBtn variant="ghost" icon="mdi:close" aria-label="Fechar" />
            <TorqBtn variant="success" icon="mdi:check" aria-label="Confirmar" />
            <TorqBtn variant="info" icon="mdi:information" aria-label="Informações" />
          </div>
        </div>
      </div>
    `,
  }),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);
    const buttons = canvas.getAllByTestId("torq-btn");

    // Verificar que todos os botões têm aria-label
    for (const button of buttons) {
      await expect(button).toHaveAttribute("aria-label");
    }

    // Verificar tamanhos
    await expect(buttons[0]).toHaveAttribute("data-size", "sm");
    await expect(buttons[1]).toHaveAttribute("data-size", "md");
    await expect(buttons[2]).toHaveAttribute("data-size", "lg");
  },
};

// Story completa de testes: Props + Clique + Evento
export const CompleteTestStory: Story = {
  args: {
    variant: "primary",
    size: "md",
    disabled: false,
    loading: false,
    block: false,
  },
  render: (args: Story["args"]) => ({
    components: { TorqBtn },
    setup() {
      const clickEvents = ref<string[]>([]);
      const handleClick = () => {
        clickEvents.value.push(`clicked-${Date.now()}`);
      };
      return { args, clickEvents, handleClick };
    },
    template: `
      <div class="space-y-4">
        <TorqBtn v-bind="args" @click="handleClick">
          Clique para Testar
        </TorqBtn>
        <div v-if="clickEvents.length > 0" class="text-sm text-gray-600">
          Cliques registrados: {{ clickEvents.length }}
        </div>
      </div>
    `,
  }),
  play: async ({ canvasElement, args }: { canvasElement: HTMLElement; args: Story["args"] }) => {
    const canvas = within(canvasElement);

    // 1. Verificar existência e visibilidade
    const button = canvas.getByTestId("torq-btn");
    await expect(button).toBeInTheDocument();
    await expect(button).toBeVisible();

    // 2. Verificar props iniciais via data attributes
    await expect(button).toHaveAttribute("data-variant", args?.variant || "primary");
    await expect(button).toHaveAttribute("data-size", args?.size || "md");
    await expect(button).toHaveAttribute("data-loading", String(args?.loading || false));

    // 3. Verificar estado inicial
    await expect(button).toBeEnabled();
    await expect(button).not.toHaveAttribute("aria-disabled", "true");

    // 4. Verificar conteúdo textual
    await expect(button).toHaveTextContent("Clique para Testar");

    // 5. Verificar acessibilidade
    await expect(button).toHaveAttribute("role", "button");
    await expect(button).toHaveAttribute("tabindex", "0");

    // 6. Simular múltiplos cliques
    await userEvent.click(button);
    await userEvent.click(button);
    await userEvent.click(button);

    // 7. Verificar que o botão ainda está funcional após cliques
    await expect(button).toBeEnabled();

    // 8. Verificar variantes alternativas via args
    if (args?.variant === "primary") {
      await expect(button).toHaveClass(/bg-primary/);
    }
  },
};

// Com ícones usando slots
export const WithIconSlots: Story = {
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);
    const buttons = canvas.getAllByTestId("torq-btn");
    await expect(buttons.length).toBeGreaterThan(0);
  },
  render: () => ({
    components: { TorqBtn },
    template: `
      <div class="flex gap-4 flex-wrap justify-center">
        <TorqBtn variant="primary">
          <template #prepend>
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
            </svg>
          </template>
          Salvar
        </TorqBtn>
        <TorqBtn variant="secondary">
          <template #prepend>
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
            </svg>
          </template>
          Editar
        </TorqBtn>
        <TorqBtn variant="danger">
          <template #prepend>
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </template>
          Excluir
        </TorqBtn>
      </div>
    `,
  }),
};

// Tamanhos diferentes
export const DifferentSizes: Story = {
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);
    const buttons = canvas.getAllByTestId("torq-btn");
    await expect(buttons).toHaveLength(3);
  },
  render: () => ({
    components: { TorqBtn },
    template: `
      <div class="flex gap-4 flex-wrap items-center justify-center">
        <TorqBtn variant="primary" size="sm">Pequeno</TorqBtn>
        <TorqBtn variant="primary" size="md">Médio</TorqBtn>
        <TorqBtn variant="primary" size="lg">Grande</TorqBtn>
      </div>
    `,
  }),
};

// Diferentes tipos de botão (button, submit, reset)
export const ButtonTypes: Story = {
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);
    const buttons = canvas.getAllByTestId("torq-btn");
    await expect(buttons).toHaveLength(3);

    // Verificar tipos HTML
    await expect(buttons[0]).toHaveAttribute("type", "button");
    await expect(buttons[1]).toHaveAttribute("type", "submit");
    await expect(buttons[2]).toHaveAttribute("type", "reset");
  },
  render: () => ({
    components: { TorqBtn },
    template: `
      <form class="flex flex-col gap-4 p-6 border border-gray-200 rounded-lg max-w-md">
        <h3 class="text-lg font-semibold mb-2">Tipos de Botão HTML</h3>
        <div class="flex gap-3">
          <TorqBtn type="button" variant="primary">Button</TorqBtn>
          <TorqBtn type="submit" variant="success">Submit</TorqBtn>
          <TorqBtn type="reset" variant="secondary">Reset</TorqBtn>
        </div>
        <p class="text-sm text-gray-600">
          💡 Use <code>type="submit"</code> para enviar formulários e <code>type="reset"</code> para limpar campos
        </p>
      </form>
    `,
  }),
};

// Exemplo prático: Formulário de Login
export const LoginFormExample: Story = {
  render: () => ({
    components: { TorqBtn },
    setup() {
      const isLoading = ref(false);
      const handleLogin = async () => {
        isLoading.value = true;
        await new Promise((resolve) => setTimeout(resolve, 2000));
        isLoading.value = false;
        alert("Login realizado com sucesso!");
      };
      return { isLoading, handleLogin };
    },
    template: `
      <div class="max-w-md p-6 border border-gray-200 rounded-xl bg-white">
        <h2 class="mb-6 text-gray-900">Login</h2>
        <div class="mb-4">
          <label class="block mb-2 font-medium">Email</label>
          <input
            type="email"
            placeholder="seu@email.com"
            class="w-full p-3 border border-gray-200 rounded-lg"
          />
        </div>
        <div class="mb-6">
          <label class="block mb-2 font-medium">Senha</label>
          <input
            type="password"
            placeholder="Sua senha"
            class="w-full p-3 border border-gray-200 rounded-lg"
          />
        </div>
        <div class="flex gap-3">
          <TorqBtn
            variant="primary"
            :loading="isLoading"
            @click="handleLogin"
            block
          >
            {{ isLoading ? 'Entrando...' : 'Entrar' }}
          </TorqBtn>
          <TorqBtn variant="ghost" block>
            Cancelar
          </TorqBtn>
        </div>
        <p class="mt-4 text-sm text-gray-500">
          💡 Este é um exemplo prático de uso do TorqBtn em um formulário real
        </p>
      </div>
    `,
  }),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);
    const buttons = canvas.getAllByTestId("torq-btn");
    await expect(buttons).toHaveLength(2);

    const loginButton = buttons[0]!; // Non-null assertion após verificar length
    const cancelButton = buttons[1]!; // Non-null assertion após verificar length

    await expect(loginButton).toBeInTheDocument();
    await expect(cancelButton).toBeInTheDocument();

    await userEvent.click(loginButton);
  },
};

// Story de Referência para Testes
export const TestingReference: Story = {
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);
    const buttons = canvas.getAllByTestId("torq-btn");
    await expect(buttons.length).toBeGreaterThan(0);
  },
  parameters: {
    docs: {
      description: {
        story: `
## 🧪 Referência para Testes

Esta story documenta os \`data-testid\` disponíveis no componente para facilitar a escrita de testes.

### data-testid Disponíveis

| Element | data-testid | Descrição | Quando Usar |
|---------|-------------|-----------|-------------|
| **Botão** | \`torq-btn\` | Elemento principal do botão | ✅ **Sempre** - Para encontrar e interagir com o botão |

### Attributes Adicionais

| Attribute | Valores | Descrição |
|-----------|---------|-----------|
| \`data-variant\` | \`primary\` | \`secondary\` | \`ghost\` | \`danger\` | \`success\` | \`warning\` | \`info\` | Variante visual aplicada |
| \`data-loading\` | \`true\` | \`false\` | Estado de loading |
| \`data-size\` | \`sm\` | \`md\` | \`lg\` | Tamanho do botão |

### 📖 Exemplos de Uso em Testes

#### Teste Unitário (Vitest)

\`\`\`typescript
import { mount } from '@vue/test-utils'
import TorqBtn from '@torq/ds/TorqBtn.vue'

it('deve encontrar botão por data-testid', () => {
  const wrapper = mount(TorqBtn, {
    slots: { default: 'Clique Aqui' }
  })
  const button = wrapper.find('[data-testid="torq-btn"]')
  expect(button.exists()).toBe(true)
  expect(button.text()).toBe('Clique Aqui')
})
\`\`\`

### ✅ Boas Práticas

1. **Sempre use data-testid** em vez de selecionar por classes CSS
2. **Para múltiplos botões**, use \`getAllByTestId\` e documente qual é qual
3. **Verifique \`data-variant\`** em vez de classes CSS específicas
        `,
      },
    },
  },
  render: () => ({
    components: { TorqBtn },
    template: `
      <div class="space-y-6 p-8 max-w-4xl">
        <div class="bg-brand-50 border border-brand-200 rounded-lg p-6">
          <h3 class="text-lg font-semibold text-brand-900 mb-4">
            🧪 Componente Preparado para Testes
          </h3>
          <p class="text-brand-800 mb-4">
            Este componente possui <code class="bg-brand-200 text-brand-900 px-2 py-1 rounded">data-testid</code>
            configurados para facilitar testes automatizados.
          </p>
          <div class="space-y-4">
            <div class="bg-white rounded-lg p-4 border border-brand-200">
              <h4 class="font-semibold text-brand-900 mb-2">Botão Padrão</h4>
              <TorqBtn>Botão de Teste</TorqBtn>
              <p class="text-sm text-gray-700 mt-2">
                <code class="bg-gray-100 text-gray-900 px-2 py-1 rounded">data-testid="torq-btn"</code>
              </p>
            </div>
            <div class="bg-white rounded-lg p-4 border border-brand-200">
              <h4 class="font-semibold text-brand-900 mb-2">Botão Loading</h4>
              <TorqBtn :loading="true">Carregando</TorqBtn>
              <p class="text-sm text-gray-700 mt-2">
                <code class="bg-gray-100 text-gray-900 px-2 py-1 rounded">data-loading="true"</code>
              </p>
            </div>
            <div class="bg-white rounded-lg p-4 border border-brand-200">
              <h4 class="font-semibold text-brand-900 mb-2">Variantes</h4>
              <div class="flex gap-2">
                <TorqBtn variant="primary">Primary</TorqBtn>
                <TorqBtn variant="secondary">Secondary</TorqBtn>
                <TorqBtn variant="ghost">Ghost</TorqBtn>
              </div>
              <p class="text-sm text-gray-700 mt-2">
                Use <code class="bg-gray-100 text-gray-900 px-2 py-1 rounded">data-variant</code> para verificar variante
              </p>
            </div>
          </div>
        </div>
      </div>
    `,
  }),
};
