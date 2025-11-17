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
      <h1 class="text-fg mt-4 mb-2 text-4xl font-bold">TorqBreadcrumb</h1>
      <p class="text-fg-secondary text-lg">
        Navegação breadcrumb para mostrar a localização atual na hierarquia do site.
      </p>
    </TorqSection>

    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Uso Básico</h2>
      <TorqBreadcrumb
        :items="[
          { label: 'Home', to: '/' },
          { label: 'Componentes', to: '/components' },
          { label: 'Breadcrumb' },
        ]"
      />
    </TorqCard>

    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Exemplo Completo</h2>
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
      <h2 class="text-fg mb-4 text-2xl font-semibold">Como Usar</h2>
      <div class="bg-bg-tertiary border-border overflow-x-auto rounded-lg border p-4">
        <pre class="text-fg text-sm"><code>&lt;TorqBreadcrumb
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
