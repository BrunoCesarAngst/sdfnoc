import { expect, userEvent, within } from "@storybook/test";
import type { Meta, StoryObj } from "@storybook/vue3";
import { TorqCard, TorqDivider, TorqBtn, TorqIcon, TorqChip } from "@torq/ds";
// @ts-expect-error - Storybook Vue type resolution issue
import { ref } from "vue";

const meta: Meta<typeof TorqCard> = {
  title: "Components/TorqCard",
  component: TorqCard,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: `
# TorqCard - Componente do Design System Torq

Componente Card padronizado do Design System Torq.

## Características

- ✅ **3 Variantes**: Default, Elevated, Outlined
- ✅ **4 Opções de Padding**: None, Small (sm), Medium (md), Large (lg)
- ✅ **Modo Clicável**: Suporte a eventos de clique e navegação por teclado
- ✅ **Slots Flexíveis**: Header, Footer, Media, Actions e conteúdo principal
- ✅ **TorqDivider**: Componente separador para usar dentro de cards
- ✅ **Acessibilidade**: Suporte completo a ARIA e navegação por teclado
- ✅ **Eventos**: Click com MouseEvent

## Uso

\`\`\`vue
<TorqCard
  title="Título do Card"
  subtitle="Subtítulo opcional"
  variant="default"
  :clickable="false"
>
  Conteúdo do card
</TorqCard>
\`\`\`
        `,
      },
    },
  },
  argTypes: {
    title: {
      description: "Título principal do card",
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
    subtitle: {
      description: "Subtítulo ou descrição do card",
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
    padding: {
      description: "Espaçamento interno do card",
      table: {
        type: {
          summary: "none | sm | md | lg",
        },
        defaultValue: {
          summary: '"sm"',
        },
      },
      control: {
        type: "select",
        options: ["none", "sm", "md", "lg"],
      },
    },
    variant: {
      description: "Variante visual do card",
      table: {
        type: {
          summary: "default | elevated | outlined",
        },
        defaultValue: {
          summary: '"default"',
        },
      },
      control: {
        type: "select",
        options: ["default", "elevated", "outlined"],
      },
    },
    clickable: {
      description: "Se o card é clicável e pode receber eventos de clique",
      table: {
        type: {
          summary: "boolean",
        },
        defaultValue: {
          summary: "false",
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
    title: "",
    subtitle: "",
    variant: "default",
    clickable: false,
  },
  render: (args: Story["args"]) => ({
    components: { TorqCard },
    setup() {
      return { args };
    },
    template: '<TorqCard v-bind="args">Conteúdo do card</TorqCard>',
  }),
  play: async ({ canvasElement, args }: { canvasElement: HTMLElement; args: Story["args"] }) => {
    const canvas = within(canvasElement);

    // 1. Verificar que o componente existe e está visível
    const element = canvas.getByTestId("torq-card");
    await expect(element).toBeInTheDocument();
    await expect(element).toBeVisible();

    // 2. Verificar role e acessibilidade
    await expect(element).toHaveAttribute("role", "article");
    await expect(element).toHaveAttribute("aria-label", "Card");

    // 3. Verificar que não é clicável por padrão
    if (!args.clickable) {
      await expect(element).not.toHaveAttribute("tabindex", "0");
    }
  },
};

// Story com título e subtítulo
export const WithTitleAndSubtitle: Story = {
  args: {
    title: "Card com Título",
    subtitle: "Este é um subtítulo descritivo",
    variant: "default",
    clickable: false,
  },
  render: (args: Story["args"]) => ({
    components: { TorqCard },
    setup() {
      return { args };
    },
    template: '<TorqCard v-bind="args">Conteúdo principal do card aqui.</TorqCard>',
  }),
  play: async ({ canvasElement, args }: { canvasElement: HTMLElement; args: Story["args"] }) => {
    const canvas = within(canvasElement);

    // 1. Verificar que o componente existe
    const element = canvas.getByTestId("torq-card");
    await expect(element).toBeInTheDocument();

    // 2. Verificar título
    if (args.title) {
      const title = canvas.getByText(args.title);
      await expect(title).toBeInTheDocument();
      await expect(title.tagName).toBe("H3");
    }

    // 3. Verificar subtítulo
    if (args.subtitle) {
      const subtitle = canvas.getByText(args.subtitle);
      await expect(subtitle).toBeInTheDocument();
    }

    // 4. Verificar aria-label com título
    await expect(element).toHaveAttribute("aria-label", args.title || "Card");
  },
};

// Variação Elevated
export const Elevated: Story = {
  args: {
    variant: "elevated",
    title: "Card Elevated",
    subtitle: "Com sombra mais pronunciada",
  },
  render: (args: Story["args"]) => ({
    components: { TorqCard },
    setup() {
      return { args };
    },
    template: '<TorqCard v-bind="args">Card com variante elevated</TorqCard>',
  }),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);

    const element = canvas.getByTestId("torq-card");
    await expect(element).toBeInTheDocument();
    await expect(element).toBeVisible();

    // Verificar classes da variante elevated
    await expect(element).toHaveClass("shadow-md");
  },
};

// Variação Outlined
export const Outlined: Story = {
  args: {
    variant: "outlined",
    title: "Card Outlined",
    subtitle: "Apenas com borda, sem sombra",
  },
  render: (args: Story["args"]) => ({
    components: { TorqCard },
    setup() {
      return { args };
    },
    template: '<TorqCard v-bind="args">Card com variante outlined</TorqCard>',
  }),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);

    const element = canvas.getByTestId("torq-card");
    await expect(element).toBeInTheDocument();
    await expect(element).toBeVisible();

    // Verificar classes da variante outlined
    await expect(element).toHaveClass("shadow-none");
  },
};

// Card Clicável
export const Clickable: Story = {
  args: {
    clickable: true,
    title: "Card Clicável",
    subtitle: "Clique para interagir",
  },
  render: (args: Story["args"]) => ({
    components: { TorqCard },
    setup() {
      const clickCount = ref(0);
      const handleClick = () => {
        clickCount.value++;
      };
      return { args, clickCount, handleClick };
    },
    template: `
      <div class="space-y-4">
        <TorqCard v-bind="args" @click="handleClick">
          <p>Este card é clicável. Clique nele ou pressione Enter/Espaço.</p>
          <p v-if="clickCount > 0" class="mt-2 text-sm text-primary-600">
            Clicado {{ clickCount }} vez(es)
          </p>
        </TorqCard>
      </div>
    `,
  }),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);

    const element = canvas.getByTestId("torq-card");
    await expect(element).toBeInTheDocument();

    // Verificar que é clicável
    await expect(element).toHaveAttribute("tabindex", "0");
    await expect(element).toHaveClass("cursor-pointer");

    // Testar clique
    await userEvent.click(element);
    await new Promise((resolve) => setTimeout(resolve, 100));

    // Testar navegação por teclado - Enter
    element.focus();
    await userEvent.keyboard("{Enter}");
    await new Promise((resolve) => setTimeout(resolve, 100));

    // Testar navegação por teclado - Espaço
    await userEvent.keyboard(" ");
    await new Promise((resolve) => setTimeout(resolve, 100));
  },
};

// Diferentes Padding
export const PaddingSizes: Story = {
  render: () => ({
    components: { TorqCard },
    template: `
      <div class="space-y-4 max-w-4xl">
        <TorqCard padding="none" title="Padding None">
          <p>Sem espaçamento interno</p>
        </TorqCard>
        <TorqCard padding="sm" title="Padding Small">
          <p>Espaçamento pequeno (p-4)</p>
        </TorqCard>
        <TorqCard padding="md" title="Padding Medium">
          <p>Espaçamento médio (p-6) - padrão</p>
        </TorqCard>
        <TorqCard padding="lg" title="Padding Large">
          <p>Espaçamento grande (p-8)</p>
        </TorqCard>
      </div>
    `,
  }),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);
    const elements = canvas.getAllByTestId("torq-card");

    await expect(elements.length).toBe(4);

    // Verificar classes de padding
    await expect(elements[0]).toHaveClass("p-0");
    await expect(elements[1]).toHaveClass("p-4");
    await expect(elements[2]).toHaveClass("p-6");
    await expect(elements[3]).toHaveClass("p-8");
  },
};

// Todos os Variantes
export const AllVariants: Story = {
  render: () => ({
    components: { TorqCard },
    template: `
      <div class="flex gap-4 flex-wrap justify-center">
        <TorqCard variant="default" title="Default">
          Card com variante default
        </TorqCard>
        <TorqCard variant="elevated" title="Elevated">
          Card com variante elevated
        </TorqCard>
        <TorqCard variant="outlined" title="Outlined">
          Card com variante outlined
        </TorqCard>
      </div>
    `,
  }),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);
    const elements = canvas.getAllByTestId("torq-card");

    await expect(elements.length).toBe(3);

    // Verificar variantes
    await expect(elements[0]).toHaveClass("shadow-sm");
    await expect(elements[1]).toHaveClass("shadow-md");
    await expect(elements[2]).toHaveClass("shadow-none");
  },
};

// Card com Slots
export const WithSlots: Story = {
  render: () => ({
    components: { TorqCard },
    template: `
      <TorqCard
        title="Card com Slots"
        subtitle="Demonstrando header, conteúdo e footer"
      >
        <template #header>
          <div class="flex items-center gap-2 mb-2">
            <span class="text-xs bg-primary-100 text-primary-800 px-2 py-1 rounded">
              Novo
            </span>
          </div>
        </template>

        <p>Este é o conteúdo principal do card.</p>
        <p class="mt-2 text-sm text-gray-600">
          Você pode usar slots para personalizar header e footer.
        </p>

        <template #footer>
          <div class="flex justify-between items-center">
            <span class="text-sm text-gray-500">Última atualização: hoje</span>
            <button class="text-sm text-primary-600 hover:text-primary-700">
              Ver mais →
            </button>
          </div>
        </template>
      </TorqCard>
    `,
  }),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);

    const element = canvas.getByTestId("torq-card");
    await expect(element).toBeInTheDocument();

    // Verificar que header existe
    const header = element.querySelector("header");
    await expect(header).toBeInTheDocument();

    // Verificar que footer existe
    const footer = element.querySelector("footer");
    await expect(footer).toBeInTheDocument();
  },
};

// Card Completo
export const CompleteExample: Story = {
  render: () => ({
    components: { TorqCard },
    setup() {
      const clicked = ref(false);
      const handleClick = () => {
        clicked.value = true;
      };
      return { clicked, handleClick };
    },
    template: `
      <TorqCard
        title="Card Completo"
        subtitle="Exemplo com todas as funcionalidades"
        variant="elevated"
        padding="lg"
        :clickable="true"
        @click="handleClick"
      >
        <template #header>
          <div class="flex items-center gap-2 mb-4">
            <span class="text-xs bg-success-100 text-success-800 px-2 py-1 rounded">
              Ativo
            </span>
          </div>
        </template>

        <div class="space-y-2">
          <p>Este é um exemplo completo de card com:</p>
          <ul class="list-disc list-inside text-sm text-gray-600 space-y-1">
            <li>Título e subtítulo</li>
            <li>Variante elevated</li>
            <li>Padding grande</li>
            <li>Modo clicável</li>
            <li>Slots de header e footer</li>
          </ul>
        </div>

        <template #footer>
          <div class="flex justify-end gap-2">
            <button class="px-4 py-2 text-sm bg-gray-100 hover:bg-gray-200 rounded" aria-label="Cancelar ação">
              Cancelar
            </button>
            <button class="px-4 py-2 text-sm bg-primary-600 text-white hover:bg-primary-700 rounded" aria-label="Executar ação">
              Ação
            </button>
          </div>
        </template>

        <p v-if="clicked" class="mt-4 text-sm text-success-600">
          ✅ Card foi clicado!
        </p>
      </TorqCard>
    `,
  }),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);

    const element = canvas.getByTestId("torq-card");
    await expect(element).toBeInTheDocument();

    // Verificar todas as características
    await expect(element).toHaveClass("shadow-md");
    await expect(element).toHaveClass("p-8");
    await expect(element).toHaveClass("cursor-pointer");
    await expect(element).toHaveAttribute("tabindex", "0");

    // Testar interação
    await userEvent.click(element);
    await new Promise((resolve) => setTimeout(resolve, 200));
  },
};

// Exemplo Prático: Dashboard Cards
export const DashboardExample: Story = {
  render: () => ({
    components: { TorqCard },
    template: `
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-6xl">
        <TorqCard
          title="Total de Vendas"
          subtitle="Este mês"
          variant="elevated"
          :clickable="true"
        >
          <div class="text-3xl font-bold text-primary-600">R$ 45.230</div>
          <p class="text-sm text-gray-600 mt-2">+12% em relação ao mês anterior</p>
        </TorqCard>

        <TorqCard
          title="Novos Clientes"
          subtitle="Este mês"
          variant="elevated"
          :clickable="true"
        >
          <div class="text-3xl font-bold text-success-600">142</div>
          <p class="text-sm text-gray-600 mt-2">+8% em relação ao mês anterior</p>
        </TorqCard>

        <TorqCard
          title="Taxa de Conversão"
          subtitle="Últimos 30 dias"
          variant="elevated"
          :clickable="true"
        >
          <div class="text-3xl font-bold text-warning-600">3.2%</div>
          <p class="text-sm text-gray-600 mt-2">Mantida estável</p>
        </TorqCard>
      </div>
    `,
  }),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);
    const elements = canvas.getAllByTestId("torq-card");

    await expect(elements.length).toBe(3);

    // Todos devem ser clicáveis
    elements.forEach(async (card) => {
      await expect(card).toHaveAttribute("tabindex", "0");
      await expect(card).toHaveClass("cursor-pointer");
    });
  },
};

// Card com Media Slot
export const WithMedia: Story = {
  render: () => ({
    components: { TorqCard, TorqDivider },
    template: `
      <div class="space-y-6 max-w-2xl">
        <TorqCard
          title="Card com Imagem"
          subtitle="Usando slot media para imagens"
        >
          <template #media>
            <img
              src="https://images.unsplash.com/photo-1557683316-973673baf926?w=800&h=400&fit=crop"
              alt="Imagem de exemplo"
              class="w-full h-48 object-cover"
            />
          </template>
          <p>Este card possui uma imagem no topo usando o slot media.</p>
          <p class="mt-2 text-sm text-gray-600">
            O slot media permite adicionar qualquer tipo de mídia (imagens, vídeos, etc.) no topo do card.
          </p>
        </TorqCard>

        <TorqCard
          title="Card com Vídeo"
          subtitle="Media slot também funciona com vídeos"
        >
          <template #media>
            <div class="w-full h-48 bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center">
              <span class="text-white text-lg font-semibold">🎬 Vídeo Placeholder</span>
            </div>
          </template>
          <p>Você pode usar o slot media para vídeos, imagens ou qualquer outro conteúdo visual.</p>
        </TorqCard>
      </div>
    `,
  }),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);
    const elements = canvas.getAllByTestId("torq-card");

    await expect(elements.length).toBe(2);

    // Verificar que as imagens existem
    const images = canvasElement.querySelectorAll("img");
    await expect(images.length).toBeGreaterThan(0);
  },
};

// Card com Actions Slot
export const WithActions: Story = {
  render: () => ({
    components: { TorqCard, TorqBtn, TorqIcon, TorqChip },
    setup() {
      const handleMenuClick = () => {
        alert("Menu clicado!");
      };
      const handleEditClick = () => {
        alert("Editar clicado!");
      };
      return { handleMenuClick, handleEditClick };
    },
    template: `
      <div class="space-y-6 max-w-2xl">
        <TorqCard
          title="Card com Ações no Header"
          subtitle="Use o slot actions para botões e menus"
        >
          <template #actions>
            <TorqBtn variant="ghost" size="sm" @click="handleEditClick">
              <TorqIcon icon="mdi:pencil" :size="18" />
            </TorqBtn>
            <TorqBtn variant="ghost" size="sm" @click="handleMenuClick">
              <TorqIcon icon="mdi:dots-vertical" :size="18" />
            </TorqBtn>
          </template>
          <p>Este card possui ações no header usando o slot actions.</p>
          <p class="mt-2 text-sm text-gray-600">
            O slot actions aparece no canto superior direito do header, perfeito para botões de ação, menus e controles.
          </p>
        </TorqCard>

        <TorqCard title="Card com Ações e Chip">
          <template #actions>
            <TorqChip label="Novo" variant="success" size="sm" />
            <TorqBtn variant="ghost" size="sm">
              <TorqIcon icon="mdi:close" :size="18" />
            </TorqBtn>
          </template>
          <p>Você pode combinar chips, badges e botões no slot actions.</p>
        </TorqCard>
      </div>
    `,
  }),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);
    const elements = canvas.getAllByTestId("torq-card");

    await expect(elements.length).toBe(2);

    // Verificar que os botões existem
    const buttons = canvasElement.querySelectorAll("button");
    await expect(buttons.length).toBeGreaterThan(0);
  },
};

// Card Completo com Todos os Slots
export const WithAllSlots: Story = {
  render: () => ({
    components: { TorqCard, TorqDivider, TorqBtn, TorqIcon, TorqChip },
    template: `
      <TorqCard
        title="Card Completo"
        subtitle="Com todos os slots disponíveis"
        padding="lg"
        variant="elevated"
      >
        <template #media>
          <div class="w-full h-64 bg-gradient-to-br from-primary-500 to-purple-600 flex items-center justify-center">
            <span class="text-white text-2xl font-bold">Media Slot</span>
          </div>
        </template>

        <template #actions>
          <TorqChip label="VIP" variant="warning" size="sm" />
          <TorqBtn variant="ghost" size="sm">
            <TorqIcon icon="mdi:star" :size="18" />
          </TorqBtn>
          <TorqBtn variant="ghost" size="sm">
            <TorqIcon icon="mdi:dots-vertical" :size="18" />
          </TorqBtn>
        </template>

        <template #header>
          <div class="mb-4">
            <TorqChip label="Destaque" variant="primary" size="sm" />
          </div>
        </template>

        <div class="space-y-4">
          <p>Este card demonstra todos os slots disponíveis:</p>
          <ul class="list-disc list-inside text-sm space-y-2">
            <li><strong>Media:</strong> Imagem no topo</li>
            <li><strong>Actions:</strong> Botões no header</li>
            <li><strong>Header:</strong> Conteúdo adicional no header</li>
            <li><strong>Default:</strong> Conteúdo principal</li>
            <li><strong>Footer:</strong> Ações no rodapé</li>
          </ul>

          <TorqDivider />

          <p class="text-sm text-gray-600">
            Você pode usar o componente TorqDivider para separar seções dentro do card.
          </p>
        </div>

        <template #footer>
          <div class="flex justify-between items-center">
            <span class="text-sm text-gray-500">Criado em: 15/01/2024</span>
            <div class="flex gap-2">
              <TorqBtn variant="secondary" size="sm">Cancelar</TorqBtn>
              <TorqBtn variant="primary" size="sm">Salvar</TorqBtn>
            </div>
          </div>
        </template>
      </TorqCard>
    `,
  }),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);
    const element = canvas.getByTestId("torq-card");

    await expect(element).toBeInTheDocument();

    // Verificar que todos os slots estão presentes
    const header = element.querySelector("header");
    const footer = element.querySelector("footer");
    await expect(header).toBeInTheDocument();
    await expect(footer).toBeInTheDocument();
  },
};

// TorqDivider - Exemplos
export const DividerExamples: Story = {
  render: () => ({
    components: { TorqCard, TorqDivider },
    template: `
      <div class="space-y-6 max-w-2xl">
        <TorqCard title="TorqDivider - Separadores">
          <div class="space-y-6">
            <div>
              <h4 class="font-semibold mb-2">Divisor Horizontal Padrão</h4>
              <p class="text-sm text-gray-600 mb-2">Linha horizontal simples</p>
              <TorqDivider />
            </div>

            <div>
              <h4 class="font-semibold mb-2">Divisor com Texto</h4>
              <p class="text-sm text-gray-600 mb-2">Divisor com texto no meio</p>
              <TorqDivider text="ou" />
            </div>

            <div>
              <h4 class="font-semibold mb-2">Divisor Vertical</h4>
              <p class="text-sm text-gray-600 mb-2">Divisor vertical (use em layouts flex)</p>
              <div class="flex items-center gap-4 h-20">
                <span>Esquerda</span>
                <TorqDivider vertical />
                <span>Direita</span>
              </div>
            </div>

            <div>
              <h4 class="font-semibold mb-2">Diferentes Espessuras</h4>
              <p class="text-sm text-gray-600 mb-2">Pequeno, Médio e Grande</p>
              <div class="space-y-3">
                <TorqDivider thickness="sm" />
                <TorqDivider thickness="md" />
                <TorqDivider thickness="lg" />
              </div>
            </div>
          </div>
        </TorqCard>

        <TorqCard title="Divisor em Card">
          <p>Conteúdo acima do divisor</p>
          <TorqDivider />
          <p>Conteúdo abaixo do divisor</p>
          <TorqDivider text="ou" />
          <p>Mais conteúdo após divisor com texto</p>
        </TorqCard>
      </div>
    `,
  }),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);
    const dividers = canvas.getAllByTestId("torq-divider");

    await expect(dividers.length).toBeGreaterThan(0);
  },
};

// Story de Referência para Testes
export const TestingReference: Story = {
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);
    const element = canvas.getByTestId("torq-card");
    await expect(element).toBeInTheDocument();
  },
  parameters: {
    docs: {
      description: {
        story: `
## 🧪 Referência para Testes

Esta story documenta os \`data-testid\` disponíveis no componente para facilitar a escrita de testes.

### data-testid Disponíveis

| Element | data-testid | Descrição | Quando Usar |
|---------|-------------|-----------|-------------|
| **Card** | \`torq-card\` | Elemento principal do card | ✅ **Sempre** - Para encontrar e interagir com o card |

### Attributes Adicionais

| Attribute | Valores | Descrição |
|-----------|---------|-----------|
| \`role\` | \`article\` | Sempre presente para acessibilidade |
| \`aria-label\` | \`string\` | Título do card ou "Card" se não houver título |
| \`tabindex\` | \`0\` | \`undefined\` | Presente quando \`clickable\` é \`true\` |

### 📖 Exemplos de Uso em Testes

#### Teste com Testing Library

\`\`\`typescript
import { render } from '@testing-library/vue'
import TorqCard from '@torq/ds/TorqCard.vue'

it('deve encontrar card por data-testid', () => {
  const { getByTestId } = render(TorqCard)
  const card = getByTestId('torq-card')
  expect(card).toBeInTheDocument()
})
\`\`\`

#### Teste de Clique

\`\`\`typescript
it('deve emitir evento click quando clicável', async () => {
  const wrapper = mount(TorqCard, {
    props: { clickable: true }
  })
  const card = wrapper.find('[data-testid="torq-card"]')
  await card.trigger('click')
  expect(wrapper.emitted('click')).toBeTruthy()
})
\`\`\`
        `,
      },
    },
  },
  render: () => ({
    components: { TorqCard },
    template: `
      <div class="space-y-6 p-8 max-w-4xl">
        <div class="bg-brand-50 border border-brand-200 rounded-lg p-6">
          <h3 class="text-lg font-semibold text-brand-900 mb-4">
            🧪 Componente Preparado para Testes
          </h3>
          <TorqCard
            data-testid="torq-card"
            title="Card de Teste"
            subtitle="Use data-testid='torq-card' para testes"
          >
            <p>Este card está pronto para ser testado!</p>
          </TorqCard>
        </div>
      </div>
    `,
  }),
};
