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
  play: async ({ canvasElement, args }: { canvasElement: HTMLElement; args: Story["args"] }) => {
    const canvas = within(canvasElement);

    // 1. Verificar que o componente existe e está visível
    const element = canvas.getByTestId("torq-alert");
    await expect(element).toBeInTheDocument();
    await expect(element).toBeVisible();

    // 2. Verificar estado inicial (se aplicável)
    if (args.disabled) {
      await expect(element).toBeDisabled();
    } else if (args.disabled !== true) {
      await expect(element).not.toBeDisabled();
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
    const canvas = within(canvasElement);

    const element = canvas.getByTestId("torq-alert");
    await expect(element).toBeInTheDocument();
    await expect(element).toBeVisible();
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
    const canvas = within(canvasElement);

    const element = canvas.getByTestId("torq-alert");
    await expect(element).toBeInTheDocument();
    await expect(element).toBeVisible();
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
    const canvas = within(canvasElement);

    const element = canvas.getByTestId("torq-alert");
    await expect(element).toBeInTheDocument();
    await expect(element).toBeVisible();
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
    const canvas = within(canvasElement);

    const element = canvas.getByTestId("torq-alert");
    await expect(element).toBeInTheDocument();
    await expect(element).toBeVisible();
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
    const elements = canvas.getAllByTestId("torq-alert");

    await expect(elements.length).toBeGreaterThan(0);
  },
};
