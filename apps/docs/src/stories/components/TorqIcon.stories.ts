import { expect, within } from "@storybook/test";
import type { Meta, StoryObj } from "@storybook/vue3";

import { TorqIcon } from "@torq/ds";

const meta: Meta<typeof TorqIcon> = {
  title: "Components/TorqIcon",
  component: TorqIcon,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
# TorqIcon - Componente do Design System Torq

Componente Icon padronizado do Design System Torq.

## Uso

\`\`\`vue
<TorqIcon>
  Conteúdo
</TorqIcon>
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
    icon: "mdi:home",
  },
  render: (args: Story["args"]) => ({
    components: { TorqIcon },
    setup() {
      return { args };
    },
    template: '<TorqIcon v-bind="args" />',
  }),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);

    // 1. Verificar que o componente existe e está visível
    // TorqIcon usa data-testid dinâmico: torq-icon-${icon}
    const element = canvas.getByTestId("torq-icon-mdi:home");
    await expect(element).toBeInTheDocument();
    await expect(element).toBeVisible();
  },
};
