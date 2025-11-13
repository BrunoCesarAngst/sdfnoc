<script setup lang="ts">
import { ref } from "vue";
import { TorqDataTable, TorqCard, TorqSection, TorqBreadcrumb, type DataTableColumn } from "@torq/ds";

const tableData = ref([
  { id: 1, nome: "João Silva", email: "joao@example.com", status: "ativo", idade: 28, cidade: "São Paulo" },
  { id: 2, nome: "Maria Santos", email: "maria@example.com", status: "inativo", idade: 32, cidade: "Rio de Janeiro" },
  { id: 3, nome: "Pedro Costa", email: "pedro@example.com", status: "ativo", idade: 25, cidade: "Belo Horizonte" },
  { id: 4, nome: "Ana Paula", email: "ana@example.com", status: "ativo", idade: 30, cidade: "Curitiba" },
  { id: 5, nome: "Carlos Eduardo", email: "carlos@example.com", status: "ativo", idade: 35, cidade: "Porto Alegre" },
  { id: 6, nome: "Fernanda Lima", email: "fernanda@example.com", status: "inativo", idade: 27, cidade: "Brasília" },
]);

const basicColumns: DataTableColumn[] = [
  { key: "nome", label: "Nome", sortable: true },
  { key: "email", label: "Email", sortable: true },
  { key: "status", label: "Status", sortable: true },
];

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

const selectableColumns: DataTableColumn[] = [
  { key: "nome", label: "Nome", sortable: true },
  { key: "email", label: "Email", sortable: true },
  { key: "status", label: "Status", sortable: true },
];

const selectedRows = ref<unknown[]>([]);

function handleSelect(rows: readonly unknown[]) {
  selectedRows.value = [...rows];
}

function handleSort(column: string, order: "asc" | "desc") {
  console.log(`Ordenando por ${column} em ordem ${order}`);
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
      <p class="text-lg text-fg-secondary">
        Tabela de dados com suporte a ordenação, paginação e filtros.
      </p>
    </TorqSection>

    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Uso Básico</h2>
      <p class="text-sm text-fg-secondary mb-4">
        Tabela simples com dados e colunas básicas. Clique nos cabeçalhos para ordenar.
      </p>
      <TorqDataTable :data="tableData" :columns="basicColumns" />
    </TorqCard>

    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Com Ordenação e Formatação</h2>
      <p class="text-sm text-fg-secondary mb-4">
        Tabela com ordenação em todas as colunas e formatação customizada de valores.
      </p>
      <TorqDataTable :data="tableData" :columns="advancedColumns" @sort="handleSort" />
    </TorqCard>

    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Com Seleção de Linhas</h2>
      <p class="text-sm text-fg-secondary mb-4">
        Tabela com seleção múltipla de linhas. Selecione linhas individuais ou todas de uma vez.
      </p>
      <div v-if="selectedRows.length > 0" class="mb-4 p-3 bg-primary-50 dark:bg-primary-950 rounded-lg">
        <p class="text-sm text-fg">
          <strong>{{ selectedRows.length }}</strong> linha(s) selecionada(s)
        </p>
      </div>
      <TorqDataTable
        :data="tableData"
        :columns="selectableColumns"
        selectable
        @select="handleSelect"
      />
    </TorqCard>

    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Com Busca e Paginação</h2>
      <p class="text-sm text-fg-secondary mb-4">
        Tabela com barra de busca integrada e paginação configurável.
      </p>
      <TorqDataTable
        :data="tableData"
        :columns="advancedColumns"
        :items-per-page="3"
        height="400"
      />
    </TorqCard>

    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Estado de Carregamento</h2>
      <p class="text-sm text-fg-secondary mb-4">
        Tabela com indicador de carregamento para operações assíncronas.
      </p>
      <TorqDataTable :data="tableData" :columns="basicColumns" :loading="true" />
    </TorqCard>

    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Como Usar</h2>
      <div
        class="bg-[var(--color-gray-900)] dark:bg-[var(--color-gray-950)] rounded-lg p-4 overflow-x-auto"
      >
        <pre class="text-sm text-[var(--color-gray-50)]"><code>&lt;script setup lang="ts"&gt;
import { ref } from 'vue';
import { TorqDataTable } from '@torq/ds';

const data = ref([
  { id: 1, nome: 'João', email: 'joao@example.com' },
]);
&lt;/script&gt;

&lt;template&gt;
  &lt;TorqDataTable
    :data="data"
    :columns="[
      { key: 'nome', label: 'Nome' },
      { key: 'email', label: 'Email' },
    ]"
  /&gt;
&lt;/template&gt;</code></pre>
      </div>
    </TorqCard>
  </div>
</template>
