import { expect } from "@storybook/test";
import type { Meta, StoryObj } from "@storybook/vue3";

import { TorqChip } from "@torq/ds";

const meta: Meta<typeof TorqChip> = {
  title: "Components/TorqChip",
  component: TorqChip,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
# TorqChip - Componente do Design System Torq

Componente Chip padronizado do Design System Torq.

## Uso

\`\`\`vue
<TorqChip>
  Conteúdo
</TorqChip>
\`\`\`
        `,
      },
    },
  },
  argTypes: {},
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof meta>;

// Story básica com testes completos
export const Default: Story = {
  args: {
    label: "Chip",
  },
  render: (args: Story["args"]) => ({
    components: { TorqChip },
    setup() {
      return { args };
    },
    template: '<TorqChip v-bind="args" />',
  }),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    // 1. Verificar que o componente existe e está visível
    // TorqChip usa data-testid dinâmico baseado no label
    const element = canvasElement.querySelector('button[data-testid*="torq-chip"]');
    expect(element).toBeTruthy();
    if (element) {
      await expect(element).toBeVisible();
    }
  },
};
