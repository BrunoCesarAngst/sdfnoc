import { expect, within } from "@storybook/test";
import type { Meta, StoryObj } from "@storybook/vue3";

import { TorqTabs } from "@torq/ds";

const meta: Meta<typeof TorqTabs> = {
  title: "Components/TorqTabs",
  component: TorqTabs,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
# TorqTabs - Componente do Design System Torq

Componente Tabs padronizado do Design System Torq.

## Uso

\`\`\`vue
<TorqTabs>
  Conteúdo
</TorqTabs>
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
    components: { TorqTabs },
    setup() {
      return { args };
    },
    template: '<TorqTabs v-bind="args">Conteúdo</TorqTabs>',
  }),
  play: async ({ canvasElement, args }: { canvasElement: HTMLElement; args: Story['args'] }) => {
    const canvas = within(canvasElement);

    // 1. Verificar que o componente existe e está visível
    const element = canvas.getByTestId("torq-tabs");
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
