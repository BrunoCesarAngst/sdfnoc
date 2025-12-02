<script setup lang="ts">
import { ref } from "vue";
import { TorqMoneyField, TorqCard, TorqSection, TorqBreadcrumb } from "@torq/ds";

const moneyValue = ref("");
const price = ref("");
</script>

<template>
  <div class="space-y-6">
    <TorqSection>
      <TorqBreadcrumb
        :items="[
          { label: 'Home', to: '/' },
          { label: 'Componentes', to: '/components' },
          { label: 'MoneyField' },
        ]"
      />
      <h1 class="text-fg mt-4 mb-2 text-4xl font-bold">TorqMoneyField</h1>
      <p class="text-fg-secondary text-lg">
        Campo monetário com formatação automática e suporte a múltiplas moedas.
      </p>
    </TorqSection>

    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Uso Básico</h2>
      <div class="max-w-md space-y-4">
        <TorqMoneyField
          v-model="moneyValue"
          label="Valor"
          currency="BRL"
        />
        <TorqMoneyField
          v-model="price"
          label="Preço"
          currency="BRL"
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
import { TorqMoneyField } from '@torq/ds';

const value = ref('');
&lt;/script&gt;

&lt;template&gt;
  &lt;TorqMoneyField v-model="value" label="Valor" currency="BRL" /&gt;
&lt;/template&gt;</code></pre>
      </div>
    </TorqCard>
  </div>
</template>
