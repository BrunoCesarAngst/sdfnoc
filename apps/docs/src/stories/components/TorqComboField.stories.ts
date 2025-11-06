import { expect, within } from "@storybook/test";
import type { Meta, StoryObj } from "@storybook/vue3";

import { TorqComboField } from "@torq/ds";

const meta: Meta<typeof TorqComboField> = {
  title: "Components/TorqComboField",
  component: TorqComboField,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
# TorqComboField - Componente do Design System Torq

Componente ComboField padronizado do Design System Torq.

## Uso

\`\`\`vue
<TorqComboField>
  Conteúdo
</TorqComboField>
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
    components: { TorqComboField },
    setup() {
      return { args };
    },
    template: '<TorqComboField v-bind="args">Conteúdo</TorqComboField>',
  }),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);

    // 1. Verificar que o componente existe e está visível
    // TorqComboField usa data-testid="torq-combofield-wrapper"
    const element = canvas.getByTestId("torq-combofield-wrapper");
    await expect(element).toBeInTheDocument();
    await expect(element).toBeVisible();
  },
};
