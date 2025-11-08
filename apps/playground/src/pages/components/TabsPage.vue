<script setup lang="ts">
import { ref } from "vue";
import { TorqTabs, TorqCard, TorqSection, TorqBreadcrumb } from "@torq/ds";

const activeTab = ref("tab1");

const tabsItems = ref([
  { id: "tab1", label: "Dashboard", icon: "mdi:home", modified: false, pinned: false },
  { id: "tab2", label: "Perfil", icon: "mdi:account", modified: true, pinned: false },
  { id: "tab3", label: "Configurações", icon: "mdi:settings", modified: false, pinned: false },
  { id: "tab4", label: "Documentação", icon: "mdi:file-document", modified: false, pinned: true },
]);

function handleTabClose(tab: unknown, index: number) {
  tabsItems.value.splice(index, 1);
}
</script>

<template>
  <div class="space-y-6">
    <TorqSection>
      <TorqBreadcrumb
        :items="[
          { label: 'Home', to: '/' },
          { label: 'Componentes', to: '/components' },
          { label: 'Tabs' },
        ]"
      />
      <h1 class="text-4xl font-bold mt-4 mb-2 text-fg">TorqTabs</h1>
      <p class="text-lg text-fg-secondary">
        Sistema de abas para organizar conteúdo em seções navegáveis.
      </p>
    </TorqSection>

    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Uso Básico</h2>
      <TorqTabs v-model="activeTab" :items="tabsItems" @close="handleTabClose">
        <template #tab1>
          <div class="p-4">
            <h3 class="font-semibold mb-2">Dashboard</h3>
            <p class="text-fg-secondary">Conteúdo da aba Dashboard</p>
          </div>
        </template>
        <template #tab2>
          <div class="p-4">
            <h3 class="font-semibold mb-2">Perfil</h3>
            <p class="text-fg-secondary">Conteúdo da aba Perfil</p>
          </div>
        </template>
        <template #tab3>
          <div class="p-4">
            <h3 class="font-semibold mb-2">Configurações</h3>
            <p class="text-fg-secondary">Conteúdo da aba Configurações</p>
          </div>
        </template>
        <template #tab4>
          <div class="p-4">
            <h3 class="font-semibold mb-2">Documentação</h3>
            <p class="text-fg-secondary">Conteúdo da aba Documentação</p>
          </div>
        </template>
      </TorqTabs>
    </TorqCard>

    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Como Usar</h2>
      <div
        class="bg-[var(--color-gray-900)] dark:bg-[var(--color-gray-950)] rounded-lg p-4 overflow-x-auto"
      >
        <pre class="text-sm text-[var(--color-gray-50)]"><code>&lt;script setup lang="ts"&gt;
import { ref } from 'vue';
import { TorqTabs } from '@torq/ds';

const activeTab = ref('tab1');
const items = [
  { id: 'tab1', label: 'Aba 1', icon: 'mdi:home' },
  { id: 'tab2', label: 'Aba 2', icon: 'mdi:account' },
];
&lt;/script&gt;

&lt;template&gt;
  &lt;TorqTabs v-model="activeTab" :items="items"&gt;
    &lt;template #tab1&gt;Conteúdo 1&lt;/template&gt;
    &lt;template #tab2&gt;Conteúdo 2&lt;/template&gt;
  &lt;/TorqTabs&gt;
&lt;/template&gt;</code></pre>
      </div>
    </TorqCard>
  </div>
</template>
