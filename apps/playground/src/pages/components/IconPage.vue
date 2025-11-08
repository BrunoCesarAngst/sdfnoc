<script setup lang="ts">
import { TorqIcon, TorqCard, TorqSection, TorqBreadcrumb } from "@torq/ds";

const icons = [
  "mdi:home",
  "mdi:account",
  "mdi:settings",
  "mdi:bell",
  "mdi:heart",
  "mdi:star",
  "mdi:check",
  "mdi:close",
  "mdi:arrow-right",
  "mdi:download",
  "mdi:upload",
  "mdi:delete",
  "mdi:edit",
  "mdi:search",
  "mdi:menu",
  "mdi:filter",
];
</script>

<template>
  <div class="space-y-6">
    <TorqSection>
      <TorqBreadcrumb
        :items="[
          { label: 'Home', to: '/' },
          { label: 'Componentes', to: '/components' },
          { label: 'Icon' },
        ]"
      />
      <h1 class="text-4xl font-bold mt-4 mb-2 text-fg">TorqIcon</h1>
      <p class="text-lg text-fg-secondary">
        Sistema de ícones baseado em Material Design Icons. Suporta milhares de ícones.
      </p>
    </TorqSection>

    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Tamanhos</h2>
      <div class="flex items-center gap-6">
        <div class="text-center">
          <TorqIcon icon="mdi:star" size="16" class="text-primary-600 dark:text-primary-400" />
          <p class="text-xs text-fg-secondary mt-2">16px</p>
        </div>
        <div class="text-center">
          <TorqIcon icon="mdi:star" size="24" class="text-primary-600 dark:text-primary-400" />
          <p class="text-xs text-fg-secondary mt-2">24px</p>
        </div>
        <div class="text-center">
          <TorqIcon icon="mdi:star" size="32" class="text-primary-600 dark:text-primary-400" />
          <p class="text-xs text-fg-secondary mt-2">32px</p>
        </div>
        <div class="text-center">
          <TorqIcon icon="mdi:star" size="48" class="text-primary-600 dark:text-primary-400" />
          <p class="text-xs text-fg-secondary mt-2">48px</p>
        </div>
      </div>
    </TorqCard>

    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Galeria de Ícones</h2>
      <div class="grid grid-cols-4 md:grid-cols-8 gap-4">
        <div
          v-for="icon in icons"
          :key="icon"
          class="text-center p-3 rounded-lg hover:bg-bg-secondary transition-colors"
        >
          <TorqIcon :icon="icon" size="32" class="mx-auto mb-2 text-fg" />
          <div class="text-xs text-fg-secondary break-all">{{ icon }}</div>
        </div>
      </div>
    </TorqCard>

    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Com Cores</h2>
      <div class="flex gap-4">
        <TorqIcon icon="mdi:heart" size="32" class="text-error-500" />
        <TorqIcon icon="mdi:star" size="32" class="text-warning-500" />
        <TorqIcon icon="mdi:check-circle" size="32" class="text-success-500" />
        <TorqIcon icon="mdi:alert" size="32" class="text-warning-600" />
        <TorqIcon icon="mdi:information" size="32" class="text-info-500" />
      </div>
    </TorqCard>

    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Como Usar</h2>
      <div
        class="bg-[var(--color-gray-900)] dark:bg-[var(--color-gray-950)] rounded-lg p-4 overflow-x-auto"
      >
        <pre
          class="text-sm text-[var(--color-gray-50)]"
        ><code>&lt;TorqIcon icon="mdi:home" size="24" /&gt;
&lt;TorqIcon icon="mdi:star" size="32" class="text-warning-500" /&gt;
&lt;TorqIcon icon="mdi:check" size="16" /&gt;</code></pre>
      </div>
    </TorqCard>
  </div>
</template>
