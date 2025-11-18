<script setup lang="ts">
import { TorqCard, TorqSection, TorqBreadcrumb } from "@torq/ds";
</script>

<template>
  <div class="space-y-6">
    <TorqSection>
      <TorqBreadcrumb
        :items="[
          { label: 'Home', to: '/' },
          { label: 'Componentes', to: '/components' },
          { label: 'SplitterPanel' },
        ]"
      />
      <h1 class="text-fg mt-4 mb-2 text-4xl font-bold">TorqSplitterPanel</h1>
      <p class="text-fg-secondary text-lg">
        Painel divisível redimensionável para criar layouts com áreas ajustáveis. Ideal para
        interfaces com painéis laterais ou divisões de tela.
      </p>
    </TorqSection>

    <!-- Descrição -->
    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Sobre o Componente</h2>
      <p class="text-fg-secondary mb-4 text-sm">
        O TorqSplitterPanel é um componente que permite criar layouts com painéis redimensionáveis.
        Ele funciona em conjunto com o composable
        <code class="bg-bg-secondary rounded px-1 py-0.5">useTorqSplitter</code> que gerencia o
        estado e a lógica de redimensionamento.
      </p>
      <div class="space-y-3">
        <div class="bg-bg-secondary rounded-lg p-3">
          <h3 class="text-fg mb-2 font-semibold">Características:</h3>
          <ul class="text-fg-secondary list-inside list-disc space-y-1 text-sm">
            <li>Suporte para orientação horizontal e vertical</li>
            <li>Tamanhos mínimos e máximos configuráveis</li>
            <li>Persistência de tamanhos no localStorage (opcional)</li>
            <li>Painéis colapsáveis</li>
            <li>Gutter (barra divisória) customizável</li>
          </ul>
        </div>
      </div>
    </TorqCard>

    <!-- Exemplo Visual -->
    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Exemplo Visual</h2>
      <p class="text-fg-secondary mb-4 text-sm">
        Exemplo visual de como um splitter horizontal funcionaria:
      </p>
      <div class="border-border flex h-[300px] overflow-hidden rounded-lg border">
        <div class="bg-bg-secondary border-border w-1/3 border-r p-4">
          <h3 class="text-fg mb-2 font-semibold">Painel Esquerdo (30%)</h3>
          <p class="text-fg-secondary text-sm">
            Este painel pode ser redimensionado arrastando a barra divisória.
          </p>
        </div>
        <div class="w-0.5 bg-gray-300 dark:bg-gray-600"></div>
        <div class="flex-1 p-4">
          <h3 class="text-fg mb-2 font-semibold">Painel Direito (70%)</h3>
          <p class="text-fg-secondary text-sm">Conteúdo principal que se ajusta automaticamente.</p>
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
import { useTorqSplitter, TorqSplitterPanel } from '@torq/ds';

const splitter = useTorqSplitter(
  {
    orientation: 'horizontal',
    panels: [
      { id: 'left', size: '30%', minSize: '200px', resizable: true },
      { id: 'right', size: '70%', minSize: '300px', resizable: true },
    ],
  },
  () => {}
);
&lt;/script&gt;

&lt;template&gt;
  &lt;div ref="splitter.containerRef" class="flex h-[400px]"&gt;
    &lt;TorqSplitterPanel id="left" :size="'30%'" :min-size="'200px'"&gt;
      &lt;div class="p-4"&gt;Painel Esquerdo&lt;/div&gt;
    &lt;/TorqSplitterPanel&gt;
    &lt;TorqSplitterPanel id="right" :size="'70%'" :min-size="'300px'"&gt;
      &lt;div class="p-4"&gt;Painel Direito&lt;/div&gt;
    &lt;/TorqSplitterPanel&gt;
  &lt;/div&gt;
&lt;/template&gt;</code></pre>
      </div>
    </TorqCard>
  </div>
</template>
