<script setup lang="ts">
import { ref } from "vue";
import { TorqComboField, TorqCard, TorqSection, TorqBreadcrumb } from "@torq/ds";

const selectedCity = ref<{ id: number; nome: string; estado: string } | null>(null);
const selectedItem = ref<{ id: number; name: string } | null>(null);

const cities = [
  { id: 1, nome: "São Paulo", estado: "SP" },
  { id: 2, nome: "Rio de Janeiro", estado: "RJ" },
  { id: 3, nome: "Belo Horizonte", estado: "MG" },
  { id: 4, nome: "Curitiba", estado: "PR" },
  { id: 5, nome: "Porto Alegre", estado: "RS" },
];

const items = [
  { id: 1, name: "Opção 1" },
  { id: 2, name: "Opção 2" },
  { id: 3, name: "Opção 3" },
];
</script>

<template>
  <div class="space-y-6">
    <TorqSection>
      <TorqBreadcrumb
        :items="[
          { label: 'Home', to: '/' },
          { label: 'Componentes', to: '/components' },
          { label: 'ComboField' },
        ]"
      />
      <h1 class="text-4xl font-bold mt-4 mb-2 text-fg">TorqComboField</h1>
      <p class="text-lg text-fg-secondary">
        Campo combinado que permite busca e seleção de itens. Combina input com dropdown.
      </p>
    </TorqSection>

    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Uso Básico</h2>
      <p class="text-sm text-fg-secondary mb-4">
        Digite para buscar ou clique para selecionar uma cidade. Veja o valor selecionado abaixo.
      </p>
      <div class="space-y-4 max-w-md">
        <TorqComboField
          v-model="selectedCity"
          :itens="cities"
          item-text="nome"
          item-value="id"
          label="Cidade"
          clearable
        />
        <div v-if="selectedCity" class="p-3 bg-bg-secondary rounded-lg">
          <p class="text-sm text-fg">
            <strong>Cidade selecionada:</strong>
          </p>
          <p class="text-sm text-fg-secondary mt-1">
            <span class="font-mono text-primary-600 dark:text-primary-400">{{ selectedCity.nome }}</span> -
            <span class="font-mono text-primary-600 dark:text-primary-400">{{ selectedCity.estado }}</span>
          </p>
        </div>
        <div v-else class="p-3 bg-bg-secondary rounded-lg">
          <p class="text-sm text-gray-500">Nenhuma cidade selecionada</p>
        </div>
      </div>
    </TorqCard>

    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Com Busca</h2>
      <p class="text-sm text-fg-secondary mb-4">
        Digite para filtrar as opções disponíveis. O campo suporta busca em tempo real.
      </p>
      <div class="space-y-4 max-w-md">
        <TorqComboField
          v-model="selectedItem"
          :itens="items"
          item-text="name"
          item-value="id"
          label="Selecione uma opção"
          clearable
        />
        <div v-if="selectedItem" class="p-3 bg-bg-secondary rounded-lg">
          <p class="text-sm text-fg">
            <strong>Opção selecionada:</strong>
            <span class="ml-2 font-mono text-primary-600 dark:text-primary-400">{{ selectedItem.name }}</span>
          </p>
        </div>
        <div v-else class="p-3 bg-bg-secondary rounded-lg">
          <p class="text-sm text-gray-500">Nenhuma opção selecionada</p>
        </div>
      </div>
    </TorqCard>

    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Como Usar</h2>
      <div
        class="bg-[var(--color-gray-900)] dark:bg-[var(--color-gray-950)] rounded-lg p-4 overflow-x-auto"
      >
        <pre class="text-sm text-[var(--color-gray-50)]"><code>&lt;script setup lang="ts"&gt;
import { ref } from 'vue';
import { TorqComboField } from '@torq/ds';

const selected = ref(null);
const items = [
  { id: 1, nome: 'Item 1' },
  { id: 2, nome: 'Item 2' },
];
&lt;/script&gt;

&lt;template&gt;
  &lt;TorqComboField
    v-model="selected"
    :itens="items"
    item-text="nome"
    item-value="id"
    label="Selecione"
    clearable
  /&gt;
&lt;/template&gt;</code></pre>
      </div>
    </TorqCard>
  </div>
</template>
