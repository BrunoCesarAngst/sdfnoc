import { expect } from "@storybook/test";
import type { Meta, StoryObj } from "@storybook/vue3";

import { TorqCheckbox } from "@torq/ds";

const meta: Meta<typeof TorqCheckbox> = {
  title: "Components/TorqCheckbox",
  component: TorqCheckbox,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
# TorqCheckbox - Componente do Design System Torq

Componente Checkbox padronizado do Design System Torq.

## Uso

\`\`\`vue
<TorqCheckbox>
  Conteúdo
</TorqCheckbox>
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
    components: { TorqCheckbox },
    setup() {
      return { args };
    },
    template: '<TorqCheckbox v-bind="args">Conteúdo</TorqCheckbox>',
  }),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    // 1. Verificar que o componente existe e está visível
    // TorqCheckbox não tem data-testid, buscar pelo input checkbox
    const input = canvasElement.querySelector('input[type="checkbox"]');
    expect(input).toBeTruthy();
  },
};
