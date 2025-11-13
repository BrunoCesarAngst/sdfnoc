<script setup lang="ts">
import { ref } from "vue";
import { TorqAlert, TorqCard, TorqSection, TorqBreadcrumb, TorqBtn, TorqIcon } from "@torq/ds";

const showInfo = ref(true);
const showSuccess = ref(true);
const showWarning = ref(true);
const showError = ref(true);
const showNotificationAlert = ref(false);

function showNotification() {
  showNotificationAlert.value = true;
  setTimeout(() => {
    showNotificationAlert.value = false;
  }, 3000);
}

function closeInfo() {
  showInfo.value = false;
}

function closeSuccess() {
  showSuccess.value = false;
}

function closeWarning() {
  showWarning.value = false;
}

function closeError() {
  showError.value = false;
}
</script>

<template>
  <div class="space-y-6">
    <TorqSection>
      <TorqBreadcrumb
        :items="[
          { label: 'Home', to: '/' },
          { label: 'Componentes', to: '/components' },
          { label: 'Alert' },
        ]"
      />
      <h1 class="text-4xl font-bold mt-4 mb-2 text-fg">TorqAlert</h1>
      <p class="text-lg text-fg-secondary">
        Componente de alerta para exibir mensagens importantes ao usuário com diferentes variantes
        visuais.
      </p>
    </TorqSection>

    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Variantes</h2>
      <p class="text-sm text-fg-secondary mb-4">
        Diferentes variantes para diferentes tipos de mensagens.
      </p>
      <div class="space-y-4">
        <TorqAlert v-if="showInfo" variant="info" closable @close="closeInfo">
          Esta é uma mensagem informativa para o usuário. Use para comunicar informações gerais.
        </TorqAlert>
        <TorqAlert v-if="showSuccess" variant="success" closable @close="closeSuccess">
          Operação realizada com sucesso! Use para confirmar ações bem-sucedidas.
        </TorqAlert>
        <TorqAlert v-if="showWarning" variant="warning" closable @close="closeWarning">
          Atenção: Esta ação requer confirmação. Use para alertar sobre possíveis problemas.
        </TorqAlert>
        <TorqAlert v-if="showError" variant="error" closable @close="closeError">
          Ocorreu um erro ao processar a solicitação. Use para comunicar erros e falhas.
        </TorqAlert>
      </div>
    </TorqCard>

    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Com Ícones</h2>
      <p class="text-sm text-fg-secondary mb-4">
        Alertas podem incluir ícones dentro do conteúdo para melhor comunicação visual.
      </p>
      <div class="space-y-4">
        <TorqAlert variant="info" closable>
          <div class="flex items-center gap-2">
            <TorqIcon icon="mdi:information" size="20" />
            <span>Informação importante sobre o sistema.</span>
          </div>
        </TorqAlert>
        <TorqAlert variant="success" closable>
          <div class="flex items-center gap-2">
            <TorqIcon icon="mdi:check-circle" size="20" />
            <span>Dados salvos com sucesso!</span>
          </div>
        </TorqAlert>
        <TorqAlert variant="warning" closable>
          <div class="flex items-center gap-2">
            <TorqIcon icon="mdi:alert" size="20" />
            <span>Verifique os dados antes de continuar.</span>
          </div>
        </TorqAlert>
        <TorqAlert variant="error" closable>
          <div class="flex items-center gap-2">
            <TorqIcon icon="mdi:alert-circle" size="20" />
            <span>Erro ao conectar com o servidor.</span>
          </div>
        </TorqAlert>
      </div>
    </TorqCard>

    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Com Ações</h2>
      <p class="text-sm text-fg-secondary mb-4">
        Alertas podem incluir botões de ação dentro do conteúdo para interação do usuário.
      </p>
      <div class="space-y-4">
        <TorqAlert variant="info" closable>
          <div class="flex items-center justify-between">
            <span>Nova funcionalidade disponível! Clique para saber mais.</span>
            <TorqBtn variant="primary" size="sm" class="ml-4">Saiba Mais</TorqBtn>
          </div>
        </TorqAlert>
        <TorqAlert variant="warning" closable>
          <div class="flex items-center justify-between">
            <span>Sua sessão expirará em 5 minutos. Deseja estender?</span>
            <div class="flex gap-2 ml-4">
              <TorqBtn variant="warning" size="sm">Revisar</TorqBtn>
              <TorqBtn variant="ghost" size="sm">Ignorar</TorqBtn>
            </div>
          </div>
        </TorqAlert>
      </div>
    </TorqCard>

    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Alertas Não Fecháveis</h2>
      <p class="text-sm text-fg-secondary mb-4">
        Alertas que não podem ser fechados pelo usuário.
      </p>
      <div class="space-y-4">
        <TorqAlert variant="info">
          Esta mensagem não pode ser fechada. Use para informações críticas.
        </TorqAlert>
        <TorqAlert variant="warning">
          Aviso importante: Esta mensagem permanece visível até ser resolvida.
        </TorqAlert>
      </div>
    </TorqCard>

    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Exemplo Interativo</h2>
      <p class="text-sm text-fg-secondary mb-4">
        Clique no botão para exibir um alerta de sucesso que desaparece automaticamente.
      </p>
      <TorqBtn variant="success" @click="showNotification">
        <TorqIcon icon="mdi:bell" size="16" class="mr-2" />
        Mostrar Notificação
      </TorqBtn>
      <div class="mt-4">
        <TorqAlert v-if="showNotificationAlert" variant="success" closable @close="showNotificationAlert = false">
          Notificação exibida com sucesso! Este alerta desaparecerá em 3 segundos.
        </TorqAlert>
      </div>
    </TorqCard>

    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Como Usar</h2>
      <div
        class="bg-[var(--color-gray-900)] dark:bg-[var(--color-gray-950)] rounded-lg p-4 overflow-x-auto"
      >
        <pre
          class="text-sm text-[var(--color-gray-50)]"
        ><code>&lt;TorqAlert variant="info" closable&gt;
  Mensagem informativa
&lt;/TorqAlert&gt;

&lt;TorqAlert variant="success" closable&gt;
  Operação realizada com sucesso!
&lt;/TorqAlert&gt;

&lt;TorqAlert variant="warning" closable&gt;
  Atenção: Esta ação requer confirmação.
&lt;/TorqAlert&gt;

&lt;TorqAlert variant="error" closable&gt;
  Ocorreu um erro.
&lt;/TorqAlert&gt;</code></pre>
      </div>
    </TorqCard>
  </div>
</template>
