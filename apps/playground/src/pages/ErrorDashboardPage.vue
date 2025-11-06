<script setup lang="ts">
import { ref } from 'vue';
import {
  TorqCard,
  TorqBtn,
  TorqSection,
  TorqErrorDashboard,
  errorHandler,
} from '@torq/ds';

const showDashboard = ref(true);

const generateErrors = () => {
  // Limpar erros anteriores
  errorHandler.clearErrors();

  // Gerar diferentes tipos de erros
  setTimeout(() => {
    errorHandler.handleFormatError(
      new Error('Invalid date format'),
      'date',
      '2024-13-45'
    );
  }, 100);

  setTimeout(() => {
    errorHandler.handleValidationError(
      new Error('Email is required'),
      'email',
      ''
    );
  }, 500);

  setTimeout(() => {
    errorHandler.handleComponentError(
      new Error('Failed to load data'),
      'DataLoader',
      'loadData'
    );
  }, 1000);

  setTimeout(() => {
    errorHandler.handleNetworkError(
      new Error('Connection timeout'),
      'https://api.example.com/data'
    );
  }, 1500);

  setTimeout(() => {
    errorHandler.handleUnknownError(
      new Error('Unexpected error occurred')
    );
  }, 2000);

  // Mais erros para demonstrar filtros
  setTimeout(() => {
    errorHandler.handleFormatError(
      new Error('Invalid number format'),
      'number',
      'abc'
    );
  }, 2500);

  setTimeout(() => {
    errorHandler.handleValidationError(
      new Error('Password too short'),
      'password',
      '123'
    );
  }, 3000);
};

const generateDuplicateErrors = () => {
  // Limpar erros anteriores
  errorHandler.clearErrors();

  // Gerar o mesmo erro múltiplas vezes para testar agrupamento
  const duplicateError = new Error('Erro de teste duplicado');

  // Gerar o mesmo erro 5 vezes
  for (let i = 0; i < 5; i++) {
    setTimeout(() => {
      errorHandler.handleComponentError(
        duplicateError,
        'TestComponent',
        'testAction'
      );
    }, i * 200);
  }

  // Gerar outro erro duplicado 3 vezes
  for (let i = 0; i < 3; i++) {
    setTimeout(() => {
      errorHandler.handleValidationError(
        new Error('Email inválido'),
        'email',
        'test@'
      );
    }, 1500 + i * 200);
  }
};
</script>

<template>
  <div class="space-y-6">
    <TorqSection>
      <h1 class="text-3xl font-bold mb-2">Dashboard de Erros</h1>
      <p class="text-gray-600 mb-4">
        Visualize, filtre e analise todos os erros capturados pelo sistema. O dashboard atualiza automaticamente.
      </p>
    </TorqSection>

    <TorqCard>
      <h2 class="text-xl font-semibold mb-4">Controles</h2>
      <div class="flex flex-wrap gap-2">
        <TorqBtn @click="generateErrors" variant="primary">
          Gerar Erros de Exemplo
        </TorqBtn>
        <TorqBtn @click="generateDuplicateErrors" variant="warning">
          Gerar Erros Duplicados (Teste)
        </TorqBtn>
        <TorqBtn
          @click="showDashboard = !showDashboard"
          :variant="showDashboard ? 'danger' : 'primary'"
        >
          {{ showDashboard ? 'Fechar' : 'Abrir' }} Dashboard
        </TorqBtn>
        <TorqBtn @click="errorHandler.clearErrors" variant="secondary">
          Limpar Todos os Erros
        </TorqBtn>
      </div>
    </TorqCard>

    <TorqCard>
      <h2 class="text-xl font-semibold mb-4">Informações</h2>
      <div class="space-y-2 text-sm">
        <p>
          <strong>Total de erros:</strong> {{ errorHandler.getErrors().length }}
        </p>
        <p>
          <strong>Dashboard:</strong> {{ showDashboard ? 'Aberto' : 'Fechado' }}
        </p>
        <p class="text-gray-600 mt-2">
          💡 <strong>Dica:</strong> Use Ctrl+Shift+E para abrir/fechar o dashboard de qualquer lugar.
        </p>
        <p class="text-gray-600">
          O dashboard permite:
        </p>
        <ul class="list-disc list-inside space-y-1 text-gray-600 ml-4">
          <li>Filtrar erros por categoria</li>
          <li>Buscar erros por texto</li>
          <li>Ver detalhes completos de cada erro</li>
          <li>Visualizar estatísticas em tempo real</li>
        </ul>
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

