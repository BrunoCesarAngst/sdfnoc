<script setup lang="ts">
import { ref } from "vue";
import { TorqCard, TorqBtn, TorqSection, TorqErrorDashboard, errorHandler } from "@torq/ds";

const showDashboard = ref(true);

const generateErrors = () => {
  // Limpar erros anteriores
  errorHandler.clearErrors();

  // Gerar diferentes tipos de erros
  setTimeout(() => {
    errorHandler.handleFormatError(new Error("Invalid date format"), "date", "2024-13-45");
  }, 100);

  setTimeout(() => {
    errorHandler.handleValidationError(new Error("Email is required"), "email", "");
  }, 500);

  setTimeout(() => {
    errorHandler.handleComponentError(new Error("Failed to load data"), "DataLoader", "loadData");
  }, 1000);

  setTimeout(() => {
    errorHandler.handleNetworkError(
      new Error("Connection timeout"),
      "https://api.example.com/data",
    );
  }, 1500);

  setTimeout(() => {
    errorHandler.handleUnknownError(new Error("Unexpected error occurred"));
  }, 2000);

  // Mais erros para demonstrar filtros
  setTimeout(() => {
    errorHandler.handleFormatError(new Error("Invalid number format"), "number", "abc");
  }, 2500);

  setTimeout(() => {
    errorHandler.handleValidationError(new Error("Password too short"), "password", "123");
  }, 3000);
};

const generateDuplicateErrors = () => {
  // Limpar erros anteriores
  errorHandler.clearErrors();

  // Gerar o mesmo erro múltiplas vezes para testar agrupamento
  const duplicateError = new Error("Erro de teste duplicado");

  // Gerar o mesmo erro 5 vezes
  for (let i = 0; i < 5; i++) {
    setTimeout(() => {
      errorHandler.handleComponentError(duplicateError, "TestComponent", "testAction");
    }, i * 200);
  }

  // Gerar outro erro duplicado 3 vezes
  for (let i = 0; i < 3; i++) {
    setTimeout(
      () => {
        errorHandler.handleValidationError(new Error("Email inválido"), "email", "test@");
      },
      1500 + i * 200,
    );
  }
};

const clearAllErrors = () => {
  errorHandler.clearErrors();
};
</script>

<template>
  <div class="w-full max-w-full space-y-6 overflow-x-hidden">
    <TorqSection>
      <h1 class="text-fg mb-2 text-3xl font-bold">Dashboard de Erros</h1>
      <p class="text-fg-secondary mb-4">
        Visualize, filtre e analise todos os erros capturados pelo sistema. O dashboard atualiza
        automaticamente.
      </p>
    </TorqSection>

    <TorqCard>
      <h2 class="text-fg mb-4 text-xl font-semibold">Controles</h2>
      <div class="flex flex-wrap gap-2">
        <TorqBtn
          variant="primary"
          @click="generateErrors"
        >
          Gerar Erros de Exemplo
        </TorqBtn>
        <TorqBtn
          variant="warning"
          @click="generateDuplicateErrors"
        >
          Gerar Erros Duplicados (Teste)
        </TorqBtn>
        <TorqBtn
          :variant="showDashboard ? 'danger' : 'primary'"
          @click="showDashboard = !showDashboard"
        >
          {{ showDashboard ? "Fechar" : "Abrir" }} Dashboard
        </TorqBtn>
        <TorqBtn
          variant="secondary"
          @click="clearAllErrors"
        >
          Limpar Todos os Erros
        </TorqBtn>
      </div>
    </TorqCard>

    <TorqCard class="max-h-[calc(100vh-12rem)] max-w-full overflow-y-auto">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <!-- Estatísticas -->
        <div class="flex flex-wrap gap-3 sm:gap-4">
          <div class="flex min-w-0 flex-col">
            <span class="text-fg-tertiary text-xs font-medium tracking-wide uppercase">
              Total de Erros
            </span>
            <span class="text-primary-600 dark:text-primary-500 text-2xl font-bold">
              {{ errorHandler.getErrors().length }}
            </span>
          </div>
          <div class="flex min-w-0 flex-col">
            <span class="text-fg-tertiary text-xs font-medium tracking-wide uppercase">
              Status
            </span>
            <span
              class="text-lg font-semibold"
              :class="
                showDashboard ? 'text-success-600 dark:text-success-500' : 'text-fg-secondary'
              "
            >
              {{ showDashboard ? "Aberto" : "Fechado" }}
            </span>
          </div>
        </div>

        <!-- Recursos -->
        <div class="flex-1 sm:max-w-xs">
          <p class="text-fg-secondary mb-1.5 text-xs font-semibold tracking-wide uppercase">
            Recursos Disponíveis
          </p>
          <div class="text-fg-secondary grid grid-cols-1 gap-1.5 text-xs sm:grid-cols-2">
            <div class="flex items-center gap-1.5">
              <span class="text-success-600 dark:text-success-500">✓</span>
              <span class="truncate">Filtrar por categoria</span>
            </div>
            <div class="flex items-center gap-1.5">
              <span class="text-success-600 dark:text-success-500">✓</span>
              <span class="truncate">Buscar erros</span>
            </div>
            <div class="flex items-center gap-1.5">
              <span class="text-success-600 dark:text-success-500">✓</span>
              <span class="truncate">Detalhes completos</span>
            </div>
            <div class="flex items-center gap-1.5">
              <span class="text-success-600 dark:text-success-500">✓</span>
              <span class="truncate">Estatísticas em tempo real</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Dica -->
      <div class="bg-info-50 dark:bg-info-950/30 border-border mt-3 rounded-lg border p-2.5">
        <p class="text-fg-secondary text-xs leading-relaxed">
          <span class="text-fg font-semibold">💡 Dica:</span> Use
          <kbd
            class="bg-bg-secondary border-border text-fg rounded border px-1.5 py-0.5 font-mono text-xs shadow-sm"
          >
            Ctrl+Shift+E
          </kbd>
          para abrir/fechar o dashboard de qualquer lugar.
        </p>
      </div>
    </TorqCard>

    <!-- Dashboard de erros -->
    <TorqErrorDashboard
      :visible="showDashboard"
      :auto-refresh="true"
      :refresh-interval="2000"
      @close="showDashboard = false"
    />
  </div>
</template>
