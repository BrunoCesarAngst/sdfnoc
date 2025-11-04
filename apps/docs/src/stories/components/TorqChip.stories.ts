import { expect, within } from "@storybook/test";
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
  args: {},
  render: (args: Story['args']) => ({
    components: { TorqChip },
    setup() {
      return { args };
    },
    template: '<TorqChip v-bind="args">Conteúdo</TorqChip>',
  }),
  play: async ({ canvasElement, args }: { canvasElement: HTMLElement; args: Story['args'] }) => {
    const canvas = within(canvasElement);

    // 1. Verificar que o componente existe e está visível
    const element = canvas.getByTestId("torq-chip");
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
