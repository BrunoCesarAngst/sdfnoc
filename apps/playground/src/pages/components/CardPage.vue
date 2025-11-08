<script setup lang="ts">
import { TorqCard, TorqSection, TorqBreadcrumb, TorqBtn, TorqIcon } from "@torq/ds";
</script>

<template>
  <div class="space-y-6">
    <TorqSection>
      <TorqBreadcrumb
        :items="[
          { label: 'Home', to: '/' },
          { label: 'Componentes', to: '/components' },
          { label: 'Card' },
        ]"
      />
      <h1 class="text-4xl font-bold mt-4 mb-2 text-fg">TorqCard</h1>
      <p class="text-lg text-fg-secondary">
        Container versátil para agrupar conteúdo relacionado. Ideal para layouts e organização
        visual.
      </p>
    </TorqSection>

    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Card Simples</h2>
      <p class="text-fg-secondary">
        Card básico para exibir conteúdo. Pode conter qualquer tipo de conteúdo interno.
      </p>
    </TorqCard>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <TorqCard>
        <h3 class="font-semibold mb-2 text-fg">Card com Título</h3>
        <p class="text-sm text-fg-secondary mb-4">Conteúdo do card aqui.</p>
        <TorqBtn variant="primary" size="sm">Ação</TorqBtn>
      </TorqCard>
      <TorqCard>
        <div class="flex items-center gap-3 mb-3">
          <div class="p-2 bg-primary-100 dark:bg-primary-900 rounded-lg">
            <TorqIcon icon="mdi:star" size="24" class="text-primary-600 dark:text-primary-400" />
          </div>
          <div>
            <h3 class="font-semibold text-fg">Card com Ícone</h3>
            <p class="text-sm text-fg-secondary">Card com ícone destacado</p>
          </div>
        </div>
      </TorqCard>
    </div>

    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Como Usar</h2>
      <div
        class="bg-[var(--color-gray-900)] dark:bg-[var(--color-gray-950)] rounded-lg p-4 overflow-x-auto"
      >
        <pre class="text-sm text-[var(--color-gray-50)]"><code>&lt;TorqCard&gt;
  &lt;h3&gt;Título&lt;/h3&gt;
  &lt;p&gt;Conteúdo do card&lt;/p&gt;
  &lt;TorqBtn&gt;Ação&lt;/TorqBtn&gt;
&lt;/TorqCard&gt;</code></pre>
      </div>
    </TorqCard>
  </div>
</template>
