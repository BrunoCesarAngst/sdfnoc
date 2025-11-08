<script setup lang="ts">
import {
  TorqToolbar,
  TorqCard,
  TorqSection,
  TorqBreadcrumb,
  useTorqToolbar,
  useTorqToolbarActions,
} from "@torq/ds";

const crmToolbar = useTorqToolbar({
  initialDense: false,
  initialSearchQuery: "",
  persistDensity: false,
  onSearch: () => {
    // Lógica de busca
  },
  searchDebounce: 300,
});

const crmActions = useTorqToolbarActions({
  initialActions: [
    {
      id: "refresh",
      label: "Atualizar",
      icon: "mdi:refresh",
      handler: () => alert("Atualizando dados..."),
    },
    {
      id: "export",
      label: "Exportar",
      icon: "mdi:download",
      handler: () => alert("Exportando..."),
    },
    {
      id: "settings",
      label: "Configurações",
      icon: "mdi:cog",
      handler: () => alert("Abrindo configurações..."),
    },
  ],
  maxVisible: 3,
});
</script>

<template>
  <div class="space-y-6">
    <TorqSection>
      <TorqBreadcrumb
        :items="[
          { label: 'Home', to: '/' },
          { label: 'Componentes', to: '/components' },
          { label: 'Toolbar' },
        ]"
      />
      <h1 class="text-4xl font-bold mt-4 mb-2 text-fg">TorqToolbar</h1>
      <p class="text-lg text-fg-secondary">
        Barra de ferramentas com busca, ações e controle de densidade.
      </p>
    </TorqSection>

    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Uso Básico</h2>
      <TorqToolbar
        :dense="crmToolbar.dense.value"
        :search-query="crmToolbar.searchQuery.value"
        :actions="crmActions.visibleActions.value"
        @update:dense="crmToolbar.setDense"
        @update:search-query="crmToolbar.setSearchQuery"
        @action="crmActions.handleAction"
      />
    </TorqCard>

    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Como Usar</h2>
      <div
        class="bg-[var(--color-gray-900)] dark:bg-[var(--color-gray-950)] rounded-lg p-4 overflow-x-auto"
      >
        <pre class="text-sm text-[var(--color-gray-50)]"><code>&lt;script setup lang="ts"&gt;
import { TorqToolbar, useTorqToolbar, useTorqToolbarActions } from '@torq/ds';

const toolbar = useTorqToolbar({
  initialDense: false,
  initialSearchQuery: '',
  onSearch: (query) => {},
});

const actions = useTorqToolbarActions({
  initialActions: [
    { id: 'refresh', label: 'Atualizar', icon: 'mdi:refresh', handler: () => {} },
  ],
});
&lt;/script&gt;

&lt;template&gt;
  &lt;TorqToolbar
    :dense="toolbar.dense.value"
    :search-query="toolbar.searchQuery.value"
    :actions="actions.visibleActions.value"
    @update:dense="toolbar.setDense"
    @update:search-query="toolbar.setSearchQuery"
    @action="actions.handleAction"
  /&gt;
&lt;/template&gt;</code></pre>
      </div>
    </TorqCard>
  </div>
</template>
