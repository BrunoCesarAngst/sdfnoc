import { expect, within } from "@storybook/test";
import type { Meta, StoryObj } from "@storybook/vue3";

import { TorqSection } from "@torq/ds";

const meta: Meta<typeof TorqSection> = {
  title: "Components/TorqSection",
  component: TorqSection,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
# TorqSection - Componente do Design System Torq

Componente Section padronizado do Design System Torq.

## Uso

\`\`\`vue
<TorqSection>
  Conteúdo
</TorqSection>
\`\`\`
        `,
      },
    },
  },
  argTypes: {
    title: {
      description: "Propriedade title",
      table: {
        type: {
          summary: "string",
        },
        defaultValue: {
          summary: '""',
        },
      },
      control: {
        type: "text",
      },
    },
    description: {
      description: "Propriedade description",
      table: {
        type: {
          summary: "string",
        },
        defaultValue: {
          summary: '""',
        },
      },
      control: {
        type: "text",
      },
    },
    spacing: {
      description: "Propriedade spacing",
      table: {
        type: {
          summary: "sm | md | lg",
        },
        defaultValue: {
          summary: '"md"',
        },
      },
      control: {
        type: "select",
        options: ["sm", "md", "lg"],
      },
    },
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof meta>;

// Story básica com testes completos
export const Default: Story = {
  args: {
    title: "",
    description: "",
    spacing: "md",
  },
  render: (args: Story["args"]) => ({
    components: { TorqSection },
    setup() {
      return { args };
    },
    template: '<TorqSection v-bind="args">Conteúdo</TorqSection>',
  }),
  play: async ({ canvasElement, args }: { canvasElement: HTMLElement; args: Story["args"] }) => {
    const canvas = within(canvasElement);

    // 1. Verificar que o componente existe e está visível
    const element = canvas.getByTestId("torq-section");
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
