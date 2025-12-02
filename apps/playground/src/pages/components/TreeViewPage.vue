<script setup lang="ts">
import { TorqTreeView, TorqCard, TorqSection, TorqBreadcrumb } from "@torq/ds";

const treeData = [
  {
    id: "1",
    name: "Documentos",
    children: [
      { id: "1-1", name: "Relatórios" },
      { id: "1-2", name: "Apresentações" },
    ],
  },
  {
    id: "2",
    name: "Imagens",
    children: [
      { id: "2-1", name: "Fotos" },
      { id: "2-2", name: "Ilustrações" },
    ],
  },
  {
    id: "3",
    name: "Vídeos",
    children: [
      { id: "3-1", name: "Tutoriais" },
      { id: "3-2", name: "Demonstrações" },
    ],
  },
];
</script>

<template>
  <div class="space-y-6">
    <TorqSection>
      <TorqBreadcrumb
        :items="[
          { label: 'Home', to: '/' },
          { label: 'Componentes', to: '/components' },
          { label: 'TreeView' },
        ]"
      />
      <h1 class="text-fg mt-4 mb-2 text-4xl font-bold">TorqTreeView</h1>
      <p class="text-fg-secondary text-lg">
        Visualização em árvore para estruturas hierárquicas de dados.
      </p>
    </TorqSection>

    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Uso Básico</h2>
      <div class="max-w-md">
        <TorqTreeView
          :items="treeData"
          :get-children="(item) => item.children || []"
          :get-label="(item) => item.name"
          :get-key="(item) => item.id"
        />
      </div>
    </TorqCard>

    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Como Usar</h2>
      <div
        class="overflow-x-auto rounded-lg bg-[var(--color-gray-900)] p-4 dark:bg-[var(--color-gray-950)]"
      >
        <pre class="text-sm text-[var(--color-gray-50)]"><code>&lt;script setup lang="ts"&gt;
import { TorqTreeView } from '@torq/ds';

const treeData = [
  {
    id: '1',
    name: 'Pasta',
    children: [
      { id: '1-1', name: 'Arquivo 1' },
    ],
  },
];
&lt;/script&gt;

&lt;template&gt;
  &lt;TorqTreeView
    :items="treeData"
    :get-children="(item) => item.children || []"
    :get-label="(item) => item.name"
    :get-key="(item) => item.id"
  /&gt;
&lt;/template&gt;</code></pre>
      </div>
    </TorqCard>
  </div>
</template>
