<script setup lang="ts">
import { ref } from "vue";
import {
  TorqErrorDashboard,
  TorqCard,
  TorqSection,
  TorqBreadcrumb,
  TorqBtn,
  errorHandler,
} from "@torq/ds";

const showDashboard = ref(true);

function generateTestError() {
  try {
    throw new Error("Erro de teste gerado para demonstração");
  } catch (error) {
    errorHandler.handleComponentError(
      error instanceof Error ? error : new Error(String(error)),
      "ErrorDashboardPage",
      "test",
      {
        source: "TestError",
        action: "generate",
      },
    );
  }
}
</script>

<template>
  <div class="space-y-6">
    <TorqSection>
      <TorqBreadcrumb
        :items="[
          { label: 'Home', to: '/' },
          { label: 'Componentes', to: '/components' },
          { label: 'ErrorDashboard' },
        ]"
      />
      <h1 class="text-fg mt-4 mb-2 text-4xl font-bold">TorqErrorDashboard</h1>
      <p class="text-fg-secondary text-lg">
        Dashboard para visualização e gerenciamento de erros do sistema. Exibe erros capturados pelo
        error handler global com filtros e detalhes.
      </p>
    </TorqSection>

    <!-- Uso Básico -->
    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Uso Básico</h2>
      <p class="text-fg-secondary mb-4 text-sm">
        Dashboard que exibe todos os erros capturados pelo sistema. Clique no botão para gerar um
        erro de teste.
      </p>
      <div class="mb-4 flex gap-3">
        <TorqBtn
          variant="danger"
          @click="generateTestError"
        >
          Gerar Erro de Teste
        </TorqBtn>
        <TorqBtn
          variant="ghost"
          @click="showDashboard = !showDashboard"
        >
          {{ showDashboard ? "Ocultar" : "Mostrar" }} Dashboard
        </TorqBtn>
      </div>
      <TorqErrorDashboard :visible="showDashboard" />
    </TorqCard>

    <!-- Como Usar -->
    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Como Usar</h2>
      <div
        class="overflow-x-auto rounded-lg bg-[var(--color-gray-900)] p-4 dark:bg-[var(--color-gray-950)]"
      >
        <pre class="text-sm text-[var(--color-gray-50)]"><code>&lt;script setup lang="ts"&gt;
import { ref } from 'vue';
import { TorqErrorDashboard, errorHandler } from '@torq/ds';

const showDashboard = ref(true);

function generateError() {
  try {
    throw new Error('Erro de exemplo');
  } catch (error) {
    errorHandler.handleComponentError(
      error instanceof Error ? error : new Error(String(error)),
      'ComponentName',
      'action',
      { source: 'Source', action: 'action' }
    );
  }
}
&lt;/script&gt;

&lt;template&gt;
  &lt;TorqErrorDashboard
    :visible="showDashboard"
    :auto-refresh="true"
    :refresh-interval="2000"
    @error-selected="handleErrorSelected"
  /&gt;
&lt;/template&gt;</code></pre>
      </div>
    </TorqCard>
  </div>
</template>
