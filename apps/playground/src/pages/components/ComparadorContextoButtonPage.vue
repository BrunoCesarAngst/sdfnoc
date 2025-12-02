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
      <h1 class="text-fg mt-4 mb-2 text-4xl font-bold">TorqComparadorContextoButton</h1>
      <p class="text-fg-secondary text-lg">
        Botão para comparar e selecionar contextos. Abre um diálogo com busca e seleção de contextos
        para comparação.
      </p>
    </TorqSection>

    <!-- Uso Básico -->
    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Uso Básico</h2>
      <p class="text-fg-secondary mb-4 text-sm">
        Botão que abre um diálogo para buscar e comparar contextos. Clique no botão para abrir o
        comparador.
      </p>
      <div class="flex items-center gap-4">
        <TorqComparadorContextoButton
          :value="contextId"
          :mostrar="showButton"
          api-url="/api/contexto"
        />
        <div class="bg-bg-secondary rounded-lg p-3">
          <p class="text-fg text-sm">
            <strong>ID do Contexto:</strong>
            <span class="text-primary-600 dark:text-primary-400 ml-2 font-mono">
              {{ contextId }}
            </span>
          </p>
        </div>
      </div>
    </TorqCard>

    <!-- Controle de Visibilidade -->
    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Controle de Visibilidade</h2>
      <p class="text-fg-secondary mb-4 text-sm">
        Use a propriedade <code class="bg-bg-secondary rounded px-1 py-0.5">mostrar</code> para
        controlar a visibilidade do botão.
      </p>
      <div class="space-y-4">
        <div class="flex items-center gap-4">
          <TorqComparadorContextoButton
            :value="contextId"
            :mostrar="showButton"
            api-url="/api/contexto"
          />
          <TorqBtn
            variant="primary"
            @click="showButton = !showButton"
          >
            {{ showButton ? "Ocultar" : "Mostrar" }} Botão
          </TorqBtn>
        </div>
        <div class="bg-bg-secondary rounded-lg p-3">
          <p class="text-fg text-sm">
            <strong>Botão visível:</strong>
            <span class="text-primary-600 dark:text-primary-400 ml-2 font-mono">
              {{ showButton ? "Sim" : "Não" }}
            </span>
          </p>
        </div>
      </div>
    </TorqCard>

    <!-- Como Usar -->
    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Como Usar</h2>
      <div
        class="overflow-x-auto rounded-lg bg-[var(--color-gray-900)] p-4 dark:bg-[var(--color-gray-950)]"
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
