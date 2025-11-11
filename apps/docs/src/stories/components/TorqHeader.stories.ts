import { expect, within } from "@storybook/test";
import type { Meta, StoryObj } from "@storybook/vue3";
import { ref } from "vue";

import { TorqAvatar, TorqBreadcrumb, TorqHeader } from "@torq/ds";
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
# TorqHeader - Cabeçalho completo da aplicação

O \`TorqHeader\` oferece um cabeçalho responsivo com slots e eventos
para navegação, busca, alternância de tema e ações personalizadas.

## Uso básico

\`\`\`vue
<TorqHeader
  :navigation-items="navigation"
  :active-path="currentPath"
  show-search
  @navigate="onNavigate"
  @search="onSearch"
  @toggle-theme="onToggleTheme"
>
  <template #secondary-left>
    <TorqBreadcrumb :items="breadcrumbItems" />
  </template>
  <template #avatar>
    <TorqAvatar initials="DS" size="sm" />
  </template>
</TorqHeader>
\`\`\`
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
    components: { TorqHeader, TorqBreadcrumb, TorqAvatar },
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
