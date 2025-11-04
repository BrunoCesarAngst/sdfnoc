import { expect, within } from "@storybook/test";
import type { Meta, StoryObj } from "@storybook/vue3";

import { TorqContextMenu } from "@torq/ds";

const meta: Meta<typeof TorqContextMenu> = {
  title: "Components/TorqContextMenu",
  component: TorqContextMenu,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
# TorqContextMenu - Componente do Design System Torq

Componente ContextMenu padronizado do Design System Torq.

## Uso

\`\`\`vue
<TorqContextMenu>
  Conteúdo
</TorqContextMenu>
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
    components: { TorqContextMenu },
    setup() {
      return { args };
    },
    template: '<TorqContextMenu v-bind="args">Conteúdo</TorqContextMenu>',
  }),
  play: async ({ canvasElement, args }: { canvasElement: HTMLElement; args: Story['args'] }) => {
    const canvas = within(canvasElement);

    // 1. Verificar que o componente existe e está visível
    const element = canvas.getByTestId("torq-contextmenu");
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
