<script setup lang="ts">
import {
  TorqCard,
  TorqBtn,
  TorqSection,
  TorqAlert,
  useTorqErrorHandler,
  getGlobalNotifications,
  TorqNotificationContainer,
} from "@torq/ds";

const errorHandler = useTorqErrorHandler({
  componentName: "ErrorHandlerDemo",
  showNotifications: true,
});

const notifications = getGlobalNotifications();

const triggerFormatError = () => {
  try {
    throw new Error("Invalid number format");
  } catch (error) {
    errorHandler.handleFormatError(error, "number", "invalid");
  }
};

const triggerValidationError = () => {
  try {
    throw new Error("Email validation failed");
  } catch (error) {
    errorHandler.handleValidationError(error, "email", "invalid@");
  }
};

const triggerComponentError = () => {
  try {
    throw new Error("Component initialization failed");
  } catch (error) {
    errorHandler.handleComponentError(error, "initialize");
  }
};

const triggerNetworkError = () => {
  try {
    throw new Error("Network request failed");
  } catch (error) {
    errorHandler.handleNetworkError(error, "https://api.example.com");
  }
};

const triggerUnknownError = () => {
  try {
    throw new Error("Unexpected error");
  } catch (error) {
    errorHandler.handleUnknownError(error);
  }
};

const simulateAsyncError = async () => {
  try {
    await new Promise((resolve, reject) => {
      setTimeout(() => {
        reject(new Error("Async operation failed"));
      }, 1000);
    });
  } catch (error) {
    errorHandler.handleNetworkError(
      error instanceof Error ? error : new Error(String(error)),
      "https://api.example.com/data",
    );
  }
};

const clearCurrentError = () => {
  errorHandler.clearError();
};

const clearAllErrors = () => {
  errorHandler.clearAllErrors();
};
</script>

<template>
  <div class="space-y-6">
    <TorqSection>
      <h1 class="mb-2 text-3xl font-bold">Error Handler</h1>
      <p class="text-fg-secondary">
        Sistema de tratamento de erros com notificações automáticas. Cada erro gera uma notificação
        toast automaticamente.
      </p>
    </TorqSection>

    <TorqCard>
      <h2 class="mb-4 text-xl font-semibold">Tipos de Erro</h2>
      <div class="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
        <TorqBtn
          variant="primary"
          size="sm"
          class="w-full"
          @click="triggerFormatError"
        >
          Erro de Formatação
        </TorqBtn>
        <TorqBtn
          variant="primary"
          size="sm"
          class="w-full"
          @click="triggerValidationError"
        >
          Erro de Validação
        </TorqBtn>
        <TorqBtn
          variant="primary"
          size="sm"
          class="w-full"
          @click="triggerComponentError"
        >
          Erro de Componente
        </TorqBtn>
        <TorqBtn
          variant="primary"
          size="sm"
          class="w-full"
          @click="triggerNetworkError"
        >
          Erro de Rede
        </TorqBtn>
        <TorqBtn
          variant="primary"
          size="sm"
          class="w-full"
          @click="triggerUnknownError"
        >
          Erro Desconhecido
        </TorqBtn>
        <TorqBtn
          variant="primary"
          size="sm"
          class="w-full"
          @click="simulateAsyncError"
        >
          Erro Assíncrono
        </TorqBtn>
      </div>
    </TorqCard>

    <TorqCard v-if="errorHandler.currentError.value">
      <h2 class="mb-4 text-xl font-semibold">Erro Atual</h2>
      <TorqAlert
        :variant="errorHandler.currentError.value.category === 'network' ? 'warning' : 'error'"
        :title="errorHandler.currentError.value.category"
      >
        <div class="space-y-2">
          <p class="font-semibold">Mensagem para o usuário:</p>
          <p>{{ errorHandler.currentError.value.userMessage }}</p>

          <details class="mt-2">
            <summary class="cursor-pointer text-sm font-semibold">Detalhes técnicos</summary>
            <div class="mt-2 space-y-1 text-sm">
              <p><strong>Categoria:</strong> {{ errorHandler.currentError.value.category }}</p>
              <p>
                <strong>Mensagem técnica:</strong>
                {{ errorHandler.currentError.value.technicalMessage }}
              </p>
              <p>
                <strong>Fonte:</strong>
                {{ errorHandler.currentError.value.context.source || "N/A" }}
              </p>
              <p>
                <strong>Ação:</strong> {{ errorHandler.currentError.value.context.action || "N/A" }}
              </p>
              <p>
                <strong>Timestamp:</strong>
                {{ errorHandler.currentError.value.timestamp.toLocaleString() }}
              </p>
            </div>
          </details>
        </div>
      </TorqAlert>

      <div class="mt-4 flex gap-2">
        <TorqBtn
          variant="secondary"
          size="sm"
          @click="clearCurrentError"
        >
          Limpar Erro Atual
        </TorqBtn>
        <TorqBtn
          variant="secondary"
          size="sm"
          @click="clearAllErrors"
        >
          Limpar Todos
        </TorqBtn>
      </div>
    </TorqCard>

    <TorqCard v-else>
      <p class="text-fg-tertiary py-4 text-center">
        Nenhum erro no momento. Clique em um dos botões acima para simular um erro.
      </p>
    </TorqCard>

    <TorqCard v-if="errorHandler.errors.value.length > 0">
      <h2 class="mb-4 text-xl font-semibold">
        Histórico de Erros ({{ errorHandler.errors.value.length }})
      </h2>
      <div class="max-h-64 space-y-2 overflow-y-auto">
        <div
          v-for="(error, index) in errorHandler.errors.value.slice(-10)"
          :key="index"
          class="rounded bg-gray-50 p-3 text-sm"
        >
          <div class="mb-1 flex items-center justify-between">
            <span class="font-semibold">{{ error.category }}</span>
            <span class="text-fg-tertiary text-xs">
              {{ error.timestamp.toLocaleTimeString() }}
            </span>
          </div>
          <p class="text-fg-secondary">{{ error.technicalMessage }}</p>
        </div>
      </div>
    </TorqCard>

    <!-- Container de notificações -->
    <TorqNotificationContainer
      :notifications="notifications.notifications.value"
      position="top-right"
      @close="notifications.remove"
    />
  </div>
</template>
