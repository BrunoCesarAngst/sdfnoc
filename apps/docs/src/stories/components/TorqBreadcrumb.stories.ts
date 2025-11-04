import { expect, within } from "@storybook/test";
import type { Meta, StoryObj } from "@storybook/vue3";

import { TorqBreadcrumb } from "@torq/ds";

const meta: Meta<typeof TorqBreadcrumb> = {
  title: "Components/TorqBreadcrumb",
  component: TorqBreadcrumb,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
# TorqBreadcrumb - Componente do Design System Torq

Componente Breadcrumb padronizado do Design System Torq.

## Uso

\`\`\`vue
<TorqBreadcrumb>
  Conteúdo
</TorqBreadcrumb>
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
    components: { TorqBreadcrumb },
    setup() {
      return { args };
    },
    template: '<TorqBreadcrumb v-bind="args">Conteúdo</TorqBreadcrumb>',
  }),
  play: async ({ canvasElement, args }: { canvasElement: HTMLElement; args: Story['args'] }) => {
    const canvas = within(canvasElement);

    // 1. Verificar que o componente existe e está visível
    const element = canvas.getByTestId("torq-breadcrumb");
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
