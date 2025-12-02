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
      <h1 class="text-fg mt-4 mb-2 text-4xl font-bold">TorqContextButton</h1>
      <p class="text-fg-secondary text-lg">
        Botão para abrir contexto no Rules Editor. Ideal para integração com sistemas de regras e
        configuração.
      </p>
    </TorqSection>

    <!-- Uso Básico -->
    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Uso Básico</h2>
      <p class="text-fg-secondary mb-4 text-sm">
        Botão de contexto que abre o Rules Editor em uma nova aba com o contexto especificado.
      </p>
      <div class="flex items-center gap-4">
        <TorqContextButton
          :value="contextId"
          :mostrar="showButton"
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

    <!-- Sem Contexto -->
    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Sem Contexto (Desabilitado)</h2>
      <p class="text-fg-secondary mb-4 text-sm">
        Quando não há valor de contexto, o botão aparece em vermelho (danger) indicando que não há
        contexto disponível.
      </p>
      <TorqContextButton :value="undefined" />
    </TorqCard>

    <!-- Controle de Visibilidade -->
    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Controle de Visibilidade</h2>
      <p class="text-fg-secondary mb-4 text-sm">
        Use a propriedade <code class="bg-bg-secondary rounded px-1 py-0.5">mostrar</code> para
        controlar a visibilidade do botão baseado em permissões.
      </p>
      <div class="space-y-4">
        <div class="flex items-center gap-4">
          <TorqContextButton
            :value="contextId"
            :mostrar="showButton"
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
