<script setup lang="ts">
import { ref } from "vue";
import {
  TorqComparadorContextoButton,
  TorqCard,
  TorqSection,
  TorqBreadcrumb,
  TorqBtn,
} from "@torq/ds";

const contextId = ref(123);
const showButton = ref(true);
</script>

<template>
  <div class="space-y-6">
    <TorqSection>
      <TorqBreadcrumb
        :items="[
          { label: 'Home', to: '/' },
          { label: 'Componentes', to: '/components' },
          { label: 'ComparadorContextoButton' },
        ]"
      />
      <h1 class="text-4xl font-bold mt-4 mb-2 text-fg">TorqComparadorContextoButton</h1>
      <p class="text-lg text-fg-secondary">
        Botão para comparar e selecionar contextos. Abre um diálogo com busca e seleção de
        contextos para comparação.
      </p>
    </TorqSection>

    <!-- Uso Básico -->
    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Uso Básico</h2>
      <p class="text-sm text-fg-secondary mb-4">
        Botão que abre um diálogo para buscar e comparar contextos. Clique no botão para abrir o
        comparador.
      </p>
      <div class="flex items-center gap-4">
        <TorqComparadorContextoButton
          :value="contextId"
          :mostrar="showButton"
          api-url="/api/contexto"
        />
        <div class="p-3 bg-bg-secondary rounded-lg">
          <p class="text-sm text-fg">
            <strong>ID do Contexto:</strong>
            <span class="ml-2 font-mono text-primary-600 dark:text-primary-400">
              {{ contextId }}
            </span>
          </p>
        </div>
      </div>
    </TorqCard>

    <!-- Controle de Visibilidade -->
    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Controle de Visibilidade</h2>
      <p class="text-sm text-fg-secondary mb-4">
        Use a propriedade <code class="px-1 py-0.5 bg-bg-secondary rounded">mostrar</code> para
        controlar a visibilidade do botão.
      </p>
      <div class="space-y-4">
        <div class="flex items-center gap-4">
          <TorqComparadorContextoButton
            :value="contextId"
            :mostrar="showButton"
            api-url="/api/contexto"
          />
          <TorqBtn variant="primary" @click="showButton = !showButton">
            {{ showButton ? "Ocultar" : "Mostrar" }} Botão
          </TorqBtn>
        </div>
        <div class="p-3 bg-bg-secondary rounded-lg">
          <p class="text-sm text-fg">
            <strong>Botão visível:</strong>
            <span class="ml-2 font-mono text-primary-600 dark:text-primary-400">
              {{ showButton ? "Sim" : "Não" }}
            </span>
          </p>
        </div>
      </div>
    </TorqCard>

    <!-- Como Usar -->
    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Como Usar</h2>
      <div
        class="bg-[var(--color-gray-900)] dark:bg-[var(--color-gray-950)] rounded-lg p-4 overflow-x-auto"
      >
        <pre class="text-sm text-[var(--color-gray-50)]"><code>&lt;script setup lang="ts"&gt;
import { ref } from 'vue';
import { TorqComparadorContextoButton } from '@torq/ds';

const contextId = ref(123);
const showButton = ref(true);

async function fetchContexto(id: string | number) {
  const response = await fetch(`/api/contexto/${id}`);
  return response.json();
}
&lt;/script&gt;

&lt;template&gt;
  &lt;TorqComparadorContextoButton
    :value="contextId"
    :mostrar="showButton"
    api-url="/api/contexto"
    :fetch-contexto="fetchContexto"
    dialog-width="1800px"
    @contexto-loaded="handleContextoLoaded"
    @error="handleError"
  /&gt;
&lt;/template&gt;</code></pre>
      </div>
    </TorqCard>
  </div>
</template>

