import { expect, within } from "@storybook/test";
import type { Meta, StoryObj } from "@storybook/vue3";

import { TorqDateField } from "@torq/ds";

const meta: Meta<typeof TorqDateField> = {
  title: "Components/TorqDateField",
  component: TorqDateField,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
# TorqDateField - Componente do Design System Torq

Componente DateField padronizado do Design System Torq.

## Uso

\`\`\`vue
<TorqDateField>
  Conteúdo
</TorqDateField>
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
    components: { TorqDateField },
    setup() {
      return { args };
    },
    template: '<TorqDateField v-bind="args">Conteúdo</TorqDateField>',
  }),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);

    // 1. Verificar que o componente existe e está visível
    // TorqDateField não tem data-testid, buscar pelo input ou placeholder
    const input = canvas.getByPlaceholderText("dd/mm/aaaa");
    await expect(input).toBeInTheDocument();
    await expect(input).toBeVisible();
  },
};
