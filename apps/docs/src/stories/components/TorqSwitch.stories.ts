import { expect, within } from "@storybook/test";
import type { Meta, StoryObj } from "@storybook/vue3";

import { TorqSwitch } from "@torq/ds";

const meta: Meta<typeof TorqSwitch> = {
  title: "Components/TorqSwitch",
  component: TorqSwitch,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
# TorqSwitch - Componente do Design System Torq

Componente Switch padronizado do Design System Torq.

## Uso

\`\`\`vue
<TorqSwitch>
  Conteúdo
</TorqSwitch>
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
  render: (args: Story["args"]) => ({
    components: { TorqSwitch },
    setup() {
      return { args };
    },
    template: '<TorqSwitch v-bind="args">Conteúdo</TorqSwitch>',
  }),
  play: async ({ canvasElement, args }: { canvasElement: HTMLElement; args: Story["args"] }) => {
    const canvas = within(canvasElement);

    // 1. Verificar que o componente existe e está visível
    const element = canvas.getByTestId("torq-switch");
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
