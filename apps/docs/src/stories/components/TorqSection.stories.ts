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
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);

    // 1. Verificar que o componente existe e está visível
    // TorqSection usa data-component="section" ao invés de data-testid
    // Buscar pelo conteúdo que sabemos que está presente
    const content = canvas.getByText("Conteúdo");
    await expect(content).toBeInTheDocument();
    await expect(content).toBeVisible();
  },
};
