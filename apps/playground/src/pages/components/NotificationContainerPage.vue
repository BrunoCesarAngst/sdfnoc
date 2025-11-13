<script setup lang="ts">
import { ref } from "vue";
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
      <h1 class="text-4xl font-bold mt-4 mb-2 text-fg">TorqNotificationContainer</h1>
      <p class="text-lg text-fg-secondary">
        Container para exibir notificações toast do sistema. Gerencia múltiplas notificações com
        posicionamento e duração configuráveis.
      </p>
    </TorqSection>

    <!-- Uso Básico -->
    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Uso Básico</h2>
      <p class="text-sm text-fg-secondary mb-4">
        Clique nos botões abaixo para exibir diferentes tipos de notificações. As notificações
        aparecerão no canto superior direito e desaparecerão automaticamente após 5 segundos.
      </p>
      <div class="flex flex-wrap gap-3">
        <TorqBtn variant="info" @click="showInfo">Notificação Info</TorqBtn>
        <TorqBtn variant="success" @click="showSuccess">Notificação Sucesso</TorqBtn>
        <TorqBtn variant="warning" @click="showWarning">Notificação Aviso</TorqBtn>
        <TorqBtn variant="danger" @click="showError">Notificação Erro</TorqBtn>
        <TorqBtn variant="ghost" @click="clearAll">Limpar Todas</TorqBtn>
      </div>
      <div class="mt-4 p-3 bg-bg-secondary rounded-lg">
        <p class="text-sm text-fg">
          <strong>Notificações ativas:</strong>
          <span class="ml-2 font-mono text-primary-600 dark:text-primary-400">
            {{ notifications.notifications.value.length }}
          </span>
        </p>
      </div>
    </TorqCard>

    <!-- Posições -->
    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Posições</h2>
      <p class="text-sm text-fg-secondary mb-4">
        O container pode ser posicionado em diferentes locais da tela.
      </p>
      <div class="grid grid-cols-2 gap-4">
        <div>
          <h3 class="font-semibold mb-2 text-fg">Top Right (Padrão)</h3>
          <TorqNotificationContainer
            :notifications="notifications.notifications"
            position="top-right"
          />
        </div>
        <div>
          <h3 class="font-semibold mb-2 text-fg">Top Left</h3>
          <TorqNotificationContainer
            :notifications="notifications.notifications"
            position="top-left"
          />
        </div>
        <div>
          <h3 class="font-semibold mb-2 text-fg">Bottom Right</h3>
          <TorqNotificationContainer
            :notifications="notifications.notifications"
            position="bottom-right"
          />
        </div>
        <div>
          <h3 class="font-semibold mb-2 text-fg">Bottom Left</h3>
          <TorqNotificationContainer
            :notifications="notifications.notifications"
            position="bottom-left"
          />
        </div>
      </div>
    </TorqCard>

    <!-- Como Usar -->
    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Como Usar</h2>
      <div
        class="bg-[var(--color-gray-900)] dark:bg-[var(--color-gray-950)] rounded-lg p-4 overflow-x-auto"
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

