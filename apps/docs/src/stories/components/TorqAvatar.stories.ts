import { expect, within } from "@storybook/test";
import type { Meta, StoryObj } from "@storybook/vue3";

import { TorqAvatar } from "@torq/ds";

const meta: Meta<typeof TorqAvatar> = {
  title: "Components/TorqAvatar",
  component: TorqAvatar,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
# TorqAvatar - Componente do Design System Torq

Componente Avatar padronizado do Design System Torq.

## Uso

\`\`\`vue
<TorqAvatar>
  Conteúdo
</TorqAvatar>
\`\`\`
        `,
      },
    },
  },
  argTypes: {
    src: {
      description: "Propriedade src",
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
    alt: {
      description: "Propriedade alt",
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
    initials: {
      description: "Propriedade initials",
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
    size: {
      description: "Propriedade size",
      table: {
        type: {
          summary: "sm | md | lg | xl",
        },
        defaultValue: {
          summary: '"md"',
        },
      },
      control: {
        type: "select",
        options: ["sm", "md", "lg", "xl"],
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
    src: "",
    alt: "",
    initials: "",
    size: "md",
  },
  render: (args: Story["args"]) => ({
    components: { TorqAvatar },
    setup() {
      return { args };
    },
    template: '<TorqAvatar v-bind="args">Conteúdo</TorqAvatar>',
  }),
  play: async ({ canvasElement, args }: { canvasElement: HTMLElement; args: Story["args"] }) => {
    const canvas = within(canvasElement);

    // 1. Verificar que o componente existe e está visível
    const element = canvas.getByTestId("torq-avatar");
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

// Tamanhos diferentes
export const DifferentSizes: Story = {
  render: () => ({
    components: { TorqAvatar },
    template: `
      <div class="flex gap-4 flex-wrap items-center justify-center">
        <TorqAvatar size="sm">Sm</TorqAvatar>
        <TorqAvatar size="md">Md</TorqAvatar>
        <TorqAvatar size="lg">Lg</TorqAvatar>
        <TorqAvatar size="xl">Xl</TorqAvatar>
      </div>
    `,
  }),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);
    const elements = canvas.getAllByTestId("torq-avatar");

    await expect(elements.length).toBeGreaterThan(0);
  },
};
