<script setup lang="ts">
import { computed, ref } from "vue";
import { useTorqDataTable, type DataTableColumn, type UseTorqDataTableProps } from "@/composables/data-display/useTorqDataTable";
import { dataTableRecipe } from "@/recipes/data-display/data-table";
import TorqSkeletonTable from "@/components/skeleton/TorqSkeletonTable.vue";

defineOptions({ name: "TorqDataTable" });

interface Props extends UseTorqDataTableProps {
  /** Altura da tabela em pixels (padrão: 600) */
  height?: number;
  /** Altura de cada linha em pixels (padrão: 40) */
  rowHeight?: number;
  /** Chave única para identificar cada item (padrão: "id") */
  itemKey?: string;
  /** Se a tabela permite seleção de linhas (padrão: false) */
  selectable?: boolean;
  /** Se a tabela está em estado de carregamento (padrão: false) */
  loading?: boolean;
  /** Se deve ocultar a barra de ferramentas (padrão: false) */
  hideToolbar?: boolean;
  /** Se deve ocultar o campo de busca (padrão: false) */
  hideSearch?: boolean;
  /** Se deve ocultar o seletor de colunas (padrão: false) */
  hideColumnSelector?: boolean;
  /** Se deve ocultar o rodapé (padrão: false) */
  hideFooter?: boolean;
  /** Página atual (padrão: 1) */
  page?: number;
  /** Itens por página (padrão: 50) */
  itemsPerPage?: number;
  /** Total de itens (usado em modo server-side) (padrão: 0) */
  totalItems?: number;
  /** Se a paginação é gerenciada pelo servidor (padrão: false) */
  serverSide?: boolean;
  /** Se deve ocultar a paginação (padrão: false) */
  hidePagination?: boolean;
  /** Array de chaves de linhas expandidas */
  expanded?: readonly (string | number)[];
  /** Classe CSS para cada item (pode ser string ou função) */
  itemClass?: string | ((item: unknown) => string);
  /** Estilo CSS para cada item (pode ser string, objeto ou função) */
  itemStyle?: string | Record<string, string> | ((item: unknown) => Record<string, string>);
  /** Se a tabela deve usar modo denso (linhas menores) (padrão: false) */
  dense?: boolean;
  /** Coluna(s) para agrupamento */
  groupBy?: string | readonly string[];
  /** Ordem de agrupamento (descendente) */
  groupDesc?: readonly boolean[];
  /** Se permite ordenação múltipla (padrão: false) */
  multiSort?: boolean;
  /** Modo de seleção "Selecionar Tudo" - "page" ou "all" (padrão: "page") */
  selectAllMode?: "page" | "all";
  /** Filtros por coluna */
  columnFilters?: Record<string, unknown>;
  /** Se mostra botão de expansão de linhas (padrão: false) */
  showExpand?: boolean;
  /** Tempo de debounce para busca em milissegundos (padrão: 300) */
  searchDebounce?: number;
  /** Callback para buscar dados do servidor (server-side) */
  fetchData?: UseTorqDataTableProps["fetchData"];
  /** Opções de cache */
  cacheOptions?: UseTorqDataTableProps["cacheOptions"];
  /** Opções de polling/auto-refresh */
  polling?: UseTorqDataTableProps["polling"];
  /** Opções de retry */
  retryOptions?: UseTorqDataTableProps["retryOptions"];
  /** Transforma dados recebidos da API antes de exibir */
  transformData?: UseTorqDataTableProps["transformData"];
  /** Normaliza resposta da API para formato esperado */
  normalizeResponse?: UseTorqDataTableProps["normalizeResponse"];
  /** Callback para edição otimista (retorna Promise) */
  onEdit?: UseTorqDataTableProps["onEdit"];
  /** Se mostra coluna de ações CRUD (padrão: false) */
  showActions?: boolean;
  /** Se mostra botão de criar (padrão: true quando showActions é true) */
  showCreate?: boolean;
  /** Se mostra botão de editar (padrão: true quando showActions é true) */
  showEdit?: boolean;
  /** Se mostra botão de deletar (padrão: true quando showActions é true) */
  showDelete?: boolean;
  /** Largura da coluna de ações (padrão: "120px") */
  actionsWidth?: string;
  /** Texto do botão criar (padrão: "Criar") */
  createButtonText?: string;
  /** Texto do botão editar (padrão: "Editar") */
  editButtonText?: string;
  /** Texto do botão deletar (padrão: "Deletar") */
  deleteButtonText?: string;
}

const props = withDefaults(defineProps<Props>(), {
  height: 600,
  rowHeight: 40,
  itemKey: "id",
  selectable: false,
  loading: false,
  hideToolbar: false,
  hideSearch: false,
  hideColumnSelector: false,
  hideFooter: false,
  page: 1,
  itemsPerPage: 50,
  totalItems: 0,
  serverSide: false,
  hidePagination: false,
  expanded: () => [],
  itemClass: undefined,
  itemStyle: undefined,
  dense: false,
  groupBy: undefined,
  groupDesc: undefined,
  multiSort: false,
  selectAllMode: "page",
  columnFilters: () => ({}),
  showExpand: false,
  searchDebounce: 300,
  fetchData: undefined,
  cacheOptions: undefined,
  polling: undefined,
  retryOptions: undefined,
  transformData: undefined,
  normalizeResponse: undefined,
  onEdit: undefined,
  showActions: false,
  showCreate: true,
  showEdit: true,
  showDelete: true,
  actionsWidth: "120px",
  createButtonText: "Criar",
  editButtonText: "Editar",
  deleteButtonText: "Deletar",
});

const emit = defineEmits<{
  (e: "select", rows: readonly unknown[]): void;
  (e: "sort", column: string | string[], order: "asc" | "desc" | ("asc" | "desc")[]): void;
  (e: "edit", row: unknown, column: string, value: unknown): void;
  (e: "update:page", page: number): void;
  (e: "update:itemsPerPage", itemsPerPage: number): void;
  (e: "paginate", page: number, itemsPerPage: number): void;
  (e: "filter", filters: Record<string, unknown>): void;
  (e: "row-dblclick", row: unknown): void;
  (e: "update:expanded", expanded: (string | number)[]): void;
  (e: "expand", row: unknown): void;
  (e: "collapse", row: unknown): void;
  (e: "fetch", params: {
    page: number;
    itemsPerPage: number;
    sortBy?: string | string[];
    sortOrder?: "asc" | "desc" | ("asc" | "desc")[];
    searchQuery?: string;
    columnFilters?: Record<string, unknown>;
  }): void;
  (e: "server-sort", column: string, order: "asc" | "desc"): void;
  (e: "server-filter", filters: Record<string, unknown>): void;
  (e: "server-search", query: string): void;
  (e: "error", error: {
    type: "network" | "server" | "timeout" | "unauthorized" | "unknown";
    message: string;
    retryable: boolean;
    error?: Error;
  }): void;
  (e: "update:data", data: unknown[]): void;
  (e: "update:totalItems", total: number): void;
  (e: "create"): void;
  (e: "update", row: unknown): void;
  (e: "delete", row: unknown): void;
}>();

// ===== estados controlados (stateless pattern) =====
const searchQuery = ref("");
const debouncedSearchQuery = ref("");
const sortBy = ref<string | string[]>("");
const sortOrder = ref<"asc" | "desc" | ("asc" | "desc")[]>("asc");
const selectedRows = ref<readonly (string | number)[]>([]);
const hiddenColumns = ref<readonly string[]>([]);
const showColumnSelector = ref(false);
const scrollTop = ref(0);
const editingCell = ref<{ rowKey: string | number; colKey: string } | null>(null);
const editValue = ref("");
const currentPage = ref(props.page || 1);
const currentItemsPerPage = ref(props.itemsPerPage || 50);
const expandedRows = ref<readonly (string | number)[]>(props.expanded || []);
const columnFiltersState = ref<Record<string, unknown>>(props.columnFilters || {});
const errorState = ref<{ type: "network" | "server" | "timeout" | "unauthorized" | "unknown"; message: string; retryable: boolean; error?: Error } | null>(null);
const loadingState = ref({ fetching: false, sorting: false, filtering: false, paginating: false });
const keyboardHasFocus = ref(false);

const state = useTorqDataTable(
  {
    ...props,
    searchQuery: searchQuery.value,
    debouncedSearchQuery: debouncedSearchQuery.value,
    sortBy: sortBy.value,
    sortOrder: sortOrder.value,
    selectedRows: selectedRows.value,
    hiddenColumns: hiddenColumns.value,
    showColumnSelector: showColumnSelector.value,
    scrollTop: scrollTop.value,
    editingCell: editingCell.value,
    editValue: editValue.value,
    currentPage: currentPage.value,
    currentItemsPerPage: currentItemsPerPage.value,
    expandedRows: expandedRows.value,
    columnFiltersState: columnFiltersState.value,
    errorState: errorState.value,
    loadingState: loadingState.value,
    onUpdateSearchQuery: (v) => {
      searchQuery.value = v;
    },
    onUpdateDebouncedSearchQuery: (v) => {
      debouncedSearchQuery.value = v;
    },
    onUpdateSortBy: (v) => {
      sortBy.value = v;
    },
    onUpdateSortOrder: (v) => {
      sortOrder.value = v;
    },
    onUpdateSelectedRows: (v) => {
      selectedRows.value = v;
    },
    onUpdateHiddenColumns: (v) => {
      hiddenColumns.value = v;
    },
    onUpdateShowColumnSelector: (v) => {
      showColumnSelector.value = v;
    },
    onUpdateScrollTop: (v) => {
      scrollTop.value = v;
    },
    onUpdateEditingCell: (v) => {
      editingCell.value = v;
    },
    onUpdateEditValue: (v) => {
      editValue.value = v;
    },
    onUpdateCurrentPage: (v) => {
      currentPage.value = v;
      emit("update:page", v);
    },
    onUpdateCurrentItemsPerPage: (v) => {
      currentItemsPerPage.value = v;
      emit("update:itemsPerPage", v);
    },
    onUpdateExpandedRows: (v) => {
      expandedRows.value = v;
      emit("update:expanded", [...v]);
    },
    onUpdateColumnFilters: (v) => {
      columnFiltersState.value = v;
      emit("filter", v);
    },
    onUpdateErrorState: (v) => {
      errorState.value = v;
      if (v) emit("error", v);
    },
    onUpdateLoadingState: (v) => {
      loadingState.value = v;
    },
    keyboardHasFocus: keyboardHasFocus.value,
    onUpdateKeyboardHasFocus: (v) => {
      keyboardHasFocus.value = v;
    },
  },
  (event: string, ...args: unknown[]) => {
    if (event === "select") emit("select", args[0] as readonly unknown[]);
    if (event === "sort") emit("sort", args[0] as string | string[], args[1] as "asc" | "desc" | ("asc" | "desc")[]);
    if (event === "edit") emit("edit", args[0], args[1] as string, args[2]);
    if (event === "update:page") emit("update:page", args[0] as number);
    if (event === "update:itemsPerPage") emit("update:itemsPerPage", args[0] as number);
    if (event === "paginate") emit("paginate", args[0] as number, args[1] as number);
    if (event === "filter") emit("filter", args[0] as Record<string, unknown>);
    if (event === "update:expanded") emit("update:expanded", args[0] as (string | number)[]);
    if (event === "expand") emit("expand", args[0]);
    if (event === "collapse") emit("collapse", args[0]);
  },
);

// Colunas com ações CRUD
const columnsWithActions = computed(() => {
  if (!props.showActions) {
    return state.visibleColumns.value;
  }

  return [
    ...state.visibleColumns.value,
    {
      key: "__actions__",
      label: "Ações",
      width: props.actionsWidth,
      fixed: "right" as const,
      sortable: false,
    } as DataTableColumn,
  ];
});

// Handlers para ações CRUD
function handleCreate() {
  emit("create");
}

function handleUpdate(row: unknown) {
  emit("update", row);
}

function handleDelete(row: unknown) {
  emit("delete", row);
}

// Classes CSS geradas pelo recipe (ponto único de verdade)
const recipe = computed(() => dataTableRecipe(props.dense));
</script>

<template>
  <div
    class="torq-datatable"
    :class="{ 'torq-datatable-dense': dense }"
    data-testid="torq-datatable"
    :data-loading="loading ? 'true' : undefined"
  >
    <!-- Slot top -->
    <slot name="top" />
    <div
      v-if="!hideToolbar"
      class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-3 border-b border-border bg-bg-secondary transition-colors"
    >
      <div class="flex flex-1 items-center gap-2 sm:gap-3 min-w-0">
        <div v-if="!hideSearch" class="relative flex-1 min-w-0 sm:max-w-xs">
          <input
            v-model="state.searchQuery.value"
            type="text"
            placeholder="Buscar..."
            :class="recipe.searchInput"
            data-testid="torq-datatable-search"
            aria-label="Buscar na tabela"
          />
          <svg
            class="absolute left-3 top-2.5 w-4 h-4 text-fg-tertiary pointer-events-none"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>
        <div class="hidden sm:flex items-center gap-2">
          <slot name="toolbar-left">
            <button
              v-if="props.showActions && props.showCreate"
              type="button"
              :class="recipe.createButton"
              @click="handleCreate"
            >
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
              </svg>
              <span>{{ props.createButtonText }}</span>
            </button>
          </slot>
        </div>
      </div>
      <div class="flex items-center gap-2 flex-shrink-0">
        <div class="flex sm:hidden items-center gap-2">
          <slot name="toolbar-left">
            <button
              v-if="props.showActions && props.showCreate"
              type="button"
              :class="recipe.createButtonMobile"
              @click="handleCreate"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
              </svg>
              <span class="sm:hidden">{{ props.createButtonText }}</span>
            </button>
          </slot>
        </div>
        <slot name="toolbar-right" />
        <button
          v-if="!hideColumnSelector"
          :class="recipe.columnSelectorButton"
          data-testid="torq-datatable-column-selector"
          aria-label="Selecionar colunas visíveis"
          :aria-expanded="state.showColumnSelector.value"
          type="button"
          @click="state.showColumnSelector.value = !state.showColumnSelector.value"
        >
          <svg
            class="w-4 h-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M9 4h6m-6 0a2 2 0 11-4 0m4 0a2 2 0 014 0m-6 8h6m-6 0a2 2 0 11-4 0m4 0a2 2 0 014 0m-6 8h6m-6 0a2 2 0 11-4 0m4 0a2 2 0 014 0"
            />
          </svg>
        </button>
      </div>
    </div>

    <div
      v-if="state.showColumnSelector.value"
      :class="recipe.columnSelectorPanel"
      data-testid="torq-datatable-column-selector-panel"
    >
      <h3 class="text-sm font-semibold mb-3 text-fg">Colunas Visíveis</h3>
      <div class="space-y-2 max-h-[60vh] sm:max-h-64 overflow-y-auto">
        <label
          v-for="col in props.columns"
          :key="col.key"
          :class="recipe.columnSelectorItem"
        >
          <input
            type="checkbox"
            :checked="state.isColumnVisible(col.key)"
            :class="recipe.columnSelectorCheckbox"
            @change="state.toggleColumn(col.key)"
          />
          <span class="flex-1">{{ col.label }}</span>
        </label>
      </div>
    </div>

    <div
      :ref="(el) => (state.containerRef.value = el as HTMLElement)"
      :class="recipe.container"
      :style="{ '--datatable-height': height }"
      :data-height="height"
      data-testid="torq-datatable-container"
      :tabindex="0"
      :aria-label="`Tabela de dados com ${state.filteredData.value.length} itens`"
      @scroll="state.handleScroll"
      @keydown="state.keyboardState.handleKeydown"
      @focus="() => { keyboardHasFocus = true; }"
      @blur="() => { keyboardHasFocus = false; }"
    >
      <table :class="[...recipe.table, { 'torq-datatable-dense': dense }]">
        <thead
          :class="recipe.thead"
          data-testid="torq-datatable-header"
        >
          <tr>
            <th
              v-if="selectable"
              class="w-10 sm:w-12 px-2 sm:px-4 py-2 sm:py-3 text-left"
              data-testid="torq-datatable-checkbox-header"
            >
              <input
                type="checkbox"
                :checked="state.isAllSelected.value"
                class="rounded border-border text-primary-600 focus:ring-primary-500 bg-bg transition-colors w-4 h-4"
                aria-label="Selecionar todas as linhas"
                @change="state.toggleSelectAll"
              />
            </th>
            <th
              v-for="col in columnsWithActions"
              :key="col.key"
              :data-width="col.width"
              :class="[
                dense ? 'px-2 py-1.5 text-xs' : 'px-2 sm:px-4 py-2 sm:py-3',
                'text-left font-semibold text-fg-secondary uppercase tracking-wider transition-colors whitespace-nowrap',
                col.sortable ? 'cursor-pointer hover:bg-bg-tertiary' : '',
                col.fixed
                  ? col.fixed === 'left'
                    ? 'sticky left-0 z-20 bg-bg-secondary'
                    : 'sticky right-0 z-20 bg-bg-secondary'
                  : '',
              ]"
              :aria-sort="
                col.sortable
                  ? state.getSortInfo(col).sorted
                    ? state.getSortInfo(col).order === 'asc'
                      ? 'ascending'
                      : 'descending'
                    : 'none'
                  : undefined
              "
              :data-testid="`torq-datatable-header-${col.key}`"
              @click="col.sortable ? state.handleSort(col.key) : null"
            >
              <div class="flex items-center gap-1 sm:gap-2">
                <span class="truncate" :title="col.headerTooltip || col.label">{{ col.label }}</span>
                <svg
                  v-if="col.sortable && state.getSortInfo(col).sorted"
                  class="w-3 h-3 sm:w-4 sm:h-4 text-primary-600 flex-shrink-0"
                  :class="state.getSortInfo(col).order === 'asc' ? 'rotate-180' : ''"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
                <span
                  v-if="props.multiSort && state.getSortInfo(col).sorted"
                  class="text-xs text-primary-600 font-bold"
                >
                  {{
                    props.multiSort &&
                    Array.isArray(state.sortBy.value) &&
                    state.sortBy.value.indexOf(col.key) + 1
                  }}
                </span>
              </div>
              <!-- Filtro por coluna -->
              <div v-if="col.filterable" class="mt-1">
                <input
                  :value="state.columnFilters.value[col.key] || ''"
                  type="text"
                  :placeholder="`Filtrar ${col.label.toLowerCase()}...`"
                  :aria-label="`Filtrar por ${col.label}`"
                  class="w-full px-2 py-1 text-xs border border-border rounded bg-bg text-fg focus:ring-1 focus:ring-primary-500 focus:border-primary-600 transition-colors"
                  @input="state.setColumnFilter(col.key, ($event.target as HTMLInputElement).value)"
                  @click.stop
                />
              </div>
            </th>
          </tr>
        </thead>

        <tbody data-testid="torq-datatable-body" class="relative">
          <!-- Slot body.prepend -->
          <slot name="body.prepend" />

          <!-- Espaçador antes das linhas visíveis (virtualização) -->
          <tr v-if="state.offsetBefore.value > 0" class="pointer-events-none" aria-hidden="true">
            <td
              :colspan="columnsWithActions.length + (selectable ? 1 : 0) + (showExpand ? 1 : 0)"
              :data-height="state.offsetBefore.value"
              class="p-0 m-0 torq-datatable-spacer"
            ></td>
          </tr>

          <!-- Linhas visíveis renderizadas -->
          <template v-for="(row, rowIndex) in (state.visibleRows.value || [])" :key="`row-${state.startIndex.value + rowIndex}-${state.getRowKey(row, state.startIndex.value + rowIndex)}`">
          <tr
            :class="[
              // Aplica borda inferior em todas as linhas exceto a última da tabela completa
              state.startIndex.value + rowIndex < state.filteredData.value.length - 1
                ? 'border-b border-border'
                : '',
              'transition-colors',
              state.selectedRows.value.has(state.getRowKey(row, state.startIndex.value + rowIndex))
                ? 'bg-primary-50 dark:bg-primary-950/30'
                : 'hover:bg-bg-secondary',
              state.editingCell.value?.rowKey ===
              state.getRowKey(row, state.startIndex.value + rowIndex)
                ? 'bg-warning-50 dark:bg-warning-950/30'
                : '',
              state.keyboardState.focusedRowIndex.value === rowIndex && state.keyboardState.hasFocus.value
                ? 'ring-2 ring-primary-500 ring-offset-1'
                : '',
              state.getItemClass(row),
            ]"
            v-bind="state.keyboardState.getRowAttrs(rowIndex)"
            :data-testid="`torq-datatable-row-${state.startIndex.value + rowIndex}`"
            @dblclick="$emit('row-dblclick', row)"
          >
            <!-- Coluna de expansão -->
            <td v-if="showExpand" class="w-10 sm:w-12 px-2 sm:px-4 py-2">
              <button
                type="button"
                class="w-5 h-5 flex items-center justify-center hover:bg-bg-tertiary rounded transition-colors"
                :aria-label="state.isExpanded(row, state.startIndex.value + rowIndex) ? 'Recolher linha' : 'Expandir linha'"
                @click="state.toggleExpand(row, state.startIndex.value + rowIndex)"
              >
                <svg
                  class="w-4 h-4 text-fg-secondary transition-transform"
                  :class="{ 'rotate-90': state.isExpanded(row, state.startIndex.value + rowIndex) }"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </td>

            <td v-if="selectable" class="w-10 sm:w-12 px-2 sm:px-4 py-2">
              <input
                type="checkbox"
                :checked="
                  state.selectedRows.value.has(
                    state.getRowKey(row, state.startIndex.value + rowIndex)
                  )
                "
                class="rounded border-border text-primary-600 focus:ring-primary-500 bg-bg transition-colors w-4 h-4"
                :data-testid="`torq-datatable-checkbox-${state.startIndex.value + rowIndex}`"
                :aria-label="`Selecionar linha ${state.startIndex.value + rowIndex + 1}`"
                @change="state.toggleRow(row)"
              />
            </td>

            <td
              v-for="col in columnsWithActions"
              :key="col.key"
              :class="[
                dense ? 'px-2 py-1 text-xs' : 'px-2 sm:px-4 py-2 text-xs sm:text-sm',
                'text-fg transition-colors',
                col.fixed
                  ? col.fixed === 'left'
                    ? 'sticky left-0 z-10 bg-bg'
                    : 'sticky right-0 z-10 bg-bg'
                  : '',
                col.key === '__actions__' ? '' : state.getCellClass(col, row, (row as Record<string, unknown>)[col.key]),
              ]"
              :data-testid="`torq-datatable-cell-${state.startIndex.value + rowIndex}-${col.key}`"
              @dblclick="
                col.editable && col.key !== '__actions__'
                  ? state.startEdit(row, col.key, state.startIndex.value + rowIndex)
                  : null
              "
            >
              <slot v-if="col.key === '__actions__'" name="cell-__actions__" :row="row">
                <div class="flex items-center justify-end gap-1 sm:gap-2 min-w-[80px] sm:min-w-[100px]">
                  <button
                    v-if="props.showEdit"
                    type="button"
                    :class="recipe.actionButtonEdit"
                    :aria-label="`${props.editButtonText} ${(row as Record<string, unknown>)[props.itemKey]}`"
                    @click.stop="handleUpdate(row)"
                  >
                    <svg class="w-4 h-4 sm:w-4 sm:h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                    <span class="hidden md:inline">{{ props.editButtonText }}</span>
                  </button>
                  <button
                    v-if="props.showDelete"
                    type="button"
                    :class="recipe.actionButtonDelete"
                    :aria-label="`${props.deleteButtonText} ${(row as Record<string, unknown>)[props.itemKey]}`"
                    @click.stop="handleDelete(row)"
                  >
                    <svg class="w-4 h-4 sm:w-4 sm:h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                    <span class="hidden md:inline">{{ props.deleteButtonText }}</span>
                  </button>
                </div>
              </slot>
              <template
                v-if="
                  col.key !== '__actions__' &&
                  state.editingCell.value?.rowKey ===
                    state.getRowKey(row, state.startIndex.value + rowIndex) &&
                  state.editingCell.value?.colKey === col.key
                "
              >
                <input
                  :value="state.editValue.value"
                  :class="recipe.editInput"
                  data-testid="torq-datatable-edit-input"
                  @input="state.editValue.value = ($event.target as HTMLInputElement).value"
                  @blur="state.saveEdit"
                  @keydown.enter="state.saveEdit"
                  @keydown.esc="state.cancelEdit"
                />
              </template>
              <template
                v-if="
                  col.key !== '__actions__' &&
                  !(
                    state.editingCell.value?.rowKey ===
                      state.getRowKey(row, state.startIndex.value + rowIndex) &&
                    state.editingCell.value?.colKey === col.key
                  )
                "
              >
                <slot
                  :name="`cell-${col.key}`"
                  :row="row"
                  :value="(row as Record<string, unknown>)[col.key]"
                  :column="col"
                >
                  <span>
                    {{
                      col.format
                        ? col.format((row as Record<string, unknown>)[col.key])
                        : (row as Record<string, unknown>)[col.key]
                    }}
                  </span>
                </slot>
              </template>
            </td>
          </tr>

          <!-- Linha expandida -->
          <tr
            v-if="state.isExpanded(row, state.startIndex.value + rowIndex)"
            class="bg-bg-secondary border-b border-border"
            :data-testid="`torq-datatable-expanded-${state.startIndex.value + rowIndex}`"
          >
            <td
              :colspan="columnsWithActions.length + (selectable ? 1 : 0) + (showExpand ? 1 : 0)"
              class="px-4 py-3"
            >
              <slot name="expanded-item" :row="row" :index="state.startIndex.value + rowIndex" />
            </td>
          </tr>
          </template>

          <!-- Espaçador depois das linhas visíveis (virtualização) -->
          <tr v-if="state.offsetAfter.value > 0" class="pointer-events-none" aria-hidden="true">
            <td
              :colspan="columnsWithActions.length + (selectable ? 1 : 0) + (showExpand ? 1 : 0)"
              :data-height="state.offsetAfter.value"
              class="p-0 m-0 torq-datatable-spacer"
            ></td>
          </tr>

          <!-- Slot body.append -->
          <slot name="body.append" />

          <!-- Estado de erro -->
          <tr v-if="state.errorState.value">
            <td
              :colspan="columnsWithActions.length + (selectable ? 1 : 0) + (showExpand ? 1 : 0)"
              class="px-4 py-8 text-center"
            >
              <slot name="error" :error="state.errorState.value" :retry="state.refresh">
                <div class="flex flex-col items-center gap-3">
                  <div class="text-red-600 dark:text-red-400">
                    <svg class="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <p class="text-sm font-semibold text-fg">{{ state.errorState.value.message }}</p>
                  <button
                    v-if="state.errorState.value.retryable"
                    :class="recipe.retryButton"
                    @click="state.refresh"
                  >
                    Tentar novamente
                  </button>
                </div>
              </slot>
            </td>
          </tr>

          <tr v-else-if="state.filteredData.value.length === 0 && !loading && !state.loadingState.value.fetching">
            <td
              :colspan="columnsWithActions.length + (selectable ? 1 : 0) + (showExpand ? 1 : 0)"
              class="px-4 py-8 text-center text-fg-tertiary"
            >
              <slot name="empty" :filtered-count="state.filteredData.value.length" :total-count="props.data.length">
                <p class="text-sm">Nenhum dado disponível</p>
              </slot>
            </td>
          </tr>

          <tr v-if="loading || state.loadingState.value.fetching">
            <td
              :colspan="columnsWithActions.length + (selectable ? 1 : 0) + (showExpand ? 1 : 0)"
              class="px-4 py-2"
            >
              <TorqSkeletonTable
                :rows="itemsPerPage"
                :columns="columnsWithActions.length"
                :dense="dense"
              />
            </td>
          </tr>
        </tbody>
        <!-- Footer da tabela -->
        <tfoot v-if="state.visibleColumns.value.some((col) => col.footer)" class="bg-bg-secondary border-t border-border">
          <tr>
            <td v-if="selectable || showExpand" class="px-2 sm:px-4 py-2"></td>
            <td
              v-for="col in columnsWithActions"
              :key="col.key"
              :class="[
                dense ? 'px-2 py-1 text-xs' : 'px-2 sm:px-4 py-2 text-xs sm:text-sm',
                'font-semibold text-fg-secondary',
              ]"
            >
              <slot v-if="col.key !== '__actions__'" :name="`footer-${col.key}`" :column="col" :items="state.filteredData.value">
                {{ typeof col.footer === "function" ? col.footer(state.filteredData.value) : col.footer }}
              </slot>
            </td>
          </tr>
        </tfoot>
      </table>
    </div>

    <div
      v-if="!hideFooter"
      class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-3 border-x border-b border-t border-border bg-bg-secondary transition-colors"
    >
      <div class="text-xs sm:text-sm text-fg-secondary order-2 sm:order-1">
        <span v-if="selectable && state.selectedRows.value.size > 0">
          <span class="hidden sm:inline">{{ state.selectedRows.value.size }} de
            {{ state.filteredData.value.length }} selecionados</span>
          <span class="sm:hidden">{{ state.selectedRows.value.size }}/{{ state.filteredData.value.length }}</span>
        </span>
        <span v-else>
          {{ state.filteredData.value.length }} <span class="hidden sm:inline">itens</span>
        </span>
      </div>

      <div
        v-if="!hidePagination"
        class="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 order-1 sm:order-2"
        data-testid="torq-datatable-pagination"
      >
        <div class="flex items-center gap-2 text-xs sm:text-sm">
          <label for="items-per-page" class="text-fg-secondary hidden sm:inline">Itens por página:</label>
          <label for="items-per-page" class="text-fg-secondary sm:hidden">Por página:</label>
          <select
            id="items-per-page"
            :value="state.currentItemsPerPage.value"
            :class="recipe.paginationSelect"
            data-testid="torq-datatable-items-per-page"
            @change="state.changeItemsPerPage(parseInt(($event.target as HTMLSelectElement).value))"
          >
            <option v-for="option in [10, 25, 50, 100]" :key="option" :value="option">
              {{ option }}
            </option>
          </select>
        </div>
        <div class="hidden sm:block text-sm text-fg-secondary">
          {{ state.paginationInfo.value }}
        </div>
        <div class="flex items-center gap-1 justify-center sm:justify-start">
          <button
            :disabled="state.currentPage.value === 1"
            class="px-2 sm:px-2 py-1.5 text-xs sm:text-sm text-fg-secondary hover:bg-bg-tertiary rounded disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex-shrink-0"
            data-testid="torq-datatable-first-page"
            aria-label="Primeira página"
            type="button"
            @click="state.goToFirstPage"
          >
            <span class="hidden sm:inline">««</span>
            <span class="sm:hidden">⏮</span>
          </button>
          <button
            :disabled="state.currentPage.value === 1"
            class="px-2 sm:px-2 py-1.5 text-xs sm:text-sm text-fg-secondary hover:bg-bg-tertiary rounded disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex-shrink-0"
            data-testid="torq-datatable-prev-page"
            aria-label="Página anterior"
            type="button"
            @click="state.goToPreviousPage"
          >
            <span class="hidden sm:inline">«</span>
            <span class="sm:hidden">◀</span>
          </button>
          <div class="px-2 py-1 text-xs sm:text-sm text-fg font-medium min-w-[3rem] text-center">
            {{ state.currentPage.value }}/{{ state.totalPages.value }}
          </div>
          <button
            :disabled="state.currentPage.value === state.totalPages.value"
            class="px-2 sm:px-2 py-1.5 text-xs sm:text-sm text-fg-secondary hover:bg-bg-tertiary rounded disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex-shrink-0"
            data-testid="torq-datatable-next-page"
            aria-label="Próxima página"
            type="button"
            @click="state.goToNextPage"
          >
            <span class="hidden sm:inline">»</span>
            <span class="sm:hidden">▶</span>
          </button>
          <button
            :disabled="state.currentPage.value === state.totalPages.value"
            class="px-2 sm:px-2 py-1.5 text-xs sm:text-sm text-fg-secondary hover:bg-bg-tertiary rounded disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex-shrink-0"
            data-testid="torq-datatable-last-page"
            aria-label="Última página"
            type="button"
            @click="state.goToLastPage"
          >
            <span class="hidden sm:inline">»»</span>
            <span class="sm:hidden">⏭</span>
          </button>
        </div>
      </div>
      <slot name="footer" />
    </div>
  </div>
</template>

<style scoped>
.torq-datatable-container[data-height] {
  height: var(--datatable-height);
  min-height: 300px;
}

.torq-datatable-container th[data-width] {
  width: attr(data-width);
  min-width: attr(data-width);
}

.torq-datatable-spacer[data-height] {
  height: var(--spacer-height, 0);
  padding: 0;
  margin: 0;
  line-height: 0;
}
</style>
