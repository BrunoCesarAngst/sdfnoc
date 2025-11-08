<script setup lang="ts">
import { TorqAvatar, TorqCard, TorqSection, TorqBreadcrumb } from "@torq/ds";
</script>

<template>
  <div class="space-y-6">
    <TorqSection>
      <TorqBreadcrumb
        :items="[
          { label: 'Home', to: '/' },
          { label: 'Componentes', to: '/components' },
          { label: 'Avatar' },
        ]"
      />
      <h1 class="text-4xl font-bold mt-4 mb-2 text-fg">TorqAvatar</h1>
      <p class="text-lg text-fg-secondary">
        Avatar de usuário com geração automática de iniciais e suporte para imagens.
      </p>
    </TorqSection>

    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Tamanhos</h2>
      <div class="flex gap-4 items-center">
        <div class="text-center">
          <TorqAvatar name="João Silva" size="sm" />
          <p class="text-xs text-fg-secondary mt-2">Small</p>
        </div>
        <div class="text-center">
          <TorqAvatar name="Maria Santos" size="md" />
          <p class="text-xs text-fg-secondary mt-2">Medium</p>
        </div>
        <div class="text-center">
          <TorqAvatar name="Pedro Costa" size="lg" />
          <p class="text-xs text-fg-secondary mt-2">Large</p>
        </div>
      </div>
    </TorqCard>

    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Exemplos</h2>
      <div class="flex flex-wrap gap-4">
        <TorqAvatar name="Ana Paula" />
        <TorqAvatar name="Carlos Eduardo" />
        <TorqAvatar name="Fernanda Lima" />
        <TorqAvatar name="Roberto Silva" />
      </div>
    </TorqCard>

    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Como Usar</h2>
      <div
        class="bg-[var(--color-gray-900)] dark:bg-[var(--color-gray-950)] rounded-lg p-4 overflow-x-auto"
      >
        <pre
          class="text-sm text-[var(--color-gray-50)]"
        ><code>&lt;TorqAvatar name="João Silva" size="md" /&gt;
&lt;TorqAvatar name="Maria Santos" size="lg" /&gt;</code></pre>
      </div>
    </TorqCard>
  </div>
</template>
