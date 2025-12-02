<script setup lang="ts">
import { computed, ref } from "vue";
import {
  TorqBreadcrumb,
  TorqCard,
  TorqSection,
  TorqJsonEditor,
  TorqChip,
  TorqIcon,
} from "@torq/ds";

const editorValue = ref(`{
  "codigo": 42,
  "ativo": true,
  "itens": [
    { "id": "A1", "descricao": "Item principal" }
  ]
}`);

const wrapValue = ref(
  '{"descricao":"Esse exemplo demonstra a quebra automática de linhas quando wrapLines está ativado."}',
);
const readonlyValue = ref(`{
  "versao": "1.0.0",
  "descricao": "Payload recebido da API",
  "ultimaAtualizacao": "2024-05-18T10:32:00Z"
}`);

const status = ref<"idle" | "valid" | "invalid">("idle");
const lastError = ref("");

function handleValidationSuccess() {
  status.value = "valid";
  lastError.value = "";
}

function handleValidationError(message: string) {
  status.value = "invalid";
  lastError.value = message;
}

const statusChip = computed(() => {
  if (status.value === "valid") {
    return {
      icon: "mdi:check-circle",
      label: "JSON válido",
      variant: "success" as const,
    };
  }
  if (status.value === "invalid") {
    return {
      icon: "mdi:alert-circle",
      label: lastError.value,
      variant: "danger" as const,
    };
  }
  return {
    icon: "mdi:information",
    label: "Aguardando edição",
    variant: "info" as const,
  };
});
</script>

<template>
  <div class="space-y-6">
    <TorqSection>
      <TorqBreadcrumb
        :items="[
          { label: 'Home', to: '/' },
          { label: 'Componentes', to: '/components' },
          { label: 'JSON Editor' },
        ]"
      />
      <h1 class="text-fg mt-4 mb-2 text-4xl font-bold">TorqJsonEditor</h1>
      <p class="text-fg-secondary text-lg">
        Editor de JSON com validação automática, formatação padronizada e ações integradas. Ideal
        para payloads de regras, webhooks ou logs estruturados.
      </p>
    </TorqSection>

    <TorqCard>
      <h2 class="text-fg mb-4 text-2xl font-semibold">Exemplo interativo</h2>
      <p class="text-fg-secondary mb-4 text-sm">
        Digite, cole ou ajuste o JSON abaixo para testar validação, formatação e cópia. O chip
        acompanha o estado retornado pelos eventos
        <code class="font-mono text-xs">validation-success</code> e
        <code class="font-mono text-xs">validation-error</code>.
      </p>

      <TorqJsonEditor
        v-model="editorValue"
        label="Conteúdo JSON"
        hint="Use o botão Formatar para aplicar a indentação"
        :indent="2"
        height="320px"
        @validation-success="handleValidationSuccess"
        @validation-error="handleValidationError"
      />

      <div class="mt-4 flex items-center gap-2">
        <TorqChip
          :variant="statusChip.variant"
          size="sm"
        >
          <TorqIcon
            :icon="statusChip.icon"
            size="14"
            class="mr-1"
          />
          {{ statusChip.label }}
        </TorqChip>
      </div>
    </TorqCard>

    <div class="grid gap-6 lg:grid-cols-2">
      <TorqCard class="space-y-4">
        <div>
          <h2 class="text-fg text-xl font-semibold">Wrap e sem numeração</h2>
          <p class="text-fg-secondary text-sm">
            Ative a quebra de linhas para visualizar textos longos e remova a coluna de números
            quando desejar economizar espaço horizontal.
          </p>
        </div>

        <TorqJsonEditor
          v-model="wrapValue"
          label="wrapLines ativo"
          :line-numbers="false"
          :wrap-lines="true"
          height="200px"
        />
      </TorqCard>

      <TorqCard class="space-y-4">
        <div>
          <h2 class="text-fg text-xl font-semibold">Somente leitura</h2>
          <p class="text-fg-secondary text-sm">
            Utilize o modo read-only para exibir payloads retornados pelo motor, logs capturados ou
            histórico de alterações.
          </p>
        </div>

        <TorqJsonEditor
          v-model="readonlyValue"
          label="Payload recebido"
          :readonly="true"
          height="220px"
        />
      </TorqCard>
    </div>

    <TorqCard>
      <h2 class="text-fg mb-3 text-2xl font-semibold">Boas práticas</h2>
      <ul class="text-fg-secondary list-inside list-disc space-y-2 text-sm">
        <li>Padronize a indentação ao salvar para garantir diffs limpos em versionamento.</li>
        <li>
          Valide o JSON antes de enviar para o backend e exiba mensagens amigáveis ao usuário.
        </li>
        <li>
          Combine com o <code class="font-mono text-xs">errorHandler</code> para registrar payloads
          que falham no envio.
        </li>
        <li>
          Em telas densas, desative a coluna de linhas e utilize
          <code class="font-mono text-xs">wrapLines</code>.
        </li>
      </ul>
    </TorqCard>
  </div>
</template>
