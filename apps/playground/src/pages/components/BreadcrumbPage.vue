<script setup lang="ts">
import { TorqBreadcrumb, TorqCard, TorqSection } from "@torq/ds";
</script>

<template>
  <div class="space-y-6">
    <TorqSection>
      <TorqBreadcrumb
        :items="[
          { label: 'Home', to: '/' },
          { label: 'Componentes', to: '/components' },
          { label: 'Breadcrumb' },
        ]"
      />
      <h1 class="text-4xl font-bold mt-4 mb-2 text-fg">TorqBreadcrumb</h1>
      <p class="text-lg text-fg-secondary">
        Navegação breadcrumb para mostrar a localização atual na hierarquia do site.
      </p>
    </TorqSection>

    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Uso Básico</h2>
      <TorqBreadcrumb
        :items="[
          { label: 'Home', to: '/' },
          { label: 'Componentes', to: '/components' },
          { label: 'Breadcrumb' },
        ]"
      />
    </TorqCard>

    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Exemplo Completo</h2>
      <TorqBreadcrumb
        :items="[
          { label: 'Home', to: '/' },
          { label: 'Documentação', to: '/docs' },
          { label: 'Componentes', to: '/docs/components' },
          { label: 'Navegação', to: '/docs/components/navigation' },
          { label: 'Breadcrumb' },
        ]"
      />
    </TorqCard>

    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Como Usar</h2>
      <div
        class="bg-[var(--color-gray-900)] dark:bg-[var(--color-gray-950)] rounded-lg p-4 overflow-x-auto"
      >
        <pre class="text-sm text-[var(--color-gray-50)]"><code>&lt;TorqBreadcrumb
  :items="[
    { label: 'Home', to: '/' },
    { label: 'Componentes', to: '/components' },
    { label: 'Breadcrumb' },
  ]"
/&gt;</code></pre>
      </div>
    </TorqCard>
  </div>
</template>
