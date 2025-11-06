import type { Meta, StoryObj } from '@storybook/vue3';
import { defineComponent, ref } from 'vue';
import { TorqErrorDashboard, TorqBtn, errorHandler } from '@torq/ds';

const meta: Meta = {
  title: 'Components/TorqErrorDashboard',
  parameters: {
    docs: {
      description: {
        component: `
O \`TorqErrorDashboard\` fornece uma interface visual completa para visualizar,
filtrar e analisar erros capturados pelo sistema centralizado de tratamento de erros.

### Características:
- **Visualização em tempo real**: Atualização automática da lista de erros
- **Filtros**: Por categoria e busca textual
- **Estatísticas**: Contagem de erros por categoria
- **Detalhes**: Visualização completa de cada erro com contexto
- **Limpeza**: Opção para limpar todos os erros
        `,
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => ({
    components: { TorqErrorDashboard, TorqBtn },
    setup() {
      const visible = ref(true);

      // Simular alguns erros
      const generateErrors = () => {
        errorHandler.handleFormatError(
          new Error('Invalid number format'),
          'number',
          'abc'
        );
        errorHandler.handleValidationError(
          new Error('Email validation failed'),
          'email',
          'invalid@'
        );
        errorHandler.handleComponentError(
          new Error('Component initialization failed'),
          'TestComponent',
          'initialize'
        );
        errorHandler.handleNetworkError(
          new Error('Network request failed'),
          'https://api.example.com/data'
        );
        errorHandler.handleUnknownError(
          new Error('Unexpected error occurred')
        );
      };

      return {
        visible,
        generateErrors,
      };
    },
    template: `
      <div class="p-4 space-y-4">
        <div class="space-y-2">
          <h3 class="text-lg font-semibold">Dashboard de Erros</h3>
          <p class="text-sm text-gray-600">
            Clique no botão abaixo para gerar erros de exemplo e visualizar no dashboard.
          </p>
        </div>

        <TorqBtn @click="generateErrors" variant="primary">
          Gerar Erros de Exemplo
        </TorqBtn>

        <TorqErrorDashboard
          :visible="visible"
          :auto-refresh="true"
          :refresh-interval="2000"
          @close="visible = false"
        />
      </div>
    `,
  }),
};

export const WithFiltering: Story = {
  render: () => ({
    components: { TorqErrorDashboard, TorqBtn },
    setup() {
      const visible = ref(true);

      // Gerar erros de diferentes categorias
      const generateAllErrors = () => {
        // Limpar primeiro
        errorHandler.clearErrors();

        // Erros de formatação
        for (let i = 0; i < 3; i++) {
          errorHandler.handleFormatError(
            new Error(`Format error ${i + 1}`),
            'number',
            `value${i}`
          );
        }

        // Erros de validação
        for (let i = 0; i < 2; i++) {
          errorHandler.handleValidationError(
            new Error(`Validation error ${i + 1}`),
            `field${i}`,
            'invalid'
          );
        }

        // Erros de componente
        errorHandler.handleComponentError(
          new Error('Component error'),
          'TestComponent',
          'render'
        );

        // Erros de rede
        for (let i = 0; i < 2; i++) {
          errorHandler.handleNetworkError(
            new Error(`Network error ${i + 1}`),
            `https://api${i}.example.com`
          );
        }
      };

      return {
        visible,
        generateAllErrors,
      };
    },
    template: `
      <div class="p-4 space-y-4">
        <div class="space-y-2">
          <h3 class="text-lg font-semibold">Dashboard com Filtros</h3>
          <p class="text-sm text-gray-600">
            Gere erros e use os filtros por categoria para visualizar apenas erros específicos.
          </p>
        </div>

        <TorqBtn @click="generateAllErrors" variant="primary">
          Gerar Erros de Todas as Categorias
        </TorqBtn>

        <TorqErrorDashboard
          :visible="visible"
          :auto-refresh="true"
          @close="visible = false"
        />
      </div>
    `,
  }),
};

export const WithSearch: Story = {
  render: () => ({
    components: { TorqErrorDashboard, TorqBtn },
    setup() {
      const visible = ref(true);

      const generateSearchableErrors = () => {
        errorHandler.clearErrors();

        errorHandler.handleFormatError(
          new Error('Invalid date format'),
          'date',
          '2024-13-45'
        );
        errorHandler.handleValidationError(
          new Error('Email format is invalid'),
          'email',
          'test@invalid'
        );
        errorHandler.handleComponentError(
          new Error('Failed to load user data'),
          'UserProfile',
          'loadData'
        );
        errorHandler.handleNetworkError(
          new Error('API endpoint not found'),
          'https://api.example.com/users'
        );
      };

      return {
        visible,
        generateSearchableErrors,
      };
    },
    template: `
      <div class="p-4 space-y-4">
        <div class="space-y-2">
          <h3 class="text-lg font-semibold">Dashboard com Busca</h3>
          <p class="text-sm text-gray-600">
            Gere erros e use a busca para filtrar por texto (tente buscar por "format", "email", "API", etc).
          </p>
        </div>

        <TorqBtn @click="generateSearchableErrors" variant="primary">
          Gerar Erros para Busca
        </TorqBtn>

        <TorqErrorDashboard
          :visible="visible"
          :auto-refresh="true"
          @close="visible = false"
        />
      </div>
    `,
  }),
};

