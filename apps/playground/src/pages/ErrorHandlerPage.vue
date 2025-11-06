<script setup lang="ts">
import { ref } from 'vue';
import {
  TorqCard,
  TorqBtn,
  TorqSection,
  TorqAlert,
  useTorqErrorHandler,
  getGlobalNotifications,
  TorqNotificationContainer,
} from '@torq/ds';

const errorHandler = useTorqErrorHandler({
  componentName: 'ErrorHandlerDemo',
  showNotifications: true,
});

const notifications = getGlobalNotifications();

const triggerFormatError = () => {
  try {
    throw new Error('Invalid number format');
  } catch (error) {
    errorHandler.handleFormatError(error, 'number', 'invalid');
  }
};

const triggerValidationError = () => {
  try {
    throw new Error('Email validation failed');
  } catch (error) {
    errorHandler.handleValidationError(error, 'email', 'invalid@');
  }
};

const triggerComponentError = () => {
  try {
    throw new Error('Component initialization failed');
  } catch (error) {
    errorHandler.handleComponentError(error, 'initialize');
  }
};

const triggerNetworkError = () => {
  try {
    throw new Error('Network request failed');
  } catch (error) {
    errorHandler.handleNetworkError(error, 'https://api.example.com');
  }
};

const triggerUnknownError = () => {
  try {
    throw new Error('Unexpected error');
  } catch (error) {
    errorHandler.handleUnknownError(error);
  }
};

const simulateAsyncError = async () => {
  try {
    await new Promise((resolve, reject) => {
      setTimeout(() => {
        reject(new Error('Async operation failed'));
      }, 1000);
    });
  } catch (error) {
    errorHandler.handleNetworkError(
      error instanceof Error ? error : new Error(String(error)),
      'https://api.example.com/data'
    );
  }
};
</script>

<template>
  <div class="space-y-6">
    <TorqSection>
      <h1 class="text-3xl font-bold mb-2">Error Handler</h1>
      <p class="text-gray-600">
        Sistema de tratamento de erros com notificações automáticas. Cada erro gera uma notificação toast automaticamente.
      </p>
    </TorqSection>

    <TorqCard>
      <h2 class="text-xl font-semibold mb-4">Tipos de Erro</h2>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        <TorqBtn @click="triggerFormatError" variant="primary" size="sm" class="w-full">
          Erro de Formatação
        </TorqBtn>
        <TorqBtn @click="triggerValidationError" variant="primary" size="sm" class="w-full">
          Erro de Validação
        </TorqBtn>
        <TorqBtn @click="triggerComponentError" variant="primary" size="sm" class="w-full">
          Erro de Componente
        </TorqBtn>
        <TorqBtn @click="triggerNetworkError" variant="primary" size="sm" class="w-full">
          Erro de Rede
        </TorqBtn>
        <TorqBtn @click="triggerUnknownError" variant="primary" size="sm" class="w-full">
          Erro Desconhecido
        </TorqBtn>
        <TorqBtn @click="simulateAsyncError" variant="primary" size="sm" class="w-full">
          Erro Assíncrono
        </TorqBtn>
      </div>
    </TorqCard>

    <TorqCard v-if="errorHandler.currentError.value">
      <h2 class="text-xl font-semibold mb-4">Erro Atual</h2>
      <TorqAlert
        :variant="errorHandler.currentError.value.category === 'network' ? 'warning' : 'error'"
        :title="errorHandler.currentError.value.category"
      >
        <div class="space-y-2">
          <p class="font-semibold">Mensagem para o usuário:</p>
          <p>{{ errorHandler.currentError.value.userMessage }}</p>

          <details class="mt-2">
            <summary class="cursor-pointer text-sm font-semibold">
              Detalhes técnicos
            </summary>
            <div class="mt-2 text-sm space-y-1">
              <p><strong>Categoria:</strong> {{ errorHandler.currentError.value.category }}</p>
              <p><strong>Mensagem técnica:</strong> {{ errorHandler.currentError.value.technicalMessage }}</p>
              <p><strong>Fonte:</strong> {{ errorHandler.currentError.value.context.source || 'N/A' }}</p>
              <p><strong>Ação:</strong> {{ errorHandler.currentError.value.context.action || 'N/A' }}</p>
              <p><strong>Timestamp:</strong> {{ errorHandler.currentError.value.timestamp.toLocaleString() }}</p>
            </div>
          </details>
        </div>
      </TorqAlert>

      <div class="flex gap-2 mt-4">
        <TorqBtn @click="errorHandler.clearError" variant="secondary" size="sm">
          Limpar Erro Atual
        </TorqBtn>
        <TorqBtn @click="errorHandler.clearAllErrors" variant="secondary" size="sm">
          Limpar Todos
        </TorqBtn>
      </div>
    </TorqCard>

    <TorqCard v-else>
      <p class="text-gray-500 text-center py-4">
        Nenhum erro no momento. Clique em um dos botões acima para simular um erro.
      </p>
    </TorqCard>

    <TorqCard v-if="errorHandler.errors.value.length > 0">
      <h2 class="text-xl font-semibold mb-4">
        Histórico de Erros ({{ errorHandler.errors.value.length }})
      </h2>
      <div class="space-y-2 max-h-64 overflow-y-auto">
        <div
          v-for="(error, index) in errorHandler.errors.value.slice(-10)"
          :key="index"
          class="p-3 bg-gray-50 rounded text-sm"
        >
          <div class="flex items-center justify-between mb-1">
            <span class="font-semibold">{{ error.category }}</span>
            <span class="text-xs text-gray-500">
              {{ error.timestamp.toLocaleTimeString() }}
            </span>
          </div>
          <p class="text-gray-600">{{ error.technicalMessage }}</p>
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

