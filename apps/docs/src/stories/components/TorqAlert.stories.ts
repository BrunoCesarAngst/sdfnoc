import { expect, within } from "@storybook/test";
import type { Meta, StoryObj } from "@storybook/vue3";

import { TorqAlert } from "@torq/ds";

const meta: Meta<typeof TorqAlert> = {
  title: "Components/TorqAlert",
  component: TorqAlert,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
# TorqAlert - Componente do Design System Torq

Componente Alert padronizado do Design System Torq.

## Uso

\`\`\`vue
<TorqAlert>
  Conteúdo
</TorqAlert>
\`\`\`
        `,
      },
    },
  },
  argTypes: {
    variant: {
      description: "Propriedade variant",
      table: {
        type: {
          summary: "info | success | warning | error",
        },
        defaultValue: {
          summary: '"info"',
        },
      },
      control: {
        type: "select",
        options: ["info", "success", "warning", "error"],
      },
    },
    closable: {
      description: "Propriedade closable",
      table: {
        type: {
          summary: "boolean",
        },
        defaultValue: {
          summary: "false",
        },
      },
      control: {
        type: "boolean",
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
    variant: "info",
    closable: false,
  },
  render: (args: Story["args"]) => ({
    components: { TorqAlert },
    setup() {
      return { args };
    },
    template: '<TorqAlert v-bind="args">Conteúdo</TorqAlert>',
  }),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    // 1. Verificar que o componente existe e está visível
    // Usar querySelector como fallback caso data-testid não esteja disponível
    const element =
      canvasElement.querySelector('[data-testid="torq-alert"]') ||
      canvasElement.querySelector("[data-variant]");
    expect(element).toBeTruthy();
    if (element) {
      await expect(element).toBeVisible();
    }
  },
};

// Variação Info
export const Info: Story = {
  args: {
    variant: "info",
  },
  render: (args: Story["args"]) => ({
    components: { TorqAlert },
    setup() {
      return { args };
    },
    template: '<TorqAlert v-bind="args">Info</TorqAlert>',
  }),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    // Usar querySelector como fallback caso data-testid não esteja disponível
    const element =
      canvasElement.querySelector('[data-testid="torq-alert"]') ||
      canvasElement.querySelector('[data-variant="info"]');
    expect(element).toBeTruthy();
    if (element) {
      await expect(element).toBeVisible();
      await expect(element).toHaveAttribute("data-variant", "info");
    }
  },
};

// Variação Success
export const Success: Story = {
  args: {
    variant: "success",
  },
  render: (args: Story["args"]) => ({
    components: { TorqAlert },
    setup() {
      return { args };
    },
    template: '<TorqAlert v-bind="args">Success</TorqAlert>',
  }),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    // Usar querySelector como fallback caso data-testid não esteja disponível
    const element =
      canvasElement.querySelector('[data-testid="torq-alert"]') ||
      canvasElement.querySelector('[data-variant="success"]');
    expect(element).toBeTruthy();
    if (element) {
      await expect(element).toBeVisible();
      await expect(element).toHaveAttribute("data-variant", "success");
    }
  },
};

// Variação Warning
export const Warning: Story = {
  args: {
    variant: "warning",
  },
  render: (args: Story["args"]) => ({
    components: { TorqAlert },
    setup() {
      return { args };
    },
    template: '<TorqAlert v-bind="args">Warning</TorqAlert>',
  }),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    // Usar querySelector como fallback caso data-testid não esteja disponível
    const element =
      canvasElement.querySelector('[data-testid="torq-alert"]') ||
      canvasElement.querySelector('[data-variant="warning"]');
    expect(element).toBeTruthy();
    if (element) {
      await expect(element).toBeVisible();
      await expect(element).toHaveAttribute("data-variant", "warning");
    }
  },
};

// Variação Error
export const Error: Story = {
  args: {
    variant: "error",
  },
  render: (args: Story["args"]) => ({
    components: { TorqAlert },
    setup() {
      return { args };
    },
    template: '<TorqAlert v-bind="args">Error</TorqAlert>',
  }),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    // Usar querySelector como fallback caso data-testid não esteja disponível
    const element =
      canvasElement.querySelector('[data-testid="torq-alert"]') ||
      canvasElement.querySelector('[data-variant="error"]');
    expect(element).toBeTruthy();
    if (element) {
      await expect(element).toBeVisible();
      await expect(element).toHaveAttribute("data-variant", "error");
    }
  },
};

// Todos os estados
export const AllVariants: Story = {
  render: () => ({
    components: { TorqAlert },
    template: `
      <div class="flex gap-4 flex-wrap justify-center">
        <TorqAlert variant="info">Info</TorqAlert>
        <TorqAlert variant="success">Success</TorqAlert>
        <TorqAlert variant="warning">Warning</TorqAlert>
        <TorqAlert variant="error">Error</TorqAlert>
      </div>
    `,
  }),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);
    // Buscar todos os alerts na página usando data-variant como fallback
    const elementsByTestId = canvasElement.querySelectorAll('[data-testid="torq-alert"]');
    const elements =
      elementsByTestId.length > 0
        ? elementsByTestId
        : canvasElement.querySelectorAll("[data-variant]");
    expect(elements.length).toBe(4);
    // Verificar que cada variant está presente
    await expect(canvas.getByText("Info")).toBeInTheDocument();
    await expect(canvas.getByText("Success")).toBeInTheDocument();
    await expect(canvas.getByText("Warning")).toBeInTheDocument();
    await expect(canvas.getByText("Error")).toBeInTheDocument();
  },
};
