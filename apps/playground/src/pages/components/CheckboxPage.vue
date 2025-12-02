<script setup lang="ts">
import { ref, computed } from "vue";
import { TorqCheckbox, TorqCard, TorqSection, TorqBreadcrumb } from "@torq/ds";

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
      <h1 class="text-fg mt-4 mb-2 text-4xl font-bold">TorqCheckbox</h1>
      <p class="text-fg-secondary text-lg">
        Caixa de seleção para escolhas binárias e múltiplas seleções.
      </p>
    </TorqSection>

    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Uso Básico</h2>
      <p class="text-fg-secondary mb-4 text-sm">
        Clique nas caixas de seleção para marcar/desmarcar. Veja os valores atualizados abaixo.
      </p>
      <div class="space-y-3">
        <TorqCheckbox
          v-model="checkbox1"
          label="Aceito os termos e condições"
        />
        <TorqCheckbox
          v-model="checkbox2"
          label="Receber notificações por email"
        />
        <TorqCheckbox
          v-model="checkbox3"
          label="Compartilhar dados com parceiros"
        />
      </div>
      <div class="bg-bg-secondary mt-4 rounded-lg p-3">
        <p class="text-fg text-sm">
          <strong>Valores atuais:</strong>
        </p>
        <div class="mt-2 space-y-1">
          <p class="text-fg-secondary text-sm">
            Checkbox 1:
            <span :class="checkbox1 ? 'text-success-600 dark:text-success-400' : 'text-gray-500'">{{
              checkbox1 ? "✓ Marcado" : "✗ Desmarcado"
            }}</span>
          </p>
          <p class="text-fg-secondary text-sm">
            Checkbox 2:
            <span :class="checkbox2 ? 'text-success-600 dark:text-success-400' : 'text-gray-500'">{{
              checkbox2 ? "✓ Marcado" : "✗ Desmarcado"
            }}</span>
          </p>
          <p class="text-fg-secondary text-sm">
            Checkbox 3:
            <span :class="checkbox3 ? 'text-success-600 dark:text-success-400' : 'text-gray-500'">{{
              checkbox3 ? "✓ Marcado" : "✗ Desmarcado"
            }}</span>
          </p>
        </div>
      </div>
    </TorqCard>

    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Estados</h2>
      <p class="text-fg-secondary mb-4 text-sm">Diferentes estados visuais do checkbox.</p>
      <div class="space-y-3">
        <TorqCheckbox
          :model-value="true"
          label="Marcado"
        />
        <TorqCheckbox
          :model-value="false"
          label="Desmarcado"
        />
        <TorqCheckbox
          :model-value="false"
          label="Desabilitado"
          disabled
        />
        <TorqCheckbox
          :model-value="true"
          label="Marcado e Desabilitado"
          disabled
        />
      </div>
    </TorqCard>

    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Exemplo Prático: Permissões</h2>
      <p class="text-fg-secondary mb-4 text-sm">
        Exemplo de uso em um formulário de gerenciamento de permissões.
      </p>
      <div class="space-y-4">
        <div class="bg-bg-secondary flex items-center justify-between rounded-lg p-3">
          <TorqCheckbox
            :model-value="allSelected"
            :indeterminate="someSelected"
            label="Selecionar Todas"
            @update:model-value="toggleAll"
          />
        </div>
        <div class="space-y-3 pl-4">
          <TorqCheckbox
            v-model="permissions.read"
            label="Ler"
          />
          <TorqCheckbox
            v-model="permissions.write"
            label="Escrever"
          />
          <TorqCheckbox
            v-model="permissions.delete"
            label="Excluir"
          />
          <TorqCheckbox
            v-model="permissions.admin"
            label="Administrador"
          />
        </div>
        <div class="bg-primary-50 dark:bg-primary-950 mt-4 rounded-lg p-3">
          <p class="text-fg text-sm">
            <strong>Permissões selecionadas:</strong>
            {{
              Object.entries(permissions)
                .filter(([_, v]) => v)
                .map(([k]) => k)
                .join(", ") || "Nenhuma"
            }}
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
