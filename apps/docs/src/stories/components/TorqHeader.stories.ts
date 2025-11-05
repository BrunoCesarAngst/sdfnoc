import { expect, within } from "@storybook/test";
import type { Meta, StoryObj } from "@storybook/vue3";

import { TorqHeader } from "@torq/ds";

const meta: Meta<typeof TorqHeader> = {
  title: "Components/TorqHeader",
  component: TorqHeader,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
# TorqHeader - Componente do Design System Torq

Componente Header padronizado do Design System Torq.

## Uso

\`\`\`vue
<TorqHeader>
  Conteúdo
</TorqHeader>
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
          summary: '"Torq Design System"',
        },
      },
      control: {
        type: "text",
      },
    },
    subtitle: {
      description: "Propriedade subtitle",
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
    showToggle: {
      description: "Propriedade showToggle",
      table: {
        type: {
          summary: "boolean",
        },
        defaultValue: {
          summary: "true",
        },
      },
      control: {
        type: "boolean",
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
    title: "Torq Design System",
    subtitle: "",
    showToggle: true,
  },
  render: (args: Story["args"]) => ({
    components: { TorqHeader },
    setup() {
      return { args };
    },
    template: '<TorqHeader v-bind="args">Conteúdo</TorqHeader>',
  }),
  play: async ({ canvasElement, args }: { canvasElement: HTMLElement; args?: Story["args"] }) => {
    const canvas = within(canvasElement);

    // 1. Verificar que o componente existe e está visível
    // TorqHeader usa data-component="header" ao invés de data-testid
    const element = canvasElement.querySelector('header[data-component="header"]');
    expect(element).toBeTruthy();

    // 2. Verificar que o título está presente
    if (args?.title) {
      const title = canvas.getByText(args.title);
      await expect(title).toBeInTheDocument();
    }
  },
};
