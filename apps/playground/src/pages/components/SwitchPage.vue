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
      <h1 class="text-fg mt-4 mb-2 text-4xl font-bold">TorqSwitch</h1>
      <p class="text-fg-secondary text-lg">
        Interruptor toggle para ativar/desativar configurações e opções.
      </p>
    </TorqSection>

    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Uso Básico</h2>
      <p class="text-fg-secondary mb-4 text-sm">
        Interruptores simples para ativar ou desativar opções. Clique nos switches para alternar o
        estado.
      </p>
      <div class="space-y-4">
        <TorqSwitch
          v-model="switch1"
          label="Ativar notificações"
        />
        <TorqSwitch
          v-model="switch2"
          label="Modo escuro"
        />
        <TorqSwitch
          :model-value="false"
          label="Desabilitado"
          disabled
        />
      </div>
      <div class="bg-bg-secondary mt-4 rounded-lg p-3">
        <p class="text-fg text-sm">
          <strong>Estados atuais:</strong>
        </p>
        <p class="text-fg-secondary mt-1 text-sm">
          Switch 1:
          <span :class="switch1 ? 'text-success-600 dark:text-success-400' : 'text-gray-500'">{{
            switch1 ? "Ativado" : "Desativado"
          }}</span>
        </p>
        <p class="text-fg-secondary text-sm">
          Switch 2:
          <span :class="switch2 ? 'text-success-600 dark:text-success-400' : 'text-gray-500'">{{
            switch2 ? "Ativado" : "Desativado"
          }}</span>
        </p>
      </div>
    </TorqCard>

    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Exemplo Prático: Configurações</h2>
      <p class="text-fg-secondary mb-4 text-sm">
        Exemplo de uso em uma tela de configurações do usuário.
      </p>
      <div class="space-y-4">
        <div class="bg-bg-secondary flex items-center justify-between rounded-lg p-4">
          <div class="flex items-center gap-3">
            <TorqIcon
              icon="mdi:bell"
              size="20"
              class="text-fg-secondary"
            />
            <div>
              <p class="text-fg font-medium">Notificações por Email</p>
              <p class="text-fg-secondary text-sm">Receba notificações importantes por email</p>
            </div>
          </div>
          <TorqSwitch v-model="notifications" />
        </div>
        <div class="bg-bg-secondary flex items-center justify-between rounded-lg p-4">
          <div class="flex items-center gap-3">
            <TorqIcon
              icon="mdi:weather-night"
              size="20"
              class="text-fg-secondary"
            />
            <div>
              <p class="text-fg font-medium">Modo Escuro</p>
              <p class="text-fg-secondary text-sm">Ativar tema escuro da interface</p>
            </div>
          </div>
          <TorqSwitch v-model="darkMode" />
        </div>
        <div class="bg-bg-secondary flex items-center justify-between rounded-lg p-4">
          <div class="flex items-center gap-3">
            <TorqIcon
              icon="mdi:content-save"
              size="20"
              class="text-fg-secondary"
            />
            <div>
              <p class="text-fg font-medium">Salvamento Automático</p>
              <p class="text-fg-secondary text-sm">Salvar alterações automaticamente</p>
            </div>
          </div>
          <TorqSwitch v-model="autoSave" />
        </div>
        <div class="bg-bg-secondary flex items-center justify-between rounded-lg p-4">
          <div class="flex items-center gap-3">
            <TorqIcon
              icon="mdi:account"
              size="20"
              class="text-fg-secondary"
            />
            <div>
              <p class="text-fg font-medium">Perfil Público</p>
              <p class="text-fg-secondary text-sm">
                Tornar seu perfil visível para outros usuários
              </p>
            </div>
          </div>
          <TorqSwitch v-model="publicProfile" />
        </div>
      </div>
      <div class="bg-bg-secondary mt-4 rounded-lg p-3">
        <p class="text-fg text-sm">
          <strong>Configurações ativas:</strong>
        </p>
        <div class="mt-2 space-y-1">
          <p class="text-fg-secondary text-sm">
            Notificações:
            <span
              :class="notifications ? 'text-success-600 dark:text-success-400' : 'text-gray-500'"
              >{{ notifications ? "✓ Ativado" : "✗ Desativado" }}</span
            >
          </p>
          <p class="text-fg-secondary text-sm">
            Modo Escuro:
            <span :class="darkMode ? 'text-success-600 dark:text-success-400' : 'text-gray-500'">{{
              darkMode ? "✓ Ativado" : "✗ Desativado"
            }}</span>
          </p>
          <p class="text-fg-secondary text-sm">
            Auto Save:
            <span :class="autoSave ? 'text-success-600 dark:text-success-400' : 'text-gray-500'">{{
              autoSave ? "✓ Ativado" : "✗ Desativado"
            }}</span>
          </p>
          <p class="text-fg-secondary text-sm">
            Perfil Público:
            <span
              :class="publicProfile ? 'text-success-600 dark:text-success-400' : 'text-gray-500'"
              >{{ publicProfile ? "✓ Ativado" : "✗ Desativado" }}</span
            >
          </p>
        </div>
      </div>
    </TorqCard>

    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Como Usar</h2>
      <div
        class="overflow-x-auto rounded-lg bg-[var(--color-gray-900)] p-4 dark:bg-[var(--color-gray-950)]"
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
