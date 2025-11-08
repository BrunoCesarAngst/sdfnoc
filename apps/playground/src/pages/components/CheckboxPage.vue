<script setup lang="ts">
import { ref } from "vue";
import { TorqCheckbox, TorqCard, TorqSection, TorqBreadcrumb } from "@torq/ds";

const checkbox1 = ref(false);
const checkbox2 = ref(true);
const checkbox3 = ref(false);
</script>

<template>
  <div class="space-y-6">
    <TorqSection>
      <TorqBreadcrumb
        :items="[
          { label: 'Home', to: '/' },
          { label: 'Componentes', to: '/components' },
          { label: 'Checkbox' },
        ]"
      />
      <h1 class="text-4xl font-bold mt-4 mb-2 text-fg">TorqCheckbox</h1>
      <p class="text-lg text-fg-secondary">
        Caixa de seleção para escolhas binárias e múltiplas seleções.
      </p>
    </TorqSection>

    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Uso Básico</h2>
      <div class="space-y-3">
        <TorqCheckbox v-model="checkbox1" label="Aceito os termos e condições" />
        <TorqCheckbox v-model="checkbox2" label="Receber notificações por email" />
        <TorqCheckbox v-model="checkbox3" label="Compartilhar dados com parceiros" />
      </div>
    </TorqCard>

    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Estados</h2>
      <div class="space-y-3">
        <TorqCheckbox :model-value="true" label="Marcado" />
        <TorqCheckbox :model-value="false" label="Desmarcado" />
        <TorqCheckbox :model-value="false" label="Desabilitado" disabled />
      </div>
    </TorqCard>

    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Como Usar</h2>
      <div
        class="bg-[var(--color-gray-900)] dark:bg-[var(--color-gray-950)] rounded-lg p-4 overflow-x-auto"
      >
        <pre class="text-sm text-[var(--color-gray-50)]"><code>&lt;script setup lang="ts"&gt;
import { ref } from 'vue';
import { TorqCheckbox } from '@torq/ds';

const checked = ref(false);
&lt;/script&gt;

&lt;template&gt;
  &lt;TorqCheckbox v-model="checked" label="Aceito os termos" /&gt;
  &lt;TorqCheckbox :model-value="true" label="Marcado" /&gt;
  &lt;TorqCheckbox disabled label="Desabilitado" /&gt;
&lt;/template&gt;</code></pre>
      </div>
    </TorqCard>
  </div>
</template>
