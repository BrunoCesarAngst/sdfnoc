<script setup lang="ts">
import { ref } from "vue";
import { TorqContextButton, TorqCard, TorqSection, TorqBreadcrumb, TorqBtn } from "@torq/ds";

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
          { label: 'ContextButton' },
        ]"
      />
      <h1 class="text-4xl font-bold mt-4 mb-2 text-fg">TorqContextButton</h1>
      <p class="text-lg text-fg-secondary">
        Botão para abrir contexto no Rules Editor. Ideal para integração com sistemas de regras e
        configuração.
      </p>
    </TorqSection>

    <!-- Uso Básico -->
    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Uso Básico</h2>
      <p class="text-sm text-fg-secondary mb-4">
        Botão de contexto que abre o Rules Editor em uma nova aba com o contexto especificado.
      </p>
      <div class="flex items-center gap-4">
        <TorqContextButton :value="contextId" :mostrar="showButton" />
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

    <!-- Sem Contexto -->
    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Sem Contexto (Desabilitado)</h2>
      <p class="text-sm text-fg-secondary mb-4">
        Quando não há valor de contexto, o botão aparece em vermelho (danger) indicando que não há
        contexto disponível.
      </p>
      <TorqContextButton :value="undefined" />
    </TorqCard>

    <!-- Controle de Visibilidade -->
    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Controle de Visibilidade</h2>
      <p class="text-sm text-fg-secondary mb-4">
        Use a propriedade <code class="px-1 py-0.5 bg-bg-secondary rounded">mostrar</code> para
        controlar a visibilidade do botão baseado em permissões.
      </p>
      <div class="space-y-4">
        <div class="flex items-center gap-4">
          <TorqContextButton :value="contextId" :mostrar="showButton" />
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
import { TorqContextButton } from '@torq/ds';

const contextId = ref(123);
const showButton = ref(true);
&lt;/script&gt;

&lt;template&gt;
  &lt;TorqContextButton
    :value="contextId"
    :mostrar="showButton"
    qa-url="https://rules-editor-qa.example.com"
    production-url="https://rules-editor.example.com"
    context-path="/#/contexto/"
    @click="handleClick"
  /&gt;
&lt;/template&gt;</code></pre>
      </div>
    </TorqCard>
  </div>
</template>

