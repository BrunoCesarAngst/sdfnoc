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
      <h1 class="text-4xl font-bold mt-4 mb-2 text-fg">TorqSplitterPanel</h1>
      <p class="text-lg text-fg-secondary">
        Painel divisível redimensionável para criar layouts com áreas ajustáveis. Ideal para
        interfaces com painéis laterais ou divisões de tela.
      </p>
    </TorqSection>

    <!-- Descrição -->
    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Sobre o Componente</h2>
      <p class="text-sm text-fg-secondary mb-4">
        O TorqSplitterPanel é um componente que permite criar layouts com painéis redimensionáveis.
        Ele funciona em conjunto com o composable <code class="px-1 py-0.5 bg-bg-secondary rounded">useTorqSplitter</code> que gerencia o estado e a lógica de redimensionamento.
      </p>
      <div class="space-y-3">
        <div class="p-3 bg-bg-secondary rounded-lg">
          <h3 class="font-semibold mb-2 text-fg">Características:</h3>
          <ul class="list-disc list-inside space-y-1 text-sm text-fg-secondary">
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
      <h2 class="text-2xl font-semibold mb-4 text-fg">Exemplo Visual</h2>
      <p class="text-sm text-fg-secondary mb-4">
        Exemplo visual de como um splitter horizontal funcionaria:
      </p>
      <div class="flex border border-border rounded-lg overflow-hidden" style="height: 300px;">
        <div class="w-1/3 p-4 bg-bg-secondary border-r border-border">
          <h3 class="font-semibold mb-2 text-fg">Painel Esquerdo (30%)</h3>
          <p class="text-sm text-fg-secondary">
            Este painel pode ser redimensionado arrastando a barra divisória.
          </p>
        </div>
        <div class="w-0.5 bg-gray-300 dark:bg-gray-600"></div>
        <div class="flex-1 p-4">
          <h3 class="font-semibold mb-2 text-fg">Painel Direito (70%)</h3>
          <p class="text-sm text-fg-secondary">
            Conteúdo principal que se ajusta automaticamente.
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
  &lt;div ref="splitter.containerRef" class="flex" style="height: 400px;"&gt;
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

