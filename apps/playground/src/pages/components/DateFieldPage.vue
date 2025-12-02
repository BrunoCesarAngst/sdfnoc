<script setup lang="ts">
import { ref } from "vue";
import { TorqDateField, TorqCard, TorqSection, TorqBreadcrumb } from "@torq/ds";

const dateValue = ref("");
const birthDate = ref("");
</script>

<template>
  <div class="space-y-6">
    <TorqSection>
      <TorqBreadcrumb
        :items="[
          { label: 'Home', to: '/' },
          { label: 'Componentes', to: '/components' },
          { label: 'DateField' },
        ]"
      />
      <h1 class="text-fg mt-4 mb-2 text-4xl font-bold">TorqDateField</h1>
      <p class="text-fg-secondary text-lg">
        Campo de seleção de data com calendário integrado e formatação automática.
      </p>
    </TorqSection>

    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Uso Básico</h2>
      <div class="max-w-md space-y-4">
        <TorqDateField
          v-model="dateValue"
          label="Data"
        />
        <TorqDateField
          v-model="birthDate"
          label="Data de Nascimento"
        />
      </div>
    </TorqCard>

    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Como Usar</h2>
      <div
        class="overflow-x-auto rounded-lg bg-[var(--color-gray-900)] p-4 dark:bg-[var(--color-gray-950)]"
      >
        <pre class="text-sm text-[var(--color-gray-50)]"><code>&lt;script setup lang="ts"&gt;
import { ref } from 'vue';
import { TorqDateField } from '@torq/ds';

const date = ref('');
&lt;/script&gt;

&lt;template&gt;
  &lt;TorqDateField v-model="date" label="Data" /&gt;
&lt;/template&gt;</code></pre>
      </div>
    </TorqCard>
  </div>
</template>
