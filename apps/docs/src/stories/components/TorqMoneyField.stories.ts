import { expect, within } from "@storybook/test";
import type { Meta, StoryObj } from "@storybook/vue3";

import { TorqMoneyField } from "@torq/ds";

const meta: Meta<typeof TorqMoneyField> = {
  title: "Components/TorqMoneyField",
  component: TorqMoneyField,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
# TorqMoneyField - Componente do Design System Torq

Componente MoneyField padronizado do Design System Torq.

## Uso

\`\`\`vue
<TorqMoneyField>
  Conteúdo
</TorqMoneyField>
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
    components: { TorqMoneyField },
    setup() {
      return { args };
    },
    template: '<TorqMoneyField v-bind="args">Conteúdo</TorqMoneyField>',
  }),
  play: async ({ canvasElement, args }: { canvasElement: HTMLElement; args: Story["args"] }) => {
    const canvas = within(canvasElement);

    // 1. Verificar que o componente existe e está visível
    const element = canvas.getByTestId("torq-moneyfield");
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
