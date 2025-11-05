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
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);

    // 1. Verificar que o componente existe e está visível
    // TorqSwitch não tem data-testid, buscar pelo botão com role="switch"
    const element = canvas.getByRole("switch");
    await expect(element).toBeInTheDocument();
    await expect(element).toBeVisible();
  },
};
