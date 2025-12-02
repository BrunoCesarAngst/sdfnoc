<script setup lang="ts">
import { TorqDivider, TorqCard, TorqSection, TorqBreadcrumb } from "@torq/ds";
</script>

<template>
  <div class="space-y-6">
    <TorqSection>
      <TorqBreadcrumb
        :items="[
          { label: 'Home', to: '/' },
          { label: 'Componentes', to: '/components' },
          { label: 'Divider' },
        ]"
      />
      <h1 class="text-fg mt-4 mb-2 text-4xl font-bold">TorqDivider</h1>
      <p class="text-fg-secondary text-lg">Separador visual para dividir seções de conteúdo.</p>
    </TorqSection>

    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Uso Básico</h2>
      <div class="space-y-4">
        <p class="text-fg">Conteúdo acima</p>
        <TorqDivider />
        <p class="text-fg">Conteúdo abaixo</p>
      </div>
    </TorqCard>

    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Com Texto</h2>
      <div class="space-y-4">
        <p class="text-fg">Seção 1</p>
        <TorqDivider>OU</TorqDivider>
        <p class="text-fg">Seção 2</p>
      </div>
    </TorqCard>

    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Como Usar</h2>
      <div
        class="overflow-x-auto rounded-lg bg-[var(--color-gray-900)] p-4 dark:bg-[var(--color-gray-950)]"
      >
        <pre class="text-sm text-[var(--color-gray-50)]"><code>&lt;TorqDivider /&gt;
&lt;TorqDivider&gt;Texto&lt;/TorqDivider&gt;</code></pre>
      </div>
    </TorqCard>
  </div>
</template>
