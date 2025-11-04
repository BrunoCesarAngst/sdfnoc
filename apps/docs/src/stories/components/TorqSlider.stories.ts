import { expect, within } from "@storybook/test";
import type { Meta, StoryObj } from "@storybook/vue3";

import { TorqSlider } from "@torq/ds";

const meta: Meta<typeof TorqSlider> = {
  title: "Components/TorqSlider",
  component: TorqSlider,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
# TorqSlider - Componente do Design System Torq

Componente Slider padronizado do Design System Torq.

## Uso

\`\`\`vue
<TorqSlider>
  Conteúdo
</TorqSlider>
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
    components: { TorqSlider },
    setup() {
      return { args };
    },
    template: '<TorqSlider v-bind="args">Conteúdo</TorqSlider>',
  }),
  play: async ({ canvasElement, args }: { canvasElement: HTMLElement; args: Story['args'] }) => {
    const canvas = within(canvasElement);

    // 1. Verificar que o componente existe e está visível
    const element = canvas.getByTestId("torq-slider");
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
