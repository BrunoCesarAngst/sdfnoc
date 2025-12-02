<script setup lang="ts">
/* eslint-disable no-console */
import { ref, computed } from "vue";
import {
  TorqCard,
  TorqBtn,
  TorqSection,
  TorqChip,
  TorqIcon,
  logger,
  type LogLevel,
} from "@torq/ds";

interface ArgDetail {
  type: string;
  value: unknown;
  stringified?: string;
}

interface LogEntry {
  level: LogLevel;
  message: string;
  args: ArgDetail[];
  timestamp: Date;
  stack?: string;
  error?: Error | unknown;
  id: string;
}

const logMessages = ref<LogEntry[]>([]);
const isEnabled = ref(true);
const minLevel = ref<LogLevel>("debug");
const productionHandlerActive = ref(false);
const filterLevel = ref<LogLevel | "all">("all");
const searchQuery = ref("");
const expandedLogs = ref<Set<string>>(new Set());

// Função para serializar argumentos de forma inteligente
const serializeArgs = (args: unknown[]): string => {
  return args
    .map((arg) => {
      if (arg === null) return "null";
      if (arg === undefined) return "undefined";
      if (typeof arg === "string") return arg;
      if (typeof arg === "number" || typeof arg === "boolean") return String(arg);
      if (arg instanceof Error) {
        return `${arg.name}: ${arg.message}`;
      }
      if (typeof arg === "object") {
        try {
          return JSON.stringify(arg, null, 2);
        } catch {
          return String(arg);
        }
      }
      return String(arg);
    })
    .join(" ");
};

// Função para extrair informações detalhadas de um argumento
const extractDetails = (arg: unknown): ArgDetail => {
  if (arg === null) return { type: "null", value: null };
  if (arg === undefined) return { type: "undefined", value: undefined };
  if (arg instanceof Error) {
    return {
      type: "Error",
      value: {
        name: arg.name,
        message: arg.message,
        stack: arg.stack,
      },
      stringified: JSON.stringify(
        {
          name: arg.name,
          message: arg.message,
          stack: arg.stack,
        },
        null,
        2,
      ),
    };
  }
  if (typeof arg === "object") {
    try {
      return {
        type: arg?.constructor?.name || "Object",
        value: arg,
        stringified: JSON.stringify(arg, null, 2),
      };
    } catch {
      return { type: "Object", value: arg, stringified: String(arg) };
    }
  }
  return { type: typeof arg, value: arg };
};

// Capturar logs do console
const originalConsole = {
  debug: console.debug,
  info: console.info,
  warn: console.warn,
  error: console.error,
};

const captureLogs = () => {
  console.debug = (...args: unknown[]) => {
    const entry: LogEntry = {
      level: "debug",
      message: serializeArgs(args),
      args: args.map(extractDetails),
      timestamp: new Date(),
      id: `${Date.now()}-${Math.random()}`,
    };
    logMessages.value.push(entry);
    originalConsole.debug(...args);
  };

  console.info = (...args: unknown[]) => {
    const entry: LogEntry = {
      level: "info",
      message: serializeArgs(args),
      args: args.map(extractDetails),
      timestamp: new Date(),
      id: `${Date.now()}-${Math.random()}`,
    };
    logMessages.value.push(entry);
    originalConsole.info(...args);
  };

  console.warn = (...args: unknown[]) => {
    const error = args.find((arg) => arg instanceof Error);
    const entry: LogEntry = {
      level: "warn",
      message: serializeArgs(args),
      args: args.map(extractDetails),
      timestamp: new Date(),
      error,
      stack: error instanceof Error ? error.stack : undefined,
      id: `${Date.now()}-${Math.random()}`,
    };
    logMessages.value.push(entry);
    originalConsole.warn(...args);
  };

  console.error = (...args: unknown[]) => {
    const error = args.find((arg) => arg instanceof Error);
    const entry: LogEntry = {
      level: "error",
      message: serializeArgs(args),
      args: args.map(extractDetails),
      timestamp: new Date(),
      error,
      stack: error instanceof Error ? error.stack : undefined,
      id: `${Date.now()}-${Math.random()}`,
    };
    logMessages.value.push(entry);
    originalConsole.error(...args);
  };
};

captureLogs();

const testDebug = () => {
  logger.debug("Mensagem de debug", {
    data: "test",
    nested: {
      value: 123,
      array: [1, 2, 3],
    },
  });
};

const testInfo = () => {
  logger.info("Mensagem de informação", {
    user: { id: 1, name: "João" },
    action: "login",
  });
};

const testWarn = () => {
  logger.warn("Mensagem de aviso", {
    warning: "Validação falhou",
    fields: ["email", "password"],
  });
};

const testError = () => {
  const error = new Error("Test error");
  error.stack = `Error: Test error
    at testError (LoggerPage.vue:77)
    at HTMLButtonElement.onClick (LoggerPage.vue:176)
    at callWithErrorHandling (runtime-core.esm-bundler.js:154)`;
  logger.error("Mensagem de erro", error, {
    context: {
      userId: 123,
      action: "checkout",
    },
  });
};

const updateConfig = () => {
  logger.configure({
    enabled: isEnabled.value,
    minLevel: minLevel.value,
    productionHandler: productionHandlerActive.value
      ? (level, message) => {
          logMessages.value.push({
            level,
            message: `[Production Handler] ${message}`,
            args: [],
            timestamp: new Date(),
            id: `${Date.now()}-${Math.random()}`,
          });
        }
      : undefined,
  });
};

const clearLogs = () => {
  logMessages.value = [];
  expandedLogs.value.clear();
};

const toggleExpand = (id: string) => {
  if (expandedLogs.value.has(id)) {
    expandedLogs.value.delete(id);
  } else {
    expandedLogs.value.add(id);
  }
};

const formatTimestamp = (date: Date): string => {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    fractionalSecondDigits: 3,
  } as Intl.DateTimeFormatOptions).format(date);
};

const formatRelativeTime = (date: Date): string => {
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const seconds = Math.floor(diff / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);

  if (seconds < 60) return `${seconds}s atrás`;
  if (minutes < 60) return `${minutes}min atrás`;
  if (hours < 24) return `${hours}h atrás`;
  return formatTimestamp(date);
};

// Filtrar logs
const filteredLogs = computed(() => {
  let result = [...logMessages.value];

  // Filtrar por nível
  if (filterLevel.value !== "all") {
    result = result.filter((log) => log.level === filterLevel.value);
  }

  // Filtrar por busca
  if (searchQuery.value.trim()) {
    const query = searchQuery.value.toLowerCase();
    result = result.filter(
      (log) =>
        log.message.toLowerCase().includes(query) ||
        log.stack?.toLowerCase().includes(query) ||
        JSON.stringify(log.args).toLowerCase().includes(query),
    );
  }

  // Ordenar por timestamp (mais recente primeiro)
  return result.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
});

// Estatísticas
const stats = computed(() => {
  const total = logMessages.value.length;
  const byLevel: Record<LogLevel, number> = {
    debug: 0,
    info: 0,
    warn: 0,
    error: 0,
  };

  logMessages.value.forEach((log) => {
    byLevel[log.level]++;
  });

  return { total, byLevel };
});

const levelColors: Record<LogLevel, string> = {
  debug: "bg-bg-secondary text-fg border-border",
  info: "bg-info-50 text-info-700 border-info-200",
  warn: "bg-warning-50 text-warning-700 border-warning-200",
  error: "bg-error-50 text-error-700 border-error-200",
};

const levelIcons: Record<LogLevel, string> = {
  debug: "mdi:bug",
  info: "mdi:information",
  warn: "mdi:alert",
  error: "mdi:alert-circle",
};

const exportLogs = () => {
  const data = JSON.stringify(logMessages.value, null, 2);
  const blob = new window.Blob([data], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `logs-${new Date().toISOString()}.json`;
  a.click();
  URL.revokeObjectURL(url);
};
</script>

<template>
  <div class="space-y-6">
    <TorqSection>
      <h1 class="mb-2 text-3xl font-bold">Sistema de Logging</h1>
      <p class="text-fg-secondary">
        Sistema de logging condicional que mostra logs apenas em desenvolvimento e pode ser
        integrado com serviços de monitoramento em produção.
      </p>
    </TorqSection>

    <TorqCard>
      <h2 class="mb-4 text-xl font-semibold">Configuração</h2>
      <div class="space-y-4">
        <div class="flex items-center gap-4">
          <label class="flex items-center gap-2">
            <input
              v-model="isEnabled"
              type="checkbox"
              class="rounded"
              @change="updateConfig"
            />
            <span>Habilitado</span>
          </label>
        </div>

        <div>
          <label class="mb-2 block text-sm font-medium">Nível Mínimo</label>
          <select
            v-model="minLevel"
            class="border-border bg-bg text-fg focus:ring-primary-500 rounded-md border px-3 py-2 focus:ring-2 focus:outline-none"
            @change="updateConfig"
          >
            <option value="debug">Debug</option>
            <option value="info">Info</option>
            <option value="warn">Warn</option>
            <option value="error">Error</option>
          </select>
        </div>

        <div class="flex items-center gap-4">
          <label class="flex items-center gap-2">
            <input
              v-model="productionHandlerActive"
              type="checkbox"
              class="rounded"
              @change="updateConfig"
            />
            <span>Handler de Produção Ativo</span>
          </label>
        </div>

        <TorqBtn
          variant="primary"
          size="sm"
          @click="updateConfig"
        >
          Aplicar Configuração
        </TorqBtn>
      </div>
    </TorqCard>

    <TorqCard>
      <h2 class="mb-4 text-xl font-semibold">Testar Logs</h2>
      <div class="flex flex-wrap gap-2">
        <TorqBtn
          variant="primary"
          size="sm"
          @click="testDebug"
        >
          Debug
        </TorqBtn>
        <TorqBtn
          variant="primary"
          size="sm"
          @click="testInfo"
        >
          Info
        </TorqBtn>
        <TorqBtn
          variant="primary"
          size="sm"
          @click="testWarn"
        >
          Warn
        </TorqBtn>
        <TorqBtn
          variant="primary"
          size="sm"
          @click="testError"
        >
          Error
        </TorqBtn>
        <TorqBtn
          variant="secondary"
          size="sm"
          @click="clearLogs"
        >
          Limpar Logs
        </TorqBtn>
      </div>
    </TorqCard>

    <TorqCard>
      <div class="mb-4 flex items-center justify-between">
        <h2 class="text-xl font-semibold">Logs Capturados</h2>
        <div class="flex items-center gap-4">
          <span class="text-fg-secondary text-sm"> {{ stats.total }} mensagem(ns) </span>
          <TorqBtn
            variant="secondary"
            size="sm"
            @click="exportLogs"
          >
            <TorqIcon
              icon="mdi:download"
              size="16"
            />
            Exportar
          </TorqBtn>
        </div>
      </div>

      <!-- Filtros e Busca -->
      <div class="mb-4 space-y-3">
        <div class="flex flex-wrap gap-2">
          <TorqChip
            label="Todos"
            :variant="filterLevel === 'all' ? 'primary' : 'default'"
            @click="filterLevel = 'all'"
          >
            Todos ({{ stats.total }})
          </TorqChip>
          <TorqChip
            v-for="(count, level) in stats.byLevel"
            :key="level"
            :label="String(level)"
            :variant="filterLevel === level ? 'primary' : 'default'"
            :class="levelColors[level as LogLevel]"
            @click="filterLevel = level as LogLevel"
          >
            {{ level }} ({{ count }})
          </TorqChip>
        </div>
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Buscar nos logs..."
          class="border-border bg-bg text-fg focus:ring-primary-500 w-full rounded-md border px-3 py-2 focus:ring-2 focus:outline-none"
        />
      </div>

      <!-- Lista de Logs -->
      <div class="max-h-[600px] space-y-2 overflow-y-auto">
        <div
          v-for="log in filteredLogs"
          :key="log.id"
          :class="[
            'cursor-pointer rounded-lg border p-4 text-sm transition-all',
            levelColors[log.level],
            expandedLogs.has(log.id) ? 'shadow-md' : 'hover:shadow-sm',
          ]"
          @click="toggleExpand(log.id)"
        >
          <!-- Cabeçalho do Log -->
          <div class="mb-2 flex items-start justify-between gap-4">
            <div class="flex min-w-0 flex-1 items-center gap-2">
              <TorqIcon
                :icon="levelIcons[log.level]"
                size="20"
                :class="[
                  log.level === 'error' ? 'text-error-600' : '',
                  log.level === 'warn' ? 'text-warning-600' : '',
                  log.level === 'info' ? 'text-info-600' : '',
                  log.level === 'debug' ? 'text-fg-secondary' : '',
                ]"
              />
              <TorqChip
                :label="log.level"
                :variant="
                  log.level === 'error'
                    ? 'danger'
                    : log.level === 'warn'
                      ? 'warning'
                      : log.level === 'info'
                        ? 'info'
                        : 'default'
                "
                size="sm"
              >
                {{ log.level.toUpperCase() }}
              </TorqChip>
              <span class="flex-1 truncate font-mono text-xs opacity-75">
                {{ log.message }}
              </span>
            </div>
            <div class="flex flex-shrink-0 items-center gap-2">
              <span class="text-xs whitespace-nowrap opacity-75">
                {{ formatRelativeTime(log.timestamp) }}
              </span>
              <TorqIcon
                :icon="expandedLogs.has(log.id) ? 'mdi:chevron-up' : 'mdi:chevron-down'"
                size="16"
                class="opacity-50"
              />
            </div>
          </div>

          <!-- Detalhes Expandidos -->
          <div
            v-if="expandedLogs.has(log.id)"
            class="mt-3 space-y-3 border-t pt-3"
          >
            <!-- Timestamp Completo -->
            <div>
              <div class="mb-1 text-xs font-semibold opacity-75">Timestamp</div>
              <div class="font-mono text-xs">{{ formatTimestamp(log.timestamp) }}</div>
            </div>

            <!-- Mensagem Completa -->
            <div>
              <div class="mb-1 text-xs font-semibold opacity-75">Mensagem</div>
              <div class="bg-bg-secondary rounded p-2 font-mono text-xs break-words">
                {{ log.message }}
              </div>
            </div>

            <!-- Argumentos -->
            <div v-if="log.args && log.args.length > 0">
              <div class="mb-1 text-xs font-semibold opacity-75">
                Argumentos ({{ log.args.length }})
              </div>
              <div class="space-y-2">
                <div
                  v-for="(arg, index) in log.args"
                  :key="index"
                  class="bg-bg-secondary rounded p-3"
                >
                  <div class="mb-1 flex items-center gap-2">
                    <TorqChip
                      :label="String(arg.type)"
                      variant="default"
                      size="sm"
                    >
                      {{ arg.type }}
                    </TorqChip>
                    <span class="text-xs opacity-75">Argumento {{ index + 1 }}</span>
                  </div>
                  <pre
                    v-if="arg.stringified"
                    class="mt-2 overflow-x-auto font-mono text-xs"
                    >{{ arg.stringified }}</pre
                  >
                  <div
                    v-else
                    class="mt-2 font-mono text-xs"
                  >
                    {{ String(arg.value) }}
                  </div>
                </div>
              </div>
            </div>

            <!-- Stack Trace -->
            <div v-if="log.stack">
              <div class="mb-1 text-xs font-semibold opacity-75">Stack Trace</div>
              <pre
                class="bg-error-50 text-error-700 overflow-x-auto rounded p-3 font-mono text-xs whitespace-pre-wrap"
                >{{ log.stack }}</pre
              >
            </div>

            <!-- Erro Detalhado -->
            <div v-if="log.error && log.error instanceof Error">
              <div class="mb-1 text-xs font-semibold opacity-75">Detalhes do Erro</div>
              <div class="bg-error-50 text-error-700 space-y-1 rounded p-3">
                <div><strong>Nome:</strong> {{ log.error.name }}</div>
                <div><strong>Mensagem:</strong> {{ log.error.message }}</div>
                <div v-if="log.error.stack">
                  <strong>Stack:</strong>
                  <pre class="mt-1 overflow-x-auto font-mono text-xs whitespace-pre-wrap">{{
                    log.error.stack
                  }}</pre>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div
          v-if="filteredLogs.length === 0"
          class="text-fg-tertiary py-8 text-center"
        >
          <TorqIcon
            icon="mdi:information-outline"
            size="48"
            class="mx-auto mb-2 opacity-50"
          />
          <p v-if="searchQuery.trim()">Nenhum log encontrado para "{{ searchQuery }}"</p>
          <p v-else-if="filterLevel !== 'all'">Nenhum log do tipo "{{ filterLevel }}" encontrado</p>
          <p v-else>Nenhum log capturado ainda. Clique nos botões acima para gerar logs.</p>
        </div>
      </div>
    </TorqCard>
  </div>
</template>
// Teste hot reload Wed Nov 26 16:03:43 UTC 2025
