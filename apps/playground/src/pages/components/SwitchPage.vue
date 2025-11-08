<script setup lang="ts">
import { ref } from "vue";
import { TorqSwitch, TorqCard, TorqSection, TorqBreadcrumb } from "@torq/ds";

const switch1 = ref(false);
const switch2 = ref(true);
</script>

<template>
  <div class="space-y-6">
    <TorqSection>
      <TorqBreadcrumb
        :items="[
          { label: 'Home', to: '/' },
          { label: 'Componentes', to: '/components' },
          { label: 'Switch' },
        ]"
      />
      <h1 class="text-4xl font-bold mt-4 mb-2 text-fg">TorqSwitch</h1>
      <p class="text-lg text-fg-secondary">
        Interruptor toggle para ativar/desativar configurações e opções.
      </p>
    </TorqSection>

    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Uso Básico</h2>
      <div class="space-y-4">
        <TorqSwitch v-model="switch1" label="Ativar notificações" />
        <TorqSwitch v-model="switch2" label="Modo escuro" />
        <TorqSwitch :model-value="false" label="Desabilitado" disabled />
      </div>
    </TorqCard>

    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Como Usar</h2>
      <div
        class="bg-[var(--color-gray-900)] dark:bg-[var(--color-gray-950)] rounded-lg p-4 overflow-x-auto"
      >
        <pre class="text-sm text-[var(--color-gray-50)]"><code>&lt;script setup lang="ts"&gt;
import { ref } from 'vue';
import { TorqSwitch } from '@torq/ds';

const enabled = ref(false);
&lt;/script&gt;

&lt;template&gt;
  &lt;TorqSwitch v-model="enabled" label="Ativar notificações" /&gt;
&lt;/template&gt;</code></pre>
      </div>
    </TorqCard>
  </div>
</template>
