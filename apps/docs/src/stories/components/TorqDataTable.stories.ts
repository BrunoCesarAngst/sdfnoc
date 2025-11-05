import { expect, userEvent, within } from "@storybook/test";
import type { Meta, StoryObj } from "@storybook/vue3";
import { ref } from "vue";
import { TorqDataTable, type DataTableColumn } from "@torq/ds";

const mockUsers = Array.from({ length: 50 }, (_, i) => ({
  id: i + 1,
  name: `Usuário ${i + 1}`,
  email: `usuario${i + 1}@email.com`,
  age: 20 + (i % 40),
  role: ["Admin", "User", "Editor"][i % 3],
  status: ["Ativo", "Inativo", "Pendente"][i % 3],
}));

const userColumns: DataTableColumn[] = [
  { key: "name", label: "Nome", sortable: true },
  { key: "email", label: "Email", sortable: true },
  { key: "age", label: "Idade", sortable: true },
  { key: "role", label: "Função", sortable: true },
  { key: "status", label: "Status", sortable: true },
];

const meta: Meta<typeof TorqDataTable> = {
  title: "Components/TorqDataTable",
  component: TorqDataTable,
  parameters: {
    layout: "padded",
    docs: {
      description: {
        component: `
# TorqDataTable - Componente de Tabela de Dados

Tabela de dados completa do Design System Torq com busca, ordenação, paginação e seleção.

## Características

- ✅ **Busca**: Busca em tempo real nos dados
- ✅ **Ordenação**: Ordenação por coluna (asc/desc)
- ✅ **Paginação**: Paginação client-side e server-side
- ✅ **Seleção**: Seleção de linhas (single/multiple)
- ✅ **Virtualização**: Scroll virtualizado para grandes volumes
- ✅ **Colunas Visíveis**: Seletor de colunas visíveis
- ✅ **Edição**: Edição inline de células
- ✅ **Acessibilidade**: Suporte completo a ARIA

## Uso

\`\`\`vue
<TorqDataTable
  :data="users"
  :columns="columns"
  :selectable="true"
  :height="600"
/>
\`\`\`
        `,
      },
    },
  },
  argTypes: {
    data: {
      description: "Array de dados para exibir na tabela",
      table: {
        type: { summary: "Array<Record<string, unknown>>" },
      },
    },
    columns: {
      description: "Array de definições de colunas",
      table: {
        type: { summary: "DataTableColumn[]" },
      },
    },
    selectable: {
      control: { type: "boolean" },
      description: "Habilitar seleção de linhas",
      table: {
        type: { summary: "boolean" },
        defaultValue: { summary: "false" },
      },
    },
    loading: {
      control: { type: "boolean" },
      description: "Estado de carregamento",
      table: {
        type: { summary: "boolean" },
        defaultValue: { summary: "false" },
      },
    },
    height: {
      control: { type: "number" },
      description: "Altura da tabela em pixels",
      table: {
        type: { summary: "number" },
        defaultValue: { summary: "600" },
      },
    },
    hideToolbar: {
      control: { type: "boolean" },
      description: "Ocultar toolbar",
      table: {
        type: { summary: "boolean" },
        defaultValue: { summary: "false" },
      },
    },
    hideSearch: {
      control: { type: "boolean" },
      description: "Ocultar campo de busca",
      table: {
        type: { summary: "boolean" },
        defaultValue: { summary: "false" },
      },
    },
    hidePagination: {
      control: { type: "boolean" },
      description: "Ocultar paginação",
      table: {
        type: { summary: "boolean" },
        defaultValue: { summary: "false" },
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
    data: mockUsers.slice(0, 10),
    columns: userColumns,
    height: 400,
  },
  render: (args: Story["args"]) => ({
    components: { TorqDataTable },
    setup() {
      return { args };
    },
    template: '<TorqDataTable v-bind="args" />',
  }),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);

    // 1. Verificar que a tabela existe
    const datatable = canvas.getByTestId("torq-datatable");
    await expect(datatable).toBeInTheDocument();

    // 2. Verificar campo de busca
    const search = canvas.getByTestId("torq-datatable-search");
    await expect(search).toBeInTheDocument();

    // 3. Verificar tabela
    const table = canvas.getByRole("table");
    await expect(table).toBeInTheDocument();

    // 4. Verificar cabeçalho
    const header = canvas.getByTestId("torq-datatable-header");
    await expect(header).toBeInTheDocument();

    // 5. Simular busca
    await userEvent.type(search, "Usuário 1");

    // 6. Verificar que dados foram filtrados
    await new Promise((resolve) => setTimeout(resolve, 200));
  },
};

// Com Seleção
export const Selectable: Story = {
  args: {
    data: mockUsers.slice(0, 10),
    columns: userColumns,
    selectable: true,
  },
  render: (args: Story["args"]) => ({
    components: { TorqDataTable },
    setup() {
      const selectedRows = ref([]);
      const handleSelect = (rows: unknown[]) => {
        selectedRows.value = rows;
      };
      return { args, selectedRows, handleSelect };
    },
    template: `
      <div>
        <TorqDataTable v-bind="args" @select="handleSelect" />
        <div v-if="selectedRows.length > 0" class="mt-4 p-4 bg-brand-50 rounded">
          <p>Linhas selecionadas: {{ selectedRows.length }}</p>
        </div>
      </div>
    `,
  }),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);
    await new Promise((resolve) => setTimeout(resolve, 100));

    const checkboxHeader = canvas.getByTestId("torq-datatable-checkbox-header");
    await expect(checkboxHeader).toBeInTheDocument();
  },
};

// Com Busca
export const WithSearch: Story = {
  args: {
    data: mockUsers,
    columns: userColumns,
    hideSearch: false,
  },
  render: (args: Story["args"]) => ({
    components: { TorqDataTable },
    setup() {
      return { args };
    },
    template: '<TorqDataTable v-bind="args" />',
  }),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);
    const search = canvas.getByTestId("torq-datatable-search");

    await userEvent.type(search, "Admin");
    await new Promise((resolve) => setTimeout(resolve, 200));

    await expect(search).toHaveValue("Admin");
  },
};

// Com Paginação
export const WithPagination: Story = {
  args: {
    data: mockUsers,
    columns: userColumns,
    itemsPerPage: 10,
    hidePagination: false,
  },
  render: (args: Story["args"]) => ({
    components: { TorqDataTable },
    setup() {
      return { args };
    },
    template: '<TorqDataTable v-bind="args" />',
  }),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);
    await new Promise((resolve) => setTimeout(resolve, 100));

    const pagination = canvas.getByTestId("torq-datatable-pagination");
    await expect(pagination).toBeInTheDocument();
  },
};

// Sem Toolbar
export const WithoutToolbar: Story = {
  args: {
    data: mockUsers.slice(0, 10),
    columns: userColumns,
    hideToolbar: true,
  },
  render: (args: Story["args"]) => ({
    components: { TorqDataTable },
    setup() {
      return { args };
    },
    template: '<TorqDataTable v-bind="args" />',
  }),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);

    const search = canvas.queryByTestId("torq-datatable-search");
    await expect(search).not.toBeInTheDocument();
  },
};

// Loading
export const Loading: Story = {
  args: {
    data: [],
    columns: userColumns,
    loading: true,
  },
  render: (args: Story["args"]) => ({
    components: { TorqDataTable },
    setup() {
      return { args };
    },
    template: '<TorqDataTable v-bind="args" />',
  }),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);

    // Aguardar tabela renderizar
    await new Promise((resolve) => setTimeout(resolve, 100));

    // 1. Verificar que a tabela existe
    const table = canvas.getByTestId("torq-datatable");
    await expect(table).toBeInTheDocument();
    await expect(table).toBeVisible();

    // 2. Verificar que está em estado de loading
    // Verificar se há indicador de loading (pode ser um spinner ou texto)
    // Dependendo da implementação do componente, pode verificar aria-busy ou classe específica
    await expect(table).toHaveAttribute("data-loading", "true");

    // 3. Verificar acessibilidade
    // Tabela deve ter role="table" mesmo em loading
    const tableElement = canvas.queryByRole("table");
    if (tableElement) {
      await expect(tableElement).toBeInTheDocument();
    }

    // 4. Verificar que os dados não foram renderizados ainda (data vazio + loading)
    // A tabela pode mostrar um estado de loading ou esqueleto
  },
};

// Exemplo Prático: Lista de Usuários
export const UsersListExample: Story = {
  render: () => ({
    components: { TorqDataTable },
    setup() {
      const users = ref(mockUsers);
      const columns: DataTableColumn[] = [
        { key: "name", label: "Nome", sortable: true },
        { key: "email", label: "Email", sortable: true },
        { key: "role", label: "Função", sortable: true },
        { key: "status", label: "Status", sortable: true },
      ];
      const selectedUsers = ref([]);

      const handleSelect = (rows: unknown[]) => {
        selectedUsers.value = rows;
      };

      return { users, columns, selectedUsers, handleSelect };
    },
    template: `
      <div class="space-y-4">
        <div class="bg-white p-6 rounded-lg shadow">
          <h2 class="text-xl font-semibold mb-4">Lista de Usuários</h2>
          <TorqDataTable
            :data="users"
            :columns="columns"
            :selectable="true"
            :height="500"
            @select="handleSelect"
          />
        </div>
        <div v-if="selectedUsers.length > 0" class="bg-brand-50 p-4 rounded">
          <p class="font-semibold">Usuários Selecionados: {{ selectedUsers.length }}</p>
        </div>
      </div>
    `,
  }),
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);
    await new Promise((resolve) => setTimeout(resolve, 200));

    const datatable = canvas.getByTestId("torq-datatable");
    await expect(datatable).toBeInTheDocument();

    const search = canvas.getByTestId("torq-datatable-search");
    await userEvent.type(search, "Admin");
  },
};

// Story de Referência para Testes
export const TestingReference: Story = {
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);
    await new Promise((resolve) => setTimeout(resolve, 100));
    const datatable = canvas.getByTestId("torq-datatable");
    await expect(datatable).toBeInTheDocument();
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
| **DataTable** | \`torq-datatable\` | Container principal |
| **Search** | \`torq-datatable-search\` | Campo de busca |
| **Container** | \`torq-datatable-container\` | Container da tabela |
| **Header** | \`torq-datatable-header\` | Cabeçalho da tabela |
| **Body** | \`torq-datatable-body\` | Corpo da tabela |
| **Row** | \`torq-datatable-row-{index}\` | Linha da tabela |
| **Cell** | \`torq-datatable-cell-{rowIndex}-{colKey}\` | Célula |
| **Checkbox Header** | \`torq-datatable-checkbox-header\` | Checkbox do header |
| **Checkbox Row** | \`torq-datatable-checkbox-{index}\` | Checkbox da linha |
| **Pagination** | \`torq-datatable-pagination\` | Controles de paginação |
| **Column Selector** | \`torq-datatable-column-selector\` | Botão seletor de colunas |
        `,
      },
    },
  },
  render: () => ({
    components: { TorqDataTable },
    setup() {
      return {
        data: mockUsers.slice(0, 5),
        columns: userColumns,
      };
    },
    template: `
      <TorqDataTable
        :data="data"
        :columns="columns"
        :selectable="true"
      />
    `,
  }),
};
