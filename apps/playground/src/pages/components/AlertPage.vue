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
      <h1 class="text-fg mt-4 mb-2 text-4xl font-bold">TorqAlert</h1>
      <p class="text-fg-secondary text-lg">
        Componente de alerta para exibir mensagens importantes ao usuário com diferentes variantes
        visuais.
      </p>
    </TorqSection>

    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Variantes</h2>
      <p class="text-fg-secondary mb-4 text-sm">
        Diferentes variantes para diferentes tipos de mensagens. Cada variante possui cores (borda,
        fundo, texto e ícone) que vêm 100% dos tokens semânticos do Design System, garantindo
        consistência visual e facilidade de manutenção. As cores são controladas via variáveis CSS
        (<code class="text-xs">--alert-*-bg</code>, <code class="text-xs">--alert-*-border</code>,
        etc.) que mapeiam para os tokens primitivos.
      </p>
      <div class="flex flex-col gap-4">
        <TorqAlert
          v-if="showInfo"
          variant="info"
          closable
          @close="closeInfo"
        >
          Esta é uma mensagem informativa para o usuário. Use para comunicar informações gerais.
        </TorqAlert>
        <TorqAlert
          v-if="showSuccess"
          variant="success"
          closable
          @close="closeSuccess"
        >
          Operação realizada com sucesso! Use para confirmar ações bem-sucedidas.
        </TorqAlert>
        <TorqAlert
          v-if="showWarning"
          variant="warning"
          closable
          @close="closeWarning"
        >
          Atenção: Esta ação requer confirmação. Use para alertar sobre possíveis problemas.
        </TorqAlert>
        <TorqAlert
          v-if="showError"
          variant="error"
          closable
          @close="closeError"
        >
          Ocorreu um erro ao processar a solicitação. Use para comunicar erros e falhas.
        </TorqAlert>
      </div>
    </TorqCard>

    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Com Conteúdo Customizado</h2>
      <p class="text-fg-secondary mb-4 text-sm">
        Alertas já incluem ícones automaticamente com cores que respeitam os tokens do Design
        System. Você pode adicionar conteúdo customizado no slot, incluindo múltiplos parágrafos,
        títulos e outros elementos. Os ícones do alerta usam tokens semânticos (<code
          class="text-xs"
          >--alert-*-icon</code
        >) que garantem consistência com a variante.
      </p>
      <div class="flex flex-col gap-4">
        <TorqAlert
          variant="info"
          closable
        >
          <div>
            <p class="font-semibold">Informação importante sobre o sistema.</p>
            <p class="text-fg-secondary mt-1 text-sm">
              Detalhes adicionais sobre esta informação podem ser exibidos aqui.
            </p>
          </div>
        </TorqAlert>
        <TorqAlert
          variant="success"
          closable
        >
          <div>
            <p class="font-semibold">Dados salvos com sucesso!</p>
            <p class="text-fg-secondary mt-1 text-sm">
              Todas as alterações foram aplicadas corretamente.
            </p>
          </div>
        </TorqAlert>
        <TorqAlert
          variant="warning"
          closable
        >
          <div>
            <p class="font-semibold">Verifique os dados antes de continuar.</p>
            <p class="text-fg-secondary mt-1 text-sm">Alguns campos podem precisar de atenção.</p>
          </div>
        </TorqAlert>
        <TorqAlert
          variant="error"
          closable
        >
          <div>
            <p class="font-semibold">Erro ao conectar com o servidor.</p>
            <p class="text-fg-secondary mt-1 text-sm">
              Verifique sua conexão com a internet e tente novamente.
            </p>
          </div>
        </TorqAlert>
      </div>
    </TorqCard>

    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Com Ações</h2>
      <p class="text-fg-secondary mb-4 text-sm">
        Alertas podem incluir botões de ação dentro do conteúdo para interação do usuário.
      </p>
      <div class="flex flex-col gap-4">
        <TorqAlert
          variant="info"
          closable
        >
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span>Nova funcionalidade disponível! Clique para saber mais.</span>
            <TorqBtn
              variant="primary"
              size="sm"
            >
              Saiba Mais
            </TorqBtn>
          </div>
        </TorqAlert>
        <TorqAlert
          variant="warning"
          closable
        >
          <div class="flex flex-wrap items-center justify-between gap-2">
            <span>Sua sessão expirará em 5 minutos. Deseja estender?</span>
            <div class="flex gap-2">
              <TorqBtn
                variant="warning"
                size="sm"
              >
                Revisar
              </TorqBtn>
              <TorqBtn
                variant="ghost"
                size="sm"
              >
                Ignorar
              </TorqBtn>
            </div>
          </div>
        </TorqAlert>
      </div>
    </TorqCard>

    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Alertas Não Fecháveis</h2>
      <p class="text-fg-secondary mb-4 text-sm">
        Alertas que não podem ser fechados pelo usuário. Use para informações críticas que devem
        permanecer visíveis.
      </p>
      <div class="flex flex-col gap-4">
        <TorqAlert variant="info">
          Esta mensagem não pode ser fechada. Use para informações críticas.
        </TorqAlert>
        <TorqAlert variant="warning">
          Aviso importante: Esta mensagem permanece visível até ser resolvida.
        </TorqAlert>
      </div>
    </TorqCard>

    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Exemplo Interativo</h2>
      <p class="text-fg-secondary mb-4 text-sm">
        Clique no botão para exibir um alerta de sucesso que desaparece automaticamente após 3
        segundos.
      </p>
      <div class="flex items-center gap-2">
        <TorqBtn
          variant="success"
          @click="showNotification"
        >
          <TorqIcon
            icon="mdi:bell"
            size="16"
            class="mr-2"
          />
          Mostrar Notificação
        </TorqBtn>
      </div>
      <div class="mt-4">
        <TorqAlert
          v-if="showNotificationAlert"
          variant="success"
          closable
          @close="showNotificationAlert = false"
        >
          Notificação exibida com sucesso! Este alerta desaparecerá em 3 segundos.
        </TorqAlert>
      </div>
    </TorqCard>

    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Como Usar</h2>
      <p class="text-fg-secondary mb-4 text-sm">
        O componente TorqAlert usa classes semânticas e tokens CSS para garantir que todas as cores
        venham do Design System. As classes aplicadas são <code class="text-xs">torq-alert</code> e
        <code class="text-xs">torq-alert--{variant}</code>, que mapeiam para variáveis CSS definidas
        nos tokens.
      </p>
      <div class="overflow-x-auto rounded-lg bg-gray-900 p-4 dark:bg-gray-950">
        <pre class="text-sm text-gray-50"><code>&lt;TorqAlert variant="info" closable&gt;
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

    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Arquitetura Baseada em Tokens</h2>
      <p class="text-fg-secondary mb-4 text-sm">
        O TorqAlert é 100% baseado em tokens CSS, garantindo que todas as cores venham do Design
        System. A estrutura de tokens funciona da seguinte forma:
      </p>
      <div class="space-y-3 text-sm">
        <div class="rounded-lg bg-gray-50 p-3 dark:bg-gray-800">
          <p class="text-fg mb-2 font-semibold">1. Tokens Primitivos</p>
          <code class="text-fg-secondary text-xs">
            --color-info-50, --color-info-600, --color-info-700, etc.
          </code>
        </div>
        <div class="rounded-lg bg-gray-50 p-3 dark:bg-gray-800">
          <p class="text-fg mb-2 font-semibold">2. Tokens Semânticos do Componente</p>
          <code class="text-fg-secondary text-xs">
            --alert-info-bg: var(--color-info-50)<br />
            --alert-info-border: var(--color-info-600)<br />
            --alert-info-fg: var(--color-info-700)<br />
            --alert-info-icon: var(--color-info-600)
          </code>
        </div>
        <div class="rounded-lg bg-gray-50 p-3 dark:bg-gray-800">
          <p class="text-fg mb-2 font-semibold">3. CSS do Componente</p>
          <code class="text-fg-secondary text-xs">
            .torq-alert { border-inline-start-color: var(--alert-border); }<br />
            .torq-alert--info { --alert-border: var(--alert-info-border); }
          </code>
        </div>
        <div class="rounded-lg bg-gray-50 p-3 dark:bg-gray-800">
          <p class="text-fg mb-2 font-semibold">4. Classes Aplicadas</p>
          <code class="text-fg-secondary text-xs">
            &lt;div class="torq-alert torq-alert--info border-l-4"&gt;
          </code>
        </div>
      </div>
      <p class="text-fg-tertiary mt-4 text-xs">
        <strong>Benefício:</strong> Alterar um token primitivo (ex: <code>--color-info-600</code>)
        atualiza automaticamente todas as bordas dos alertas info, sem precisar modificar o
        componente.
      </p>
    </TorqCard>
  </div>
</template>
