<script setup lang="ts">
import { ref } from "vue";
import { TorqComboField, TorqCard, TorqSection, TorqBreadcrumb } from "@torq/ds";

const selectedCity = ref<{ id: number; nome: string; estado: string } | null>(null);
const selectedItem = ref<{ id: number; name: string } | null>(null);
const selectedMultiple = ref<{ id: number; nome: string; categoria: string }[]>([]);
const selectedCreatable = ref<{ id: number; nome: string } | null>(null);
const selectedGrouped = ref<{ id: number; nome: string; categoria: string } | null>(null);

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

// Dados para seleção múltipla
const produtos = [
  { id: 1, nome: "Notebook", categoria: "Eletrônicos" },
  { id: 2, nome: "Mouse", categoria: "Eletrônicos" },
  { id: 3, nome: "Teclado", categoria: "Eletrônicos" },
  { id: 4, nome: "Mesa", categoria: "Móveis" },
  { id: 5, nome: "Cadeira", categoria: "Móveis" },
  { id: 6, nome: "Monitor", categoria: "Eletrônicos" },
  { id: 7, nome: "Webcam", categoria: "Eletrônicos" },
];

// Dados para agrupamento
const produtosAgrupados = [
  { id: 1, nome: "Notebook", categoria: "Eletrônicos" },
  { id: 2, nome: "Mouse", categoria: "Eletrônicos" },
  { id: 3, nome: "Teclado", categoria: "Eletrônicos" },
  { id: 4, nome: "Mesa", categoria: "Móveis" },
  { id: 5, nome: "Cadeira", categoria: "Móveis" },
  { id: 6, nome: "Monitor", categoria: "Eletrônicos" },
  { id: 7, nome: "Webcam", categoria: "Eletrônicos" },
  { id: 8, nome: "Estante", categoria: "Móveis" },
  { id: 9, nome: "Gabinete", categoria: "Eletrônicos" },
];

function handleCreate(_value: string): void {
  // Novo item criado: _value
  // Aqui você pode fazer uma chamada à API ou adicionar à lista
}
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
      <h1 class="text-fg mt-4 mb-2 text-4xl font-bold">TorqComboField</h1>
      <p class="text-fg-secondary text-lg">
        Campo combinado que permite busca e seleção de itens. Combina input com dropdown.
      </p>
    </TorqSection>

    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Uso Básico</h2>
      <p class="text-fg-secondary mb-4 text-sm">
        Digite para buscar ou clique para selecionar uma cidade. Veja o valor selecionado abaixo.
      </p>
      <div class="max-w-md space-y-4">
        <TorqComboField
          v-model="selectedCity"
          :itens="cities"
          item-text="nome"
          item-value="id"
          label="Cidade"
          clearable
        />
        <div
          v-if="selectedCity"
          class="bg-bg-secondary rounded-lg p-3"
        >
          <p class="text-fg text-sm">
            <strong>Cidade selecionada:</strong>
          </p>
          <p class="text-fg-secondary mt-1 text-sm">
            <span class="text-primary-600 dark:text-primary-400 font-mono">{{
              selectedCity.nome
            }}</span>
            -
            <span class="text-primary-600 dark:text-primary-400 font-mono">{{
              selectedCity.estado
            }}</span>
          </p>
        </div>
        <div
          v-else
          class="bg-bg-secondary rounded-lg p-3"
        >
          <p class="text-sm text-gray-500">Nenhuma cidade selecionada</p>
        </div>
      </div>
    </TorqCard>

    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Com Busca</h2>
      <p class="text-fg-secondary mb-4 text-sm">
        Digite para filtrar as opções disponíveis. O campo suporta busca em tempo real.
      </p>
      <div class="max-w-md space-y-4">
        <TorqComboField
          v-model="selectedItem"
          :itens="items"
          item-text="name"
          item-value="id"
          label="Selecione uma opção"
          clearable
        />
        <div
          v-if="selectedItem"
          class="bg-bg-secondary rounded-lg p-3"
        >
          <p class="text-fg text-sm">
            <strong>Opção selecionada:</strong>
            <span class="text-primary-600 dark:text-primary-400 ml-2 font-mono">{{
              selectedItem.name
            }}</span>
          </p>
        </div>
        <div
          v-else
          class="bg-bg-secondary rounded-lg p-3"
        >
          <p class="text-sm text-gray-500">Nenhuma opção selecionada</p>
        </div>
      </div>
    </TorqCard>

    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Seleção Múltipla</h2>
      <p class="text-fg-secondary mb-4 text-sm">
        Permite selecionar múltiplos itens que aparecem como chips. Use Backspace quando o input
        estiver vazio para remover o último chip.
      </p>
      <div class="max-w-md space-y-4">
        <TorqComboField
          v-model="selectedMultiple"
          :itens="produtos"
          item-text="nome"
          item-value="id"
          label="Selecione produtos"
          multiple
          :max-selections="5"
          clearable
        />
        <div
          v-if="selectedMultiple.length > 0"
          class="bg-bg-secondary rounded-lg p-3"
        >
          <p class="text-fg mb-2 text-sm">
            <strong>Produtos selecionados ({{ selectedMultiple.length }}):</strong>
          </p>
          <ul class="list-inside list-disc space-y-1">
            <li
              v-for="item in selectedMultiple"
              :key="item.id"
              class="text-fg-secondary text-sm"
            >
              {{ item.nome }} ({{ item.categoria }})
            </li>
          </ul>
        </div>
        <div
          v-else
          class="bg-bg-secondary rounded-lg p-3"
        >
          <p class="text-sm text-gray-500">Nenhum produto selecionado</p>
        </div>
      </div>
    </TorqCard>

    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Creatable Mode</h2>
      <p class="text-fg-secondary mb-4 text-sm">
        Permite criar novos itens digitando um valor que não existe. Use Enter ou Ctrl+Enter para
        criar.
      </p>
      <div class="max-w-md space-y-4">
        <TorqComboField
          v-model="selectedCreatable"
          :itens="produtos"
          item-text="nome"
          item-value="id"
          label="Selecione ou crie um produto"
          creatable
          create-text="Criar"
          clearable
          @create="handleCreate"
        />
        <div
          v-if="selectedCreatable"
          class="bg-bg-secondary rounded-lg p-3"
        >
          <p class="text-fg text-sm">
            <strong>Produto selecionado/criado:</strong>
            <span class="text-primary-600 dark:text-primary-400 ml-2 font-mono">
              {{ selectedCreatable.nome }}
            </span>
          </p>
        </div>
        <div
          v-else
          class="bg-bg-secondary rounded-lg p-3"
        >
          <p class="text-sm text-gray-500">Nenhum produto selecionado</p>
        </div>
      </div>
    </TorqCard>

    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Agrupamento por Categoria</h2>
      <p class="text-fg-secondary mb-4 text-sm">
        Itens agrupados por categoria com headers fixos. Facilita a navegação em listas grandes.
      </p>
      <div class="max-w-md space-y-4">
        <TorqComboField
          v-model="selectedGrouped"
          :itens="produtosAgrupados"
          item-text="nome"
          item-value="id"
          label="Selecione um produto"
          group-by="categoria"
          clearable
        />
        <div
          v-if="selectedGrouped"
          class="bg-bg-secondary rounded-lg p-3"
        >
          <p class="text-fg text-sm">
            <strong>Produto selecionado:</strong>
            <span class="text-primary-600 dark:text-primary-400 ml-2 font-mono">
              {{ selectedGrouped.nome }}
            </span>
            <span class="text-fg-secondary ml-2 text-xs">({{ selectedGrouped.categoria }})</span>
          </p>
        </div>
        <div
          v-else
          class="bg-bg-secondary rounded-lg p-3"
        >
          <p class="text-sm text-gray-500">Nenhum produto selecionado</p>
        </div>
      </div>
    </TorqCard>

    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Como Usar</h2>
      <div class="space-y-4">
        <div>
          <h3 class="text-fg mb-2 text-lg font-semibold">Uso Básico</h3>
          <div
            class="overflow-x-auto rounded-lg bg-[var(--color-gray-900)] p-4 dark:bg-[var(--color-gray-950)]"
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
        </div>

        <div>
          <h3 class="text-fg mb-2 text-lg font-semibold">Seleção Múltipla</h3>
          <div
            class="overflow-x-auto rounded-lg bg-[var(--color-gray-900)] p-4 dark:bg-[var(--color-gray-950)]"
          >
            <pre class="text-sm text-[var(--color-gray-50)]"><code>&lt;TorqComboField
  v-model="selected"
  :itens="items"
  item-text="nome"
  item-value="id"
  multiple
  :max-selections="5"
  clearable
/&gt;</code></pre>
          </div>
        </div>

        <div>
          <h3 class="text-fg mb-2 text-lg font-semibold">Creatable Mode</h3>
          <div
            class="overflow-x-auto rounded-lg bg-[var(--color-gray-900)] p-4 dark:bg-[var(--color-gray-950)]"
          >
            <pre class="text-sm text-[var(--color-gray-50)]"><code>&lt;TorqComboField
  v-model="selected"
  :itens="items"
  item-text="nome"
  item-value="id"
  creatable
  create-text="Criar"
  @create="handleCreate"
/&gt;</code></pre>
          </div>
        </div>

        <div>
          <h3 class="text-fg mb-2 text-lg font-semibold">Agrupamento</h3>
          <div
            class="overflow-x-auto rounded-lg bg-[var(--color-gray-900)] p-4 dark:bg-[var(--color-gray-950)]"
          >
            <pre class="text-sm text-[var(--color-gray-50)]"><code>&lt;TorqComboField
  v-model="selected"
  :itens="items"
  item-text="nome"
  item-value="id"
  group-by="categoria"
  clearable
/&gt;</code></pre>
          </div>
        </div>
      </div>
    </TorqCard>
  </div>
</template>
