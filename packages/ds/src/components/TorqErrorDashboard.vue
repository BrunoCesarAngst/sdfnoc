<script setup lang="ts">
/* eslint-disable vue/no-deprecated-filter */
import { computed, onUnmounted, ref } from "vue";
import { errorHandler, type ErrorCategory, type HandledError } from "../utils/error-handler";
import TorqBtn from "./TorqBtn.vue";
import TorqCard from "./TorqCard.vue";
import TorqChip from "./TorqChip.vue";
import TorqIcon from "./TorqIcon.vue";

export interface TorqErrorDashboardProps {
  /** Se o dashboard está visível */
  visible?: boolean;
  /** Se deve atualizar automaticamente */
  autoRefresh?: boolean;
  /** Intervalo de atualização (ms) */
  refreshInterval?: number;
}

const props = withDefaults(defineProps<TorqErrorDashboardProps>(), {
  visible: true,
  autoRefresh: true,
  refreshInterval: 2000,
});

const emit = defineEmits<{
  close: [];
  "error-selected": [error: HandledError];
}>();

const errors = ref<readonly HandledError[]>([]);
const selectedError = ref<HandledError | null>(null);
const filterCategory = ref<ErrorCategory | "all">("all");
const searchQuery = ref("");

// Atualizar lista de erros
const updateErrors = () => {
  errors.value = errorHandler.getErrors();
};

// Função para gerar uma chave única de um erro (para identificar duplicatas)
// Usa apenas as propriedades que definem se o erro é o mesmo, ignorando timestamp
function getErrorKey(error: HandledError): string {
  const category = error.category || "unknown";
  const technicalMessage = (error.technicalMessage || "").trim();

  // Para erros de componente, focar na mensagem técnica e categoria
  // Ignorar source/action para agrupar melhor erros similares
  // Isso permite agrupar erros do mesmo tipo mesmo que venham de contextos ligeiramente diferentes
  const normalizedMessage = technicalMessage
    .toLowerCase()
    .replace(/\s+/g, " ") // Normalizar espaços
    .trim();

  // Criar chave normalizada focando na mensagem técnica e categoria
  // Isso agrupa erros com a mesma mensagem técnica, mesmo que tenham contextos diferentes
  return `${category}|${normalizedMessage}`;
}

// Interface para erro agrupado com contador
interface GroupedError {
  error: HandledError;
  count: number;
  occurrences: HandledError[];
}

// Filtrar e agrupar erros duplicados
const filteredErrors = computed(() => {
  let result = [...errors.value];

  // Filtrar por categoria
  if (filterCategory.value !== "all") {
    result = result.filter((e) => e.category === filterCategory.value);
  }

  // Filtrar por busca
  if (searchQuery.value.trim()) {
    const query = searchQuery.value.toLowerCase();
    result = result.filter(
      (e) =>
        e.userMessage.toLowerCase().includes(query) ||
        e.technicalMessage.toLowerCase().includes(query) ||
        e.context.source?.toLowerCase().includes(query) ||
        e.context.action?.toLowerCase().includes(query),
    );
  }

  // Agrupar erros duplicados
  const errorMap = new Map<string, GroupedError>();

  result.forEach((error) => {
    const key = getErrorKey(error);
    const existing = errorMap.get(key);

    if (existing) {
      // Erro duplicado: incrementar contador e atualizar se for mais recente
      existing.count++;
      existing.occurrences.push(error);
      // Manter o erro mais recente como representante
      if (error.timestamp.getTime() > existing.error.timestamp.getTime()) {
        existing.error = error;
      }
    } else {
      // Novo erro: criar grupo
      errorMap.set(key, {
        error,
        count: 1,
        occurrences: [error],
      });
    }
  });

  // Converter para array e ordenar por timestamp (mais recente primeiro)
  return Array.from(errorMap.values()).sort(
    (a, b) => b.error.timestamp.getTime() - a.error.timestamp.getTime(),
  );
});

// Agrupar erros sem filtros (para estatísticas)
const groupedErrorsForStats = computed(() => {
  const errorMap = new Map<string, GroupedError>();

  errors.value.forEach((error) => {
    const key = getErrorKey(error);
    const existing = errorMap.get(key);

    if (existing) {
      existing.count++;
      existing.occurrences.push(error);
      if (error.timestamp.getTime() > existing.error.timestamp.getTime()) {
        existing.error = error;
      }
    } else {
      errorMap.set(key, {
        error,
        count: 1,
        occurrences: [error],
      });
    }
  });

  return Array.from(errorMap.values());
});

// Estatísticas baseadas nos erros agrupados (não duplicados)
const stats = computed(() => {
  // Usar os erros agrupados para calcular estatísticas
  const groupedErrors = groupedErrorsForStats.value;
  const total = groupedErrors.length;
  const totalOccurrences = groupedErrors.reduce((sum, g) => sum + g.count, 0);

  const byCategory: Record<ErrorCategory, number> = {
    format: 0,
    validation: 0,
    component: 0,
    network: 0,
    unknown: 0,
  };

  // Contar por categoria usando os erros agrupados
  groupedErrors.forEach((groupedError) => {
    const category = groupedError.error.category;
    if (category && category in byCategory) {
      byCategory[category] += groupedError.count; // Soma as ocorrências
    } else {
      byCategory.unknown += groupedError.count;
    }
  });

  return {
    total, // Total de grupos únicos
    totalOccurrences, // Total de ocorrências (incluindo duplicatas)
    byCategory,
  };
});

// Categorias formatadas para os chips (garantir que sempre temos strings válidas)
const categoryChips = computed(() => {
  return Object.entries(stats.value.byCategory)
    .filter(([category]) => category && typeof category === "string")
    .map(([category, count]) => {
      const safeCategory = (category || "unknown") as ErrorCategory;
      const safeLabel = String(category || "unknown").trim() || "unknown";
      const chipCount = Number(count) || 0;
      return {
        category: safeCategory,
        label: safeLabel,
        count: chipCount,
        displayText: `${safeCategory} (${chipCount})`,
      };
    });
});

// Cores por categoria
const categoryColors: Record<ErrorCategory, string> = {
  format: "bg-blue-100 text-blue-800",
  validation: "bg-yellow-100 text-yellow-800",
  component: "bg-red-100 text-red-800",
  network: "bg-orange-100 text-orange-800",
  unknown: "bg-gray-100 text-gray-800",
};

// Auto-refresh
let refreshIntervalId: number | null = null;

if (props.autoRefresh) {
  refreshIntervalId = window.setInterval(() => {
    updateErrors();
  }, props.refreshInterval);
}

// Atualizar inicialmente
updateErrors();

// Limpar intervalo ao desmontar
onUnmounted(() => {
  if (refreshIntervalId !== null) {
    clearInterval(refreshIntervalId);
  }
});

function handleClearAll() {
  errorHandler.clearErrors();
  updateErrors();
  selectedError.value = null;
}

function handleSelectError(error: HandledError) {
  selectedError.value = error;
  emit("error-selected", error);
}

function formatTimestamp(date: Date): string {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).format(date);
}
</script>

<template>
  <div
    v-if="visible"
    class="torq-error-dashboard fixed inset-0 z-[10000] flex items-center justify-center bg-black/50 p-3 sm:p-4"
  >
    <TorqCard class="torq-error-dashboard-card flex w-full max-w-6xl flex-col">
      <!-- Header -->
      <div
        class="flex flex-col gap-3 border-b p-3 sm:flex-row sm:items-center sm:justify-between sm:p-4"
      >
        <div class="flex min-w-0 flex-1 items-center gap-2 sm:gap-3">
          <TorqIcon
            icon="mdi:alert-circle"
            size="24"
            class="flex-shrink-0 text-red-600"
          />
          <div class="min-w-0 flex-1">
            <h2 class="text-fluid-lg sm:text-fluid-xl truncate font-semibold">
              Dashboard de Erros
            </h2>
            <p class="text-xs text-gray-600 sm:text-sm">
              {{ stats.total }} erro(s) único(s) • {{ stats.totalOccurrences }} ocorrência(s)
              total(is)
            </p>
          </div>
        </div>
        <div class="flex flex-shrink-0 items-center gap-2">
          <TorqBtn
            variant="secondary"
            size="sm"
            @click="updateErrors"
          >
            <TorqIcon
              icon="mdi:refresh"
              size="16"
            />
            Atualizar
          </TorqBtn>
          <TorqBtn
            variant="danger"
            size="sm"
            @click="handleClearAll"
          >
            Limpar Todos
          </TorqBtn>
          <TorqBtn
            variant="ghost"
            size="sm"
            @click="emit('close')"
          >
            <TorqIcon
              icon="mdi:close"
              size="16"
            />
          </TorqBtn>
        </div>
      </div>

      <!-- Stats -->
      <div class="border-b bg-gray-50 p-3 sm:p-4">
        <div class="flex flex-wrap gap-2">
          <TorqChip
            label="Todos"
            :variant="filterCategory === 'all' ? 'primary' : 'default'"
            @click="filterCategory = 'all'"
          >
            Todos ({{ stats.totalOccurrences }})
          </TorqChip>
          <TorqChip
            v-for="chip in categoryChips"
            :key="chip.category"
            :label="chip.label || String(chip.category) || 'unknown'"
            :variant="
              (filterCategory === chip.category ? 'primary' : 'default') as 'primary' | 'default'
            "
            :class="categoryColors[chip.category] || categoryColors.unknown"
            @click="filterCategory = chip.category"
          >
            {{ chip.displayText }}
          </TorqChip>
        </div>
      </div>

      <!-- Search -->
      <div class="border-b p-3 sm:p-4">
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Buscar erros..."
          class="focus:ring-primary-500 w-full rounded-md border px-3 py-2 text-sm focus:ring-2 focus:outline-none sm:text-base"
        />
      </div>

      <!-- Content -->
      <div class="flex-1 overflow-auto p-3 sm:p-4">
        <div
          v-if="filteredErrors.length === 0"
          class="py-8 text-center text-gray-500"
        >
          <TorqIcon
            icon="mdi:check-circle"
            size="48"
            class="mx-auto mb-2 text-green-500"
          />
          <p>Nenhum erro encontrado</p>
        </div>

        <div
          v-else
          class="space-y-2"
        >
          <div
            v-for="(groupedError, index) in filteredErrors"
            :key="`${groupedError.error.timestamp.getTime()}-${groupedError.count}-${index}`"
            :class="[
              'relative cursor-pointer rounded-lg border p-3 transition-colors sm:p-4',
              selectedError?.timestamp === groupedError.error.timestamp
                ? 'border-primary-500 bg-primary-50'
                : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50',
            ]"
            @click="handleSelectError(groupedError.error)"
          >
            <!-- Badge de repetições no topo direito -->
            <div
              v-if="groupedError.count > 1"
              class="torq-error-badge pointer-events-none absolute top-1.5 right-1.5 z-10 flex h-5 min-w-[20px] items-center justify-center rounded-full border-2 border-white bg-red-500 px-1 text-xs font-bold text-white shadow-lg sm:top-2 sm:right-2 sm:h-6 sm:min-w-[24px] sm:px-1.5"
              :title="`Este erro ocorreu ${groupedError.count} vezes`"
            >
              {{ groupedError.count > 99 ? "99+" : groupedError.count }}
            </div>

            <div class="flex items-start justify-between gap-4">
              <div class="min-w-0 flex-1">
                <div class="mb-2 flex items-center gap-2">
                  <TorqChip
                    :label="groupedError.error.category || 'unknown'"
                    :class="categoryColors[groupedError.error.category] || categoryColors.unknown"
                    size="sm"
                  >
                    {{ groupedError.error.category || "unknown" }}
                  </TorqChip>
                  <span class="text-xs text-gray-500">
                    {{ formatTimestamp(groupedError.error.timestamp) }}
                  </span>
                </div>
                <p class="mb-1 font-semibold">{{ groupedError.error.userMessage }}</p>
                <p class="mb-2 text-sm text-gray-600">
                  {{ groupedError.error.technicalMessage }}
                </p>
                <div class="flex flex-wrap gap-2 text-xs text-gray-500">
                  <span v-if="groupedError.error.context.source">
                    <TorqIcon
                      icon="mdi:source-branch"
                      size="14"
                    />
                    {{ groupedError.error.context.source }}
                  </span>
                  <span v-if="groupedError.error.context.action">
                    <TorqIcon
                      icon="mdi:play"
                      size="14"
                    />
                    {{ groupedError.error.context.action }}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Selected Error Details -->
      <div
        v-if="selectedError"
        class="border-t bg-gray-50 p-3 sm:p-4"
      >
        <h3 class="text-fluid-base sm:text-fluid-lg mb-2 font-semibold">Detalhes do Erro</h3>
        <div class="space-y-2 text-xs sm:text-sm">
          <div><strong>Categoria:</strong> {{ selectedError.category }}</div>
          <div>
            <strong>Mensagem Técnica:</strong>
            <pre class="mt-1 overflow-auto rounded border bg-white p-2 text-xs">{{
              selectedError.technicalMessage
            }}</pre>
          </div>
          <div>
            <strong>Contexto:</strong>
            <pre class="mt-1 overflow-auto rounded border bg-white p-2 text-xs">{{
              JSON.stringify(selectedError.context, null, 2)
            }}</pre>
          </div>
          <div v-if="selectedError.originalError instanceof Error">
            <strong>Erro Original:</strong>
            <pre class="mt-1 overflow-auto rounded border bg-white p-2 text-xs">{{
              selectedError.originalError.stack || selectedError.originalError.message
            }}</pre>
          </div>
        </div>
      </div>
    </TorqCard>
  </div>
</template>

<style scoped>
.torq-error-dashboard {
  backdrop-filter: blur(4px);
}

.torq-error-dashboard-card {
  max-height: 90dvh;
}

.torq-error-badge {
  line-height: 1;
  position: absolute;
}
</style>
