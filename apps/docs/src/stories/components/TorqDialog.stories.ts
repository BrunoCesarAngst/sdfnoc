import { expect, userEvent, within, waitFor } from "@storybook/test";
import type { Meta, StoryObj } from "@storybook/vue3";
import { ref } from "vue";
import { TorqDialog } from "@torq/ds";

const meta: Meta<typeof TorqDialog> = {
  title: "Components/TorqDialog",
  component: TorqDialog,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
# TorqDialog - Componente de Diálogo Modal

Diálogo modal do Design System Torq com overlay, botões e suporte a acessibilidade.

## Características

- ✅ **Modal e Não-Modal**: Suporte a persistent (não fecha ao clicar overlay)
- ✅ **Botões**: OK, Cancelar, Sim/Não, Extra customizado
- ✅ **Acessibilidade**: ARIA completo, focus trap, ESC para fechar
- ✅ **Teleport**: Renderiza no body automaticamente
- ✅ **Scroll Lock**: Bloqueia scroll do body quando aberto

## Uso

\`\`\`vue
<TorqDialog
  v-model="showDialog"
  titulo="Título do Dialog"
>
  Conteúdo do dialog
</TorqDialog>
\`\`\`
        `,
      },
    },
  },
  argTypes: {
    modelValue: {
      control: { type: "boolean" },
      description: "Controla se o dialog está aberto",
      table: {
        type: { summary: "boolean" },
        category: "v-model",
      },
    },
    titulo: {
      control: { type: "text" },
      description: "Título do dialog",
      table: {
        type: { summary: "string" },
      },
    },
    persistent: {
      control: { type: "boolean" },
      description: "Não fecha ao clicar no overlay ou ESC",
      table: {
        type: { summary: "boolean" },
        defaultValue: { summary: "false" },
      },
    },
    width: {
      control: { type: "text" },
      description: "Largura do dialog",
      table: {
        type: { summary: "string" },
        defaultValue: { summary: "500px" },
      },
    },
    height: {
      control: { type: "text" },
      description: "Altura do dialog",
      table: {
        type: { summary: "string | number" },
      },
    },
    simNao: {
      control: { type: "boolean" },
      description: "Mostrar botões Sim/Não em vez de OK/Cancelar",
      table: {
        type: { summary: "boolean" },
        defaultValue: { summary: "false" },
      },
    },
    somenteOk: {
      control: { type: "boolean" },
      description: "Mostrar somente botão OK",
      table: {
        type: { summary: "boolean" },
        defaultValue: { summary: "false" },
      },
    },
    somenteCancelar: {
      control: { type: "boolean" },
      description: "Mostrar somente botão Cancelar",
      table: {
        type: { summary: "boolean" },
        defaultValue: { summary: "false" },
      },
    },
    botaoExtra: {
      control: { type: "text" },
      description: "Texto do botão extra",
      table: {
        type: { summary: "string" },
      },
    },
    textoOk: {
      control: { type: "text" },
      description: "Texto do botão OK",
      table: {
        type: { summary: "string" },
        defaultValue: { summary: "OK" },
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
    modelValue: true,
    titulo: "Dialog Padrão",
  },
  render: (args: Story["args"]) => ({
    components: { TorqDialog },
    setup() {
      const isOpen = ref(args.modelValue || false);
      return { args, isOpen };
    },
    template: `
      <div>
        <button @click="isOpen = true" class="px-4 py-2 bg-brand-600 text-white rounded">
          Abrir Dialog
        </button>
        <TorqDialog v-model="isOpen" v-bind="args">
          <p>Este é o conteúdo do dialog padrão.</p>
          <p>Você pode adicionar qualquer conteúdo aqui.</p>
        </TorqDialog>
      </div>
    `,
  }),
  play: async ({ args }: { canvasElement: HTMLElement; args: Story["args"] }) => {
    const bodyCanvas = within(document.body);

    // Aguardar dialog aparecer
    await new Promise((resolve) => setTimeout(resolve, 100));

    // 1. Verificar que o dialog existe (Teleport renderiza no body)
    const dialog = bodyCanvas.getByTestId("torq-dialog");
    await expect(dialog).toBeInTheDocument();
    await expect(dialog).toBeVisible();

    // 2. Verificar título
    const title = bodyCanvas.getByTestId("torq-dialog-title");
    await expect(title).toHaveTextContent(args.titulo || "Dialog Padrão");

    // 3. Verificar botões
    const okButton = bodyCanvas.getByTestId("torq-dialog-btn-ok");
    const cancelButton = bodyCanvas.getByTestId("torq-dialog-btn-cancelar");
    await expect(okButton).toBeInTheDocument();
    await expect(cancelButton).toBeInTheDocument();

    // 4. Verificar acessibilidade
    await expect(dialog).toHaveAttribute("role", "dialog");
    await expect(dialog).toHaveAttribute("aria-modal", "true");
  },
};

// Dialog Simples
export const Simple: Story = {
  args: {
    modelValue: true,
    titulo: "Dialog Simples",
  },
  render: (args: Story["args"]) => ({
    components: { TorqDialog },
    setup() {
      return { args };
    },
    template: `
      <TorqDialog v-model="args.modelValue" v-bind="args">
        <p>Conteúdo simples do dialog.</p>
      </TorqDialog>
    `,
  }),
  play: async ({ args }: { canvasElement: HTMLElement; args: Story["args"] }) => {
    const bodyCanvas = within(document.body);

    // Aguardar dialog aparecer
    await new Promise((resolve) => setTimeout(resolve, 100));

    // 1. Verificar que o dialog existe e está visível (Teleport renderiza no body)
    const dialog = bodyCanvas.getByTestId("torq-dialog");
    await expect(dialog).toBeInTheDocument();
    await expect(dialog).toBeVisible();

    // 2. Verificar título
    const title = bodyCanvas.getByTestId("torq-dialog-title");
    await expect(title).toHaveTextContent(args.titulo || "Dialog Simples");

    // 3. Verificar conteúdo
    const content = bodyCanvas.getByText("Conteúdo simples do dialog.");
    await expect(content).toBeInTheDocument();

    // 4. Verificar botões padrão (OK e Cancelar)
    const okButton = bodyCanvas.getByTestId("torq-dialog-btn-ok");
    const cancelButton = bodyCanvas.getByTestId("torq-dialog-btn-cancelar");
    await expect(okButton).toBeInTheDocument();
    await expect(cancelButton).toBeInTheDocument();

    // 5. Verificar acessibilidade
    await expect(dialog).toHaveAttribute("role", "dialog");
    await expect(dialog).toHaveAttribute("aria-modal", "true");

    // 6. Testes de interação - verificar que os botões estão habilitados
    await expect(okButton).toBeEnabled();
    await expect(cancelButton).toBeEnabled();
  },
};

// Dialog com Sim/Não
export const ConfirmDialog: Story = {
  args: {
    modelValue: true,
    titulo: "Confirmar Ação",
    simNao: true,
  },
  render: (args: Story["args"]) => ({
    components: { TorqDialog },
    setup() {
      const isOpen = ref(true);
      const handleSim = () => {
        alert("Você clicou em Sim!");
        isOpen.value = false;
      };
      const handleNao = () => {
        alert("Você clicou em Não!");
        isOpen.value = false;
      };
      return { args, isOpen, handleSim, handleNao };
    },
    template: `
      <TorqDialog
        v-model="isOpen"
        v-bind="args"
        @click:sim="handleSim"
        @click:nao="handleNao"
      >
        <p>Tem certeza que deseja continuar?</p>
        <p class="text-sm text-gray-500 mt-2">Esta ação não pode ser desfeita.</p>
      </TorqDialog>
    `,
  }),
  play: async () => {
    const bodyCanvas = within(document.body);
    await new Promise((resolve) => setTimeout(resolve, 100));

    const simButton = bodyCanvas.getByTestId("torq-dialog-btn-sim");
    const naoButton = bodyCanvas.getByTestId("torq-dialog-btn-nao");

    await expect(simButton).toBeInTheDocument();
    await expect(naoButton).toBeInTheDocument();
  },
};

// Dialog Somente OK
export const OnlyOk: Story = {
  args: {
    modelValue: true,
    titulo: "Informação",
    somenteOk: true,
  },
  render: (args: Story["args"]) => ({
    components: { TorqDialog },
    setup() {
      return { args };
    },
    template: `
      <TorqDialog v-model="args.modelValue" v-bind="args">
        <p>Esta é uma mensagem informativa.</p>
        <p class="text-sm text-gray-500 mt-2">Clique em OK para continuar.</p>
      </TorqDialog>
    `,
  }),
  play: async () => {
    const bodyCanvas = within(document.body);
    await new Promise((resolve) => setTimeout(resolve, 100));

    const okButton = bodyCanvas.getByTestId("torq-dialog-btn-ok");
    const cancelButton = bodyCanvas.queryByTestId("torq-dialog-btn-cancelar");

    await expect(okButton).toBeInTheDocument();
    await expect(cancelButton).not.toBeInTheDocument();
  },
};

// Dialog Persistente
export const Persistent: Story = {
  args: {
    modelValue: true,
    titulo: "Dialog Persistente",
    persistent: true,
  },
  render: (args: Story["args"]) => ({
    components: { TorqDialog },
    setup() {
      return { args };
    },
    template: `
      <TorqDialog v-model="args.modelValue" v-bind="args">
        <p>Este dialog não fecha ao clicar no overlay ou pressionar ESC.</p>
        <p class="text-sm text-gray-500 mt-2">Você precisa clicar em um botão para fechar.</p>
      </TorqDialog>
    `,
  }),
  play: async ({ args }: { canvasElement: HTMLElement; args: Story["args"] }) => {
    const bodyCanvas = within(document.body);

    // Aguardar dialog aparecer
    await new Promise((resolve) => setTimeout(resolve, 100));

    // 1. Verificar que o dialog existe e está visível (Teleport renderiza no body)
    const dialog = bodyCanvas.getByTestId("torq-dialog");
    await expect(dialog).toBeInTheDocument();
    await expect(dialog).toBeVisible();

    // 2. Verificar título
    const title = bodyCanvas.getByTestId("torq-dialog-title");
    await expect(title).toHaveTextContent(args.titulo || "Dialog Persistente");

    // 3. Verificar conteúdo sobre persistência
    const content = bodyCanvas.getByText(/Este dialog não fecha ao clicar no overlay/i);
    await expect(content).toBeInTheDocument();

    // 4. Verificar botões
    const okButton = bodyCanvas.getByTestId("torq-dialog-btn-ok");
    const cancelButton = bodyCanvas.getByTestId("torq-dialog-btn-cancelar");
    await expect(okButton).toBeInTheDocument();
    await expect(cancelButton).toBeInTheDocument();

    // 5. Verificar acessibilidade
    await expect(dialog).toHaveAttribute("role", "dialog");
    await expect(dialog).toHaveAttribute("aria-modal", "true");

    // 6. Verificar que os botões estão habilitados (dialog persistente ainda permite fechar por botões)
    await expect(okButton).toBeEnabled();
    await expect(cancelButton).toBeEnabled();
  },
};

// Dialog com Botão Extra
export const WithExtraButton: Story = {
  args: {
    modelValue: true,
    titulo: "Dialog com Ação Extra",
    botaoExtra: "Salvar como Rascunho",
  },
  render: (args: Story["args"]) => ({
    components: { TorqDialog },
    setup() {
      const isOpen = ref(true);
      const handleExtra = () => {
        alert("Salvando como rascunho...");
      };
      return { args, isOpen, handleExtra };
    },
    template: `
      <TorqDialog
        v-model="isOpen"
        v-bind="args"
        @click:extra="handleExtra"
      >
        <p>Você pode adicionar ações extras além de OK e Cancelar.</p>
      </TorqDialog>
    `,
  }),
  play: async () => {
    const bodyCanvas = within(document.body);
    await new Promise((resolve) => setTimeout(resolve, 100));

    const extraButton = bodyCanvas.getByTestId("torq-dialog-btn-extra");
    await expect(extraButton).toBeInTheDocument();
    await expect(extraButton).toHaveTextContent("Salvar como Rascunho");
  },
};

// Dialog com Conteúdo HTML
export const WithHTML: Story = {
  args: {
    modelValue: true,
    titulo: "Dialog com HTML",
    html: "<p><strong>Conteúdo HTML</strong> renderizado diretamente.</p><p>Use com cuidado para evitar XSS.</p>",
  },
  render: (args: Story["args"]) => ({
    components: { TorqDialog },
    setup() {
      return { args };
    },
    template: `
      <TorqDialog v-model="args.modelValue" v-bind="args" />
    `,
  }),
  play: async ({ args }: { canvasElement: HTMLElement; args: Story["args"] }) => {
    const bodyCanvas = within(document.body);

    // Aguardar dialog aparecer
    await new Promise((resolve) => setTimeout(resolve, 100));

    // 1. Verificar que o dialog existe e está visível (Teleport renderiza no body)
    const dialog = bodyCanvas.getByTestId("torq-dialog");
    await expect(dialog).toBeInTheDocument();
    await expect(dialog).toBeVisible();

    // 2. Verificar título
    const title = bodyCanvas.getByTestId("torq-dialog-title");
    await expect(title).toHaveTextContent(args.titulo || "Dialog com HTML");

    // 3. Verificar conteúdo HTML renderizado
    const htmlContent = bodyCanvas.getByText(/Conteúdo HTML/i);
    await expect(htmlContent).toBeInTheDocument();

    // 4. Verificar botões padrão
    const okButton = bodyCanvas.getByTestId("torq-dialog-btn-ok");
    const cancelButton = bodyCanvas.getByTestId("torq-dialog-btn-cancelar");
    await expect(okButton).toBeInTheDocument();
    await expect(cancelButton).toBeInTheDocument();

    // 5. Verificar acessibilidade
    await expect(dialog).toHaveAttribute("role", "dialog");
    await expect(dialog).toHaveAttribute("aria-modal", "true");

    // 6. Testes de interação
    await expect(okButton).toBeEnabled();
    await expect(cancelButton).toBeEnabled();
  },
};

// Dialog Grande
export const Large: Story = {
  args: {
    modelValue: true,
    titulo: "Dialog Grande",
    width: "800px",
    height: "600px",
  },
  render: (args: Story["args"]) => ({
    components: { TorqDialog },
    setup() {
      return { args };
    },
    template: `
      <TorqDialog v-model="args.modelValue" v-bind="args">
        <div class="space-y-4">
          <p>Este é um dialog com tamanho customizado.</p>
          <p>Largura: 800px</p>
          <p>Altura: 600px</p>
          <div class="mt-4 p-4 bg-gray-100 rounded">
            <p>Conteúdo adicional para demonstrar o tamanho.</p>
          </div>
        </div>
      </TorqDialog>
    `,
  }),
  play: async ({ args }: { canvasElement: HTMLElement; args: Story["args"] }) => {
    const bodyCanvas = within(document.body);

    // Aguardar dialog aparecer
    await new Promise((resolve) => setTimeout(resolve, 100));

    // 1. Verificar que o dialog existe e está visível (Teleport renderiza no body)
    const dialog = bodyCanvas.getByTestId("torq-dialog");
    await expect(dialog).toBeInTheDocument();
    await expect(dialog).toBeVisible();

    // 2. Verificar título
    const title = bodyCanvas.getByTestId("torq-dialog-title");
    await expect(title).toHaveTextContent(args.titulo || "Dialog Grande");

    // 3. Verificar conteúdo
    const content = bodyCanvas.getByText(/Este é um dialog com tamanho customizado/i);
    await expect(content).toBeInTheDocument();

    // 4. Verificar dimensões customizadas (se aplicável via estilo)
    // Nota: pode ser necessário verificar via getComputedStyle se o componente aplica width/height

    // 5. Verificar botões
    const okButton = bodyCanvas.getByTestId("torq-dialog-btn-ok");
    const cancelButton = bodyCanvas.getByTestId("torq-dialog-btn-cancelar");
    await expect(okButton).toBeInTheDocument();
    await expect(cancelButton).toBeInTheDocument();

    // 6. Verificar acessibilidade
    await expect(dialog).toHaveAttribute("role", "dialog");
    await expect(dialog).toHaveAttribute("aria-modal", "true");

    // 7. Testes de interação
    await expect(okButton).toBeEnabled();
    await expect(cancelButton).toBeEnabled();
  },
};

// Dialog Desabilitado
export const DisabledButtons: Story = {
  args: {
    modelValue: true,
    titulo: "Dialog com Botões Desabilitados",
    disableButtons: true,
  },
  render: (args: Story["args"]) => ({
    components: { TorqDialog },
    setup() {
      return { args };
    },
    template: `
      <TorqDialog v-model="args.modelValue" v-bind="args">
        <p>Os botões estão desabilitados e não podem ser clicados.</p>
      </TorqDialog>
    `,
  }),
  play: async () => {
    const bodyCanvas = within(document.body);
    await new Promise((resolve) => setTimeout(resolve, 100));

    const okButton = bodyCanvas.getByTestId("torq-dialog-btn-ok") as HTMLButtonElement;
    await expect(okButton).toBeDisabled();
  },
};

// Exemplo prático: Confirmação de Exclusão
export const DeleteConfirmationExample: Story = {
  render: () => ({
    components: { TorqDialog },
    setup() {
      const showDialog = ref(false);
      const itemName = ref("Item Importante");
      const handleDelete = () => {
        alert(`Item "${itemName.value}" foi excluído!`);
        showDialog.value = false;
      };
      return { showDialog, itemName, handleDelete };
    },
    template: `
      <div class="p-8">
        <button
          @click="showDialog = true"
          class="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
        >
          Excluir Item
        </button>
        <TorqDialog
          v-model="showDialog"
          titulo="Confirmar Exclusão"
          :simNao="true"
          @click:sim="handleDelete"
        >
          <p>Tem certeza que deseja excluir <strong>{{ itemName }}</strong>?</p>
          <p class="text-sm text-red-600 mt-2">Esta ação não pode ser desfeita.</p>
        </TorqDialog>
      </div>
    `,
  }),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);

    // Clicar no botão para abrir dialog
    const openButton = canvas.getByText("Excluir Item");
    await userEvent.click(openButton);

    // Aguardar um pouco para o Vue processar o evento de clique
    await new Promise((resolve) => setTimeout(resolve, 100));

    // Aguardar dialog aparecer (Teleport renderiza no body)
    const bodyCanvas = within(document.body);

    // Usar waitFor para aguardar o dialog aparecer de forma mais confiável
    const dialog = await waitFor(
      () => {
        const d = bodyCanvas.getByTestId("torq-dialog");
        if (!d) throw new Error("Dialog not found");
        return d;
      },
      { timeout: 3000 },
    );
    await expect(dialog).toBeInTheDocument();
    await expect(dialog).toBeVisible();

    // Verificar botões Sim/Não - aguardar que apareçam
    const simButton = await waitFor(
      () => {
        const btn = bodyCanvas.getByTestId("torq-dialog-btn-sim");
        if (!btn) throw new Error("Sim button not found");
        return btn;
      },
      { timeout: 3000 },
    );
    await expect(simButton).toBeInTheDocument();
    await expect(simButton).toBeVisible();

    // Verificar também o botão Não
    const naoButton = bodyCanvas.getByTestId("torq-dialog-btn-nao");
    await expect(naoButton).toBeInTheDocument();
  },
};

// Story de Referência para Testes
export const TestingReference: Story = {
  play: async () => {
    await new Promise((resolve) => setTimeout(resolve, 100));
    const body = within(document.body);
    const dialog = body.getByTestId("torq-dialog");
    await expect(dialog).toBeInTheDocument();
  },
  parameters: {
    docs: {
      description: {
        story: `
## 🧪 Referência para Testes

Esta story documenta os \`data-testid\` disponíveis no componente.

### data-testid Disponíveis

| Element | data-testid | Descrição |
|---------|-------------|-----------|
| **Overlay** | \`torq-dialog-overlay\` | Overlay de fundo |
| **Container** | \`torq-dialog-container\` | Container do dialog |
| **Dialog** | \`torq-dialog\` | Dialog principal |
| **Title** | \`torq-dialog-title\` | Título do dialog |
| **Content** | \`torq-dialog-content\` | Área de conteúdo |
| **Button OK** | \`torq-dialog-btn-ok\` | Botão OK |
| **Button Cancelar** | \`torq-dialog-btn-cancelar\` | Botão Cancelar |
| **Button Sim** | \`torq-dialog-btn-sim\` | Botão Sim |
| **Button Não** | \`torq-dialog-btn-nao\` | Botão Não |
| **Button Extra** | \`torq-dialog-btn-extra\` | Botão extra |
        `,
      },
    },
  },
  render: () => ({
    components: { TorqDialog },
    setup() {
      const isOpen = ref(true);
      return { isOpen };
    },
    template: `
      <TorqDialog v-model="isOpen" titulo="Referência para Testes">
        <p>Este dialog possui todos os data-testid configurados para facilitar testes.</p>
      </TorqDialog>
    `,
  }),
};
