import type { Meta, StoryObj } from '@storybook/vue3';
import { defineComponent, ref } from 'vue';
import { TorqNotificationContainer, TorqBtn, useTorqNotifications } from '@torq/ds';

const meta: Meta = {
  title: 'Components/TorqNotificationContainer',
  parameters: {
    docs: {
      description: {
        component: `
O \`TorqNotificationContainer\` exibe notificações toast que aparecem temporariamente.
Integra com \`useTorqNotifications\` para gerenciar notificações de forma reativa.

### Características:
- **Posicionamento flexível**: top-right, top-left, bottom-right, bottom-left, top-center, bottom-center
- **Auto-dismiss**: Notificações desaparecem automaticamente após duração configurada
- **Animações suaves**: Transições de entrada/saída
- **Acessibilidade**: ARIA labels e roles apropriados
        `,
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => ({
    components: { TorqNotificationContainer, TorqBtn },
    setup() {
      const notifications = useTorqNotifications({
        defaultDuration: 5000,
        position: 'top-right',
        maxNotifications: 5,
      });

      const addInfo = () => {
        notifications.info('Esta é uma notificação de informação', 'Info');
      };

      const addSuccess = () => {
        notifications.success('Operação realizada com sucesso!', 'Sucesso');
      };

      const addWarning = () => {
        notifications.warning('Atenção: Esta ação requer confirmação', 'Aviso');
      };

      const addError = () => {
        notifications.error('Ocorreu um erro ao processar a solicitação', 'Erro');
      };

      return {
        notifications,
        addInfo,
        addSuccess,
        addWarning,
        addError,
      };
    },
    template: `
      <div class="p-4 space-y-4">
        <div class="space-y-2">
          <h3 class="text-lg font-semibold">Notificações Toast</h3>
          <p class="text-sm text-gray-600">
            Clique nos botões abaixo para exibir diferentes tipos de notificações.
          </p>
        </div>

        <div class="flex flex-wrap gap-2">
          <TorqBtn @click="addInfo" variant="primary" size="sm">
            Info
          </TorqBtn>
          <TorqBtn @click="addSuccess" variant="success" size="sm">
            Success
          </TorqBtn>
          <TorqBtn @click="addWarning" variant="warning" size="sm">
            Warning
          </TorqBtn>
          <TorqBtn @click="addError" variant="danger" size="sm">
            Error
          </TorqBtn>
        </div>

        <TorqNotificationContainer
          :notifications="notifications.notifications.value"
          position="top-right"
          @close="notifications.remove"
        />
      </div>
    `,
  }),
};

export const Positions: Story = {
  render: () => ({
    components: { TorqNotificationContainer, TorqBtn },
    setup() {
      const positions = [
        'top-right',
        'top-left',
        'bottom-right',
        'bottom-left',
        'top-center',
        'bottom-center',
      ] as const;

      const notifications = useTorqNotifications({
        defaultDuration: 3000,
        position: 'top-right',
      });

      const addNotification = (position: typeof positions[number]) => {
        notifications.info(
          `Notificação na posição ${position}`,
          'Posição',
          3000
        );
      };

      return {
        positions,
        notifications,
        addNotification,
      };
    },
    template: `
      <div class="p-4 space-y-4">
        <div class="space-y-2">
          <h3 class="text-lg font-semibold">Posições de Notificação</h3>
          <p class="text-sm text-gray-600">
            Teste diferentes posições para as notificações.
          </p>
        </div>

        <div class="grid grid-cols-2 gap-2">
          <TorqBtn
            v-for="position in positions"
            :key="position"
            @click="addNotification(position)"
            variant="primary"
            size="sm"
          >
            {{ position }}
          </TorqBtn>
        </div>

        <TorqNotificationContainer
          :notifications="notifications.notifications.value"
          position="top-right"
          @close="notifications.remove"
        />
      </div>
    `,
  }),
};

export const AutoDismiss: Story = {
  render: () => ({
    components: { TorqNotificationContainer, TorqBtn },
    setup() {
      const notifications = useTorqNotifications({
        defaultDuration: 2000,
        position: 'top-right',
      });

      const addShort = () => {
        notifications.info('Esta notificação desaparece em 2 segundos', 'Curta', 2000);
      };

      const addLong = () => {
        notifications.info('Esta notificação desaparece em 5 segundos', 'Longa', 5000);
      };

      const addPersistent = () => {
        notifications.info('Esta notificação não desaparece automaticamente', 'Persistente', 0);
      };

      return {
        notifications,
        addShort,
        addLong,
        addPersistent,
      };
    },
    template: `
      <div class="p-4 space-y-4">
        <div class="space-y-2">
          <h3 class="text-lg font-semibold">Duração de Notificações</h3>
          <p class="text-sm text-gray-600">
            Teste diferentes durações de notificações.
          </p>
        </div>

        <div class="flex flex-wrap gap-2">
          <TorqBtn @click="addShort" variant="primary" size="sm">
            Curta (2s)
          </TorqBtn>
          <TorqBtn @click="addLong" variant="primary" size="sm">
            Longa (5s)
          </TorqBtn>
          <TorqBtn @click="addPersistent" variant="primary" size="sm">
            Persistente
          </TorqBtn>
        </div>

        <TorqNotificationContainer
          :notifications="notifications.notifications.value"
          position="top-right"
          @close="notifications.remove"
        />
      </div>
    `,
  }),
};

