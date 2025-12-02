<script setup lang="ts">
import { ref } from "vue";
import { TorqContextMenu, TorqCard, TorqSection, TorqBreadcrumb } from "@torq/ds";

const contextMenuVisible = ref(false);
const contextMenuX = ref(200);
const contextMenuY = ref(100);

const contextMenuItems = ref([
  { label: "Novo documento", icon: "mdi:file", action: () => alert("Novo documento") },
  { label: "Abrir pasta", icon: "mdi:folder", action: () => alert("Abrir pasta") },
  { label: "Copiar", icon: "mdi:copy", shortcut: "Ctrl+C", action: () => alert("Copiar") },
  { divider: true },
  { label: "Renomear", icon: "mdi:edit", action: () => alert("Renomear") },
  { label: "Excluir", icon: "mdi:delete", danger: true, action: () => alert("Excluir") },
]);
</script>

<template>
  <div class="space-y-6">
    <TorqSection>
      <TorqBreadcrumb
        :items="[
          { label: 'Home', to: '/' },
          { label: 'Componentes', to: '/components' },
          { label: 'ContextMenu' },
        ]"
      />
      <h1 class="text-fg mt-4 mb-2 text-4xl font-bold">TorqContextMenu</h1>
      <p class="text-fg-secondary text-lg">
        Menu de contexto que aparece ao clicar com o botão direito do mouse.
      </p>
    </TorqSection>

    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Uso Básico</h2>
      <p class="text-fg-secondary mb-4 text-sm">
        Clique com o botão direito na área abaixo para abrir o menu de contexto.
      </p>
      <div class="bg-bg-secondary rounded-lg border-2 border-dashed p-8 text-center">
        <p class="text-fg-secondary mb-2">Clique com o botão direito aqui</p>
        <div
          class="bg-bg border-border hover:border-primary-500 inline-block cursor-pointer rounded border p-4 shadow-sm transition-colors"
          @contextmenu.prevent="
            (e) => {
              contextMenuX = e.clientX;
              contextMenuY = e.clientY;
              contextMenuVisible = true;
            }
          "
        >
          Área clicável
        </div>
      </div>
      <TorqContextMenu
        v-model="contextMenuVisible"
        :x="contextMenuX"
        :y="contextMenuY"
        :items="contextMenuItems"
      />
    </TorqCard>

    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Como Usar</h2>
      <div
        class="overflow-x-auto rounded-lg bg-[var(--color-gray-900)] p-4 dark:bg-[var(--color-gray-950)]"
      >
        <pre class="text-sm text-[var(--color-gray-50)]"><code>&lt;script setup lang="ts"&gt;
import { ref } from 'vue';
import { TorqContextMenu } from '@torq/ds';

const visible = ref(false);
const x = ref(0);
const y = ref(0);
const items = [
  { label: 'Ação 1', icon: 'mdi:file', action: () => {} },
  { divider: true },
  { label: 'Ação 2', icon: 'mdi:delete', danger: true, action: () => {} },
];
&lt;/script&gt;

&lt;template&gt;
  &lt;div @contextmenu.prevent="(e) => { x = e.clientX; y = e.clientY; visible = true; }"&gt;
    Clique com botão direito
  &lt;/div&gt;
  &lt;TorqContextMenu v-model="visible" :x="x" :y="y" :items="items" /&gt;
&lt;/template&gt;</code></pre>
      </div>
    </TorqCard>
  </div>
</template>
