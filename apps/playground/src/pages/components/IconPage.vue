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
      <h1 class="text-fg mt-4 mb-2 text-4xl font-bold">TorqIcon</h1>
      <p class="text-fg-secondary text-lg">
        Sistema de ícones baseado em Material Design Icons. Suporta milhares de ícones.
      </p>
    </TorqSection>

    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Tamanhos</h2>
      <div class="flex items-center gap-6">
        <div class="text-center">
          <TorqIcon
            icon="mdi:star"
            size="16"
            class="text-primary-600 dark:text-primary-400"
          />
          <p class="text-fg-secondary mt-2 text-xs">16px</p>
        </div>
        <div class="text-center">
          <TorqIcon
            icon="mdi:star"
            size="24"
            class="text-primary-600 dark:text-primary-400"
          />
          <p class="text-fg-secondary mt-2 text-xs">24px</p>
        </div>
        <div class="text-center">
          <TorqIcon
            icon="mdi:star"
            size="32"
            class="text-primary-600 dark:text-primary-400"
          />
          <p class="text-fg-secondary mt-2 text-xs">32px</p>
        </div>
        <div class="text-center">
          <TorqIcon
            icon="mdi:star"
            size="48"
            class="text-primary-600 dark:text-primary-400"
          />
          <p class="text-fg-secondary mt-2 text-xs">48px</p>
        </div>
      </div>
    </TorqCard>

    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Galeria de Ícones</h2>
      <div class="grid grid-cols-4 gap-4 md:grid-cols-8">
        <div
          v-for="icon in icons"
          :key="icon"
          class="hover:bg-bg-secondary rounded-lg p-3 text-center transition-colors"
        >
          <TorqIcon
            :icon="icon"
            size="32"
            class="text-fg mx-auto mb-2"
          />
          <div class="text-fg-secondary text-xs break-all">{{ icon }}</div>
        </div>
      </div>
    </TorqCard>

    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Com Cores</h2>
      <div class="flex gap-4">
        <TorqIcon
          icon="mdi:heart"
          size="32"
          class="text-error-500"
        />
        <TorqIcon
          icon="mdi:star"
          size="32"
          class="text-warning-500"
        />
        <TorqIcon
          icon="mdi:check-circle"
          size="32"
          class="text-success-500"
        />
        <TorqIcon
          icon="mdi:alert"
          size="32"
          class="text-warning-600"
        />
        <TorqIcon
          icon="mdi:information"
          size="32"
          class="text-info-500"
        />
      </div>
    </TorqCard>

    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Como Usar</h2>
      <div
        class="overflow-x-auto rounded-lg bg-[var(--color-gray-900)] p-4 dark:bg-[var(--color-gray-950)]"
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
