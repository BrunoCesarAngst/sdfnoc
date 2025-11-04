import { expect, within } from "@storybook/test";
import type { Meta, StoryObj } from "@storybook/vue3";
import { TorqCard } from "@torq/ds";

const meta: Meta<typeof TorqCard> = {
  title: "Components/TorqCard",
  component: TorqCard,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
# TorqCard - Componente do Design System Torq

Componente Card padronizado do Design System Torq.

## Uso

\`\`\`vue
<TorqCard>
  Conteúdo
</TorqCard>
\`\`\`
        `,
      },
    },
  },
  argTypes: {
    title: {
      description: "Título principal do card",
      table: {
        type: {
          summary: "string",
        },
        defaultValue: {
          summary: '""',
        },
      },
      control: {
        type: "text",
      },
    },
    subtitle: {
      description: "Título principal do card",
      table: {
        type: {
          summary: "string",
        },
        defaultValue: {
          summary: '""',
        },
      },
      control: {
        type: "text",
      },
    },
    padding: {
      description: "Título principal do card",
      table: {
        type: {
          summary: "none | sm | md | lg",
        },
        defaultValue: {
          summary: '"md"',
        },
      },
      control: {
        type: "select",
        options: ["none", "sm", "md", "lg"],
      },
    },
    variant: {
      description: "Título principal do card",
      table: {
        type: {
          summary: "default | elevated | outlined",
        },
        defaultValue: {
          summary: '"default"',
        },
      },
      control: {
        type: "select",
        options: ["default", "elevated", "outlined"],
      },
    },
    clickable: {
      description: "Título principal do card",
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
    title: "",
    subtitle: "",
    padding: "md",
    variant: "default",
    clickable: false,
  },
  render: (args) => ({
    components: { TorqCard },
    setup() {
      return { args };
    },
    template: '<TorqCard v-bind="args">Conteúdo</TorqCard>',
  }),
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);

    // 1. Verificar que o componente existe e está visível
    const element = canvas.getByTestId("torq-card");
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

// Story básica com testes completos
export const Default: Story = {
  args: {
    title: "",
    subtitle: "",
    padding: "md",
    variant: "default",
    clickable: false,
  },
  render: (args) => ({
    components: { TorqCard },
    setup() {
      return { args };
    },
    template: '<TorqCard v-bind="args">Conteúdo</TorqCard>',
  }),
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);

    // 1. Verificar que o componente existe e está visível
    const element = canvas.getByTestId("torq-card");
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

// Variação Elevated
export const Elevated: Story = {
  args: {
    variant: "elevated",
  },
  render: (args) => ({
    components: { TorqCard },
    setup() {
      return { args };
    },
    template: '<TorqCard v-bind="args">Elevated</TorqCard>',
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    const element = canvas.getByTestId("torq-card");
    await expect(element).toBeInTheDocument();
    await expect(element).toBeVisible();
  },
};

// Variação Outlined
export const Outlined: Story = {
  args: {
    variant: "outlined",
  },
  render: (args) => ({
    components: { TorqCard },
    setup() {
      return { args };
    },
    template: '<TorqCard v-bind="args">Outlined</TorqCard>',
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    const element = canvas.getByTestId("torq-card");
    await expect(element).toBeInTheDocument();
    await expect(element).toBeVisible();
  },
};

// Todos os estados
export const AllVariants: Story = {
  render: () => ({
    components: { TorqCard },
    template: `
      <div class="flex gap-4 flex-wrap justify-center">
        <TorqCard variant="default">Default</TorqCard>
        <TorqCard variant="elevated">Elevated</TorqCard>
        <TorqCard variant="outlined">Outlined</TorqCard>
      </div>
    `,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const elements = canvas.getAllByTestId("torq-card");

    await expect(elements.length).toBeGreaterThan(0);
  },
};
