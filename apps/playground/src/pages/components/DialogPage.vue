<script setup lang="ts">
import { ref } from "vue";
import { TorqDialog, TorqBtn, TorqCard, TorqSection, TorqBreadcrumb } from "@torq/ds";

const showDialog = ref(false);
const showConfirmDialog = ref(false);
</script>

<template>
  <div class="space-y-6">
    <TorqSection>
      <TorqBreadcrumb
        :items="[
          { label: 'Home', to: '/' },
          { label: 'Componentes', to: '/components' },
          { label: 'Dialog' },
        ]"
      />
      <h1 class="text-4xl font-bold mt-4 mb-2 text-fg">TorqDialog</h1>
      <p class="text-lg text-fg-secondary">
        Diálogo modal para exibir conteúdo importante, confirmações e formulários.
      </p>
    </TorqSection>

    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Diálogo Simples</h2>
      <TorqBtn variant="primary" @click="showDialog = true">Abrir Dialog</TorqBtn>
      <TorqDialog v-model="showDialog" titulo="Exemplo de Dialog" width="500px">
        <p class="text-fg-secondary mb-4">
          Este é um exemplo de dialog. Você pode adicionar qualquer conteúdo aqui.
        </p>
        <template #actions>
          <TorqBtn variant="secondary" @click="showDialog = false">Cancelar</TorqBtn>
          <TorqBtn variant="primary" @click="showDialog = false">Confirmar</TorqBtn>
        </template>
      </TorqDialog>
    </TorqCard>

    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Diálogo de Confirmação</h2>
      <TorqBtn variant="danger" @click="showConfirmDialog = true">Excluir Item</TorqBtn>
      <TorqDialog v-model="showConfirmDialog" titulo="Confirmar Exclusão" width="400px">
        <p class="text-fg-secondary">
          Tem certeza que deseja excluir este item? Esta ação não pode ser desfeita.
        </p>
        <template #actions>
          <TorqBtn variant="secondary" @click="showConfirmDialog = false">Cancelar</TorqBtn>
          <TorqBtn variant="danger" @click="showConfirmDialog = false">Excluir</TorqBtn>
        </template>
      </TorqDialog>
    </TorqCard>

    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Como Usar</h2>
      <div
        class="bg-[var(--color-gray-900)] dark:bg-[var(--color-gray-950)] rounded-lg p-4 overflow-x-auto"
      >
        <pre class="text-sm text-[var(--color-gray-50)]"><code>&lt;script setup lang="ts"&gt;
import { ref } from 'vue';
import { TorqDialog, TorqBtn } from '@torq/ds';

const showDialog = ref(false);
&lt;/script&gt;

&lt;template&gt;
  &lt;TorqBtn @click="showDialog = true"&gt;Abrir Dialog&lt;/TorqBtn&gt;

  &lt;TorqDialog v-model="showDialog" titulo="Título" width="500px"&gt;
    &lt;p&gt;Conteúdo do dialog&lt;/p&gt;
    &lt;template #actions&gt;
      &lt;TorqBtn @click="showDialog = false"&gt;Fechar&lt;/TorqBtn&gt;
    &lt;/template&gt;
  &lt;/TorqDialog&gt;
&lt;/template&gt;</code></pre>
      </div>
    </TorqCard>
  </div>
</template>
