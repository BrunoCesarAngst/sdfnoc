import { expect, within } from "@storybook/test";
import type { Meta, StoryObj } from "@storybook/vue3";
import { ref } from "vue";

import { TorqAlert, TorqIcon, TorqBtn } from "@torq/ds";

const meta: Meta<typeof TorqAlert> = {
  title: "Components/TorqAlert",
  component: TorqAlert,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component: `
# TorqAlert - Componente do Design System Torq

Componente de alerta para exibir mensagens importantes ao usuário com diferentes variantes visuais.

## Características

- **4 variantes**: info, success, warning, error
- **Fechável**: opção de permitir que o usuário feche o alerta
- **Acessível**: atributos ARIA apropriados (role, aria-live)
- **Baseado em tokens**: todas as cores vêm dos tokens semânticos do Design System
- **Ícones automáticos**: cada variante possui um ícone apropriado

## Uso Básico

\`\`\`vue
<TorqAlert variant="info">
  Mensagem informativa
</TorqAlert>
\`\`\`

## Com Fechamento

\`\`\`vue
<TorqAlert variant="success" closable @close="handleClose">
  Operação realizada com sucesso!
</TorqAlert>
\`\`\`
        `,
      },
    },
  },
  argTypes: {
    variant: {
      description:
        "Variante visual do alerta. Cada variante possui cores e ícones específicos baseados nos tokens do Design System.",
      table: {
        type: {
          summary: "info | success | warning | error",
        },
        defaultValue: {
          summary: '"info"',
        },
      },
      control: {
        type: "select",
        options: ["info", "success", "warning", "error"],
      },
    },
    closable: {
      description:
        "Se verdadeiro, exibe um botão de fechar no canto superior direito do alerta. Emite o evento 'close' quando clicado.",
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
    variant: "info",
    closable: false,
  },
  render: (args: Story["args"]) => ({
    components: { TorqAlert },
    setup() {
      return { args };
    },
    template: '<TorqAlert v-bind="args">Esta é uma mensagem informativa padrão.</TorqAlert>',
  }),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const element =
      canvasElement.querySelector('[data-testid="torq-alert"]') ||
      canvasElement.querySelector("[data-variant]");
    expect(element).toBeTruthy();
    if (element) {
      await expect(element).toBeVisible();
      // Verificar atributos de acessibilidade
      expect(element).toHaveAttribute("role", "status");
      expect(element).toHaveAttribute("aria-live", "polite");
    }
  },
};

// Variação Info
export const Info: Story = {
  args: {
    variant: "info",
    closable: false,
  },
  render: (args: Story["args"]) => ({
    components: { TorqAlert },
    setup() {
      return { args };
    },
    template:
      '<TorqAlert v-bind="args">Esta é uma mensagem informativa para comunicar informações gerais ao usuário.</TorqAlert>',
  }),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const element =
      canvasElement.querySelector('[data-testid="torq-alert"]') ||
      canvasElement.querySelector('[data-variant="info"]');
    expect(element).toBeTruthy();
    if (element) {
      await expect(element).toBeVisible();
      await expect(element).toHaveAttribute("data-variant", "info");
      expect(element).toHaveAttribute("role", "status");
    }
  },
};

// Variação Success
export const Success: Story = {
  args: {
    variant: "success",
    closable: false,
  },
  render: (args: Story["args"]) => ({
    components: { TorqAlert },
    setup() {
      return { args };
    },
    template:
      '<TorqAlert v-bind="args">Operação realizada com sucesso! Use para confirmar ações bem-sucedidas.</TorqAlert>',
  }),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const element =
      canvasElement.querySelector('[data-testid="torq-alert"]') ||
      canvasElement.querySelector('[data-variant="success"]');
    expect(element).toBeTruthy();
    if (element) {
      await expect(element).toBeVisible();
      await expect(element).toHaveAttribute("data-variant", "success");
      expect(element).toHaveAttribute("role", "status");
    }
  },
};

// Variação Warning
export const Warning: Story = {
  args: {
    variant: "warning",
    closable: false,
  },
  render: (args: Story["args"]) => ({
    components: { TorqAlert },
    setup() {
      return { args };
    },
    template:
      '<TorqAlert v-bind="args">Atenção: Esta ação requer confirmação. Use para alertar sobre possíveis problemas.</TorqAlert>',
  }),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const element =
      canvasElement.querySelector('[data-testid="torq-alert"]') ||
      canvasElement.querySelector('[data-variant="warning"]');
    expect(element).toBeTruthy();
    if (element) {
      await expect(element).toBeVisible();
      await expect(element).toHaveAttribute("data-variant", "warning");
      // Warning deve ter role="alert" e aria-live="assertive"
      expect(element).toHaveAttribute("role", "alert");
      expect(element).toHaveAttribute("aria-live", "assertive");
    }
  },
};

// Variação Error
export const Error: Story = {
  args: {
    variant: "error",
    closable: false,
  },
  render: (args: Story["args"]) => ({
    components: { TorqAlert },
    setup() {
      return { args };
    },
    template:
      '<TorqAlert v-bind="args">Ocorreu um erro ao processar a solicitação. Use para comunicar erros e falhas.</TorqAlert>',
  }),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const element =
      canvasElement.querySelector('[data-testid="torq-alert"]') ||
      canvasElement.querySelector('[data-variant="error"]');
    expect(element).toBeTruthy();
    if (element) {
      await expect(element).toBeVisible();
      await expect(element).toHaveAttribute("data-variant", "error");
      // Error deve ter role="alert" e aria-live="assertive"
      expect(element).toHaveAttribute("role", "alert");
      expect(element).toHaveAttribute("aria-live", "assertive");
    }
  },
};

// Todos os estados
export const AllVariants: Story = {
  render: () => ({
    components: { TorqAlert },
    template: `
      <div class="flex flex-col gap-4">
        <TorqAlert variant="info">Mensagem informativa</TorqAlert>
        <TorqAlert variant="success">Operação realizada com sucesso</TorqAlert>
        <TorqAlert variant="warning">Atenção: ação requer confirmação</TorqAlert>
        <TorqAlert variant="error">Ocorreu um erro ao processar</TorqAlert>
      </div>
    `,
  }),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);
    const elementsByTestId = canvasElement.querySelectorAll('[data-testid="torq-alert"]');
    const elements =
      elementsByTestId.length > 0
        ? elementsByTestId
        : canvasElement.querySelectorAll("[data-variant]");
    expect(elements.length).toBe(4);
    // Verificar que cada variant está presente
    await expect(canvas.getByText("Mensagem informativa")).toBeInTheDocument();
    await expect(canvas.getByText("Operação realizada com sucesso")).toBeInTheDocument();
    await expect(canvas.getByText("Atenção: ação requer confirmação")).toBeInTheDocument();
    await expect(canvas.getByText("Ocorreu um erro ao processar")).toBeInTheDocument();
  },
};

// Alertas fecháveis
export const Closable: Story = {
  args: {
    variant: "info",
    closable: true,
  },
  render: (args: Story["args"]) => ({
    components: { TorqAlert },
    setup() {
      return { args };
    },
    template:
      '<TorqAlert v-bind="args">Esta mensagem pode ser fechada clicando no botão X no canto superior direito.</TorqAlert>',
  }),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const element =
      canvasElement.querySelector('[data-testid="torq-alert"]') ||
      canvasElement.querySelector("[data-variant]");
    expect(element).toBeTruthy();
    if (element) {
      // Verificar que o botão de fechar existe
      const closeButton = element.querySelector('button[aria-label="Fechar"]');
      expect(closeButton).toBeTruthy();
      if (closeButton) {
        await expect(closeButton).toBeVisible();
      }
    }
  },
};

// Alertas com conteúdo customizado
export const WithCustomContent: Story = {
  render: () => ({
    components: { TorqAlert },
    template: `
      <div class="flex flex-col gap-4">
        <TorqAlert variant="info" closable>
          <div>
            <p class="font-semibold">Informação importante sobre o sistema.</p>
            <p class="text-sm mt-1">Detalhes adicionais sobre esta informação podem ser exibidos aqui.</p>
          </div>
        </TorqAlert>
        <TorqAlert variant="success" closable>
          <div>
            <p class="font-semibold">Dados salvos com sucesso!</p>
            <p class="text-sm mt-1">Todas as alterações foram aplicadas corretamente.</p>
          </div>
        </TorqAlert>
        <TorqAlert variant="warning" closable>
          <div>
            <p class="font-semibold">Verifique os dados antes de continuar.</p>
            <p class="text-sm mt-1">Alguns campos podem precisar de atenção.</p>
          </div>
        </TorqAlert>
        <TorqAlert variant="error" closable>
          <div>
            <p class="font-semibold">Erro ao conectar com o servidor.</p>
            <p class="text-sm mt-1">Verifique sua conexão com a internet e tente novamente.</p>
          </div>
        </TorqAlert>
      </div>
    `,
  }),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("Informação importante sobre o sistema.")).toBeInTheDocument();
    await expect(canvas.getByText("Dados salvos com sucesso!")).toBeInTheDocument();
    await expect(canvas.getByText("Verifique os dados antes de continuar.")).toBeInTheDocument();
    await expect(canvas.getByText("Erro ao conectar com o servidor.")).toBeInTheDocument();
  },
};

// Alertas com ações (botões)
export const WithActions: Story = {
  render: () => ({
    components: { TorqAlert, TorqBtn },
    template: `
      <div class="flex flex-col gap-4">
        <TorqAlert variant="info" closable>
          <div class="flex items-center justify-between flex-wrap gap-2">
            <span>Nova funcionalidade disponível! Clique para saber mais.</span>
            <TorqBtn variant="primary" size="sm">Saiba Mais</TorqBtn>
          </div>
        </TorqAlert>
        <TorqAlert variant="warning" closable>
          <div class="flex items-center justify-between flex-wrap gap-2">
            <span>Sua sessão expirará em 5 minutos. Deseja estender?</span>
            <div class="flex gap-2">
              <TorqBtn variant="warning" size="sm">Revisar</TorqBtn>
              <TorqBtn variant="ghost" size="sm">Ignorar</TorqBtn>
            </div>
          </div>
        </TorqAlert>
        <TorqAlert variant="success" closable>
          <div class="flex items-center justify-between flex-wrap gap-2">
            <span>Alterações salvas com sucesso!</span>
            <TorqBtn variant="success" size="sm">Ver Detalhes</TorqBtn>
          </div>
        </TorqAlert>
      </div>
    `,
  }),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);
    await expect(
      canvas.getByText("Nova funcionalidade disponível! Clique para saber mais."),
    ).toBeInTheDocument();
    await expect(
      canvas.getByText("Sua sessão expirará em 5 minutos. Deseja estender?"),
    ).toBeInTheDocument();
    await expect(canvas.getByText("Alterações salvas com sucesso!")).toBeInTheDocument();
    await expect(canvas.getByRole("button", { name: "Saiba Mais" })).toBeInTheDocument();
    await expect(canvas.getByRole("button", { name: "Revisar" })).toBeInTheDocument();
  },
};

// Alertas não fecháveis
export const NonClosable: Story = {
  render: () => ({
    components: { TorqAlert },
    template: `
      <div class="flex flex-col gap-4">
        <TorqAlert variant="info">
          Esta mensagem não pode ser fechada. Use para informações críticas que devem permanecer visíveis.
        </TorqAlert>
        <TorqAlert variant="warning">
          Aviso importante: Esta mensagem permanece visível até ser resolvida.
        </TorqAlert>
        <TorqAlert variant="error">
          Erro crítico: Esta mensagem não pode ser ignorada e deve ser tratada imediatamente.
        </TorqAlert>
      </div>
    `,
  }),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const elements =
      canvasElement.querySelectorAll('[data-testid="torq-alert"]') ||
      canvasElement.querySelectorAll("[data-variant]");
    expect(elements.length).toBe(3);
    // Verificar que nenhum botão de fechar existe
    elements.forEach((element) => {
      const closeButton = element.querySelector('button[aria-label="Fechar"]');
      expect(closeButton).toBeNull();
    });
  },
};

// Exemplo interativo - alerta que desaparece
export const InteractiveExample: Story = {
  render: () => ({
    components: { TorqAlert, TorqBtn, TorqIcon },
    setup() {
      const showAlert = ref(false);
      const showNotification = () => {
        showAlert.value = true;
        setTimeout(() => {
          showAlert.value = false;
        }, 3000);
      };
      return { showAlert, showNotification };
    },
    template: `
      <div class="space-y-4">
        <div>
          <TorqBtn variant="success" @click="showNotification">
            <TorqIcon icon="mdi:bell" size="16" class="mr-2" />
            Mostrar Notificação
          </TorqBtn>
        </div>
        <TorqAlert
          v-if="showAlert"
          variant="success"
          closable
          @close="showAlert = false"
        >
          Notificação exibida com sucesso! Este alerta desaparecerá automaticamente em 3 segundos.
        </TorqAlert>
      </div>
    `,
  }),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button", { name: /Mostrar Notificação/i });
    expect(button).toBeInTheDocument();
  },
};

// Conteúdo longo
export const LongContent: Story = {
  args: {
    variant: "info",
    closable: true,
  },
  render: (args: Story["args"]) => ({
    components: { TorqAlert },
    setup() {
      return { args };
    },
    template: `
      <TorqAlert v-bind="args">
        <div class="space-y-2">
          <p class="font-semibold">Título da Mensagem Importante</p>
          <p>Esta é uma mensagem mais longa que demonstra como o componente TorqAlert se comporta com conteúdo extenso. O componente se adapta automaticamente ao tamanho do conteúdo, mantendo a legibilidade e a estrutura visual consistente.</p>
          <p>Você pode incluir múltiplos parágrafos, listas, ou qualquer outro conteúdo HTML dentro do slot do componente.</p>
        </div>
      </TorqAlert>
    `,
  }),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const element =
      canvasElement.querySelector('[data-testid="torq-alert"]') ||
      canvasElement.querySelector("[data-variant]");
    expect(element).toBeTruthy();
    if (element) {
      await expect(element).toBeVisible();
    }
  },
};
