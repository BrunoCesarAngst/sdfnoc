import { expect, within } from "@storybook/test";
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
  play: async ({ canvasElement, args }: { canvasElement: HTMLElement; args: Story["args"] }) => {
    const canvas = within(canvasElement);

    // 1. Verificar que o componente existe e está visível
    const element = canvas.getByTestId("torq-checkbox");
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
