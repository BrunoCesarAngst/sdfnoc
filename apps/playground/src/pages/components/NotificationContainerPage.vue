<script setup lang="ts">
import {
  TorqNotificationContainer,
  TorqCard,
  TorqSection,
  TorqBreadcrumb,
  TorqBtn,
  useTorqNotifications,
} from "@torq/ds";

const notifications = useTorqNotifications({
  defaultDuration: 5000,
  maxNotifications: 5,
});

function showInfo() {
  notifications.info("Esta é uma notificação informativa", "Informação");
}

function showSuccess() {
  notifications.success("Operação realizada com sucesso!", "Sucesso");
}

function showWarning() {
  notifications.warning("Atenção: Verifique os dados antes de continuar", "Aviso");
}

function showError() {
  notifications.error("Ocorreu um erro ao processar a solicitação", "Erro");
}

function clearAll() {
  notifications.clear();
}
</script>

<template>
  <div class="space-y-6">
    <TorqSection>
      <TorqBreadcrumb
        :items="[
          { label: 'Home', to: '/' },
          { label: 'Componentes', to: '/components' },
          { label: 'NotificationContainer' },
        ]"
      />
      <h1 class="text-fg mt-4 mb-2 text-4xl font-bold">TorqNotificationContainer</h1>
      <p class="text-fg-secondary text-lg">
        Container para exibir notificações toast do sistema. Gerencia múltiplas notificações com
        posicionamento e duração configuráveis.
      </p>
    </TorqSection>

    <!-- Uso Básico -->
    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Uso Básico</h2>
      <p class="text-fg-secondary mb-4 text-sm">
        Clique nos botões abaixo para exibir diferentes tipos de notificações. As notificações
        aparecerão no canto superior direito e desaparecerão automaticamente após 5 segundos.
      </p>
      <div class="flex flex-wrap gap-3">
        <TorqBtn
          variant="info"
          @click="showInfo"
        >
          Notificação Info
        </TorqBtn>
        <TorqBtn
          variant="success"
          @click="showSuccess"
        >
          Notificação Sucesso
        </TorqBtn>
        <TorqBtn
          variant="warning"
          @click="showWarning"
        >
          Notificação Aviso
        </TorqBtn>
        <TorqBtn
          variant="danger"
          @click="showError"
        >
          Notificação Erro
        </TorqBtn>
        <TorqBtn
          variant="ghost"
          @click="clearAll"
        >
          Limpar Todas
        </TorqBtn>
      </div>
      <div class="bg-bg-secondary mt-4 rounded-lg p-3">
        <p class="text-fg text-sm">
          <strong>Notificações ativas:</strong>
          <span class="text-primary-600 dark:text-primary-400 ml-2 font-mono">
            {{ notifications.notifications.value.length }}
          </span>
        </p>
      </div>
    </TorqCard>

    <!-- Posições -->
    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Posições</h2>
      <p class="text-fg-secondary mb-4 text-sm">
        O container pode ser posicionado em diferentes locais da tela.
      </p>
      <div class="grid grid-cols-2 gap-4">
        <div>
          <h3 class="text-fg mb-2 font-semibold">Top Right (Padrão)</h3>
          <TorqNotificationContainer
            :notifications="notifications.notifications"
            position="top-right"
          />
        </div>
        <div>
          <h3 class="text-fg mb-2 font-semibold">Top Left</h3>
          <TorqNotificationContainer
            :notifications="notifications.notifications"
            position="top-left"
          />
        </div>
        <div>
          <h3 class="text-fg mb-2 font-semibold">Bottom Right</h3>
          <TorqNotificationContainer
            :notifications="notifications.notifications"
            position="bottom-right"
          />
        </div>
        <div>
          <h3 class="text-fg mb-2 font-semibold">Bottom Left</h3>
          <TorqNotificationContainer
            :notifications="notifications.notifications"
            position="bottom-left"
          />
        </div>
      </div>
    </TorqCard>

    <!-- Como Usar -->
    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Como Usar</h2>
      <div
        class="overflow-x-auto rounded-lg bg-[var(--color-gray-900)] p-4 dark:bg-[var(--color-gray-950)]"
      >
        <pre class="text-sm text-[var(--color-gray-50)]"><code>&lt;script setup lang="ts"&gt;
import { useTorqNotifications, TorqNotificationContainer } from '@torq/ds';

const notifications = useTorqNotifications({
  defaultDuration: 5000,
  maxNotifications: 5,
});

function showSuccess() {
  notifications.success('Operação realizada com sucesso!', 'Sucesso');
}
&lt;/script&gt;

&lt;template&gt;
  &lt;div&gt;
    &lt;TorqBtn @click="showSuccess"&gt;Mostrar Notificação&lt;/TorqBtn&gt;

    &lt;TorqNotificationContainer
      :notifications="notifications.notifications"
      position="top-right"
      @close="notifications.remove"
    /&gt;
  &lt;/div&gt;
&lt;/template&gt;</code></pre>
      </div>
    </TorqCard>
  </div>
</template>
