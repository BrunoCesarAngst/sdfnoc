import type { Meta, StoryObj } from '@storybook/vue3';
import { ref } from 'vue';
import {
  TorqErrorDashboard,
  TorqNotificationContainer,
  TorqBtn,
  getGlobalNotifications,
  useTorqErrorHandler,
  errorHandler,
} from '@torq/ds';

/**
 * Story completa mostrando o sistema de erros integrado:
 * - Notificações automáticas
 * - Dashboard de erros
 * - Error handler com notificações
 */
const meta: Meta = {
  title: 'Examples/Error System Complete',
  parameters: {
    docs: {
      description: {
        component: `
Exemplo completo do sistema de tratamento de erros integrado:

1. **Notificações Automáticas**: Erros geram notificações toast automaticamente
2. **Dashboard de Erros**: Visualize todos os erros em um dashboard completo
3. **Error Handler**: Use o composable para tratar erros em componentes

### Como Usar

\`\`\`vue
<template>
  <div>
    <!-- Seu componente -->
    <MyComponent />

    <!-- Container de notificações (uma vez na aplicação) -->
    <TorqNotificationContainer
      :notifications="notifications.notifications.value"
      @close="notifications.remove"
    />

    <!-- Dashboard de erros (opcional, pode ser toggle) -->
    <TorqErrorDashboard
      :visible="showDashboard"
      @close="showDashboard = false"
    />
  </div>
</template>

<script setup>
import { getGlobalNotifications, TorqNotificationContainer, TorqErrorDashboard } from '@torq/ds';

const notifications = getGlobalNotifications();
const showDashboard = ref(false);
</script>
\`\`\`
        `,
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const CompleteExample: Story = {
  render: () => ({
    components: { TorqErrorDashboard, TorqNotificationContainer, TorqBtn },
    setup() {
      const showDashboard = ref(false);
      const notifications = getGlobalNotifications();

      // Error handler com notificações habilitadas
      const errorHandler = useTorqErrorHandler({
        componentName: 'ExampleApp',
        showNotifications: true,
      });

      const generateAllErrors = () => {
        // Limpar erros anteriores
        errorHandler.clearAllErrors();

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
      };

      return {
        showDashboard,
        notifications,
        errorHandler,
        generateAllErrors,
      };
    },
    template: `
      <div class="p-4 space-y-4">
        <div class="space-y-2">
          <h3 class="text-lg font-semibold">Sistema Completo de Erros</h3>
          <p class="text-sm text-gray-600">
            Este exemplo mostra o sistema completo integrado:
          </p>
          <ul class="text-sm text-gray-600 list-disc list-inside space-y-1">
            <li>Notificações automáticas aparecem quando erros ocorrem</li>
            <li>Dashboard mostra todos os erros com filtros e busca</li>
            <li>Error handler gerencia erros com contexto completo</li>
          </ul>
        </div>

        <div class="flex flex-wrap gap-2">
          <TorqBtn @click="generateAllErrors" variant="primary">
            Gerar Erros de Exemplo
          </TorqBtn>
          <TorqBtn @click="showDashboard = !showDashboard" variant="secondary">
            {{ showDashboard ? 'Fechar' : 'Abrir' }} Dashboard
          </TorqBtn>
        </div>

        <div class="p-4 bg-gray-50 rounded-lg">
          <h4 class="font-semibold mb-2">Status</h4>
          <div class="text-sm space-y-1">
            <p>
              <strong>Erros registrados:</strong> {{ errorHandler.errors.value.length }}
            </p>
            <p>
              <strong>Notificações ativas:</strong> {{ notifications.notifications.value.length }}
            </p>
            <p>
              <strong>Dashboard:</strong> {{ showDashboard ? 'Aberto' : 'Fechado' }}
            </p>
          </div>
        </div>

        <!-- Container de notificações -->
        <TorqNotificationContainer
          :notifications="notifications.notifications.value"
          position="top-right"
          @close="notifications.remove"
        />

        <!-- Dashboard de erros -->
        <TorqErrorDashboard
          :visible="showDashboard"
          :auto-refresh="true"
          :refresh-interval="2000"
          @close="showDashboard = false"
        />
      </div>
    `,
  }),
};

