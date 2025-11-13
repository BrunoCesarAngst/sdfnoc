<script setup lang="ts">
import { ref, computed } from "vue";
import { TorqCheckbox, TorqCard, TorqSection, TorqBreadcrumb, TorqBtn } from "@torq/ds";

const checkbox1 = ref(false);
const checkbox2 = ref(true);
const checkbox3 = ref(false);

// Exemplo de seleção múltipla
const permissions = ref({
  read: true,
  write: false,
  delete: false,
  admin: false,
});

const allSelected = computed(() => {
  return Object.values(permissions.value).every((v) => v === true);
});

const someSelected = computed(() => {
  return Object.values(permissions.value).some((v) => v === true) && !allSelected.value;
});

function toggleAll() {
  const newValue = !allSelected.value;
  permissions.value = {
    read: newValue,
    write: newValue,
    delete: newValue,
    admin: newValue,
  };
}
</script>

<template>
  <div class="space-y-6">
    <TorqSection>
      <TorqBreadcrumb
        :items="[
          { label: 'Home', to: '/' },
          { label: 'Componentes', to: '/components' },
          { label: 'Checkbox' },
        ]"
      />
      <h1 class="text-4xl font-bold mt-4 mb-2 text-fg">TorqCheckbox</h1>
      <p class="text-lg text-fg-secondary">
        Caixa de seleção para escolhas binárias e múltiplas seleções.
      </p>
    </TorqSection>

    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Uso Básico</h2>
      <p class="text-sm text-fg-secondary mb-4">
        Clique nas caixas de seleção para marcar/desmarcar. Veja os valores atualizados abaixo.
      </p>
      <div class="space-y-3">
        <TorqCheckbox v-model="checkbox1" label="Aceito os termos e condições" />
        <TorqCheckbox v-model="checkbox2" label="Receber notificações por email" />
        <TorqCheckbox v-model="checkbox3" label="Compartilhar dados com parceiros" />
      </div>
      <div class="mt-4 p-3 bg-bg-secondary rounded-lg">
        <p class="text-sm text-fg">
          <strong>Valores atuais:</strong>
        </p>
        <div class="mt-2 space-y-1">
          <p class="text-sm text-fg-secondary">
            Checkbox 1: <span :class="checkbox1 ? 'text-success-600 dark:text-success-400' : 'text-gray-500'">{{ checkbox1 ? "✓ Marcado" : "✗ Desmarcado" }}</span>
          </p>
          <p class="text-sm text-fg-secondary">
            Checkbox 2: <span :class="checkbox2 ? 'text-success-600 dark:text-success-400' : 'text-gray-500'">{{ checkbox2 ? "✓ Marcado" : "✗ Desmarcado" }}</span>
          </p>
          <p class="text-sm text-fg-secondary">
            Checkbox 3: <span :class="checkbox3 ? 'text-success-600 dark:text-success-400' : 'text-gray-500'">{{ checkbox3 ? "✓ Marcado" : "✗ Desmarcado" }}</span>
          </p>
        </div>
      </div>
    </TorqCard>

    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Estados</h2>
      <p class="text-sm text-fg-secondary mb-4">Diferentes estados visuais do checkbox.</p>
      <div class="space-y-3">
        <TorqCheckbox :model-value="true" label="Marcado" />
        <TorqCheckbox :model-value="false" label="Desmarcado" />
        <TorqCheckbox :model-value="false" label="Desabilitado" disabled />
        <TorqCheckbox :model-value="true" label="Marcado e Desabilitado" disabled />
      </div>
    </TorqCard>

    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Exemplo Prático: Permissões</h2>
      <p class="text-sm text-fg-secondary mb-4">
        Exemplo de uso em um formulário de gerenciamento de permissões.
      </p>
      <div class="space-y-4">
        <div class="flex items-center justify-between p-3 bg-bg-secondary rounded-lg">
          <TorqCheckbox
            :model-value="allSelected"
            :indeterminate="someSelected"
            label="Selecionar Todas"
            @update:model-value="toggleAll"
          />
        </div>
        <div class="space-y-3 pl-4">
          <TorqCheckbox v-model="permissions.read" label="Ler" />
          <TorqCheckbox v-model="permissions.write" label="Escrever" />
          <TorqCheckbox v-model="permissions.delete" label="Excluir" />
          <TorqCheckbox v-model="permissions.admin" label="Administrador" />
        </div>
        <div class="mt-4 p-3 bg-primary-50 dark:bg-primary-950 rounded-lg">
          <p class="text-sm text-fg">
            <strong>Permissões selecionadas:</strong>
            {{ Object.entries(permissions).filter(([_, v]) => v).map(([k]) => k).join(", ") || "Nenhuma" }}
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
import { TorqCheckbox } from '@torq/ds';

const checked = ref(false);
&lt;/script&gt;

&lt;template&gt;
  &lt;TorqCheckbox v-model="checked" label="Aceito os termos" /&gt;
  &lt;TorqCheckbox :model-value="true" label="Marcado" /&gt;
  &lt;TorqCheckbox disabled label="Desabilitado" /&gt;
&lt;/template&gt;</code></pre>
      </div>
    </TorqCard>
  </div>
</template>
