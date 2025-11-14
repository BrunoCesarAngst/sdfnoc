<script setup lang="ts">
// @ts-expect-error - Vue types resolution issue (temporary workaround)
import { ref } from "vue";
import { TorqDataTable, TorqCard, TorqSection, TorqBreadcrumb, TorqDialog, TorqTextField, type DataTableColumn } from "@torq/ds";

// Interface para os dados da tabela
interface TableRow {
  id: number;
  nome: string;
  email: string;
  status: "ativo" | "inativo";
  idade: number;
  cidade: string;
  salario: number;
  departamento: string;
}

// Dados de exemplo
const tableData = ref([
  { id: 1, nome: "João Silva", email: "joao@example.com", status: "ativo", idade: 28, cidade: "São Paulo", salario: 5000, departamento: "TI" },
  { id: 2, nome: "Maria Santos", email: "maria@example.com", status: "inativo", idade: 32, cidade: "Rio de Janeiro", salario: 6000, departamento: "RH" },
  { id: 3, nome: "Pedro Costa", email: "pedro@example.com", status: "ativo", idade: 25, cidade: "Belo Horizonte", salario: 4500, departamento: "TI" },
  { id: 4, nome: "Ana Paula", email: "ana@example.com", status: "ativo", idade: 30, cidade: "Curitiba", salario: 5500, departamento: "Vendas" },
  { id: 5, nome: "Carlos Eduardo", email: "carlos@example.com", status: "ativo", idade: 35, cidade: "Porto Alegre", salario: 7000, departamento: "RH" },
  { id: 6, nome: "Fernanda Lima", email: "fernanda@example.com", status: "inativo", idade: 27, cidade: "Brasília", salario: 4800, departamento: "Vendas" },
  { id: 7, nome: "Roberto Alves", email: "roberto@example.com", status: "ativo", idade: 29, cidade: "São Paulo", salario: 5200, departamento: "TI" },
  { id: 8, nome: "Juliana Souza", email: "juliana@example.com", status: "ativo", idade: 31, cidade: "Rio de Janeiro", salario: 5800, departamento: "Vendas" },
]);

// Colunas básicas
const basicColumns: DataTableColumn[] = [
  { key: "nome", label: "Nome", sortable: true },
  { key: "email", label: "Email", sortable: true },
  { key: "status", label: "Status", sortable: true },
];

// Colunas avançadas com formatação
const advancedColumns: DataTableColumn[] = [
  { key: "nome", label: "Nome", sortable: true, width: "200px" },
  { key: "email", label: "Email", sortable: true, width: "250px" },
  { key: "idade", label: "Idade", sortable: true, width: "100px" },
  { key: "cidade", label: "Cidade", sortable: true, width: "150px" },
  {
    key: "status",
    label: "Status",
    sortable: true,
    width: "120px",
    format: (value) => {
      const status = String(value);
      return status === "ativo" ? "✅ Ativo" : "❌ Inativo";
    },
  },
];

// Colunas para seleção
const selectableColumns: DataTableColumn[] = [
  { key: "nome", label: "Nome", sortable: true },
  { key: "email", label: "Email", sortable: true },
  { key: "status", label: "Status", sortable: true },
];

// Colunas com filtros e tooltips
const filterableColumns: DataTableColumn[] = [
  {
    key: "nome",
    label: "Nome Completo",
    sortable: true,
    filterable: true,
    headerTooltip: "Nome completo do funcionário",
    width: "200px",
  },
  {
    key: "email",
    label: "Email",
    sortable: true,
    filterable: true,
    headerTooltip: "Endereço de email corporativo",
    width: "250px",
  },
  {
    key: "cidade",
    label: "Cidade",
    sortable: true,
    filterable: true,
    width: "150px",
  },
  {
    key: "departamento",
    label: "Departamento",
    sortable: true,
    filterable: true,
    width: "150px",
  },
  {
    key: "salario",
    label: "Salário",
    sortable: true,
    width: "120px",
    format: (value) => `R$ ${Number(value).toLocaleString("pt-BR")}`,
    cellClass: (row) => (Number((row as TableRow).salario) > 5500 ? "text-green-600 font-semibold" : ""),
    footer: (items) => {
      const total = (items as TableRow[]).reduce((sum: number, item: TableRow) => sum + (item.salario || 0), 0);
      return `Total: R$ ${total.toLocaleString("pt-BR")}`;
    },
  },
  {
    key: "status",
    label: "Status",
    sortable: true,
    filterable: true,
    width: "120px",
    cellClass: (row) => ((row as TableRow).status === "ativo" ? "text-green-600" : "text-red-600"),
    format: (value) => {
      const status = String(value);
      return status === "ativo" ? "✅ Ativo" : "❌ Inativo";
    },
  },
];

// Colunas para expansão
const expandableColumns: DataTableColumn[] = [
  { key: "nome", label: "Nome", sortable: true },
  { key: "email", label: "Email", sortable: true },
  { key: "cidade", label: "Cidade", sortable: true },
  { key: "departamento", label: "Departamento", sortable: true },
];

// Colunas completas com todas as funcionalidades para demonstração
const completeColumns: DataTableColumn[] = [
  {
    key: "nome",
    label: "Nome Completo",
    sortable: true,
    filterable: true,
    editable: true,
    headerTooltip: "Nome completo do funcionário (editável)",
    width: "200px",
  },
  {
    key: "email",
    label: "Email",
    sortable: true,
    filterable: true,
    editable: true,
    headerTooltip: "Endereço de email corporativo (editável)",
    width: "250px",
  },
  {
    key: "cidade",
    label: "Cidade",
    sortable: true,
    filterable: true,
    editable: true,
    width: "150px",
  },
  {
    key: "departamento",
    label: "Departamento",
    sortable: true,
    filterable: true,
    width: "150px",
  },
  {
    key: "salario",
    label: "Salário",
    sortable: true,
    width: "120px",
    format: (value) => `R$ ${Number(value).toLocaleString("pt-BR")}`,
    cellClass: (row) => (Number((row as TableRow).salario) > 5500 ? "text-green-600 font-semibold" : ""),
    footer: (items) => {
      const total = (items as TableRow[]).reduce((sum: number, item: TableRow) => sum + (item.salario || 0), 0);
      return `Total: R$ ${total.toLocaleString("pt-BR")}`;
    },
  },
  {
    key: "status",
    label: "Status",
    sortable: true,
    filterable: true,
    width: "120px",
    cellClass: (row) => ((row as TableRow).status === "ativo" ? "text-green-600" : "text-red-600"),
    format: (value) => {
      const status = String(value);
      return status === "ativo" ? "✅ Ativo" : "❌ Inativo";
    },
  },
];

// Estados
const selectedRows = ref<unknown[]>([]);
const expandedRows = ref<(string | number)[]>([]);
const isDense = ref(false);
const multiSortEnabled = ref(false);
const searchDebounceValue = ref(300);

// Funções de manipulação
function handleSelect(rows: readonly unknown[]) {
  selectedRows.value = [...rows];
}

function handleSort(column: string | string[], order: "asc" | "desc" | ("asc" | "desc")[]) {
  console.log(`Ordenando por ${column} em ordem ${order}`);
}

function handleExpand(row: unknown) {
  console.log("Linha expandida:", row);
}

function handleCollapse(row: unknown) {
  console.log("Linha recolhida:", row);
}

function handleEdit(row: unknown, column: string, value: unknown) {
  const tableRow = row as TableRow;
  console.log(`Editando ${column} da linha ${tableRow.id} para:`, value);
  // Aqui você faria a atualização real dos dados
  (tableRow as unknown as Record<string, unknown>)[column] = value;
}

// Classes dinâmicas por linha
function getRowClass(item: unknown) {
  const row = item as TableRow;
  if (row.status === "inativo") return "opacity-60";
  if (row.salario > 6000) return "bg-primary-50/30";
  return "";
}

// Estilos dinâmicos por linha
function getRowStyle(item: unknown) {
  const row = item as TableRow;
  if (row.status === "ativo") {
    return { borderLeft: "3px solid #10b981" };
  }
  return {};
}

// Estados para CRUD Actions
const dialogOpen = ref(false);
const editingRow = ref<TableRow | null>(null);
const formData = ref<Partial<TableRow>>({});

// Handlers para CRUD Actions
function handleCreate() {
  editingRow.value = null;
  formData.value = {};
  dialogOpen.value = true;
}

function handleUpdate(row: unknown) {
  editingRow.value = row as TableRow;
  formData.value = { ...(row as TableRow) };
  dialogOpen.value = true;
}

function handleDelete(row: unknown) {
  const tableRow = row as TableRow;
  if (confirm(`Tem certeza que deseja deletar ${tableRow.nome}?`)) {
    const index = tableData.value.findIndex((item: TableRow) => item.id === tableRow.id);
    if (index > -1) {
      tableData.value.splice(index, 1);
    }
  }
}

function handleSave() {
  if (editingRow.value) {
    // Atualizar
    const index = tableData.value.findIndex((item: TableRow) => item.id === editingRow.value!.id);
    if (index > -1) {
      tableData.value[index] = { ...tableData.value[index], ...formData.value };
    }
  } else {
    // Criar
    const newId = Math.max(...tableData.value.map((item: TableRow) => item.id), 0) + 1;
    tableData.value.push({
      id: newId,
      nome: formData.value.nome || "",
      email: formData.value.email || "",
      status: formData.value.status || "ativo",
      idade: formData.value.idade || 0,
      cidade: formData.value.cidade || "",
      salario: formData.value.salario || 0,
      departamento: formData.value.departamento || "",
    } as TableRow);
  }
  dialogOpen.value = false;
  editingRow.value = null;
  formData.value = {};
}
</script>

<template>
  <div class="space-y-6">
    <TorqSection>
      <TorqBreadcrumb
        :items="[
          { label: 'Home', to: '/' },
          { label: 'Componentes', to: '/components' },
          { label: 'DataTable' },
        ]"
      />
      <h1 class="text-4xl font-bold mt-4 mb-2 text-fg">TorqDataTable</h1>
      <p class="text-lg text-fg-secondary mb-4">
        Tabela de dados completa com ordenação, paginação, filtros, expansão, classes dinâmicas e muito mais.
      </p>
      <div class="flex flex-wrap gap-2 mt-4">
        <span class="px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full text-sm font-medium">✅ Ordenação</span>
        <span class="px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full text-sm font-medium">🔍 Busca & Filtros</span>
        <span class="px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full text-sm font-medium">📄 Paginação</span>
        <span class="px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full text-sm font-medium">☑️ Seleção</span>
        <span class="px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full text-sm font-medium">📖 Expansão</span>
        <span class="px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full text-sm font-medium">🎨 Classes Dinâmicas</span>
        <span class="px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full text-sm font-medium">⚡ Edição Inline</span>
        <span class="px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full text-sm font-medium">📊 Footer Customizável</span>
        <span class="px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full text-sm font-medium">⌨️ Navegação por Teclado</span>
        <span class="px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full text-sm font-medium">⚡ Debounce</span>
        <span class="px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full text-sm font-medium">🛡️ Tratamento de Erros</span>
        <span class="px-3 py-1 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full text-sm font-medium">🌐 Agnóstico ao Backend</span>
      </div>
    </TorqSection>

    <!-- SEÇÃO: BÁSICO -->
    <div class="space-y-6">
      <h2 class="text-3xl font-bold text-fg border-b border-border pb-2">📋 Funcionalidades Básicas</h2>

      <TorqCard>
        <div class="mb-4">
          <div class="flex items-center gap-2 mb-2">
            <h3 class="text-2xl font-semibold text-fg">1. Uso Básico</h3>
            <span class="px-2 py-0.5 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 rounded text-xs font-medium">Básico</span>
          </div>
          <p class="text-sm text-fg-secondary mb-2">
            Tabela simples com dados e colunas básicas. <strong class="text-fg">Clique nos cabeçalhos para ordenar</strong> (ícone aparece ao lado do nome).
          </p>
          <div class="bg-blue-50 dark:bg-blue-950/20 border-l-4 border-blue-500 p-3 rounded mb-4">
            <p class="text-sm text-blue-900 dark:text-blue-200">
              <strong>💡 Dica:</strong> Todas as colunas têm <code class="bg-blue-100 dark:bg-blue-900 px-1 rounded">sortable: true</code> para permitir ordenação.
            </p>
          </div>
        </div>
        <TorqDataTable :data="tableData" :columns="basicColumns" />
      </TorqCard>

      <TorqCard>
        <div class="mb-4">
          <div class="flex items-center gap-2 mb-2">
            <h3 class="text-2xl font-semibold text-fg">2. Ordenação e Formatação</h3>
            <span class="px-2 py-0.5 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded text-xs font-medium">Ordenação</span>
            <span class="px-2 py-0.5 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 rounded text-xs font-medium">Formatação</span>
          </div>
          <p class="text-sm text-fg-secondary mb-2">
            Veja como formatar valores usando a função <code class="bg-bg-tertiary px-1 rounded">format</code>. O status usa emojis e a idade mostra números.
          </p>
          <div class="bg-purple-50 dark:bg-purple-950/20 border-l-4 border-purple-500 p-3 rounded mb-4">
            <p class="text-sm text-purple-900 dark:text-purple-200">
              <strong>🔍 Experimente:</strong> Clique em "Status" para ver os emojis se reorganizarem. A função <code class="bg-purple-100 dark:bg-purple-900 px-1 rounded">format</code> transforma o valor antes de exibir.
            </p>
          </div>
        </div>
        <TorqDataTable :data="tableData" :columns="advancedColumns" @sort="handleSort" />
      </TorqCard>

      <TorqCard>
        <div class="mb-4">
          <div class="flex items-center gap-2 mb-2">
            <h3 class="text-2xl font-semibold text-fg">3. Busca e Paginação</h3>
            <span class="px-2 py-0.5 bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-300 rounded text-xs font-medium">Busca</span>
            <span class="px-2 py-0.5 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 rounded text-xs font-medium">Paginação</span>
          </div>
          <p class="text-sm text-fg-secondary mb-2">
            Use a <strong class="text-fg">barra de busca no topo</strong> para filtrar dados em todas as colunas. A paginação permite navegar entre páginas.
          </p>
          <div class="bg-orange-50 dark:bg-orange-950/20 border-l-4 border-orange-500 p-3 rounded mb-4">
            <p class="text-sm text-orange-900 dark:text-orange-200">
              <strong>🎯 Teste:</strong> Digite "São Paulo" na busca para filtrar apenas funcionários dessa cidade. Ou digite "5000" para ver salários próximos a esse valor.
            </p>
          </div>
        </div>
        <TorqDataTable
          :data="tableData"
          :columns="advancedColumns"
          :items-per-page="3"
          :height="400"
        />
      </TorqCard>

      <TorqCard>
        <div class="mb-4">
          <div class="flex items-center gap-2 mb-2">
            <h3 class="text-2xl font-semibold text-fg">4. Seleção de Linhas</h3>
            <span class="px-2 py-0.5 bg-teal-100 dark:bg-teal-900/30 text-teal-700 dark:text-teal-300 rounded text-xs font-medium">Seleção</span>
          </div>
          <p class="text-sm text-fg-secondary mb-2">
            Ative a seleção múltipla com <code class="bg-bg-tertiary px-1 rounded">selectable</code>. Use o checkbox no cabeçalho para selecionar todas as linhas.
          </p>
          <div v-if="selectedRows.length > 0" class="mb-4 p-4 bg-teal-50 dark:bg-teal-950/30 rounded-lg border-2 border-teal-200 dark:border-teal-800">
            <p class="text-sm text-fg font-semibold">
              ✅ <strong>{{ selectedRows.length }}</strong> linha(s) selecionada(s)
            </p>
            <p class="text-xs text-fg-secondary mt-1">Evento <code>@select</code> disparado!</p>
          </div>
          <div class="bg-teal-50 dark:bg-teal-950/20 border-l-4 border-teal-500 p-3 rounded mb-4">
            <p class="text-sm text-teal-900 dark:text-teal-200">
              <strong>✓ Teste:</strong> Marque alguns checkboxes e veja o contador acima atualizar em tempo real.
            </p>
          </div>
        </div>
        <TorqDataTable
          :data="tableData"
          :columns="selectableColumns"
          selectable
          @select="handleSelect"
        />
      </TorqCard>
    </div>

    <!-- SEÇÃO: FILTROS E BUSCA AVANÇADA -->
    <div class="space-y-6 mt-8">
      <h2 class="text-3xl font-bold text-fg border-b border-border pb-2">🔍 Filtros e Busca Avançada</h2>

      <TorqCard>
        <div class="mb-4">
          <div class="flex items-center gap-2 mb-2">
            <h3 class="text-2xl font-semibold text-fg">5. Filtros por Coluna</h3>
            <span class="px-2 py-0.5 bg-pink-100 dark:bg-pink-900/30 text-pink-700 dark:text-pink-300 rounded text-xs font-medium">Filtros</span>
          </div>
          <p class="text-sm text-fg-secondary mb-2">
            Cada coluna pode ter seu <strong class="text-fg">próprio filtro individual</strong> além da busca global. Use <code class="bg-bg-tertiary px-1 rounded">filterable: true</code> nas colunas.
          </p>
          <div class="bg-pink-50 dark:bg-pink-950/20 border-l-4 border-pink-500 p-3 rounded mb-4">
            <p class="text-sm text-pink-900 dark:text-pink-200">
              <strong>🎯 Experimente:</strong> Veja os campos de filtro abaixo dos cabeçalhos. Digite "TI" no filtro de Departamento ou "Rio" no filtro de Cidade. Os filtros funcionam em conjunto!
            </p>
          </div>
        </div>
        <TorqDataTable :data="tableData" :columns="filterableColumns" :items-per-page="5" />
      </TorqCard>
    </div>

    <!-- SEÇÃO: EXPANSÃO E DETALHES -->
    <div class="space-y-6 mt-8">
      <h2 class="text-3xl font-bold text-fg border-b border-border pb-2">📖 Expansão e Detalhes</h2>

      <TorqCard>
        <div class="mb-4">
          <div class="flex items-center gap-2 mb-2">
            <h3 class="text-2xl font-semibold text-fg">6. Expansão de Linhas</h3>
            <span class="px-2 py-0.5 bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 rounded text-xs font-medium">Expansão</span>
            <span class="px-2 py-0.5 bg-cyan-100 dark:bg-cyan-900/30 text-cyan-700 dark:text-cyan-300 rounded text-xs font-medium">Slot</span>
          </div>
          <p class="text-sm text-fg-secondary mb-2">
            <strong class="text-fg">Clique no botão ▶️ à esquerda</strong> de qualquer linha para expandir e ver detalhes adicionais. Use o slot <code class="bg-bg-tertiary px-1 rounded">expanded-item</code> para personalizar o conteúdo.
          </p>
          <div class="bg-amber-50 dark:bg-amber-950/20 border-l-4 border-amber-500 p-3 rounded mb-4">
            <p class="text-sm text-amber-900 dark:text-amber-200">
              <strong>🎯 Teste Agora:</strong> Clique no botão com seta (▶️) ao lado de qualquer linha. Veja como os detalhes aparecem abaixo! O slot permite criar qualquer layout personalizado.
            </p>
          </div>
        </div>
      <TorqDataTable
        :data="tableData"
        :columns="expandableColumns"
        :expanded="expandedRows"
        show-expand
        @expand="handleExpand"
        @collapse="handleCollapse"
        @update:expanded="expandedRows = $event"
      >
        <template #expanded-item="{ row }">
          <div class="p-4 space-y-2">
            <div class="grid grid-cols-2 gap-4">
              <div>
                <span class="font-semibold text-fg-secondary">Email:</span>
                <span class="ml-2 text-fg">{{ row.email }}</span>
              </div>
              <div>
                <span class="font-semibold text-fg-secondary">Idade:</span>
                <span class="ml-2 text-fg">{{ row.idade }} anos</span>
              </div>
              <div>
                <span class="font-semibold text-fg-secondary">Salário:</span>
                <span class="ml-2 text-fg">R$ {{ row.salario?.toLocaleString("pt-BR") }}</span>
              </div>
              <div>
                <span class="font-semibold text-fg-secondary">Status:</span>
                <span class="ml-2" :class="row.status === 'ativo' ? 'text-green-600' : 'text-red-600'">
                  {{ row.status }}
                </span>
              </div>
            </div>
          </div>
        </template>
      </TorqDataTable>
    </TorqCard>
    </div>

    <!-- SEÇÃO: PERSONALIZAÇÃO VISUAL -->
    <div class="space-y-6 mt-8">
      <h2 class="text-3xl font-bold text-fg border-b border-border pb-2">🎨 Personalização Visual</h2>

      <TorqCard>
        <div class="mb-4">
          <div class="flex items-center gap-2 mb-2">
            <h3 class="text-2xl font-semibold text-fg">7. Classes e Estilos Dinâmicos</h3>
            <span class="px-2 py-0.5 bg-violet-100 dark:bg-violet-900/30 text-violet-700 dark:text-violet-300 rounded text-xs font-medium">CSS Dinâmico</span>
          </div>
          <p class="text-sm text-fg-secondary mb-2">
            Aplique <strong class="text-fg">classes e estilos diferentes por linha ou célula</strong> baseado nos dados. Veja como funcionários inativos ficam transparentes e salários altos em verde.
          </p>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
            <div class="bg-violet-50 dark:bg-violet-950/20 border-l-4 border-violet-500 p-3 rounded">
              <p class="text-xs font-semibold text-violet-900 dark:text-violet-200 mb-1">Por Linha:</p>
              <code class="text-xs text-violet-800 dark:text-violet-300">itemClass</code> e <code class="text-xs text-violet-800 dark:text-violet-300">itemStyle</code>
            </div>
            <div class="bg-violet-50 dark:bg-violet-950/20 border-l-4 border-violet-500 p-3 rounded">
              <p class="text-xs font-semibold text-violet-900 dark:text-violet-200 mb-1">Por Célula:</p>
              <code class="text-xs text-violet-800 dark:text-violet-300">cellClass</code> e <code class="text-xs text-violet-800 dark:text-violet-300">cellStyle</code>
            </div>
          </div>
          <div class="bg-violet-50 dark:bg-violet-950/20 border-l-4 border-violet-500 p-3 rounded mb-4">
            <p class="text-sm text-violet-900 dark:text-violet-200">
              <strong>👀 Observe:</strong> Linhas com status "inativo" ficam mais transparentes (opacity-60). Linhas com salário > R$ 6.000 têm fundo destacado. Células de salário > R$ 5.500 ficam verdes e em negrito.
            </p>
          </div>
        </div>
      <TorqDataTable
        :data="tableData"
        :columns="filterableColumns"
        :item-class="getRowClass"
        :item-style="getRowStyle"
        :items-per-page="5"
      />
    </TorqCard>

      <TorqCard>
        <div class="mb-4">
          <div class="flex items-center gap-2 mb-2">
            <h3 class="text-2xl font-semibold text-fg">8. Ordenação Múltipla</h3>
            <span class="px-2 py-0.5 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 rounded text-xs font-medium">Multi-sort</span>
          </div>
          <p class="text-sm text-fg-secondary mb-2">
            Ordene por <strong class="text-fg">várias colunas ao mesmo tempo</strong>. Os números ao lado dos ícones mostram a ordem de prioridade (1, 2, 3...).
          </p>
          <div class="mb-4 p-4 bg-emerald-50 dark:bg-emerald-950/30 rounded-lg border-2 border-emerald-200 dark:border-emerald-800">
            <label class="flex items-center gap-2 cursor-pointer">
              <input v-model="multiSortEnabled" type="checkbox" class="rounded w-5 h-5" />
              <span class="text-sm text-fg font-semibold">✓ Habilitar ordenação múltipla</span>
            </label>
            <p class="text-xs text-fg-secondary mt-2 ml-7">
              Quando habilitado, clique em múltiplas colunas para ordenar por todas elas
            </p>
          </div>
          <div class="bg-emerald-50 dark:bg-emerald-950/20 border-l-4 border-emerald-500 p-3 rounded mb-4">
            <p class="text-sm text-emerald-900 dark:text-emerald-200">
              <strong>🎯 Teste:</strong> Marque o checkbox acima, depois clique em "Cidade", depois em "Nome". Veja os números 1 e 2 aparecerem mostrando a ordem de prioridade!
            </p>
          </div>
        </div>
      <TorqDataTable
        :data="tableData"
        :columns="advancedColumns"
        :multi-sort="multiSortEnabled"
        @sort="handleSort"
      />
      </TorqCard>

      <TorqCard>
        <div class="mb-4">
          <div class="flex items-center gap-2 mb-2">
            <h3 class="text-2xl font-semibold text-fg">9. Modo Dense (Compacto)</h3>
            <span class="px-2 py-0.5 bg-sky-100 dark:bg-sky-900/30 text-sky-700 dark:text-sky-300 rounded text-xs font-medium">Layout</span>
          </div>
          <p class="text-sm text-fg-secondary mb-2">
            Ative o <strong class="text-fg">modo compacto</strong> para exibir mais linhas em menos espaço. Ideal para tabelas com muitos dados.
          </p>
          <div class="mb-4 p-4 bg-sky-50 dark:bg-sky-950/30 rounded-lg border-2 border-sky-200 dark:border-sky-800">
            <label class="flex items-center gap-2 cursor-pointer">
              <input v-model="isDense" type="checkbox" class="rounded w-5 h-5" />
              <span class="text-sm text-fg font-semibold">📐 Ativar modo dense</span>
            </label>
            <p class="text-xs text-fg-secondary mt-2 ml-7">
              Reduz espaçamento, fontes e padding em 25% para caber mais conteúdo
            </p>
          </div>
          <div class="bg-sky-50 dark:bg-sky-950/20 border-l-4 border-sky-500 p-3 rounded mb-4">
            <p class="text-sm text-sky-900 dark:text-sky-200">
              <strong>👁️ Compare:</strong> Marque e desmarque o checkbox para ver a diferença de espaçamento!
            </p>
          </div>
        </div>
        <TorqDataTable :data="tableData" :columns="advancedColumns" :dense="isDense" :items-per-page="8" />
      </TorqCard>
    </div>

    <!-- SEÇÃO: FOOTER E SLOTS -->
    <div class="space-y-6 mt-8">
      <h2 class="text-3xl font-bold text-fg border-b border-border pb-2">📊 Footer e Slots Personalizados</h2>

      <TorqCard>
        <div class="mb-4">
          <div class="flex items-center gap-2 mb-2">
            <h3 class="text-2xl font-semibold text-fg">10. Footer Customizável</h3>
            <span class="px-2 py-0.5 bg-rose-100 dark:bg-rose-900/30 text-rose-700 dark:text-rose-300 rounded text-xs font-medium">Footer</span>
          </div>
          <p class="text-sm text-fg-secondary mb-2">
            Adicione um <strong class="text-fg">rodapé por coluna</strong> com totais, médias ou qualquer cálculo. Veja a coluna "Salário" com o total calculado automaticamente.
          </p>
          <div class="bg-rose-50 dark:bg-rose-950/20 border-l-4 border-rose-500 p-3 rounded mb-4">
            <p class="text-sm text-rose-900 dark:text-rose-200">
              <strong>💰 Observe:</strong> Role até o final da tabela para ver o footer. A coluna "Salário" mostra o total calculado automaticamente. Use a prop <code class="bg-rose-100 dark:bg-rose-900 px-1 rounded">footer</code> ou o slot <code class="bg-rose-100 dark:bg-rose-900 px-1 rounded">footer-{key}</code>.
            </p>
          </div>
        </div>
      <TorqDataTable :data="tableData" :columns="filterableColumns" :items-per-page="5">
        <template #footer-salario="{ items }">
          <div class="font-bold">
            Média: R$ {{ Math.round(items.reduce((sum: number, item: any) => sum + (item.salario || 0), 0) / items.length).toLocaleString("pt-BR") }}
          </div>
        </template>
      </TorqDataTable>
      </TorqCard>

      <TorqCard>
        <div class="mb-4">
          <div class="flex items-center gap-2 mb-2">
            <h3 class="text-2xl font-semibold text-fg">11. Slots Personalizados</h3>
            <span class="px-2 py-0.5 bg-fuchsia-100 dark:bg-fuchsia-900/30 text-fuchsia-700 dark:text-fuchsia-300 rounded text-xs font-medium">Slots</span>
          </div>
          <p class="text-sm text-fg-secondary mb-2">
            Use <strong class="text-fg">slots Vue</strong> para adicionar conteúdo customizado em diferentes áreas da tabela: topo, toolbar, antes/depois do corpo.
          </p>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-2 mb-4">
            <div class="bg-fuchsia-50 dark:bg-fuchsia-950/20 p-2 rounded text-xs">
              <strong class="text-fuchsia-900 dark:text-fuchsia-200">#top</strong> - Acima da tabela
            </div>
            <div class="bg-fuchsia-50 dark:bg-fuchsia-950/20 p-2 rounded text-xs">
              <strong class="text-fuchsia-900 dark:text-fuchsia-200">#toolbar-left/right</strong> - Botões na toolbar
            </div>
            <div class="bg-fuchsia-50 dark:bg-fuchsia-950/20 p-2 rounded text-xs">
              <strong class="text-fuchsia-900 dark:text-fuchsia-200">#body.prepend</strong> - Antes das linhas
            </div>
            <div class="bg-fuchsia-50 dark:bg-fuchsia-950/20 p-2 rounded text-xs">
              <strong class="text-fuchsia-900 dark:text-fuchsia-200">#body.append</strong> - Depois das linhas
            </div>
          </div>
          <div class="bg-fuchsia-50 dark:bg-fuchsia-950/20 border-l-4 border-fuchsia-500 p-3 rounded mb-4">
            <p class="text-sm text-fuchsia-900 dark:text-fuchsia-200">
              <strong>🔍 Veja:</strong> Há um banner azul no topo, botões "Exportar" e "Configurações" na toolbar, e linhas amarela e azul antes/depois dos dados - tudo via slots!
            </p>
          </div>
        </div>
      <TorqDataTable :data="tableData" :columns="advancedColumns" :items-per-page="4">
        <template #top>
          <div class="p-3 bg-primary-50 dark:bg-primary-950/30 rounded-lg mb-3">
            <p class="text-sm text-fg">
              <strong>Slot Top:</strong> Conteúdo acima da tabela. Você pode colocar filtros adicionais, estatísticas, etc.
            </p>
          </div>
        </template>
        <template #toolbar-left>
          <button class="px-3 py-1.5 text-sm bg-primary-600 text-white rounded hover:bg-primary-700 transition-colors">
            Exportar
          </button>
        </template>
        <template #toolbar-right>
          <button class="px-3 py-1.5 text-sm bg-bg-tertiary rounded hover:bg-bg-secondary transition-colors">
            Configurações
          </button>
        </template>
        <template #[`body.prepend`]>
          <tr class="bg-warning-50 dark:bg-warning-950/30">
            <td :colspan="advancedColumns.length" class="px-4 py-2 text-sm font-semibold text-fg">
              Linha inserida via slot body.prepend
            </td>
          </tr>
        </template>
        <template #[`body.append`]>
          <tr class="bg-info-50 dark:bg-info-950/30">
            <td :colspan="advancedColumns.length" class="px-4 py-2 text-sm font-semibold text-fg">
              Linha inserida via slot body.append
            </td>
          </tr>
        </template>
      </TorqDataTable>
      </TorqCard>
    </div>

    <!-- SEÇÃO: INTERATIVIDADE -->
    <div class="space-y-6 mt-8">
      <h2 class="text-3xl font-bold text-fg border-b border-border pb-2">⚡ Interatividade Avançada</h2>

      <TorqCard>
        <div class="mb-4">
          <div class="flex items-center gap-2 mb-2">
            <h3 class="text-2xl font-semibold text-fg">12. Edição Inline</h3>
            <span class="px-2 py-0.5 bg-lime-100 dark:bg-lime-900/30 text-lime-700 dark:text-lime-300 rounded text-xs font-medium">Edição</span>
          </div>
          <p class="text-sm text-fg-secondary mb-2">
            <strong class="text-fg">Dê duplo clique</strong> em células editáveis para editá-las diretamente na tabela. Use <code class="bg-bg-tertiary px-1 rounded">editable: true</code> nas colunas.
          </p>
          <div class="bg-lime-50 dark:bg-lime-950/20 border-l-4 border-lime-500 p-3 rounded mb-4">
            <p class="text-sm text-lime-900 dark:text-lime-200">
              <strong>✏️ Teste Agora:</strong> Dê duplo clique em qualquer célula de "Nome", "Email" ou "Cidade" para editá-la. Pressione Enter para salvar ou Esc para cancelar. O evento <code class="bg-lime-100 dark:bg-lime-900 px-1 rounded">@edit</code> é disparado!
            </p>
          </div>
        </div>
      <TorqDataTable
        :data="tableData"
        :columns="[
          { key: 'nome', label: 'Nome', sortable: true, editable: true },
          { key: 'email', label: 'Email', sortable: true, editable: true },
          { key: 'cidade', label: 'Cidade', sortable: true, editable: true },
          { key: 'idade', label: 'Idade', sortable: true },
        ]"
        @edit="handleEdit"
      />
      </TorqCard>

      <TorqCard>
        <div class="mb-4">
          <div class="flex items-center gap-2 mb-2">
            <h3 class="text-2xl font-semibold text-fg">13. Modo de Seleção</h3>
            <span class="px-2 py-0.5 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300 rounded text-xs font-medium">Seleção Avançada</span>
          </div>
          <p class="text-sm text-fg-secondary mb-2">
            Configure se <strong class="text-fg">"Selecionar Tudo"</strong> seleciona apenas a página atual (<code class="bg-bg-tertiary px-1 rounded">page</code>) ou todas as páginas (<code class="bg-bg-tertiary px-1 rounded">all</code>).
          </p>
          <div v-if="selectedRows.length > 0" class="mb-4 p-4 bg-yellow-50 dark:bg-yellow-950/30 rounded-lg border-2 border-yellow-200 dark:border-yellow-800">
            <p class="text-sm text-fg font-semibold">
              ✅ <strong>{{ selectedRows.length }}</strong> linha(s) selecionada(s) na página atual
            </p>
          </div>
          <div class="bg-yellow-50 dark:bg-yellow-950/20 border-l-4 border-yellow-500 p-3 rounded mb-4">
            <p class="text-sm text-yellow-900 dark:text-yellow-200">
              <strong>📄 Teste:</strong> Com <code class="bg-yellow-100 dark:bg-yellow-900 px-1 rounded">select-all-mode="page"</code>, o checkbox do cabeçalho seleciona apenas as 3 linhas da página atual, não todas as páginas.
            </p>
          </div>
        </div>
        <TorqDataTable
          :data="tableData"
        :columns="selectableColumns"
        selectable
        select-all-mode="page"
        :items-per-page="3"
        @select="handleSelect"
      />
      </TorqCard>

      <TorqCard>
        <div class="mb-4">
          <div class="flex items-center gap-2 mb-2">
            <h3 class="text-2xl font-semibold text-fg">14. Estado de Carregamento</h3>
            <span class="px-2 py-0.5 bg-gray-100 dark:bg-gray-900/30 text-gray-700 dark:text-gray-300 rounded text-xs font-medium">Loading</span>
          </div>
          <p class="text-sm text-fg-secondary mb-2">
            Mostre um indicador de carregamento durante operações assíncronas. Use a prop <code class="bg-bg-tertiary px-1 rounded">loading</code>.
          </p>
        </div>
        <TorqDataTable :data="tableData" :columns="basicColumns" :loading="true" />
      </TorqCard>
    </div>

    <!-- SEÇÃO: MELHORIAS RECENTES -->
    <div class="space-y-6 mt-8">
      <h2 class="text-3xl font-bold text-fg border-b border-border pb-2">✨ Melhorias e Boas Práticas</h2>

      <TorqCard>
        <div class="mb-4">
          <div class="flex items-center gap-2 mb-2">
            <h3 class="text-2xl font-semibold text-fg">16. Navegação por Teclado</h3>
            <span class="px-2 py-0.5 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 rounded text-xs font-medium">Acessibilidade</span>
            <span class="px-2 py-0.5 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 rounded text-xs font-medium">Nova</span>
          </div>
          <p class="text-sm text-fg-secondary mb-2">
            O <strong class="text-fg">TorqDataTable</strong> agora suporta navegação completa por teclado, melhorando a acessibilidade e a experiência do usuário. Todas as funcionalidades podem ser acessadas sem usar o mouse!
          </p>
          <div class="bg-indigo-50 dark:bg-indigo-950/20 border-l-4 border-indigo-500 p-4 rounded mb-4">
            <p class="text-sm text-indigo-900 dark:text-indigo-200 font-semibold mb-2">⌨️ Atalhos de Teclado Disponíveis:</p>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
              <div class="flex items-center gap-2">
                <kbd class="px-2 py-1 bg-indigo-100 dark:bg-indigo-900 rounded font-mono">↑</kbd>
                <span>Navegar para linha anterior</span>
              </div>
              <div class="flex items-center gap-2">
                <kbd class="px-2 py-1 bg-indigo-100 dark:bg-indigo-900 rounded font-mono">↓</kbd>
                <span>Navegar para próxima linha</span>
              </div>
              <div class="flex items-center gap-2">
                <kbd class="px-2 py-1 bg-indigo-100 dark:bg-indigo-900 rounded font-mono">←</kbd>
                <span>Navegar para célula anterior (editável)</span>
              </div>
              <div class="flex items-center gap-2">
                <kbd class="px-2 py-1 bg-indigo-100 dark:bg-indigo-900 rounded font-mono">→</kbd>
                <span>Navegar para próxima célula (editável)</span>
              </div>
              <div class="flex items-center gap-2">
                <kbd class="px-2 py-1 bg-indigo-100 dark:bg-indigo-900 rounded font-mono">Enter</kbd>
                <span>Iniciar edição ou ativar linha</span>
              </div>
              <div class="flex items-center gap-2">
                <kbd class="px-2 py-1 bg-indigo-100 dark:bg-indigo-900 rounded font-mono">Space</kbd>
                <span>Selecionar linha (se selectable)</span>
              </div>
              <div class="flex items-center gap-2">
                <kbd class="px-2 py-1 bg-indigo-100 dark:bg-indigo-900 rounded font-mono">Esc</kbd>
                <span>Cancelar edição</span>
              </div>
              <div class="flex items-center gap-2">
                <kbd class="px-2 py-1 bg-indigo-100 dark:bg-indigo-900 rounded font-mono">Ctrl+Home</kbd>
                <span>Ir para primeira linha</span>
              </div>
              <div class="flex items-center gap-2">
                <kbd class="px-2 py-1 bg-indigo-100 dark:bg-indigo-900 rounded font-mono">Ctrl+End</kbd>
                <span>Ir para última linha</span>
              </div>
              <div class="flex items-center gap-2">
                <kbd class="px-2 py-1 bg-indigo-100 dark:bg-indigo-900 rounded font-mono">Digite texto</kbd>
                <span>Busca rápida (type-ahead)</span>
              </div>
            </div>
          </div>
          <div class="bg-indigo-50 dark:bg-indigo-950/20 border-l-4 border-indigo-500 p-3 rounded mb-4">
            <p class="text-sm text-indigo-900 dark:text-indigo-200">
              <strong>🎯 Teste Agora:</strong> Clique na tabela abaixo para dar foco, depois use as setas ↑↓ para navegar. A linha focada terá um anel azul ao redor. Pressione <kbd class="px-1.5 py-0.5 bg-indigo-100 dark:bg-indigo-900 rounded text-xs">Enter</kbd> em uma célula editável para iniciar a edição!
            </p>
          </div>
        </div>
        <TorqDataTable
          :data="tableData"
          :columns="[
            { key: 'nome', label: 'Nome', sortable: true, editable: true },
            { key: 'email', label: 'Email', sortable: true, editable: true },
            { key: 'cidade', label: 'Cidade', sortable: true, editable: true },
            { key: 'idade', label: 'Idade', sortable: true },
          ]"
          selectable
          @edit="handleEdit"
        />
      </TorqCard>

      <TorqCard>
        <div class="mb-4">
          <div class="flex items-center gap-2 mb-2">
            <h3 class="text-2xl font-semibold text-fg">17. Debounce no Campo de Busca</h3>
            <span class="px-2 py-0.5 bg-cyan-100 dark:bg-cyan-900/30 text-cyan-700 dark:text-cyan-300 rounded text-xs font-medium">Performance</span>
            <span class="px-2 py-0.5 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 rounded text-xs font-medium">Nova</span>
          </div>
          <p class="text-sm text-fg-secondary mb-2">
            O campo de busca agora possui <strong class="text-fg">debounce configurável</strong>, reduzindo o número de processamentos durante a digitação. Isso melhora significativamente a performance, especialmente com grandes volumes de dados.
          </p>
          <div class="bg-cyan-50 dark:bg-cyan-950/20 border-l-4 border-cyan-500 p-4 rounded mb-4">
            <p class="text-sm text-cyan-900 dark:text-cyan-200 font-semibold mb-2">⚡ Como Funciona:</p>
            <ul class="text-xs space-y-1 text-cyan-800 dark:text-cyan-300">
              <li>• <strong>Padrão:</strong> 300ms de delay (configurável via prop <code class="bg-cyan-100 dark:bg-cyan-900 px-1 rounded">searchDebounce</code>)</li>
              <li>• <strong>Benefício:</strong> Reduz processamentos desnecessários enquanto o usuário digita</li>
              <li>• <strong>Configuração:</strong> Use <code class="bg-cyan-100 dark:bg-cyan-900 px-1 rounded">:search-debounce="0"</code> para desabilitar ou <code class="bg-cyan-100 dark:bg-cyan-900 px-1 rounded">:search-debounce="500"</code> para aumentar o delay</li>
            </ul>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div class="bg-cyan-50 dark:bg-cyan-950/20 border-l-4 border-cyan-500 p-3 rounded">
              <p class="text-xs font-semibold text-cyan-900 dark:text-cyan-200 mb-1">Tabela com Debounce (300ms):</p>
              <p class="text-xs text-cyan-800 dark:text-cyan-300">A busca espera 300ms após parar de digitar antes de filtrar</p>
            </div>
            <div class="bg-cyan-50 dark:bg-cyan-950/20 border-l-4 border-cyan-500 p-3 rounded">
              <p class="text-xs font-semibold text-cyan-900 dark:text-cyan-200 mb-1">Tabela sem Debounce (0ms):</p>
              <p class="text-xs text-cyan-800 dark:text-cyan-300">A busca filtra imediatamente a cada tecla pressionada</p>
            </div>
          </div>
          <div class="bg-cyan-50 dark:bg-cyan-950/20 border-l-4 border-cyan-500 p-3 rounded mb-4">
            <p class="text-sm text-cyan-900 dark:text-cyan-200">
              <strong>🔍 Teste:</strong> Digite rapidamente na busca da primeira tabela e observe como ela espera um pouco antes de filtrar. Na segunda tabela, a filtragem é instantânea. Compare a diferença de performance!
            </p>
          </div>
        </div>
        <div class="space-y-4">
          <div>
            <p class="text-sm font-semibold text-fg mb-2">Com Debounce (300ms - padrão):</p>
            <TorqDataTable
              :data="tableData"
              :columns="filterableColumns"
              :items-per-page="5"
              :search-debounce="300"
            />
          </div>
          <div>
            <p class="text-sm font-semibold text-fg mb-2">Sem Debounce (0ms - filtragem instantânea):</p>
            <TorqDataTable
              :data="tableData"
              :columns="filterableColumns"
              :items-per-page="5"
              :search-debounce="0"
            />
          </div>
        </div>
      </TorqCard>

      <TorqCard>
        <div class="mb-4">
          <div class="flex items-center gap-2 mb-2">
            <h3 class="text-2xl font-semibold text-fg">18. Slot Customizável para Empty State</h3>
            <span class="px-2 py-0.5 bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 rounded text-xs font-medium">Customização</span>
            <span class="px-2 py-0.5 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 rounded text-xs font-medium">Nova</span>
          </div>
          <p class="text-sm text-fg-secondary mb-2">
            Quando não há dados para exibir, você pode <strong class="text-fg">personalizar completamente a mensagem de estado vazio</strong> usando o slot <code class="bg-bg-tertiary px-1 rounded">empty</code>. O slot recebe informações úteis sobre os dados filtrados.
          </p>
          <div class="bg-amber-50 dark:bg-amber-950/20 border-l-4 border-amber-500 p-4 rounded mb-4">
            <p class="text-sm text-amber-900 dark:text-amber-200 font-semibold mb-2">📦 Props do Slot:</p>
            <ul class="text-xs space-y-1 text-amber-800 dark:text-amber-300">
              <li>• <code class="bg-amber-100 dark:bg-amber-900 px-1 rounded">filtered-count</code>: Número de itens após filtros aplicados</li>
              <li>• <code class="bg-amber-100 dark:bg-amber-900 px-1 rounded">total-count</code>: Total de itens na tabela (antes dos filtros)</li>
            </ul>
          </div>
          <div class="bg-amber-50 dark:bg-amber-950/20 border-l-4 border-amber-500 p-3 rounded mb-4">
            <p class="text-sm text-amber-900 dark:text-amber-200">
              <strong>🎯 Teste:</strong> Digite algo na busca que não existe (ex: "xyz123") para ver o estado vazio customizado abaixo. Compare com o estado padrão na segunda tabela!
            </p>
          </div>
        </div>
        <div class="space-y-4">
          <div>
            <p class="text-sm font-semibold text-fg mb-2">Com Slot Customizado:</p>
            <TorqDataTable
              :data="tableData"
              :columns="basicColumns"
            >
              <template #empty="{ filteredCount, totalCount }">
                <div class="py-8 text-center">
                  <div class="text-6xl mb-4">🔍</div>
                  <p class="text-lg font-semibold text-fg mb-2">Nenhum resultado encontrado</p>
                  <p class="text-sm text-fg-secondary">
                    Sua busca retornou <strong>{{ filteredCount }}</strong> resultado(s) de <strong>{{ totalCount }}</strong> total.
                  </p>
                  <button class="mt-4 px-4 py-2 bg-primary-600 text-white rounded hover:bg-primary-700 transition-colors">
                    Limpar Filtros
                  </button>
                </div>
              </template>
            </TorqDataTable>
          </div>
          <div>
            <p class="text-sm font-semibold text-fg mb-2">Estado Padrão (sem slot):</p>
            <TorqDataTable
              :data="[]"
              :columns="basicColumns"
            />
          </div>
        </div>
      </TorqCard>

      <TorqCard>
        <div class="mb-4">
          <div class="flex items-center gap-2 mb-2">
            <h3 class="text-2xl font-semibold text-fg">19. Tratamento de Erros Robusto</h3>
            <span class="px-2 py-0.5 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 rounded text-xs font-medium">Confiabilidade</span>
            <span class="px-2 py-0.5 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 rounded text-xs font-medium">Nova</span>
          </div>
          <p class="text-sm text-fg-secondary mb-2">
            O <strong class="text-fg">TorqDataTable</strong> agora possui tratamento de erros centralizado em todas as operações críticas. Erros são capturados, registrados e não quebram a experiência do usuário.
          </p>
          <div class="bg-red-50 dark:bg-red-950/20 border-l-4 border-red-500 p-4 rounded mb-4">
            <p class="text-sm text-red-900 dark:text-red-200 font-semibold mb-2">🛡️ Operações Protegidas:</p>
            <ul class="text-xs space-y-1 text-red-800 dark:text-red-300">
              <li>• <strong>Ordenação:</strong> Erros ao ordenar são capturados e registrados</li>
              <li>• <strong>Seleção:</strong> Erros ao selecionar/desselecionar linhas são tratados</li>
              <li>• <strong>Edição:</strong> Erros ao iniciar ou salvar edições são capturados</li>
              <li>• <strong>Filtros:</strong> Erros em filtros são tratados graciosamente</li>
            </ul>
          </div>
          <div class="bg-red-50 dark:bg-red-950/20 border-l-4 border-red-500 p-3 rounded mb-4">
            <p class="text-sm text-red-900 dark:text-red-200">
              <strong>💡 Importante:</strong> O tratamento de erros é transparente para o usuário. Erros são registrados no console para debug, mas a tabela continua funcionando normalmente. Isso garante uma experiência mais estável e confiável.
            </p>
          </div>
        </div>
        <TorqDataTable
          :data="tableData"
          :columns="filterableColumns"
          selectable
          :items-per-page="5"
        />
        <div class="mt-4 p-3 bg-blue-50 dark:bg-blue-950/20 rounded text-xs text-blue-900 dark:text-blue-200">
          <strong>ℹ️ Nota:</strong> O tratamento de erros funciona automaticamente em segundo plano. Abra o console do navegador (F12) para ver os logs de erros caso ocorram.
        </div>
      </TorqCard>

      <TorqCard>
        <div class="mb-4">
          <div class="flex items-center gap-2 mb-2">
            <h3 class="text-2xl font-semibold text-fg">20. Agnóstico ao Backend</h3>
            <span class="px-2 py-0.5 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded text-xs font-medium">Backend</span>
            <span class="px-2 py-0.5 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 rounded text-xs font-medium">Nova</span>
          </div>
          <p class="text-sm text-fg-secondary mb-2">
            O <strong class="text-fg">TorqDataTable</strong> é <strong class="text-fg">totalmente agnóstico ao backend</strong>. Funciona com qualquer tecnologia: Quarkus, Spring Boot, Node.js, Django, Rails, Laravel, .NET Core, ou qualquer outra API REST.
          </p>
          <div class="bg-blue-50 dark:bg-blue-950/20 border-l-4 border-blue-500 p-4 rounded mb-4">
            <p class="text-sm text-blue-900 dark:text-blue-200 font-semibold mb-2">🌐 Funcionalidades:</p>
            <ul class="text-xs space-y-1 text-blue-800 dark:text-blue-300">
              <li>• <strong>Auto-detecção de formatos:</strong> Detecta automaticamente formatos comuns (Quarkus, Spring, Django, etc.)</li>
              <li>• <strong>Normalização opcional:</strong> Use <code class="bg-blue-100 dark:bg-blue-900 px-1 rounded">normalizeResponse</code> para formatos customizados</li>
              <li>• <strong>Helpers opcionais:</strong> Funções prontas para facilitar integração com backends específicos</li>
              <li>• <strong>Detecção de erro melhorada:</strong> Identifica tipos de erro por propriedades, não apenas mensagens</li>
            </ul>
          </div>
          <div class="bg-blue-50 dark:bg-blue-950/20 border-l-4 border-blue-500 p-3 rounded mb-4">
            <p class="text-sm text-blue-900 dark:text-blue-200">
              <strong>💡 Importante:</strong> O componente não assume nenhuma biblioteca HTTP ou formato de resposta. Você pode usar <code class="bg-blue-100 dark:bg-blue-900 px-1 rounded">fetch</code>, <code class="bg-blue-100 dark:bg-blue-900 px-1 rounded">axios</code>, ou qualquer outra biblioteca!
            </p>
          </div>
        </div>
        <div class="space-y-4">
          <div>
            <p class="text-sm font-semibold text-fg mb-2">📦 Formatos Suportados Automaticamente:</p>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs mb-4">
              <div class="bg-bg-secondary p-3 rounded">
                <strong class="text-fg">Quarkus/Panache & Spring Data:</strong>
                <code class="block mt-1 text-fg-secondary">{ content: [], totalElements: number }</code>
              </div>
              <div class="bg-bg-secondary p-3 rounded">
                <strong class="text-fg">Django REST Framework:</strong>
                <code class="block mt-1 text-fg-secondary">{ results: [], count: number }</code>
              </div>
              <div class="bg-bg-secondary p-3 rounded">
                <strong class="text-fg">Node.js/Express:</strong>
                <code class="block mt-1 text-fg-secondary">{ items: [], total: number }</code>
              </div>
              <div class="bg-bg-secondary p-3 rounded">
                <strong class="text-fg">Formato Padrão:</strong>
                <code class="block mt-1 text-fg-secondary">{ data: [], total: number }</code>
              </div>
            </div>
          </div>
          <div>
            <p class="text-sm font-semibold text-fg mb-2">🔧 Helpers Disponíveis (Opcionais):</p>
            <div class="bg-bg-secondary p-4 rounded mb-4">
              <p class="text-xs text-fg-secondary mb-2">Importe do <code class="bg-bg-tertiary px-1 rounded">@torq/ds</code>:</p>
              <pre class="text-xs text-fg-secondary overflow-x-auto"><code>import {
  normalizeQuarkusResponse,
  normalizeSpringResponse,
  normalizeDjangoResponse,
  normalizeNodeResponse,
  buildQuarkusQueryParams,
  buildSpringQueryParams,
  buildDjangoQueryParams,
  buildNodeQueryParams,
} from '@torq/ds';</code></pre>
            </div>
          </div>
          <div>
            <p class="text-sm font-semibold text-fg mb-2">💻 Exemplo de Uso com Quarkus:</p>
            <div class="bg-bg-secondary p-4 rounded">
              <pre class="text-xs text-fg-secondary overflow-x-auto"><code>import { buildQuarkusQueryParams, normalizeQuarkusResponse } from '@torq/ds';

async function fetchData(params, signal) {
  const query = buildQuarkusQueryParams(params);
  const response = await fetch(`/api/users?${query}`, { signal });
  const data = await response.json();

  // Normalização automática ou manual
  return normalizeQuarkusResponse(data);
  // OU: return { data: data.content, total: data.totalElements };
}</code></pre>
            </div>
          </div>
          <div>
            <p class="text-sm font-semibold text-fg mb-2">💻 Exemplo de Uso com Spring Boot:</p>
            <div class="bg-bg-secondary p-4 rounded">
              <pre class="text-xs text-fg-secondary overflow-x-auto"><code>import { buildSpringQueryParams, normalizeSpringResponse } from '@torq/ds';

async function fetchData(params, signal) {
  const query = buildSpringQueryParams(params);
  const response = await fetch(`/api/users?${query}`, { signal });
  const data = await response.json();

  return normalizeSpringResponse(data);
}</code></pre>
            </div>
          </div>
          <div>
            <p class="text-sm font-semibold text-fg mb-2">💻 Exemplo de Uso Genérico (Qualquer Backend):</p>
            <div class="bg-bg-secondary p-4 rounded">
              <pre class="text-xs text-fg-secondary overflow-x-auto"><code>async function fetchData(params, signal) {
  // Use qualquer biblioteca HTTP
  const response = await fetch('/api/data', { signal });
  const data = await response.json();

  // O componente detecta automaticamente formatos comuns
  // OU use normalizeResponse para formatos customizados
  return data;
}</code></pre>
            </div>
          </div>
        </div>
      </TorqCard>

      <TorqCard>
        <div class="mb-4">
          <div class="flex items-center gap-2 mb-2">
            <h3 class="text-2xl font-semibold text-fg">21. CRUD Actions com Diálogo</h3>
            <span class="px-2 py-0.5 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 rounded text-xs font-medium">CRUD</span>
            <span class="px-2 py-0.5 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 rounded text-xs font-medium">Nova</span>
          </div>
          <p class="text-sm text-fg-secondary mb-2">
            O <strong class="text-fg">TorqDataTable</strong> agora suporta <strong class="text-fg">ações CRUD completas</strong> (Create, Read, Update, Delete) com botões de ação em cada linha e um diálogo para criar/editar registros.
          </p>
          <div class="bg-emerald-50 dark:bg-emerald-950/20 border-l-4 border-emerald-500 p-4 rounded mb-4">
            <p class="text-sm text-emerald-900 dark:text-emerald-200 font-semibold mb-2">🎯 Funcionalidades:</p>
            <ul class="text-xs space-y-1 text-emerald-800 dark:text-emerald-300">
              <li>• <strong>Botão Criar:</strong> Na toolbar, abre diálogo para criar novo registro</li>
              <li>• <strong>Botão Editar:</strong> Em cada linha, abre diálogo para editar o registro</li>
              <li>• <strong>Botão Deletar:</strong> Em cada linha, deleta o registro (com confirmação)</li>
              <li>• <strong>Slot Customizável:</strong> Use <code class="bg-emerald-100 dark:bg-emerald-900 px-1 rounded">#cell-__actions__</code> para customizar ações</li>
            </ul>
          </div>
          <div class="bg-emerald-50 dark:bg-emerald-950/20 border-l-4 border-emerald-500 p-3 rounded mb-4">
            <p class="text-sm text-emerald-900 dark:text-emerald-200">
              <strong>🔧 Teste Agora:</strong> Clique no botão "Criar" na toolbar ou nos botões de editar/deletar em cada linha. O diálogo permite criar e editar registros facilmente!
            </p>
          </div>
        </div>
        <TorqDataTable
          :data="tableData"
          :columns="[
            { key: 'nome', label: 'Nome', sortable: true },
            { key: 'email', label: 'Email', sortable: true },
            { key: 'cidade', label: 'Cidade', sortable: true },
            { key: 'departamento', label: 'Departamento', sortable: true },
          ]"
          :show-actions="true"
          :items-per-page="5"
          @create="handleCreate"
          @update="handleUpdate"
          @delete="handleDelete"
        />
      </TorqCard>
    </div>

    <!-- Diálogo para Criar/Editar -->
    <TorqDialog
      v-model="dialogOpen"
      :titulo="editingRow ? 'Editar Funcionário' : 'Novo Funcionário'"
      @click:cancelar="dialogOpen = false"
      @click:ok="handleSave"
    >
      <div class="space-y-4">
        <TorqTextField
          v-model="formData.nome"
          label="Nome"
          placeholder="Digite o nome"
          required
        />
        <TorqTextField
          v-model="formData.email"
          label="Email"
          placeholder="Digite o email"
          type="email"
          required
        />
        <TorqTextField
          v-model="formData.cidade"
          label="Cidade"
          placeholder="Digite a cidade"
        />
        <TorqTextField
          v-model="formData.departamento"
          label="Departamento"
          placeholder="Digite o departamento"
        />
        <div class="flex gap-4">
          <TorqTextField
            v-model="formData.idade"
            label="Idade"
            type="number"
            placeholder="Digite a idade"
          />
          <TorqTextField
            v-model="formData.salario"
            label="Salário"
            type="number"
            placeholder="Digite o salário"
          />
        </div>
        <div>
          <label class="block text-sm font-medium text-fg mb-2">Status</label>
          <select
            v-model="formData.status"
            class="w-full px-3 py-2 border border-border rounded-lg bg-bg text-fg focus:ring-2 focus:ring-primary-500 focus:border-primary-600"
          >
            <option value="ativo">Ativo</option>
            <option value="inativo">Inativo</option>
          </select>
        </div>
      </div>
    </TorqDialog>

    <!-- SEÇÃO: EXEMPLO COMPLETO COM TODAS AS FUNCIONALIDADES -->
    <div class="space-y-6 mt-8">
      <h2 class="text-3xl font-bold text-fg border-b border-border pb-2">🚀 Exemplo Completo - Todas as Funcionalidades</h2>

      <TorqCard>
        <div class="mb-4">
          <div class="flex items-center gap-2 mb-2">
            <h3 class="text-2xl font-semibold text-fg">22. Demonstração Completa - Todas as Funcionalidades Ativas</h3>
            <span class="px-2 py-0.5 bg-gradient-to-r from-red-100 to-purple-100 dark:from-red-900/30 dark:to-purple-900/30 text-red-700 dark:text-red-300 rounded text-xs font-medium">Completo</span>
            <span class="px-2 py-0.5 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 rounded text-xs font-medium">Interativo</span>
          </div>
          <p class="text-sm text-fg-secondary mb-4">
            Esta é a <strong class="text-fg">demonstração completa</strong> com <strong class="text-fg">TODAS as funcionalidades ativas simultaneamente</strong>.
            Use esta tabela para explorar e testar todos os recursos disponíveis no TorqDataTable.
          </p>

          <!-- Painel de Controles Interativos -->
          <div class="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20 border-l-4 border-blue-500 p-4 rounded mb-4">
            <p class="text-sm text-fg font-semibold mb-3">🎛️ Controles Interativos:</p>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
              <label class="flex items-center gap-2 cursor-pointer">
                <input v-model="isDense" type="checkbox" class="rounded w-5 h-5" />
                <span class="text-sm text-fg">📐 Modo Dense (Compacto)</span>
              </label>
              <label class="flex items-center gap-2 cursor-pointer">
                <input v-model="multiSortEnabled" type="checkbox" class="rounded w-5 h-5" />
                <span class="text-sm text-fg">🔢 Ordenação Múltipla</span>
              </label>
              <div class="flex items-center gap-2">
                <label class="text-sm text-fg">⏱️ Debounce:</label>
                <select v-model.number="searchDebounceValue" class="px-2 py-1 text-xs border border-border rounded bg-bg text-fg">
                  <option :value="0">0ms (Instantâneo)</option>
                  <option :value="150">150ms</option>
                  <option :value="300">300ms (Padrão)</option>
                  <option :value="500">500ms</option>
                  <option :value="1000">1000ms</option>
                </select>
              </div>
            </div>
          </div>

          <!-- Lista de Funcionalidades Ativas -->
          <div class="bg-gradient-to-r from-green-50 to-blue-50 dark:from-green-950/20 dark:to-blue-950/20 border-l-4 border-green-500 p-4 rounded mb-4">
            <p class="text-sm text-fg font-semibold mb-2">✨ Funcionalidades Ativas Nesta Tabela:</p>
            <div class="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-2 text-xs">
              <div class="flex items-center gap-1">
                <span class="text-green-600">✓</span><span>Busca Global</span>
              </div>
              <div class="flex items-center gap-1">
                <span class="text-green-600">✓</span><span>Filtros por Coluna</span>
              </div>
              <div class="flex items-center gap-1">
                <span class="text-green-600">✓</span><span>Ordenação</span>
              </div>
              <div class="flex items-center gap-1">
                <span class="text-green-600">✓</span><span>Ordenação Múltipla</span>
              </div>
              <div class="flex items-center gap-1">
                <span class="text-green-600">✓</span><span>Seleção de Linhas</span>
              </div>
              <div class="flex items-center gap-1">
                <span class="text-green-600">✓</span><span>Expansão de Linhas</span>
              </div>
              <div class="flex items-center gap-1">
                <span class="text-green-600">✓</span><span>Edição Inline</span>
              </div>
              <div class="flex items-center gap-1">
                <span class="text-green-600">✓</span><span>CRUD Actions</span>
              </div>
              <div class="flex items-center gap-1">
                <span class="text-green-600">✓</span><span>Paginação</span>
              </div>
              <div class="flex items-center gap-1">
                <span class="text-green-600">✓</span><span>Classes Dinâmicas</span>
              </div>
              <div class="flex items-center gap-1">
                <span class="text-green-600">✓</span><span>Estilos Dinâmicos</span>
              </div>
              <div class="flex items-center gap-1">
                <span class="text-green-600">✓</span><span>Formatação de Células</span>
              </div>
              <div class="flex items-center gap-1">
                <span class="text-green-600">✓</span><span>Footer Customizável</span>
              </div>
              <div class="flex items-center gap-1">
                <span class="text-green-600">✓</span><span>Tooltips</span>
              </div>
              <div class="flex items-center gap-1">
                <span class="text-green-600">✓</span><span>Slots Personalizados</span>
              </div>
              <div class="flex items-center gap-1">
                <span class="text-green-600">✓</span><span>Navegação por Teclado</span>
              </div>
              <div class="flex items-center gap-1">
                <span class="text-green-600">✓</span><span>Debounce Configurável</span>
              </div>
              <div class="flex items-center gap-1">
                <span class="text-green-600">✓</span><span>Modo Dense</span>
              </div>
              <div class="flex items-center gap-1">
                <span class="text-green-600">✓</span><span>Seletor de Colunas</span>
              </div>
            </div>
          </div>

          <!-- Informações de Uso -->
          <div class="bg-amber-50 dark:bg-amber-950/20 border-l-4 border-amber-500 p-3 rounded mb-4">
            <p class="text-sm text-amber-900 dark:text-amber-200 font-semibold mb-2">💡 Como Usar Esta Demonstração:</p>
            <ul class="text-xs text-amber-800 dark:text-amber-300 space-y-1 list-disc list-inside">
              <li><strong>Busca:</strong> Digite na barra de busca no topo para filtrar todos os dados</li>
              <li><strong>Filtros:</strong> Use os campos abaixo dos cabeçalhos para filtrar colunas específicas</li>
              <li><strong>Ordenação:</strong> Clique nos cabeçalhos para ordenar. Ative "Ordenação Múltipla" para ordenar por várias colunas</li>
              <li><strong>Seleção:</strong> Marque os checkboxes para selecionar linhas. Use o checkbox do cabeçalho para selecionar todas</li>
              <li><strong>Expansão:</strong> Clique no botão ▶️ à esquerda de qualquer linha para ver detalhes</li>
              <li><strong>Edição:</strong> Dê duplo clique em células de Nome, Email ou Cidade para editá-las</li>
              <li><strong>CRUD:</strong> Use os botões "Criar", "Editar" e "Deletar" para gerenciar registros</li>
              <li><strong>Teclado:</strong> Clique na tabela e use ↑↓ para navegar, Enter para editar, Space para selecionar</li>
              <li><strong>Slots:</strong> Veja os slots personalizados: banner no topo, botões na toolbar, linhas customizadas</li>
            </ul>
          </div>

          <!-- Indicador de Seleção -->
          <div v-if="selectedRows.length > 0" class="mb-4 p-4 bg-primary-50 dark:bg-primary-950/30 rounded-lg border-2 border-primary-200 dark:border-primary-800">
            <p class="text-sm text-fg font-semibold">
              ✅ <strong>{{ selectedRows.length }}</strong> linha(s) selecionada(s)
            </p>
            <p class="text-xs text-fg-secondary mt-1">IDs selecionados: {{ selectedRows.map((r: any) => r.id).join(', ') }}</p>
          </div>
        </div>

        <!-- Tabela Completa com TODAS as Funcionalidades -->
        <TorqDataTable
          :data="tableData"
          :columns="completeColumns"
          selectable
          show-expand
          :show-actions="true"
          :multi-sort="multiSortEnabled"
          :dense="isDense"
          :expanded="expandedRows"
          :item-class="getRowClass"
          :item-style="getRowStyle"
          :items-per-page="5"
          :search-debounce="searchDebounceValue"
          :height="600"
          @select="handleSelect"
          @expand="handleExpand"
          @collapse="handleCollapse"
          @update:expanded="expandedRows = $event"
          @sort="handleSort"
          @edit="handleEdit"
          @create="handleCreate"
          @update="handleUpdate"
          @delete="handleDelete"
        >
          <!-- Slot Top: Banner informativo -->
          <template #top>
            <div class="p-4 bg-gradient-to-r from-primary-50 to-blue-50 dark:from-primary-950/30 dark:to-blue-950/30 rounded-lg mb-3 border border-primary-200 dark:border-primary-800">
              <div class="flex items-start gap-3">
                <div class="text-3xl">🎯</div>
                <div>
                  <p class="text-sm font-semibold text-fg mb-1">Demonstração Completa do TorqDataTable</p>
                  <p class="text-xs text-fg-secondary">
                    Esta tabela demonstra todas as funcionalidades disponíveis. Experimente buscar, filtrar, ordenar, selecionar, expandir, editar e usar as ações CRUD!
                  </p>
                </div>
              </div>
            </div>
          </template>

          <!-- Slot Toolbar Left: Botões de ação -->
          <template #toolbar-left>
            <button
              class="px-3 py-1.5 text-sm bg-primary-600 text-white rounded hover:bg-primary-700 transition-colors flex items-center gap-2"
              @click="handleCreate"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
              </svg>
              Criar Novo
            </button>
            <button
              class="px-3 py-1.5 text-sm bg-green-600 text-white rounded hover:bg-green-700 transition-colors flex items-center gap-2"
              @click="() => console.log('Exportar:', selectedRows)"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Exportar
            </button>
          </template>

          <!-- Slot Toolbar Right: Botões adicionais -->
          <template #toolbar-right>
            <button
              class="px-3 py-1.5 text-sm bg-bg-tertiary rounded hover:bg-bg-secondary transition-colors flex items-center gap-2"
              @click="() => console.log('Configurações')"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              Configurações
            </button>
          </template>

          <!-- Slot Body Prepend: Linha informativa antes dos dados -->
          <template #[`body.prepend`]>
            <tr class="bg-info-50 dark:bg-info-950/30">
              <td :colspan="completeColumns.length + 3" class="px-4 py-2 text-sm font-semibold text-fg text-center">
                📊 Dados dos Funcionários - Total: {{ tableData.length }} registros
              </td>
            </tr>
          </template>

          <!-- Slot Body Append: Linha informativa depois dos dados -->
          <template #[`body.append`]>
            <tr class="bg-success-50 dark:bg-success-950/30">
              <td :colspan="completeColumns.length + 3" class="px-4 py-2 text-sm font-semibold text-fg text-center">
                ✅ Fim dos dados - Use os controles acima para navegar
              </td>
            </tr>
          </template>

          <!-- Slot Expanded Item: Detalhes expandidos -->
          <template #expanded-item="{ row }">
            <div class="p-4 space-y-3">
              <h4 class="font-semibold text-lg text-fg mb-3 border-b border-border pb-2">Detalhes Completos do Funcionário</h4>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div class="space-y-2">
                  <div>
                    <span class="text-xs font-semibold text-fg-secondary uppercase">ID:</span>
                    <span class="ml-2 text-fg font-mono">{{ row.id }}</span>
                  </div>
                  <div>
                    <span class="text-xs font-semibold text-fg-secondary uppercase">Nome Completo:</span>
                    <span class="ml-2 text-fg">{{ row.nome }}</span>
                  </div>
                  <div>
                    <span class="text-xs font-semibold text-fg-secondary uppercase">Email:</span>
                    <span class="ml-2 text-fg">{{ row.email }}</span>
                  </div>
                  <div>
                    <span class="text-xs font-semibold text-fg-secondary uppercase">Idade:</span>
                    <span class="ml-2 text-fg">{{ row.idade }} anos</span>
                  </div>
                </div>
                <div class="space-y-2">
                  <div>
                    <span class="text-xs font-semibold text-fg-secondary uppercase">Cidade:</span>
                    <span class="ml-2 text-fg">{{ row.cidade }}</span>
                  </div>
                  <div>
                    <span class="text-xs font-semibold text-fg-secondary uppercase">Salário:</span>
                    <span class="ml-2 text-fg font-semibold text-green-600">R$ {{ row.salario?.toLocaleString("pt-BR") }}</span>
                  </div>
                  <div>
                    <span class="text-xs font-semibold text-fg-secondary uppercase">Departamento:</span>
                    <span class="ml-2 text-fg">{{ row.departamento }}</span>
                  </div>
                  <div>
                    <span class="text-xs font-semibold text-fg-secondary uppercase">Status:</span>
                    <span class="ml-2" :class="row.status === 'ativo' ? 'text-green-600 font-semibold' : 'text-red-600 font-semibold'">
                      {{ row.status === 'ativo' ? '✅ Ativo' : '❌ Inativo' }}
                    </span>
                  </div>
                </div>
              </div>
              <div class="mt-4 pt-3 border-t border-border">
                <p class="text-xs text-fg-tertiary">
                  💡 Este conteúdo é renderizado através do slot <code class="bg-bg-tertiary px-1 rounded">#expanded-item</code>
                </p>
              </div>
            </div>
          </template>

          <!-- Slot Empty: Estado vazio customizado -->
          <template #empty="{ filteredCount, totalCount }">
            <div class="py-12 text-center">
              <div class="text-6xl mb-4">🔍</div>
              <p class="text-lg font-semibold text-fg mb-2">Nenhum resultado encontrado</p>
              <p class="text-sm text-fg-secondary mb-4">
                Sua busca retornou <strong>{{ filteredCount }}</strong> resultado(s) de <strong>{{ totalCount }}</strong> total.
              </p>
              <button
                class="px-4 py-2 bg-primary-600 text-white rounded hover:bg-primary-700 transition-colors"
                @click="() => console.log('Limpar filtros - implementar conforme necessário')"
              >
                Limpar Filtros
              </button>
            </div>
          </template>

          <!-- Slot Footer Customizado para Salário -->
          <template #footer-salario="{ items }">
            <div class="font-bold text-green-600">
              <div>Total: R$ {{ items.reduce((sum: number, item: any) => sum + (item.salario || 0), 0).toLocaleString("pt-BR") }}</div>
              <div class="text-xs font-normal text-fg-secondary mt-1">
                Média: R$ {{ Math.round(items.reduce((sum: number, item: any) => sum + (item.salario || 0), 0) / (items.length || 1)).toLocaleString("pt-BR") }}
              </div>
            </div>
          </template>

          <!-- Slot Cell Customizado para Status (exemplo) -->
          <template #cell-status="{ value }">
            <div class="flex items-center gap-2">
              <span
                class="px-2 py-1 rounded-full text-xs font-semibold"
                :class="value === 'ativo' ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300' : 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300'"
              >
                {{ value === 'ativo' ? '✅ Ativo' : '❌ Inativo' }}
              </span>
            </div>
          </template>
        </TorqDataTable>
      </TorqCard>

    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Como Usar</h2>
      <div
        class="bg-(--color-gray-900) dark:bg-gray-950 rounded-lg p-4 overflow-x-auto"
      >
        <pre class="text-sm text-(--color-gray-50)"><code>&lt;script setup lang="ts"&gt;
import { ref } from 'vue';
import { TorqDataTable, type DataTableColumn } from '@torq/ds';

const tableData = ref([
  { id: 1, nome: 'João Silva', email: 'joao@example.com', status: 'ativo', idade: 28, cidade: 'São Paulo', salario: 5000 },
  { id: 2, nome: 'Maria Santos', email: 'maria@example.com', status: 'inativo', idade: 32, cidade: 'Rio de Janeiro', salario: 6000 },
]);

const columns: DataTableColumn[] = [
  {
    key: 'nome',
    label: 'Nome',
    sortable: true,
    filterable: true,
    headerTooltip: 'Nome completo',
    editable: true,
  },
  {
    key: 'email',
    label: 'Email',
    sortable: true,
    filterable: true,
  },
  {
    key: 'salario',
    label: 'Salário',
    sortable: true,
    format: (value) => `R$ ${Number(value).toLocaleString('pt-BR')}`,
    cellClass: (row) => (Number((row as any).salario) > 5500 ? 'text-green-600 font-semibold' : ''),
    footer: (items) => {
      const total = items.reduce((sum: number, item: any) => sum + (item.salario || 0), 0);
      return `Total: R$ ${total.toLocaleString('pt-BR')}`;
    },
  },
  {
    key: 'status',
    label: 'Status',
    sortable: true,
    cellClass: (row) => ((row as any).status === 'ativo' ? 'text-green-600' : 'text-red-600'),
    format: (value) => String(value) === 'ativo' ? '✅ Ativo' : '❌ Inativo',
  },
];

const expandedRows = ref&lt;(string | number)[]&gt;([]);
const selectedRows = ref&lt;unknown[]&gt;([]);

function getRowClass(item: unknown) {
  const row = item as any;
  if (row.status === 'inativo') return 'opacity-60';
  return '';
}
&lt;/script&gt;

&lt;template&gt;
  &lt;TorqDataTable
    :data="tableData"
    :columns="columns"
    :expanded="expandedRows"
    selectable
    show-expand
    multi-sort
    :item-class="getRowClass"
    :items-per-page="10"
    @select="selectedRows = $event"
    @expand="console.log('Expandiu:', $event)"
    @collapse="console.log('Recolheu:', $event)"
    @sort="console.log('Ordenou:', $event)"
    @edit="console.log('Editou:', $event)"
  &gt;
    &lt;template #expanded-item="{ row }"&gt;
      &lt;div class="p-4"&gt;
        &lt;p&gt;Detalhes: {{ row }}&lt;/p&gt;
      &lt;/div&gt;
    &lt;/template&gt;

    &lt;template #top&gt;
      &lt;div class="p-3 bg-blue-50 rounded mb-3"&gt;
        Conteúdo acima da tabela
      &lt;/div&gt;
    &lt;/template&gt;

    &lt;template #toolbar-left&gt;
      &lt;button class="px-3 py-1 bg-primary-600 text-white rounded"&gt;
        Exportar
      &lt;/button&gt;
    &lt;/template&gt;
  &lt;/TorqDataTable&gt;
&lt;/template&gt;</code></pre>
      </div>
    </TorqCard>
    </div>
  </div>
</template>
