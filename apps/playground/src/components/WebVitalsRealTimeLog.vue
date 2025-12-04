<!--
  🔴 Componente de Log em Tempo Real de Web Vitals

  Este componente mostra um feed ao vivo das métricas sendo capturadas.
  É útil para desenvolvimento e debug, permitindo ver as métricas
  conforme elas acontecem.

  📚 Analogia: É como um chat ao vivo, mas ao invés de mensagens,
  mostra as métricas de performance conforme são medidas.
-->

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from "vue";
import { logger, TorqCard } from "@torq/ds";

/**
 * Estrutura de um log
 */
interface LogEntry {
  /** Nível do log */
  level: string;

  /** Mensagem */
  message: string;

  /** Timestamp */
  timestamp: Date;

  /** Dados adicionais */
  data?: Record<string, unknown>;
}

/**
 * Props do componente
 */
interface Props {
  /** Número máximo de logs a exibir */
  maxLogs?: number;

  /** Altura máxima do container */
  maxHeight?: string;
}

const props = withDefaults(defineProps<Props>(), {
  maxLogs: 50,
  maxHeight: "400px",
});

/**
 * Lista de logs
 */
const logs = ref<LogEntry[]>([]);

/**
 * Função para cancelar inscrição do logger
 */
let unsubscribe: (() => void) | null = null;

/**
 * Se deve fazer auto-scroll para o final
 */
const autoScroll = ref(true);

/**
 * Referência ao container de logs
 */
const logsContainer = ref<HTMLElement>();

/**
 * Formata timestamp para exibição
 */
function formatTime(date: Date): string {
  const time = date.toLocaleTimeString("pt-BR", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
  const ms = date.getMilliseconds().toString().padStart(3, "0");
  return `${time}.${ms}`;
}

/**
 * Extrai emoji da mensagem se houver
 */
function extractEmoji(message: string): string {
  const match = message.match(/^(🟢|🟡|🔴)/);
  return match ? match[1] : "";
}

/**
 * Remove emoji da mensagem
 */
function removeEmoji(message: string): string {
  return message.replace(/^(🟢|🟡|🔴)\s*/, "");
}

/**
 * Retorna classe de cor baseada no emoji
 */
function getColorClass(message: string): string {
  if (message.includes("🟢")) return "text-green-600";
  if (message.includes("🟡")) return "text-yellow-600";
  if (message.includes("🔴")) return "text-red-600";
  return "text-gray-600";
}

/**
 * Limpa todos os logs
 */
function clearLogs(): void {
  logs.value = [];
}

/**
 * Exporta logs como texto
 */
function exportLogs(): void {
  const text = logs.value
    .map((log: LogEntry) => {
      return `[${formatTime(log.timestamp)}] ${log.level.toUpperCase()}: ${log.message}`;
    })
    .join("\n");

  // Criar blob e fazer download
  const blob = new window.Blob([text], { type: "text/plain" });
  const url = window.URL.createObjectURL(blob);
  const a = window.document.createElement("a");
  a.href = url;
  a.download = `web-vitals-logs-${new Date().toISOString()}.txt`;
  a.click();
  window.URL.revokeObjectURL(url);
}

/**
 * Faz scroll para o final se auto-scroll estiver ativo
 */
function scrollToBottom(): void {
  if (autoScroll.value && logsContainer.value) {
    setTimeout(() => {
      logsContainer.value?.scrollTo({
        top: logsContainer.value.scrollHeight,
        behavior: "smooth",
      });
    }, 100);
  }
}

/**
 * Inicializa o componente
 */
onMounted(() => {
  // Inscrever no logger para receber logs em tempo real
  unsubscribe = logger.subscribe((level, message, ...args) => {
    // Filtrar apenas logs de Web Vitals
    if (message.includes("Web Vital")) {
      logs.value.unshift({
        level,
        message,
        timestamp: new Date(),
        data: args.length > 0 ? args[0] : undefined,
      });

      // Limitar número de logs
      if (logs.value.length > props.maxLogs) {
        logs.value.pop();
      }

      scrollToBottom();
    }
  }, false); // false = não repassar histórico
});

/**
 * Limpa a inscrição ao desmontar
 */
onUnmounted(() => {
  if (unsubscribe) {
    unsubscribe();
  }
});
</script>

<template>
  <TorqCard
    title="📡 Métricas em Tempo Real"
    padding="none"
    class="web-vitals-log"
  >
    <!-- Toolbar -->
    <template #header-actions>
      <div class="flex items-center gap-2">
        <!-- Toggle auto-scroll -->
        <label class="flex cursor-pointer items-center gap-1 text-xs text-gray-600">
          <input
            v-model="autoScroll"
            type="checkbox"
            class="rounded"
          />
          <span>Auto-scroll</span>
        </label>

        <!-- Botão de limpar -->
        <button
          title="Limpar logs"
          class="rounded px-2 py-1 text-xs text-gray-600 hover:bg-gray-100"
          @click="clearLogs"
        >
          🗑️ Limpar
        </button>

        <!-- Botão de exportar -->
        <button
          title="Exportar logs"
          class="rounded px-2 py-1 text-xs text-gray-600 hover:bg-gray-100"
          @click="exportLogs"
        >
          💾 Exportar
        </button>
      </div>
    </template>

    <!-- Lista de logs -->
    <div
      ref="logsContainer"
      class="overflow-y-auto font-mono text-xs"
      :style="{ maxHeight: maxHeight }"
    >
      <!-- Mensagem quando não há logs -->
      <div
        v-if="logs.length === 0"
        class="flex items-center justify-center p-8 text-gray-400"
      >
        <div class="text-center">
          <div class="mb-2 text-3xl">📊</div>
          <div>Aguardando métricas...</div>
          <div class="mt-1 text-xs">Navegue pela aplicação para gerar métricas</div>
        </div>
      </div>

      <!-- Logs -->
      <div
        v-for="(log, index) in logs"
        :key="`${log.timestamp.getTime()}-${index}`"
        class="border-b border-gray-100 px-4 py-2 hover:bg-gray-50"
      >
        <!-- Linha 1: Timestamp e emoji -->
        <div class="flex items-center gap-2">
          <span class="text-gray-400">
            {{ formatTime(log.timestamp) }}
          </span>
          <span :class="getColorClass(log.message)">
            {{ extractEmoji(log.message) }}
          </span>
        </div>

        <!-- Linha 2: Mensagem -->
        <div class="ml-20 text-gray-700">
          {{ removeEmoji(log.message) }}
        </div>

        <!-- Linha 3: Dados adicionais (se houver) -->
        <div
          v-if="log.data"
          class="mt-1 ml-20 text-gray-500"
        >
          <div v-if="log.data.value">
            Valor: <span class="font-semibold">{{ log.data.value }}</span>
          </div>
          <div v-if="log.data.rating">
            Classificação: <span class="font-semibold">{{ log.data.rating }}</span>
          </div>
          <div v-if="log.data.url">
            URL: <span class="font-semibold">{{ log.data.url }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Footer com estatísticas -->
    <template #footer>
      <div class="flex items-center justify-between text-xs text-gray-500">
        <div>Total: {{ logs.length }} logs</div>
        <div>Limite: {{ maxLogs }} logs</div>
      </div>
    </template>
  </TorqCard>
</template>

<style scoped>
.web-vitals-log {
  font-family: "Courier New", Courier, monospace;
}
</style>
