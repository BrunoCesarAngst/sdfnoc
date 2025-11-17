import { expect, within } from "@storybook/test";
import type { Meta, StoryObj } from "@storybook/vue3";
import { ref } from "vue";

import { TorqAvatar, TorqBreadcrumb, TorqHeader, TorqBtn, TorqIcon } from "@torq/ds";
import type { TorqHeaderNavigationItem } from "@torq/ds";

const defaultNavigation: TorqHeaderNavigationItem[] = [
  { id: "home", label: "Home", icon: "mdi:home", to: "/" },
  { id: "components", label: "Componentes", icon: "mdi:view-grid", to: "/components" },
  { id: "notifications", label: "Notificações", icon: "mdi:bell-outline", to: "/notifications" },
];

const meta: Meta<typeof TorqHeader> = {
  title: "Components/TorqHeader",
  component: TorqHeader,
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
# TorqHeader - App Shell Topbar

O \`TorqHeader\` é o cabeçalho principal da aplicação ("App Shell Topbar") que resolve três aspectos fundamentais:
**identidade**, **navegação** e **contexto do usuário**.

## Estrutura de 3 Zonas

O header é organizado em três zonas bem definidas:

1. **Esquerda**: Identidade + Contexto (Logo + Nome do produto/módulo)
2. **Centro**: Navegação Principal (Links para seções principais)
3. **Direita**: Ações Rápidas + Busca + Usuário

## Características

- ✅ **Design Tokens**: Usa tokens semânticos do DS (\`--color-bg-surface-elevated\`, \`--color-fg-strong\`, etc.)
- ✅ **Atalhos de Teclado**:
  - \`Ctrl+K\` ou \`Cmd+K\`: Foca no campo de busca
  - \`Alt+1\`, \`Alt+2\`, etc.: Navega entre itens de navegação
  - \`Escape\`: Fecha menu mobile
- ✅ **Acessibilidade**: WCAG AA com roles, aria-labels e navegação por teclado
- ✅ **Responsivo**: Menu mobile com transições suaves
- ✅ **Slots Flexíveis**: Customização completa via slots

## Uso básico

\`\`\`vue
<TorqHeader
  app-name="Minha Aplicação"
  app-subtitle="Módulo Principal"
  :navigation-items="navigation"
  :active-path="currentPath"
  show-search
  @navigate="onNavigate"
  @search="onSearch"
  @toggle-theme="onToggleTheme"
>
  <!-- Ações rápidas (botões primários do fluxo atual) -->
  <template #quick-actions>
    <TorqBtn variant="primary" size="sm">
      <TorqIcon icon="mdi:plus" size="18" class="mr-1.5" />
      Nova Oportunidade
    </TorqBtn>
  </template>

  <!-- Avatar/Usuário -->
  <template #avatar>
    <TorqAvatar initials="DS" size="sm" />
  </template>

  <!-- Breadcrumbs na linha secundária -->
  <template #secondary-left>
    <TorqBreadcrumb :items="breadcrumbItems" />
  </template>
</TorqHeader>
\`\`\`

## Tokens Semânticos Utilizados

O header utiliza os seguintes tokens do Design System:

- \`--color-bg-surface-elevated\`: Fundo principal do header
- \`--color-fg-strong\`: Texto principal (nome do app)
- \`--color-fg-muted\`: Texto secundário (subtítulo, placeholders)
- \`--color-border-subtle\`: Borda inferior do header
- \`--size-header-height\`: Altura fixa do header (64px)
- \`--spacing-*\`: Espaçamentos consistentes
- \`--shadow-focus-ring\`: Anel de foco para acessibilidade
        `,
      },
    },
  },
  argTypes: {
    appName: {
      description: "Título exibido ao lado do logo",
      control: "text",
    },
    appSubtitle: {
      description: "Subtítulo exibido abaixo do título",
      control: "text",
    },
    showSearch: {
      description: "Exibe o campo de busca",
      control: "boolean",
    },
    showThemeToggle: {
      description: "Exibe o botão padrão de alternância de tema",
      control: "boolean",
    },
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const PlaygroundHeader: Story = {
  args: {
    appName: "Torq Playground",
    appSubtitle: "Design System em ação",
    logo: {
      src: "/logo.svg",
      alt: "Torq",
    },
    navigationItems: defaultNavigation,
    showSearch: true,
    showThemeToggle: true,
    activePath: "/components",
  },
  render: (args: Story["args"]) => ({
    components: { TorqHeader, TorqBreadcrumb, TorqAvatar, TorqBtn, TorqIcon },
    setup() {
      const searchTerm = ref("");
      const breadcrumbItems = [{ label: "Home", to: { path: "/" } }, { label: "Componentes" }];

      function handleSearch(term: string) {
        searchTerm.value = term;
      }

      return {
        args,
        searchTerm,
        breadcrumbItems,
        handleSearch,
      };
    },
    template: `
      <div class="bg-bg min-h-screen">
        <TorqHeader
          v-bind="args"
          :search-term="searchTerm"
          @search="handleSearch"
        >
          <!-- Exemplo de ações rápidas -->
          <template #quick-actions>
            <TorqBtn variant="primary" size="sm">
              <TorqIcon icon="mdi:plus" size="18" class="mr-1.5" />
              Nova Ação
            </TorqBtn>
          </template>

          <template #secondary-left>
            <TorqBreadcrumb :items="breadcrumbItems" />
          </template>
          <template #avatar>
            <TorqAvatar initials="DS" size="sm" />
          </template>
        </TorqHeader>
        <div class="max-w-7xl mx-auto px-4 md:px-6 py-10 space-y-4">
          <p class="text-fg-secondary text-sm">
            Use os controles na aba "Controls" para explorar as variações do componente.
          </p>
          <div class="mt-4 p-4 rounded-lg" style="background-color: var(--color-bg-subtle); border: 1px solid var(--color-border-subtle);">
            <h3 class="font-semibold mb-2" style="color: var(--color-fg-strong);">Atalhos de Teclado:</h3>
            <ul class="space-y-1 text-sm" style="color: var(--color-fg-muted);">
              <li><kbd class="px-1.5 py-0.5 rounded" style="background-color: var(--color-bg-surface-elevated); border: 1px solid var(--color-border-subtle);">Ctrl</kbd> + <kbd class="px-1.5 py-0.5 rounded" style="background-color: var(--color-bg-surface-elevated); border: 1px solid var(--color-border-subtle);">K</kbd>: Focar busca</li>
              <li><kbd class="px-1.5 py-0.5 rounded" style="background-color: var(--color-bg-surface-elevated); border: 1px solid var(--color-border-subtle);">Alt</kbd> + <kbd class="px-1.5 py-0.5 rounded" style="background-color: var(--color-bg-surface-elevated); border: 1px solid var(--color-border-subtle);">1-3</kbd>: Navegar entre itens</li>
              <li><kbd class="px-1.5 py-0.5 rounded" style="background-color: var(--color-bg-surface-elevated); border: 1px solid var(--color-border-subtle);">Esc</kbd>: Fechar menu mobile</li>
            </ul>
          </div>
        </div>
      </div>
    `,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    const header = canvasElement.querySelector('header[data-component="torq-header"]');
    expect(header).toBeTruthy();

    const title = await canvas.findByText("Torq Playground");
    await expect(title).toBeInTheDocument();

    const navButton = await canvas.findByRole("button", { name: "Componentes" });
    await expect(navButton).toBeInTheDocument();
  },
};

export const WithQuickActions: Story = {
  args: {
    appName: "Torq Vue App",
    appSubtitle: "Playground",
    navigationItems: [
      { id: "dashboard", label: "Dashboard", icon: "mdi:view-dashboard", to: "/dashboard" },
      { id: "funil", label: "Funil", icon: "mdi:chart-funnel", to: "/funil" },
      { id: "regras", label: "Regras", icon: "mdi:code-braces", to: "/regras" },
      { id: "config", label: "Configuração", icon: "mdi:cog", to: "/config" },
    ],
    showSearch: true,
    showThemeToggle: true,
    activePath: "/dashboard",
  },
  render: (args: Story["args"]) => ({
    components: { TorqHeader, TorqBtn, TorqIcon, TorqAvatar },
    setup() {
      const searchTerm = ref("");

      return {
        args,
        searchTerm,
      };
    },
    template: `
      <div class="bg-bg min-h-screen">
        <TorqHeader
          v-bind="args"
          :search-term="searchTerm"
        >
          <template #quick-actions>
            <TorqBtn variant="primary" size="sm">
              <TorqIcon icon="mdi:plus" size="18" class="mr-1.5" />
              Nova Oportunidade
            </TorqBtn>
            <TorqBtn variant="ghost" size="sm">
              <TorqIcon icon="mdi:content-save" size="18" class="mr-1.5" />
              Salvar
            </TorqBtn>
          </template>
          <template #avatar>
            <TorqAvatar initials="JD" size="sm" />
          </template>
        </TorqHeader>
        <div class="max-w-7xl mx-auto px-4 md:px-6 py-10">
          <p class="text-fg-secondary text-sm">
            Exemplo de header com área de ações rápidas (slot \`quick-actions\`).
          </p>
        </div>
      </div>
    `,
  }),
};
