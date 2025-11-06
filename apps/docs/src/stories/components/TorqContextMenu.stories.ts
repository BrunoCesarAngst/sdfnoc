import { expect, within } from "@storybook/test";
import type { Meta, StoryObj } from "@storybook/vue3";
import { ref, computed } from "vue";

import { TorqContextMenu } from "@torq/ds";

const meta: Meta<typeof TorqContextMenu> = {
  title: "Components/TorqContextMenu",
  component: TorqContextMenu,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
# TorqContextMenu - Componente do Design System Torq

Componente ContextMenu padronizado do Design System Torq.

## Uso

\`\`\`vue
<TorqContextMenu>
  Conteúdo
</TorqContextMenu>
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
  args: {
    modelValue: true,
    x: 100,
    y: 100,
    items: [
      { label: "Item 1", action: () => {} },
      { label: "Item 2", action: () => {} },
    ],
  },
  render: (args: Story["args"]) => ({
    components: { TorqContextMenu },
    setup() {
      const isOpen = ref(args?.modelValue ?? true);
      const menuProps = computed(() => ({
        ...args,
        modelValue: isOpen.value,
      }));
      return { menuProps, isOpen };
    },
    template: '<TorqContextMenu v-model="isOpen" v-bind="menuProps" />',
  }),
  play: async () => {
    // TorqContextMenu usa Teleport e renderiza no body, então precisamos buscar lá
    // Aguardar um pouco para o Teleport renderizar
    await new Promise((resolve) => setTimeout(resolve, 100));

    // Buscar no body porque o componente usa Teleport
    const body = within(document.body);
    const element = body.getByTestId("torq-context-menu");
    await expect(element).toBeInTheDocument();
    await expect(element).toBeVisible();
  },
};
