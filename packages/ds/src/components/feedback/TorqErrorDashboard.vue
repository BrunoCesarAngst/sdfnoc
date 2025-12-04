<script setup lang="ts">
/* eslint-disable vue/no-deprecated-filter */
import { computed, onMounted, onUnmounted, ref, watch } from "vue";
import { errorHandler, type ErrorCategory, type HandledError } from "@/utils/error";
import TorqBtn from "@/components/base/TorqBtn.vue";
import TorqCard from "@/components/layout/TorqCard.vue";
import TorqChip from "@/components/utility/TorqChip.vue";
import TorqIcon from "@/components/base/TorqIcon.vue";
import { errorDashboardRecipe } from "@/recipes/feedback/error-dashboard";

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

// Classes CSS geradas pelo recipe (ponto único de verdade)
const recipe = errorDashboardRecipe();

// Auto-refresh
let refreshIntervalId: number | null = null;

if (props.autoRefresh) {
  refreshIntervalId = window.setInterval(() => {
    updateErrors();
  }, props.refreshInterval);
}

// Atualizar inicialmente
updateErrors();

// Fechar com ESC
function handleEscapeKey(event: KeyboardEvent): void {
  if (event.key === "Escape" && props.visible) {
    emit("close");
  }
}

// Bloquear scroll do body quando visível
watch(
  () => props.visible,
  (isVisible) => {
    if (isVisible) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  },
  { immediate: true },
);

onMounted(() => {
  document.addEventListener("keydown", handleEscapeKey);
});

// Limpar intervalo ao desmontar
onUnmounted(() => {
  if (refreshIntervalId !== null) {
    clearInterval(refreshIntervalId);
  }
  document.removeEventListener("keydown", handleEscapeKey);
  document.body.style.overflow = "";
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
  <Teleport to="body">
    <div
      v-if="visible"
      :class="recipe.overlay"
      @click.self="emit('close')"
    >
      <TorqCard :class="recipe.card">
        <!-- Header Sticky -->
        <div :class="recipe.header">
          <div :class="recipe.headerContent">
            <TorqIcon
              icon="mdi:alert-circle"
              size="20"
              :class="recipe.headerIcon.join(' ')"
            />
            <div class="min-w-0 flex-1">
              <h2 :class="recipe.headerTitle">Dashboard de Erros</h2>
              <p :class="recipe.headerSubtitle">
                {{ stats.total }} único(s) • {{ stats.totalOccurrences }} total(is)
              </p>
            </div>
          </div>
          <div :class="recipe.headerActions">
            <TorqBtn
              variant="secondary"
              size="sm"
              @click="updateErrors"
            >
              <TorqIcon
                icon="mdi:refresh"
                size="16"
              />
              <span class="hidden sm:inline">Atualizar</span>
            </TorqBtn>
            <TorqBtn
              variant="danger"
              size="sm"
              @click="handleClearAll"
            >
              <span class="hidden sm:inline">Limpar</span>
              <span class="sm:hidden">Limpar</span>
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

        <!-- Filtros e Busca - Layout Compacto -->
        <div :class="recipe.filtersContainer">
          <!-- Filtros de Categoria - Scroll Horizontal -->
          <div :class="recipe.filtersScroll">
            <TorqChip
              label="Todos"
              :variant="filterCategory === 'all' ? 'primary' : 'default'"
              size="sm"
              :class="recipe.filtersChip"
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
              :class="[
                ...(recipe.categoryColors[chip.category] || recipe.categoryColors.unknown),
                'flex-shrink-0',
              ]"
              size="sm"
              @click="filterCategory = chip.category"
            >
              {{ chip.displayText }}
            </TorqChip>
          </div>

          <!-- Busca -->
          <div :class="recipe.searchContainer">
            <input
              v-model="searchQuery"
              type="text"
              placeholder="Buscar..."
              :class="recipe.searchInput"
            />
          </div>
        </div>

        <!-- Content Area - Grid Layout quando há erro selecionado -->
        <div :class="recipe.contentArea">
          <!-- Lista de Erros -->
          <div :class="[...recipe.errorList, ...(selectedError ? recipe.errorListWithBorder : [])]">
            <div
              v-if="filteredErrors.length === 0"
              :class="recipe.emptyState"
            >
              <TorqIcon
                icon="mdi:check-circle"
                size="40"
                :class="recipe.emptyStateIcon.join(' ')"
              />
              <p :class="recipe.emptyStateText">Nenhum erro encontrado</p>
            </div>

            <div
              v-else
              :class="recipe.errorListContainer"
            >
              <div
                v-for="(groupedError, index) in filteredErrors"
                :key="`${groupedError.error.timestamp.getTime()}-${groupedError.count}-${index}`"
                :class="[
                  ...recipe.errorItem,
                  selectedError?.timestamp === groupedError.error.timestamp
                    ? recipe.errorItemActive
                    : recipe.errorItemHover,
                ]"
                @click="handleSelectError(groupedError.error)"
              >
                <!-- Badge de repetições -->
                <div
                  v-if="groupedError.count > 1"
                  :class="recipe.badge"
                  :title="`Este erro ocorreu ${groupedError.count} vezes`"
                >
                  {{ groupedError.count > 99 ? "99+" : groupedError.count }}
                </div>

                <div :class="recipe.errorItemContent">
                  <TorqChip
                    :label="groupedError.error.category || 'unknown'"
                    :class="[
                      recipe.categoryColors[groupedError.error.category] ||
                        recipe.categoryColors.unknown,
                      recipe.filtersChip,
                    ]"
                    size="sm"
                  >
                    {{ groupedError.error.category || "unknown" }}
                  </TorqChip>
                  <div class="min-w-0 flex-1">
                    <p :class="recipe.errorItemTitle">
                      {{ groupedError.error.userMessage }}
                    </p>
                    <p :class="recipe.errorItemSubtitle">
                      {{ groupedError.error.technicalMessage }}
                    </p>
                    <div :class="recipe.errorItemMeta">
                      <span :class="recipe.errorItemMetaItem">
                        {{ formatTimestamp(groupedError.error.timestamp) }}
                      </span>
                      <span
                        v-if="groupedError.error.context.source"
                        :class="recipe.errorItemMetaSource"
                      >
                        <TorqIcon
                          icon="mdi:source-branch"
                          size="12"
                        />
                        <span class="truncate">{{ groupedError.error.context.source }}</span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Painel de Detalhes - Sidebar -->
          <div
            v-if="selectedError"
            :class="recipe.detailsPanel"
          >
            <div :class="recipe.detailsHeader">
              <h3 :class="recipe.detailsTitle">Detalhes do Erro</h3>
              <TorqBtn
                variant="ghost"
                size="sm"
                @click="selectedError = null"
              >
                <TorqIcon
                  icon="mdi:close"
                  size="16"
                />
              </TorqBtn>
            </div>
            <div class="text-fg-secondary flex-1 space-y-3 overflow-y-auto text-xs sm:text-sm">
              <div>
                <strong class="text-fg mb-1 block text-xs font-semibold tracking-wide uppercase">
                  Categoria
                </strong>
                <TorqChip
                  :label="selectedError.category || 'unknown'"
                  :class="
                    recipe.categoryColors[selectedError.category] || recipe.categoryColors.unknown
                  "
                  size="sm"
                >
                  {{ selectedError.category }}
                </TorqChip>
              </div>
              <div>
                <strong class="text-fg mb-1 block text-xs font-semibold tracking-wide uppercase">
                  Mensagem Técnica
                </strong>
                <pre
                  class="border-border bg-bg text-fg mt-1 max-h-32 overflow-auto rounded border p-2 font-mono text-xs"
                  >{{ selectedError.technicalMessage }}</pre
                >
              </div>
              <div>
                <strong class="text-fg mb-1 block text-xs font-semibold tracking-wide uppercase">
                  Contexto
                </strong>
                <pre
                  class="border-border bg-bg text-fg mt-1 max-h-32 overflow-auto rounded border p-2 font-mono text-xs"
                  >{{ JSON.stringify(selectedError.context, null, 2) }}</pre
                >
              </div>
              <div v-if="selectedError.originalError instanceof Error">
                <strong class="text-fg mb-1 block text-xs font-semibold tracking-wide uppercase">
                  Erro Original
                </strong>
                <pre
                  class="border-border bg-bg text-fg mt-1 max-h-40 overflow-auto rounded border p-2 font-mono text-xs"
                  >{{
                    selectedError.originalError.stack || selectedError.originalError.message
                  }}</pre
                >
              </div>
            </div>
          </div>
        </div>
      </TorqCard>
    </div>
  </Teleport>
</template>

<style scoped>
/* Container do dashboard deve começar abaixo do header com espaçamento de 2rem */
.torq-error-dashboard {
  backdrop-filter: blur(4px);
  top: calc(var(--size-header-height, 4rem) + 2rem);
  right: 0;
  bottom: 0;
  left: 0;
  /* z-index: 9998 - abaixo do header (9999) */
}

.torq-error-dashboard-card {
  height: calc(100vh - var(--size-header-height, 4rem) - 3rem);
  max-height: calc(100vh - var(--size-header-height, 4rem) - 3rem);
  max-width: calc(100vw - 1rem);
}

@media (min-width: 640px) {
  .torq-error-dashboard-card {
    height: calc(100vh - var(--size-header-height, 4rem) - 4rem);
    max-height: calc(100vh - var(--size-header-height, 4rem) - 4rem);
    max-width: calc(100vw - 2rem);
  }
}

.torq-error-dashboard-header {
  backdrop-filter: blur(8px);
  background-color: rgba(var(--bg-rgb, 255, 255, 255), 0.98);
  position: sticky;
  top: 0;
  z-index: 40;
}

.dark .torq-error-dashboard-header {
  background-color: rgba(var(--bg-rgb, 17, 24, 39), 0.98);
}

.torq-error-list {
  scrollbar-width: thin;
  scrollbar-color: rgba(156, 163, 175, 0.5) transparent;
}

.torq-error-list::-webkit-scrollbar {
  width: 6px;
}

.torq-error-list::-webkit-scrollbar-track {
  background: transparent;
}

.torq-error-list::-webkit-scrollbar-thumb {
  background-color: rgba(156, 163, 175, 0.5);
  border-radius: 3px;
}

.torq-error-list::-webkit-scrollbar-thumb:hover {
  background-color: rgba(156, 163, 175, 0.7);
}

.torq-error-details {
  scrollbar-width: thin;
  scrollbar-color: rgba(156, 163, 175, 0.5) transparent;
}

.torq-error-details::-webkit-scrollbar {
  width: 6px;
}

.torq-error-details::-webkit-scrollbar-track {
  background: transparent;
}

.torq-error-details::-webkit-scrollbar-thumb {
  background-color: rgba(156, 163, 175, 0.5);
  border-radius: 3px;
}

.torq-error-details::-webkit-scrollbar-thumb:hover {
  background-color: rgba(156, 163, 175, 0.7);
}

.torq-error-badge {
  line-height: 1;
  position: absolute;
}

/* Line clamp utilities */
.line-clamp-1 {
  display: -webkit-box;
  -webkit-line-clamp: 1;
  line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>
