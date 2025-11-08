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
      <div class="space-y-4 max-w-md">
        <TorqComboField
          v-model="selectedCity"
          :itens="cities"
          item-text="nome"
          item-value="id"
          label="Cidade"
          clearable
        />
        <p v-if="selectedCity" class="text-sm text-fg-secondary">
          Selecionado: {{ selectedCity.nome }} - {{ selectedCity.estado }}
        </p>
      </div>
    </TorqCard>

    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Com Busca</h2>
      <div class="space-y-4 max-w-md">
        <TorqComboField
          v-model="selectedItem"
          :itens="items"
          item-text="name"
          item-value="id"
          label="Selecione uma opção"
          clearable
        />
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
