import type { Meta, StoryObj } from '@storybook/vue3';
import { defineComponent, ref } from 'vue';
import { useTorqErrorHandler, TorqBtn, TorqAlert, TorqNotificationContainer, getGlobalNotifications } from '@torq/ds';

/**
 * Storybook para o composable useTorqErrorHandler
 *
 * Este composable fornece uma interface reativa para tratamento de erros
 * em componentes Vue, integrando com o sistema centralizado de erros.
 */
const meta: Meta = {
  title: 'Composables/useTorqErrorHandler',
  parameters: {
    docs: {
      description: {
        component: `
O \`useTorqErrorHandler\` é um composable que facilita o tratamento de erros
em componentes Vue. Ele fornece:

- **Tratamento centralizado**: Todos os erros passam pelo sistema centralizado
- **Reatividade**: Erros são reativos e podem ser usados no template
- **Categorização**: Erros são categorizados (format, validation, component, network, unknown)
- **Contexto**: Mantém contexto sobre onde e quando o erro ocorreu
- **Histórico**: Mantém histórico de erros para análise

### Uso Básico

\`\`\`typescript
import { useTorqErrorHandler } from '@torq/ds';

const errorHandler = useTorqErrorHandler({
  componentName: 'MeuComponente',
  showNotifications: true,
});

// Tratar erro
errorHandler.handleFormatError(error, 'number', 123);
\`\`\`
        `,
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Exemplo básico de uso do error handler
 */
export const Basic: Story = {
  render: () => ({
    components: { TorqBtn, TorqAlert, TorqNotificationContainer },
    setup() {
      const errorHandler = useTorqErrorHandler({
        componentName: 'ExampleComponent',
        showNotifications: true,
      });

      // Obter notificações globais para exibir no container
      const notifications = getGlobalNotifications();

      const triggerFormatError = () => {
        try {
          // Simular erro de formatação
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

      const clearError = () => {
        errorHandler.clearError();
      };

      const clearAll = () => {
        errorHandler.clearAllErrors();
      };

      return {
        errorHandler,
        notifications,
        triggerFormatError,
        triggerValidationError,
        triggerComponentError,
        triggerNetworkError,
        triggerUnknownError,
        clearError,
        clearAll,
      };
    },
    template: `
      <div class="p-4 space-y-4">
        <div class="space-y-2">
          <h3 class="text-lg font-semibold">useTorqErrorHandler Demo</h3>
          <p class="text-sm text-gray-600">
            Clique nos botões abaixo para simular diferentes tipos de erros.
          </p>
        </div>

        <div class="flex flex-wrap gap-2">
          <TorqBtn @click="triggerFormatError" variant="primary" size="sm">
            Erro de Formatação
          </TorqBtn>
          <TorqBtn @click="triggerValidationError" variant="primary" size="sm">
            Erro de Validação
          </TorqBtn>
          <TorqBtn @click="triggerComponentError" variant="primary" size="sm">
            Erro de Componente
          </TorqBtn>
          <TorqBtn @click="triggerNetworkError" variant="primary" size="sm">
            Erro de Rede
          </TorqBtn>
          <TorqBtn @click="triggerUnknownError" variant="primary" size="sm">
            Erro Desconhecido
          </TorqBtn>
        </div>

        <div v-if="errorHandler.currentError.value" class="space-y-2">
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

          <div class="flex gap-2">
            <TorqBtn @click="clearError" variant="secondary" size="sm">
              Limpar Erro Atual
            </TorqBtn>
            <TorqBtn @click="clearAll" variant="secondary" size="sm">
              Limpar Todos
            </TorqBtn>
          </div>
        </div>

        <div v-else class="text-sm text-gray-500">
          Nenhum erro no momento. Clique em um dos botões acima para simular um erro.
        </div>

        <!-- Container de notificações -->
        <TorqNotificationContainer
          :notifications="notifications.notifications.value"
          position="top-right"
          @close="notifications.remove"
        />

        <div v-if="errorHandler.errors.value.length > 0" class="mt-4">
          <h4 class="text-sm font-semibold mb-2">
            Histórico de Erros ({{ errorHandler.errors.value.length }})
          </h4>
          <div class="space-y-1">
            <div
              v-for="(error, index) in errorHandler.errors.value.slice(-5)"
              :key="index"
              class="text-xs p-2 bg-gray-100 rounded"
            >
              <span class="font-semibold">{{ error.category }}</span>:
              {{ error.technicalMessage }}
            </div>
          </div>
        </div>
      </div>
    `,
  }),
};

/**
 * Exemplo de integração com componente real
 */
export const WithComponent: Story = {
  render: () => ({
    components: { TorqBtn, TorqAlert },
    setup() {
      const errorHandler = useTorqErrorHandler({
        componentName: 'DataLoader',
      });

      const isLoading = ref(false);
      const data = ref<string | null>(null);

      const loadData = async () => {
        isLoading.value = true;
        data.value = null;
        errorHandler.clearError();

        try {
          // Simular requisição que pode falhar
          await new Promise((resolve, reject) => {
            setTimeout(() => {
              if (Math.random() > 0.5) {
                reject(new Error('Failed to fetch data from server'));
              } else {
                resolve('Data loaded successfully!');
              }
            }, 1000);
          });

          data.value = 'Data loaded successfully!';
        } catch (error) {
          errorHandler.handleNetworkError(
            error instanceof Error ? error : new Error(String(error)),
            'https://api.example.com/data'
          );
        } finally {
          isLoading.value = false;
        }
      };

      return {
        errorHandler,
        isLoading,
        data,
        loadData,
      };
    },
    template: `
      <div class="p-4 space-y-4">
        <div class="space-y-2">
          <h3 class="text-lg font-semibold">Exemplo com Carregamento de Dados</h3>
          <p class="text-sm text-gray-600">
            Este exemplo mostra como usar o error handler em uma operação assíncrona.
          </p>
        </div>

        <TorqBtn
          @click="loadData"
          :disabled="isLoading"
          variant="primary"
        >
          {{ isLoading ? 'Carregando...' : 'Carregar Dados' }}
        </TorqBtn>

        <div v-if="data" class="p-3 bg-green-50 border border-green-200 rounded">
          <p class="text-green-800">{{ data }}</p>
        </div>

        <TorqAlert
          v-if="errorHandler.currentError.value"
          variant="error"
          title="Erro ao carregar dados"
        >
          <p>{{ errorHandler.currentError.value.userMessage }}</p>
        </TorqAlert>
      </div>
    `,
  }),
};

/**
 * Exemplo mostrando diferentes categorias de erro
 */
export const ErrorCategories: Story = {
  render: () => ({
    components: { TorqBtn },
    setup() {
      const errorHandler = useTorqErrorHandler({
        componentName: 'ErrorCategoriesDemo',
      });

      const categories = [
        {
          name: 'Format',
          handler: () => {
            errorHandler.handleFormatError(
              new Error('Invalid format'),
              'number',
              'abc'
            );
          },
          color: 'bg-blue-100 text-blue-800',
        },
        {
          name: 'Validation',
          handler: () => {
            errorHandler.handleValidationError(
              new Error('Validation failed'),
              'email',
              'invalid'
            );
          },
          color: 'bg-yellow-100 text-yellow-800',
        },
        {
          name: 'Component',
          handler: () => {
            errorHandler.handleComponentError(
              new Error('Component error'),
              'render'
            );
          },
          color: 'bg-red-100 text-red-800',
        },
        {
          name: 'Network',
          handler: () => {
            errorHandler.handleNetworkError(
              new Error('Network error'),
              'https://api.example.com'
            );
          },
          color: 'bg-orange-100 text-orange-800',
        },
        {
          name: 'Unknown',
          handler: () => {
            errorHandler.handleUnknownError(new Error('Unknown error'));
          },
          color: 'bg-gray-100 text-gray-800',
        },
      ];

      return {
        errorHandler,
        categories,
      };
    },
    template: `
      <div class="p-4 space-y-4">
        <div class="space-y-2">
          <h3 class="text-lg font-semibold">Categorias de Erro</h3>
          <p class="text-sm text-gray-600">
            Cada tipo de erro tem uma categoria específica que ajuda na organização e tratamento.
          </p>
        </div>

        <div class="grid grid-cols-2 gap-2">
          <TorqBtn
            v-for="category in categories"
            :key="category.name"
            @click="category.handler"
            variant="primary"
            size="sm"
          >
            {{ category.name }}
          </TorqBtn>
        </div>

        <div v-if="errorHandler.currentError.value" class="mt-4">
          <div
            :class="[
              'p-4 rounded border',
              categories.find(c => c.name.toLowerCase() === errorHandler.currentError.value.category)?.color || 'bg-gray-100'
            ]"
          >
            <p class="font-semibold mb-2">
              Categoria: {{ errorHandler.currentError.value.category }}
            </p>
            <p class="text-sm">
              {{ errorHandler.currentError.value.userMessage }}
            </p>
          </div>
        </div>
      </div>
    `,
  }),
};

