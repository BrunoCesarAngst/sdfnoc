<script setup lang="ts">
import { ref } from "vue";
import { TorqSwitch, TorqCard, TorqSection, TorqBreadcrumb, TorqIcon } from "@torq/ds";

const switch1 = ref(false);
const switch2 = ref(true);
const notifications = ref(true);
const darkMode = ref(false);
const autoSave = ref(true);
const publicProfile = ref(false);
</script>

<template>
  <div class="space-y-6">
    <TorqSection>
      <TorqBreadcrumb
        :items="[
          { label: 'Home', to: '/' },
          { label: 'Componentes', to: '/components' },
          { label: 'Switch' },
        ]"
      />
      <h1 class="text-4xl font-bold mt-4 mb-2 text-fg">TorqSwitch</h1>
      <p class="text-lg text-fg-secondary">
        Interruptor toggle para ativar/desativar configurações e opções.
      </p>
    </TorqSection>

    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Uso Básico</h2>
      <p class="text-sm text-fg-secondary mb-4">
        Interruptores simples para ativar ou desativar opções. Clique nos switches para alternar o estado.
      </p>
      <div class="space-y-4">
        <TorqSwitch v-model="switch1" label="Ativar notificações" />
        <TorqSwitch v-model="switch2" label="Modo escuro" />
        <TorqSwitch :model-value="false" label="Desabilitado" disabled />
      </div>
      <div class="mt-4 p-3 bg-bg-secondary rounded-lg">
        <p class="text-sm text-fg">
          <strong>Estados atuais:</strong>
        </p>
        <p class="text-sm text-fg-secondary mt-1">
          Switch 1: <span :class="switch1 ? 'text-success-600 dark:text-success-400' : 'text-gray-500'">{{ switch1 ? "Ativado" : "Desativado" }}</span>
        </p>
        <p class="text-sm text-fg-secondary">
          Switch 2: <span :class="switch2 ? 'text-success-600 dark:text-success-400' : 'text-gray-500'">{{ switch2 ? "Ativado" : "Desativado" }}</span>
        </p>
      </div>
    </TorqCard>

    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Exemplo Prático: Configurações</h2>
      <p class="text-sm text-fg-secondary mb-4">
        Exemplo de uso em uma tela de configurações do usuário.
      </p>
      <div class="space-y-4">
        <div class="flex items-center justify-between p-4 bg-bg-secondary rounded-lg">
          <div class="flex items-center gap-3">
            <TorqIcon icon="mdi:bell" size="20" class="text-fg-secondary" />
            <div>
              <p class="font-medium text-fg">Notificações por Email</p>
              <p class="text-sm text-fg-secondary">Receba notificações importantes por email</p>
            </div>
          </div>
          <TorqSwitch v-model="notifications" />
        </div>
        <div class="flex items-center justify-between p-4 bg-bg-secondary rounded-lg">
          <div class="flex items-center gap-3">
            <TorqIcon icon="mdi:weather-night" size="20" class="text-fg-secondary" />
            <div>
              <p class="font-medium text-fg">Modo Escuro</p>
              <p class="text-sm text-fg-secondary">Ativar tema escuro da interface</p>
            </div>
          </div>
          <TorqSwitch v-model="darkMode" />
        </div>
        <div class="flex items-center justify-between p-4 bg-bg-secondary rounded-lg">
          <div class="flex items-center gap-3">
            <TorqIcon icon="mdi:content-save" size="20" class="text-fg-secondary" />
            <div>
              <p class="font-medium text-fg">Salvamento Automático</p>
              <p class="text-sm text-fg-secondary">Salvar alterações automaticamente</p>
            </div>
          </div>
          <TorqSwitch v-model="autoSave" />
        </div>
        <div class="flex items-center justify-between p-4 bg-bg-secondary rounded-lg">
          <div class="flex items-center gap-3">
            <TorqIcon icon="mdi:account" size="20" class="text-fg-secondary" />
            <div>
              <p class="font-medium text-fg">Perfil Público</p>
              <p class="text-sm text-fg-secondary">Tornar seu perfil visível para outros usuários</p>
            </div>
          </div>
          <TorqSwitch v-model="publicProfile" />
        </div>
      </div>
      <div class="mt-4 p-3 bg-bg-secondary rounded-lg">
        <p class="text-sm text-fg">
          <strong>Configurações ativas:</strong>
        </p>
        <div class="mt-2 space-y-1">
          <p class="text-sm text-fg-secondary">
            Notificações: <span :class="notifications ? 'text-success-600 dark:text-success-400' : 'text-gray-500'">{{ notifications ? "✓ Ativado" : "✗ Desativado" }}</span>
          </p>
          <p class="text-sm text-fg-secondary">
            Modo Escuro: <span :class="darkMode ? 'text-success-600 dark:text-success-400' : 'text-gray-500'">{{ darkMode ? "✓ Ativado" : "✗ Desativado" }}</span>
          </p>
          <p class="text-sm text-fg-secondary">
            Auto Save: <span :class="autoSave ? 'text-success-600 dark:text-success-400' : 'text-gray-500'">{{ autoSave ? "✓ Ativado" : "✗ Desativado" }}</span>
          </p>
          <p class="text-sm text-fg-secondary">
            Perfil Público: <span :class="publicProfile ? 'text-success-600 dark:text-success-400' : 'text-gray-500'">{{ publicProfile ? "✓ Ativado" : "✗ Desativado" }}</span>
          </p>
        </div>
      </div>
    </TorqCard>

    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Como Usar</h2>
      <div
        class="bg-[var(--color-gray-900)] dark:bg-[var(--color-gray-950)] rounded-lg p-4 overflow-x-auto"
      >
        <pre class="text-sm text-[var(--color-gray-50)]"><code>&lt;script setup lang="ts"&gt;
import { ref } from 'vue';
import { TorqSwitch } from '@torq/ds';

const enabled = ref(false);
&lt;/script&gt;

&lt;template&gt;
  &lt;TorqSwitch v-model="enabled" label="Ativar notificações" /&gt;
&lt;/template&gt;</code></pre>
      </div>
    </TorqCard>
  </div>
</template>
