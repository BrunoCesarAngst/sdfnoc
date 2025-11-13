<script setup lang="ts">
import { ref } from "vue";
import {
  TorqConfirmDialog,
  TorqCard,
  TorqSection,
  TorqBreadcrumb,
  TorqBtn,
  useTorqConfirmDialog,
} from "@torq/ds";

const confirmDialog = useTorqConfirmDialog();

const showDialog = ref(false);
const dialogMessage = ref("Tem certeza que deseja continuar?");
const dialogTitle = ref("Confirmação");
const dialogType = ref<"simNao" | "okCancelar" | "somenteOk">("simNao");

const lastResult = ref<string>("");

async function showYesNoDialog() {
  const result = await confirmDialog.abrirGeneralDialog(
    "Esta ação não pode ser desfeita. Deseja continuar?",
    "Confirmação Importante"
  );
  lastResult.value = result === true ? "Sim" : result === false ? "Não" : "Cancelado";
}

async function showOkCancelDialog() {
  const result = await confirmDialog.abrirOkCancelarDialog(
    "Deseja salvar as alterações antes de sair?",
    "Salvar Alterações"
  );
  lastResult.value = result === true ? "OK" : result === false ? "Cancelar" : "Fechado";
}

async function showOkOnlyDialog() {
  const result = await confirmDialog.abrirOkDialog(
    "Operação concluída com sucesso!",
    "Sucesso"
  );
  lastResult.value = result === true ? "OK" : "Fechado";
}

function handleSim() {
  lastResult.value = "Sim clicado";
  showDialog.value = false;
}

function handleNao() {
  lastResult.value = "Não clicado";
  showDialog.value = false;
}

function handleOk() {
  lastResult.value = "OK clicado";
  showDialog.value = false;
}

function handleCancelar() {
  lastResult.value = "Cancelar clicado";
  showDialog.value = false;
}
</script>

<template>
  <div class="space-y-6">
    <TorqSection>
      <TorqBreadcrumb
        :items="[
          { label: 'Home', to: '/' },
          { label: 'Componentes', to: '/components' },
          { label: 'ConfirmDialog' },
        ]"
      />
      <h1 class="text-4xl font-bold mt-4 mb-2 text-fg">TorqConfirmDialog</h1>
      <p class="text-lg text-fg-secondary">
        Diálogo de confirmação com diferentes tipos de ações. Ideal para confirmar ações críticas
        ou exibir mensagens importantes.
      </p>
    </TorqSection>

    <!-- Usando Composable -->
    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Usando Composable (Recomendado)</h2>
      <p class="text-sm text-fg-secondary mb-4">
        Use o composable <code class="px-1 py-0.5 bg-bg-secondary rounded">useTorqConfirmDialog</code> para
        gerenciar diálogos de forma reativa.
      </p>
      <div class="flex flex-wrap gap-3">
        <TorqBtn variant="primary" @click="showYesNoDialog">
          Diálogo Sim/Não
        </TorqBtn>
        <TorqBtn variant="warning" @click="showOkCancelDialog">
          Diálogo OK/Cancelar
        </TorqBtn>
        <TorqBtn variant="success" @click="showOkOnlyDialog">
          Diálogo Somente OK
        </TorqBtn>
      </div>
      <div v-if="lastResult" class="mt-4 p-3 bg-bg-secondary rounded-lg">
        <p class="text-sm text-fg">
          <strong>Última resposta:</strong>
          <span class="ml-2 font-mono text-primary-600 dark:text-primary-400">
            {{ lastResult }}
          </span>
        </p>
      </div>
    </TorqCard>

    <!-- Diálogo Sim/Não -->
    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Diálogo Sim/Não</h2>
      <p class="text-sm text-fg-secondary mb-4">
        Diálogo com botões "Sim" e "Não" para confirmações binárias.
      </p>
      <TorqBtn variant="primary" @click="showDialog = true; dialogType = 'simNao'">
        Abrir Diálogo Sim/Não
      </TorqBtn>
      <TorqConfirmDialog
        v-model="showDialog"
        :mensagem="dialogMessage"
        :titulo="dialogTitle"
        tipo="simNao"
        @sim="handleSim"
        @nao="handleNao"
      />
    </TorqCard>

    <!-- Diálogo OK/Cancelar -->
    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Diálogo OK/Cancelar</h2>
      <p class="text-sm text-fg-secondary mb-4">
        Diálogo com botões "OK" e "Cancelar" para ações que podem ser canceladas.
      </p>
      <TorqBtn variant="warning" @click="showDialog = true; dialogType = 'okCancelar'">
        Abrir Diálogo OK/Cancelar
      </TorqBtn>
      <TorqConfirmDialog
        v-model="showDialog"
        :mensagem="'Deseja salvar as alterações?'"
        :titulo="'Salvar Alterações'"
        tipo="okCancelar"
        @ok="handleOk"
        @cancelar="handleCancelar"
      />
    </TorqCard>

    <!-- Diálogo Somente OK -->
    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Diálogo Somente OK</h2>
      <p class="text-sm text-fg-secondary mb-4">
        Diálogo informativo com apenas botão "OK" para exibir mensagens.
      </p>
      <TorqBtn variant="success" @click="showDialog = true; dialogType = 'somenteOk'">
        Abrir Diálogo Somente OK
      </TorqBtn>
      <TorqConfirmDialog
        v-model="showDialog"
        :mensagem="'Operação concluída com sucesso!'"
        :titulo="'Sucesso'"
        tipo="somenteOk"
        @ok="handleOk"
      />
    </TorqCard>

    <!-- Como Usar -->
    <TorqCard>
      <h2 class="text-2xl font-semibold mb-4 text-fg">Como Usar</h2>
      <div
        class="bg-[var(--color-gray-900)] dark:bg-[var(--color-gray-950)] rounded-lg p-4 overflow-x-auto"
      >
        <pre class="text-sm text-[var(--color-gray-50)]"><code>&lt;script setup lang="ts"&gt;
import { ref } from 'vue';
import { TorqConfirmDialog, useTorqConfirmDialog } from '@torq/ds';

// Método 1: Usando Composable (Recomendado)
const confirmDialog = useTorqConfirmDialog();

async function handleAction() {
  const result = await confirmDialog.abrirGeneralDialog(
    'Tem certeza que deseja continuar?',
    'Confirmação'
  );
  if (result === true) {
    // Usuário clicou em Sim
  }
}

// Método 2: Usando Componente Diretamente
const showDialog = ref(false);

function handleSim() {
  showDialog.value = false;
  // Ação confirmada
}
&lt;/script&gt;

&lt;template&gt;
  &lt;!-- Método 1 --&gt;
  &lt;TorqBtn @click="handleAction"&gt;Confirmar&lt;/TorqBtn&gt;

  &lt;!-- Método 2 --&gt;
  &lt;TorqConfirmDialog
    v-model="showDialog"
    mensagem="Tem certeza?"
    titulo="Confirmação"
    tipo="simNao"
    @sim="handleSim"
    @nao="showDialog = false"
  /&gt;
&lt;/template&gt;</code></pre>
      </div>
    </TorqCard>
  </div>
</template>

