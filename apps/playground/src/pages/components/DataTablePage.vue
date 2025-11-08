<script setup lang="ts">
import { ref } from "vue";
import { TorqDataTable, TorqCard, TorqSection, TorqBreadcrumb } from "@torq/ds";

const tableData = ref([
  { id: 1, nome: "João Silva", email: "joao@example.com", status: "ativo" },
  { id: 2, nome: "Maria Santos", email: "maria@example.com", status: "inativo" },
  { id: 3, nome: "Pedro Costa", email: "pedro@example.com", status: "ativo" },
  { id: 4, nome: "Ana Paula", email: "ana@example.com", status: "ativo" },
]);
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
      <TorqDataTable
        :data="tableData"
        :columns="[
          { key: 'nome', label: 'Nome' },
          { key: 'email', label: 'Email' },
          { key: 'status', label: 'Status' },
        ]"
      />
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
