<script setup lang="ts">
import { TorqSection, TorqCard, TorqBreadcrumb } from "@torq/ds";
</script>

<template>
  <div class="space-y-6">
    <TorqSection>
      <TorqBreadcrumb
        :items="[
          { label: 'Home', to: '/' },
          { label: 'Componentes', to: '/components' },
          { label: 'Section' },
        ]"
      />
      <h1 class="text-4xl font-bold mt-4 mb-2 text-fg">TorqSection</h1>
      <p class="text-lg text-fg-secondary">
        Componente de seção para agrupar e organizar conteúdo com espaçamento consistente.
      </p>
    </TorqSection>

    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Uso Básico</h2>
      <TorqSection>
        <h2 class="text-xl font-semibold mb-2">Título da Seção</h2>
        <p class="text-fg-secondary">
          Este é um exemplo de uso do TorqSection. Ele fornece espaçamento e estrutura consistentes.
        </p>
      </TorqSection>
    </TorqCard>

    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Como Usar</h2>
      <div
        class="bg-[var(--color-gray-900)] dark:bg-[var(--color-gray-950)] rounded-lg p-4 overflow-x-auto"
      >
        <pre class="text-sm text-[var(--color-gray-50)]"><code>&lt;TorqSection&gt;
  &lt;h1&gt;Título&lt;/h1&gt;
  &lt;p&gt;Conteúdo da seção&lt;/p&gt;
&lt;/TorqSection&gt;</code></pre>
      </div>
    </TorqCard>
  </div>
</template>
