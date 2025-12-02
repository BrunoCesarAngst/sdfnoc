<script setup lang="ts">
import { ref } from "vue";
import { TorqChip, TorqCard, TorqSection, TorqBreadcrumb } from "@torq/ds";

const selectedChip = ref<string | null>(null);
</script>

<template>
  <div class="space-y-6">
    <TorqSection>
      <TorqBreadcrumb
        :items="[
          { label: 'Home', to: '/' },
          { label: 'Componentes', to: '/components' },
          { label: 'Chip' },
        ]"
      />
      <h1 class="text-fg mt-4 mb-2 text-4xl font-bold">TorqChip</h1>
      <p class="text-fg-secondary text-lg">
        Tags e badges para categorização, filtros e seleção. Disponível em múltiplas variantes e
        tamanhos.
      </p>
    </TorqSection>

    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Variantes</h2>
      <div class="flex flex-wrap gap-2">
        <TorqChip
          label="Primary"
          variant="primary"
        >
          Primary
        </TorqChip>
        <TorqChip
          label="Default"
          variant="default"
        >
          Default
        </TorqChip>
        <TorqChip
          label="Success"
          variant="success"
        >
          Success
        </TorqChip>
        <TorqChip
          label="Warning"
          variant="warning"
        >
          Warning
        </TorqChip>
        <TorqChip
          label="Danger"
          variant="danger"
        >
          Danger
        </TorqChip>
        <TorqChip
          label="Info"
          variant="info"
        >
          Info
        </TorqChip>
      </div>
    </TorqCard>

    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Tamanhos</h2>
      <div class="flex flex-wrap items-center gap-2">
        <TorqChip
          label="Small"
          variant="primary"
          size="sm"
        >
          Small
        </TorqChip>
        <TorqChip
          label="Medium"
          variant="primary"
          size="md"
        >
          Medium
        </TorqChip>
        <TorqChip
          label="Large"
          variant="primary"
          size="lg"
        >
          Large
        </TorqChip>
      </div>
    </TorqCard>

    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Selecionável</h2>
      <div class="flex flex-wrap gap-2">
        <TorqChip
          v-for="tag in ['Vue', 'TypeScript', 'Tailwind', 'Design System']"
          :key="tag"
          :label="tag"
          variant="primary"
          :active="selectedChip === tag"
          @click="selectedChip = selectedChip === tag ? null : tag"
        >
          {{ tag }}
        </TorqChip>
      </div>
    </TorqCard>

    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Como Usar</h2>
      <div
        class="overflow-x-auto rounded-lg bg-[var(--color-gray-900)] p-4 dark:bg-[var(--color-gray-950)]"
      >
        <pre
          class="text-sm text-[var(--color-gray-50)]"
        ><code>&lt;TorqChip variant="primary"&gt;Primary&lt;/TorqChip&gt;
&lt;TorqChip variant="success" size="sm"&gt;Small&lt;/TorqChip&gt;
&lt;TorqChip variant="primary" :active="selected" @click="toggle"&gt;
  Selecionável
&lt;/TorqChip&gt;</code></pre>
      </div>
    </TorqCard>
  </div>
</template>
