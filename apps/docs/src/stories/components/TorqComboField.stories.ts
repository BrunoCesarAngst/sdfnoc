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
  play: async ({ canvasElement, args }: { canvasElement: HTMLElement; args: Story["args"] }) => {
    const canvas = within(canvasElement);

    // 1. Verificar que o componente existe e está visível
    const element = canvas.getByTestId("torq-combofield");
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
