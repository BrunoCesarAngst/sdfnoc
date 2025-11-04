import { expect, within } from "@storybook/test";
import type { Meta, StoryObj } from "@storybook/vue3";

import { TorqToolbar } from "@torq/ds";

const meta: Meta<typeof TorqToolbar> = {
  title: "Components/TorqToolbar",
  component: TorqToolbar,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
# TorqToolbar - Componente do Design System Torq

Componente Toolbar padronizado do Design System Torq.

## Uso

\`\`\`vue
<TorqToolbar>
  Conteúdo
</TorqToolbar>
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
    components: { TorqToolbar },
    setup() {
      return { args };
    },
    template: '<TorqToolbar v-bind="args">Conteúdo</TorqToolbar>',
  }),
  play: async ({ canvasElement, args }: { canvasElement: HTMLElement; args: Story['args'] }) => {
    const canvas = within(canvasElement);

    // 1. Verificar que o componente existe e está visível
    const element = canvas.getByTestId("torq-toolbar");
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
