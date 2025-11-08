<script setup lang="ts">
import { ref } from "vue";
import { TorqAlert, TorqCard, TorqSection, TorqBreadcrumb } from "@torq/ds";

const showInfo = ref(true);
const showSuccess = ref(true);
const showWarning = ref(true);
const showError = ref(true);
</script>

<template>
  <div class="space-y-6">
    <TorqSection>
      <TorqBreadcrumb
        :items="[
          { label: 'Home', to: '/' },
          { label: 'Componentes', to: '/components' },
          { label: 'Alert' },
        ]"
      />
      <h1 class="text-4xl font-bold mt-4 mb-2 text-fg">TorqAlert</h1>
      <p class="text-lg text-fg-secondary">
        Componente de alerta para exibir mensagens importantes ao usuário com diferentes variantes
        visuais.
      </p>
    </TorqSection>

    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Variantes</h2>
      <div class="space-y-4">
        <TorqAlert v-model="showInfo" variant="info" closable>
          Esta é uma mensagem informativa para o usuário.
        </TorqAlert>
        <TorqAlert v-model="showSuccess" variant="success" closable>
          Operação realizada com sucesso!
        </TorqAlert>
        <TorqAlert v-model="showWarning" variant="warning" closable>
          Atenção: Esta ação requer confirmação.
        </TorqAlert>
        <TorqAlert v-model="showError" variant="error" closable>
          Ocorreu um erro ao processar a solicitação.
        </TorqAlert>
      </div>
    </TorqCard>

    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Como Usar</h2>
      <div
        class="bg-[var(--color-gray-900)] dark:bg-[var(--color-gray-950)] rounded-lg p-4 overflow-x-auto"
      >
        <pre
          class="text-sm text-[var(--color-gray-50)]"
        ><code>&lt;TorqAlert variant="info" closable&gt;
  Mensagem informativa
&lt;/TorqAlert&gt;

&lt;TorqAlert variant="success" closable&gt;
  Operação realizada com sucesso!
&lt;/TorqAlert&gt;

&lt;TorqAlert variant="warning" closable&gt;
  Atenção: Esta ação requer confirmação.
&lt;/TorqAlert&gt;

&lt;TorqAlert variant="error" closable&gt;
  Ocorreu um erro.
&lt;/TorqAlert&gt;</code></pre>
      </div>
    </TorqCard>
  </div>
</template>
