import { ref, computed, watch, nextTick, onMounted, onUnmounted } from "vue";
import { errorHandler } from "@/utils/error";
import {
  useTorqDataTableKeyboard,
  type DataTableKeyboardRow,
} from "@/composables/data-display/useTorqDataTableKeyboard";
import type {
  DataTableColumn,
  FetchDataParams,
  FetchDataResponse,
  FetchDataFunction,
  CacheOptions,
  PollingOptions,
  RetryOptions,
  ErrorState,
  LoadingState,
} from "@/composables/data-display/useTorqDataTable/types";

// Re-exportar tipos para compatibilidade
export type {
  DataTableColumn,
  FetchDataParams,
  FetchDataResponse,
  FetchDataFunction,
  CacheOptions,
  PollingOptions,
  RetryOptions,
  ErrorState,
  LoadingState,
};

export interface UseTorqDataTableProps<T = Record<string, unknown>> {
  data: readonly T[];
  columns: readonly DataTableColumn[];
  height?: number;
  rowHeight?: number;
  itemKey?: string;
  selectable?: boolean;
  loading?: boolean;
  hideToolbar?: boolean;
  hideSearch?: boolean;
  hideColumnSelector?: boolean;
  hideFooter?: boolean;
  page?: number;
  itemsPerPage?: number;
  totalItems?: number;
  serverSide?: boolean;
  hidePagination?: boolean;
  expanded?: readonly (string | number)[];
  itemClass?: string | ((item: T) => string);
  itemStyle?: string | Record<string, string> | ((item: T) => Record<string, string>);
  dense?: boolean;
  groupBy?: string | readonly string[];
  groupDesc?: readonly boolean[];
  multiSort?: boolean;
  selectAllMode?: "page" | "all";
  columnFilters?: Record<string, unknown>;
  /** Tempo de debounce para busca em milissegundos (padrão: 300ms) */
  searchDebounce?: number;
  /**
   * Callback para buscar dados do servidor (server-side).
   *
   * **Agnóstico ao Backend**: Este callback é totalmente agnóstico à tecnologia do backend.
   * Você pode usar qualquer biblioteca HTTP (fetch, axios, etc.) e qualquer formato de resposta.
   * O componente tentará normalizar automaticamente formatos comuns, ou você pode usar
   * `normalizeResponse` para formatos customizados.
   *
   * @param params - Parâmetros de busca (página, ordenação, filtros, etc.)
   * @param signal - AbortSignal para cancelar requisição (padrão do browser)
   * @returns Promise com dados no formato { data: T[], total: number }
   *
   * @example
   * // Exemplo com Quarkus/Panache
   * async function fetchData(params, signal) {
   *   const query = new URLSearchParams({
   *     page: String(params.page - 1), // Quarkus usa 0-based
   *     size: String(params.itemsPerPage),
   *   });
   *   if (params.sortBy) {
   *     query.append('sort', `${params.sortBy},${params.sortOrder || 'asc'}`);
   *   }
   *   const response = await fetch(`/api/users?${query}`, { signal });
   *   const data = await response.json();
   *   return { data: data.content, total: data.totalElements };
   * }
   *
   * @example
   * // Exemplo com Spring Boot
   * async function fetchData(params, signal) {
   *   const response = await axios.get('/api/users', {
   *     params: {
   *       page: params.page - 1,
   *       size: params.itemsPerPage,
   *       sort: params.sortBy ? `${params.sortBy},${params.sortOrder}` : undefined,
   *     },
   *     signal,
   *   });
   *   return { data: response.data.content, total: response.data.totalElements };
   * }
   *
   * @example
   * // Exemplo com Node.js/Express
   * async function fetchData(params, signal) {
   *   const response = await fetch(
   *     `/api/users?page=${params.page}&limit=${params.itemsPerPage}`,
   *     { signal }
   *   );
   *   const data = await response.json();
   *   return { data: data.items, total: data.count };
   * }
   *
   * @example
   * // Exemplo com Python/Django REST Framework
   * async function fetchData(params, signal) {
   *   const response = await fetch(
   *     `/api/users/?page=${params.page}&page_size=${params.itemsPerPage}`,
   *     { signal }
   *   );
   *   const data = await response.json();
   *   return { data: data.results, total: data.count };
   * }
   */
  fetchData?: FetchDataFunction<T>;
  /** Opções de cache */
  cacheOptions?: CacheOptions;
  /** Opções de polling/auto-refresh */
  polling?: PollingOptions;
  /** Opções de retry */
  retryOptions?: RetryOptions;
  /** Transforma dados recebidos da API antes de exibir */
  transformData?: (data: unknown[]) => T[];
  /**
   * Normaliza resposta da API para formato esperado.
   *
   * **Agnóstico ao Backend**: Use esta função para adaptar qualquer formato de resposta
   * do seu backend ao formato esperado pelo componente: `{ data: T[], total: number }`.
   *
   * Se não fornecida, o componente tentará detectar automaticamente formatos comuns:
   * - `{ data, total }` - Formato padrão
   * - `{ content, totalElements }` - Quarkus/Panache, Spring Data
   * - `{ items, total }` - Formato genérico
   * - `{ results, count }` - Algumas APIs REST
   * - `{ records, totalRecords }` - Algumas APIs
   * - Array direto - Retorna como data, total = length
   *
   * @param response - Resposta bruta da API
   * @returns Resposta normalizada no formato { data: T[], total: number }
   *
   * @example
   * // Normalizar resposta customizada
   * normalizeResponse: (response) => {
   *   const data = response as { usuarios: unknown[]; totalUsuarios: number };
   *   return {
   *     data: data.usuarios || [],
   *     total: data.totalUsuarios || 0,
   *   };
   * }
   */
  normalizeResponse?: (response: unknown) => FetchDataResponse<T>;
  /** Callback para edição otimista (retorna Promise) */
  onEdit?: (row: T, column: string, value: unknown) => Promise<void>;
  /** Props controladas para tornar o componente stateless */
  searchQuery?: string;
  debouncedSearchQuery?: string;
  sortBy?: string | string[];
  sortOrder?: "asc" | "desc" | ("asc" | "desc")[];
  selectedRows?: readonly (string | number)[];
  hiddenColumns?: readonly string[];
  showColumnSelector?: boolean;
  scrollTop?: number;
  editingCell?: { rowKey: string | number; colKey: string } | null;
  editValue?: string;
  currentPage?: number;
  currentItemsPerPage?: number;
  expandedRows?: readonly (string | number)[];
  columnFiltersState?: Record<string, unknown>;
  errorState?: ErrorState | null;
  loadingState?: LoadingState;
  onUpdateSearchQuery?: (value: string) => void;
  onUpdateDebouncedSearchQuery?: (value: string) => void;
  onUpdateSortBy?: (value: string | string[]) => void;
  onUpdateSortOrder?: (value: "asc" | "desc" | ("asc" | "desc")[]) => void;
  onUpdateSelectedRows?: (value: readonly (string | number)[]) => void;
  onUpdateHiddenColumns?: (value: readonly string[]) => void;
  onUpdateShowColumnSelector?: (value: boolean) => void;
  onUpdateScrollTop?: (value: number) => void;
  onUpdateEditingCell?: (value: { rowKey: string | number; colKey: string } | null) => void;
  onUpdateEditValue?: (value: string) => void;
  onUpdateCurrentPage?: (value: number) => void;
  onUpdateCurrentItemsPerPage?: (value: number) => void;
  onUpdateExpandedRows?: (value: readonly (string | number)[]) => void;
  onUpdateColumnFilters?: (value: Record<string, unknown>) => void;
  onUpdateErrorState?: (value: ErrorState | null) => void;
  onUpdateLoadingState?: (value: LoadingState) => void;
  keyboardHasFocus?: boolean;
  onUpdateKeyboardHasFocus?: (value: boolean) => void;
}

export interface UseTorqDataTableEmits {
  (e: "select", rows: readonly unknown[]): void;
  (e: "sort", column: string | string[], order: "asc" | "desc" | ("asc" | "desc")[]): void;
  (e: "edit", row: unknown, column: string, value: unknown): void;
  (e: "update:page", page: number): void;
  (e: "update:itemsPerPage", itemsPerPage: number): void;
  (e: "paginate", page: number, itemsPerPage: number): void;
  (e: "filter", filters: Record<string, unknown>): void;
  (e: "update:expanded", expanded: (string | number)[]): void;
  (e: "expand", row: unknown): void;
  (e: "collapse", row: unknown): void;
  (e: "fetch", params: FetchDataParams): void;
  (e: "server-sort", column: string, order: "asc" | "desc"): void;
  (e: "server-filter", filters: Record<string, unknown>): void;
  (e: "server-search", query: string): void;
  (e: "error", error: ErrorState): void;
  (e: "update:data", data: unknown[]): void;
  (e: "update:totalItems", total: number): void;
}

export function useTorqDataTable<T = Record<string, unknown>>(
  props: UseTorqDataTableProps<T>,
  emit: (event: string, ...args: unknown[]) => void,
) {
  // ===== estado controlado (stateless pattern) =====
  const containerRef = ref<HTMLElement | null>(null);

  const searchQuery = computed({
    get: () => props.searchQuery ?? "",
    set: (v) => props.onUpdateSearchQuery?.(v),
  });

  const debouncedSearchQuery = computed({
    get: () => props.debouncedSearchQuery ?? "",
    set: (v) => props.onUpdateDebouncedSearchQuery?.(v),
  });

  let searchDebounceTimer: ReturnType<typeof setTimeout> | null = null;

  const sortBy = computed({
    get: () => props.sortBy ?? (props.multiSort ? [] : ""),
    set: (v) => props.onUpdateSortBy?.(v),
  });

  const sortOrder = computed({
    get: () => props.sortOrder ?? (props.multiSort ? [] : "asc"),
    set: (v) => props.onUpdateSortOrder?.(v),
  });

  const selectedRows = computed({
    get: () => new Set(props.selectedRows ?? []),
    set: (v) => props.onUpdateSelectedRows?.(Array.from(v)),
  });

  const hiddenColumns = computed({
    get: () => new Set(props.hiddenColumns ?? []),
    set: (v) => props.onUpdateHiddenColumns?.(Array.from(v)),
  });

  const showColumnSelector = computed({
    get: () => props.showColumnSelector ?? false,
    set: (v) => props.onUpdateShowColumnSelector?.(v),
  });

  const scrollTop = computed({
    get: () => props.scrollTop ?? 0,
    set: (v) => props.onUpdateScrollTop?.(v),
  });

  const editingCell = computed({
    get: () => props.editingCell ?? null,
    set: (v) => props.onUpdateEditingCell?.(v),
  });

  const editValue = computed({
    get: () => props.editValue ?? "",
    set: (v) => props.onUpdateEditValue?.(v),
  });

  const currentPage = computed({
    get: () => props.currentPage ?? props.page ?? 1,
    set: (v) => props.onUpdateCurrentPage?.(v),
  });

  const currentItemsPerPage = computed({
    get: () => props.currentItemsPerPage ?? props.itemsPerPage ?? 50,
    set: (v) => props.onUpdateCurrentItemsPerPage?.(v),
  });

  const expandedRows = computed({
    get: () => new Set(props.expandedRows ?? props.expanded ?? []),
    set: (v) => props.onUpdateExpandedRows?.(Array.from(v)),
  });

  const columnFilters = computed({
    get: () => props.columnFiltersState ?? props.columnFilters ?? {},
    set: (v) => props.onUpdateColumnFilters?.(v),
  });

  // Estados para integração com API (alguns podem ser internos)
  const abortController = ref<AbortController | null>(null);

  const errorState = computed({
    get: () => props.errorState ?? null,
    set: (v) => props.onUpdateErrorState?.(v),
  });

  const loadingState = computed({
    get: () =>
      props.loadingState ?? {
        fetching: false,
        sorting: false,
        filtering: false,
        paginating: false,
      },
    set: (v) => props.onUpdateLoadingState?.(v),
  });

  // Cache interno (não precisa ser controlado - é apenas otimização)
  const cache = ref<Map<string, { data: unknown[]; total: number; timestamp: number }>>(new Map());
  let pendingRequest: Promise<FetchDataResponse<T>> | null = null;
  let pollingInterval: number | null = null;

  const visibleColumns = computed(() =>
    props.columns.filter((col) => !col.hidden && !hiddenColumns.value.has(col.key)),
  );

  const columnCount = computed(() => visibleColumns.value.length + (props.selectable ? 1 : 0));

  // ===== funções auxiliares para loadingState =====
  function updateLoadingState(updates: Partial<LoadingState>): void {
    const current = loadingState.value;
    props.onUpdateLoadingState?.({ ...current, ...updates });
  }

  // Debounce search
  watch(
    () => searchQuery.value,
    (newQuery) => {
      if (searchDebounceTimer !== null) {
        clearTimeout(searchDebounceTimer);
      }

      const debounceTime = props.searchDebounce ?? 300;

      if (debounceTime === 0) {
        debouncedSearchQuery.value = newQuery || "";
      } else {
        searchDebounceTimer = window.setTimeout(() => {
          debouncedSearchQuery.value = newQuery || "";
          searchDebounceTimer = null;
        }, debounceTime);
      }
    },
    { immediate: true },
  );

  // Aplica filtros por coluna
  const filteredByColumns = computed(() => {
    let result = [...props.data];

    // Filtro global de busca (usando debouncedSearchQuery)
    if (debouncedSearchQuery.value) {
      const query = debouncedSearchQuery.value.toLowerCase();
      result = result.filter((row) =>
        visibleColumns.value.some((col) => {
          const value = getCellValue(row, col.key);
          return String(value).toLowerCase().includes(query);
        }),
      );
    }

    // Filtros por coluna individual
    if (Object.keys(columnFilters.value).length > 0) {
      result = result.filter((row) => {
        return Object.entries(columnFilters.value).every(([key, filterValue]) => {
          if (filterValue === null || filterValue === undefined || filterValue === "") return true;
          const cellValue = getCellValue(row, key);
          const cellStr = String(cellValue || "").toLowerCase();
          const filterStr = String(filterValue).toLowerCase();
          return cellStr.includes(filterStr);
        });
      });
    }

    return result;
  });

  // Aplica agrupamento
  const groupedData = computed(() => {
    if (!props.groupBy || props.serverSide) return filteredByColumns.value;

    const groups = new Map<string | number, unknown[]>();
    const groupKeys = Array.isArray(props.groupBy) ? props.groupBy : [props.groupBy];

    filteredByColumns.value.forEach((row) => {
      const groupKey = groupKeys.map((key) => String(getCellValue(row, key) ?? "")).join("|");

      if (!groups.has(groupKey)) {
        groups.set(groupKey, []);
      }
      groups.get(groupKey)!.push(row);
    });

    // Se não há agrupamento, retorna os dados filtrados
    if (groups.size === filteredByColumns.value.length) {
      return filteredByColumns.value;
    }

    // Retorna os dados agrupados como um array plano (grupos serão renderizados no template)
    return filteredByColumns.value;
  });

  // Aplica ordenação
  const filteredAndSortedData = computed(() => {
    const result = [...groupedData.value];

    if (!props.serverSide) {
      if (props.multiSort && Array.isArray(sortBy.value) && sortBy.value.length > 0) {
        // Ordenação múltipla
        result.sort((a, b) => {
          for (let i = 0; i < sortBy.value.length; i++) {
            const key = (sortBy.value as string[])[i];
            const order = Array.isArray(sortOrder.value)
              ? (sortOrder.value as ("asc" | "desc")[])[i]
              : "asc";
            const aVal = getCellValue(a, key);
            const bVal = getCellValue(b, key);

            if (aVal !== bVal) {
              const aCoerced = aVal == null ? "" : aVal;
              const bCoerced = bVal == null ? "" : bVal;
              const comparison = aCoerced < bCoerced ? -1 : 1;
              return order === "asc" ? comparison : -comparison;
            }
          }
          return 0;
        });
      } else if (!props.multiSort && typeof sortBy.value === "string" && sortBy.value) {
        // Ordenação única
        result.sort((a, b) => {
          const aVal = getCellValue(a, sortBy.value as string);
          const bVal = getCellValue(b, sortBy.value as string);
          if (aVal === bVal) return 0;
          const aCoerced = aVal == null ? "" : aVal;
          const bCoerced = bVal == null ? "" : bVal;
          const order = typeof sortOrder.value === "string" ? sortOrder.value : "asc";
          const comparison = aCoerced < bCoerced ? -1 : 1;
          return order === "asc" ? comparison : -comparison;
        });
      }
    }

    return result;
  });

  const totalItemsComputed = computed(() =>
    props.serverSide ? props.totalItems || 0 : filteredAndSortedData.value.length,
  );

  const totalPages = computed(() =>
    Math.ceil(totalItemsComputed.value / currentItemsPerPage.value),
  );

  const paginatedData = computed(() => {
    if (props.serverSide || props.hidePagination) return filteredAndSortedData.value;
    const start = (currentPage.value - 1) * currentItemsPerPage.value;
    const end = start + currentItemsPerPage.value;
    return filteredAndSortedData.value.slice(start, end);
  });

  const filteredData = computed(() => paginatedData.value);

  const rowHeight = computed(() => {
    if (props.dense) return (props.rowHeight || 40) * 0.75;
    return props.rowHeight || 40;
  });

  const visibleRowCount = computed(() => {
    const height = rowHeight.value;
    const containerHeight = props.height || 600;
    // renderiza mais linhas do que o visível para scroll suave (buffer de 3 linhas)
    return Math.ceil(containerHeight / height) + 3;
  });

  const startIndex = computed(() => {
    const height = rowHeight.value;
    // buffer negativo para renderizar linhas acima da viewport
    return Math.max(0, Math.floor(scrollTop.value / height) - 1);
  });

  const endIndex = computed(() => {
    return Math.min(filteredData.value.length, startIndex.value + visibleRowCount.value);
  });

  const visibleRows = computed(() => {
    return filteredData.value.slice(startIndex.value, endIndex.value);
  });

  // Preparar linhas para navegação por teclado
  const keyboardRows = computed<DataTableKeyboardRow<T>[]>(() => {
    return visibleRows.value.map((row, idx) => ({
      item: row,
      index: startIndex.value + idx,
      key: getRowKey(row, startIndex.value + idx),
    }));
  });

  // Navegação por teclado
  const keyboardState = useTorqDataTableKeyboard({
    visibleRows: keyboardRows,
    totalRows: computed(() => filteredData.value.length),
    getRowKey: (item: T, index: number) => getRowKey(item, index),
    onSelect: (item: T) => {
      if (props.selectable) {
        toggleRow(item);
      }
    },
    onActivate: (item: T, index: number) => {
      // Verificar se há colunas editáveis ou se deve expandir
      const hasEditableCols = visibleColumns.value.some((col) => col.editable);
      if (hasEditableCols) {
        // Se houver colunas editáveis, iniciar edição na primeira
        const firstEditable = visibleColumns.value.find((col) => col.editable);
        if (firstEditable) {
          startEdit(item, firstEditable.key, index);
        }
      } else {
        // Caso contrário, emitir evento de ativação
        emit("row-dblclick", item);
      }
    },
    onStartEdit: (item: T, colKey: string, index: number) => {
      const col = visibleColumns.value.find((c) => c.key === colKey && c.editable);
      if (col) {
        startEdit(item, colKey, index);
      }
    },
    onCancelEdit: () => {
      cancelEdit();
    },
    enabled: true,
    containerRef,
    selectable: props.selectable,
    editable: visibleColumns.value.some((col) => col.editable),
    editableColumns: computed(() =>
      visibleColumns.value.map((col) => ({ key: col.key, editable: col.editable })),
    ),
    hasFocus: props.keyboardHasFocus ?? false,
    onUpdateHasFocus: props.onUpdateKeyboardHasFocus,
  });

  const offsetBefore = computed(() => {
    const height = rowHeight.value;
    return startIndex.value * height;
  });

  const offsetAfter = computed(() => {
    const height = rowHeight.value;
    const remainingRows = filteredData.value.length - endIndex.value;
    return Math.max(0, remainingRows * height);
  });

  const isAllSelected = computed(
    () => filteredData.value.length > 0 && filteredData.value.every((row) => isRowSelected(row)),
  );

  const paginationInfo = computed(() => {
    const start = (currentPage.value - 1) * currentItemsPerPage.value + 1;
    const end = Math.min(currentPage.value * currentItemsPerPage.value, totalItemsComputed.value);
    return `${start}-${end} de ${totalItemsComputed.value}`;
  });

  function getCellValue(row: unknown, key: string): unknown {
    if (typeof row === "object" && row !== null) {
      return (row as Record<string, unknown>)[key];
    }
    return undefined;
  }

  function getRowKey(row: unknown, index: number): string | number {
    const value = getCellValue(row, props.itemKey || "id");
    if (value !== undefined && (typeof value === "string" || typeof value === "number"))
      return value;
    return index;
  }

  // ========== FUNÇÕES PARA INTEGRAÇÃO COM API ==========

  // Gera chave de cache baseada nos parâmetros
  function getCacheKey(params: FetchDataParams): string {
    return JSON.stringify({
      page: params.page,
      itemsPerPage: params.itemsPerPage,
      sortBy: params.sortBy,
      sortOrder: params.sortOrder,
      searchQuery: params.searchQuery,
      columnFilters: params.columnFilters,
    });
  }

  // Obtém dados do cache
  function getCachedData(key: string): FetchDataResponse<T> | null {
    if (!props.cacheOptions?.enabled) return null;

    const cached = cache.value.get(key);
    if (!cached) return null;

    const age = Date.now() - cached.timestamp;
    const ttl = props.cacheOptions?.ttl || 60000;

    if (age > ttl) {
      cache.value.delete(key);
      return null;
    }

    // Se stale-while-revalidate, retornar dados mesmo se expirados
    if (props.cacheOptions?.staleWhileRevalidate && age > ttl) {
      return { data: cached.data as T[], total: cached.total }; // Retornar dados stale, mas continuar buscando novos
    }

    return { data: cached.data as T[], total: cached.total };
  }

  // Salva dados no cache
  function setCachedData(key: string, data: T[], total: number): void {
    if (!props.cacheOptions?.enabled) return;

    cache.value.set(key, {
      data: [...data],
      total,
      timestamp: Date.now(),
    });
  }

  // Retry logic com backoff exponencial
  async function fetchWithRetry(
    fetchFn: () => Promise<FetchDataResponse<T>>,
    options: RetryOptions = {},
  ): Promise<FetchDataResponse<T>> {
    const { retries = 3, retryDelay = 1000, retryOn } = options;
    const finalRetries = props.retryOptions?.retries ?? retries;
    const finalRetryDelay = props.retryOptions?.retryDelay ?? retryDelay;
    const finalRetryOn = props.retryOptions?.retryOn ?? retryOn;

    for (let i = 0; i <= finalRetries; i++) {
      try {
        return await fetchFn();
      } catch (error) {
        const err = error as Error;
        if (i === finalRetries || (finalRetryOn && !finalRetryOn(err))) {
          throw error;
        }
        await new Promise((resolve) => setTimeout(resolve, finalRetryDelay * Math.pow(2, i)));
      }
    }
    throw new Error("Max retries exceeded");
  }

  // Detecta tipo de erro (melhorado para ser mais robusto)
  function detectErrorType(error: Error): ErrorState["type"] {
    // Tentar detectar por propriedades do erro primeiro (mais confiável)
    const errorObj = error as Error & { status?: number; statusCode?: number; code?: string };

    if (errorObj.status !== undefined || errorObj.statusCode !== undefined) {
      const status = errorObj.status ?? errorObj.statusCode ?? 0;
      if (status === 401 || status === 403) return "unauthorized";
      if (status >= 500) return "server";
      if (status === 408 || status === 504) return "timeout";
    }

    // Detecção por código de erro
    if (errorObj.code) {
      const code = String(errorObj.code).toLowerCase();
      if (code === "ecONNABORTED" || code === "aborted") return "network";
      if (code === "etimeout" || code === "timeout") return "timeout";
    }

    // Fallback: detecção por mensagem (mantém compatibilidade)
    const message = error.message.toLowerCase();
    if (message.includes("network") || message.includes("fetch") || message.includes("aborted")) {
      return "network";
    }
    if (message.includes("timeout")) {
      return "timeout";
    }
    if (message.includes("401") || message.includes("unauthorized") || message.includes("403")) {
      return "unauthorized";
    }
    if (message.includes("500") || message.includes("server")) {
      return "server";
    }
    return "unknown";
  }

  // Cria estado de erro
  function createErrorState(error: Error): ErrorState {
    const type = detectErrorType(error);
    return {
      type,
      message: error.message || "Erro desconhecido",
      retryable: type === "network" || type === "timeout" || type === "server",
      error,
    };
  }

  // Auto-normalização de formatos comuns (agnóstico ao backend)
  function autoNormalizeResponse(response: unknown): FetchDataResponse<T> {
    // Se já está no formato esperado
    if (response && typeof response === "object" && "data" in response && "total" in response) {
      const resp = response as { data: unknown; total: unknown };
      return {
        data: (Array.isArray(resp.data) ? resp.data : []) as T[],
        total: typeof resp.total === "number" ? resp.total : 0,
      };
    }

    const resp = response as Record<string, unknown>;

    // Formato Quarkus/Panache ou Spring Data (content + totalElements)
    if ("content" in resp && "totalElements" in resp) {
      return {
        data: (Array.isArray(resp.content) ? resp.content : []) as T[],
        total: typeof resp.totalElements === "number" ? resp.totalElements : 0,
      };
    }

    // Formato genérico com 'items'
    if ("items" in resp && "total" in resp) {
      return {
        data: (Array.isArray(resp.items) ? resp.items : []) as T[],
        total: typeof resp.total === "number" ? resp.total : 0,
      };
    }

    // Formato com 'results' (comum em algumas APIs)
    if ("results" in resp && "count" in resp) {
      return {
        data: (Array.isArray(resp.results) ? resp.results : []) as T[],
        total: typeof resp.count === "number" ? resp.count : 0,
      };
    }

    // Formato com 'records' (comum em algumas APIs)
    if ("records" in resp && "totalRecords" in resp) {
      return {
        data: (Array.isArray(resp.records) ? resp.records : []) as T[],
        total: typeof resp.totalRecords === "number" ? resp.totalRecords : 0,
      };
    }

    // Se for array direto
    if (Array.isArray(response)) {
      return {
        data: response as T[],
        total: response.length,
      };
    }

    // Fallback: lançar erro informativo
    throw new Error(
      `Formato de resposta não reconhecido. O backend retornou: ${JSON.stringify(response).substring(0, 200)}. ` +
        `Use a prop 'normalizeResponse' para adaptar o formato do seu backend. ` +
        `Formatos suportados automaticamente: { data, total }, { content, totalElements }, { items, total }, { results, count }, { records, totalRecords }, ou array direto.`,
    );
  }

  // Busca dados com todas as funcionalidades
  async function fetchDataWithFeatures(params: FetchDataParams): Promise<FetchDataResponse<T>> {
    if (!props.fetchData) {
      throw new Error("fetchData callback não fornecido");
    }

    // Request deduplication
    if (pendingRequest) {
      return pendingRequest;
    }

    // Verificar cache
    const cacheKey = getCacheKey(params);
    const cached = getCachedData(cacheKey);
    if (cached && !props.cacheOptions?.staleWhileRevalidate) {
      return cached;
    }

    // Cancelar requisição anterior
    if (abortController.value) {
      abortController.value.abort();
    }

    // Criar novo AbortController
    abortController.value = new AbortController();

    // Limpar erro anterior
    props.onUpdateErrorState?.(null);

    // Criar função de fetch
    const fetchFn = async () => {
      try {
        const response = await props.fetchData!(params, abortController.value!.signal);

        // Normalizar resposta se necessário
        let normalized: FetchDataResponse<T>;
        if (props.normalizeResponse) {
          normalized = props.normalizeResponse(response as unknown);
        } else {
          // Auto-detecção de formato comum (agnóstico ao backend)
          normalized = autoNormalizeResponse(response as unknown);
        }

        // Transformar dados se necessário
        let transformedData = normalized.data;
        if (props.transformData) {
          transformedData = props.transformData(normalized.data as unknown[]);
        }

        // Salvar no cache
        setCachedData(cacheKey, transformedData, normalized.total);

        return { data: transformedData, total: normalized.total };
      } catch (error) {
        const err = error as Error;
        if (err.name === "AbortError") {
          throw new Error("Requisição cancelada");
        }
        throw err;
      }
    };

    // Executar com retry
    pendingRequest = fetchWithRetry(fetchFn, props.retryOptions);
    try {
      const result = await pendingRequest;
      return result;
    } catch (error) {
      const err = error as Error;
      const newErrorState = createErrorState(err);
      props.onUpdateErrorState?.(newErrorState);
      emit("error", newErrorState);
      errorHandler.handleNetworkError(err);
      throw err;
    } finally {
      pendingRequest = null;
    }
  }

  // Função refresh/refetch
  async function refresh(): Promise<void> {
    if (!props.fetchData || !props.serverSide) return;

    const params: FetchDataParams = {
      page: currentPage.value,
      itemsPerPage: currentItemsPerPage.value,
      sortBy: sortBy.value,
      sortOrder: sortOrder.value,
      searchQuery: debouncedSearchQuery.value,
      columnFilters: columnFilters.value,
    };

    updateLoadingState({ fetching: true });
    try {
      const result = await fetchDataWithFeatures(params);
      emit("update:data", result.data);
      emit("update:totalItems", result.total);
      emit("fetch", params);
    } catch {
      // Erro já foi tratado em fetchDataWithFeatures
    } finally {
      updateLoadingState({ fetching: false });
    }
  }

  // Polling/auto-refresh
  function startPolling(): void {
    if (!props.polling?.enabled || !props.fetchData || !props.serverSide) return;

    stopPolling();

    pollingInterval = window.setInterval(() => {
      if (!props.polling?.pauseOnFocus || document.hasFocus()) {
        refresh();
      }
    }, props.polling?.interval || 30000);
  }

  function stopPolling(): void {
    if (pollingInterval) {
      clearInterval(pollingInterval);
      pollingInterval = null;
    }
  }

  function isRowSelected(row: unknown): boolean {
    const key = getRowKey(row, 0);
    return selectedRows.value.has(key);
  }

  function toggleRow(row: unknown): void {
    try {
      const key = getRowKey(row, 0);
      if (selectedRows.value.has(key)) selectedRows.value.delete(key);
      else selectedRows.value.add(key);
      emitSelection();
    } catch (error) {
      errorHandler.handleComponentError(error, "TorqDataTable", "select", {
        source: "toggleRow",
      });
    }
  }

  function toggleSelectAll(): void {
    try {
      if (isAllSelected.value) {
        // Desmarcar todas
        if (props.selectAllMode === "page") {
          filteredData.value.forEach((row, index) => {
            const key = getRowKey(row, startIndex.value + index);
            selectedRows.value.delete(key);
          });
        } else {
          selectedRows.value.clear();
        }
      } else {
        // Marcar todas
        if (props.selectAllMode === "page") {
          filteredData.value.forEach((row, index) => {
            const key = getRowKey(row, startIndex.value + index);
            selectedRows.value.add(key);
          });
        } else {
          filteredData.value.forEach((row, index) => {
            const key = getRowKey(row, index);
            selectedRows.value.add(key);
          });
        }
      }
      emitSelection();
    } catch (error) {
      errorHandler.handleComponentError(error, "TorqDataTable", "select_all", {
        source: "toggleSelectAll",
        metadata: { selectAllMode: props.selectAllMode },
      });
    }
  }

  function emitSelection(): void {
    const selected = filteredData.value.filter((row, index) => {
      const key = getRowKey(row, index);
      return selectedRows.value.has(key);
    });
    emit("select", selected);
  }

  function handleSort(key: string): void {
    try {
      updateLoadingState({ sorting: true });

      if (props.multiSort) {
        // Ordenação múltipla
        const sortKeys = Array.isArray(sortBy.value) ? [...sortBy.value] : [];
        const sortOrders = Array.isArray(sortOrder.value) ? [...sortOrder.value] : [];
        const existingIndex = sortKeys.indexOf(key);

        if (existingIndex >= 0) {
          // Alternar ordem ou remover se já estiver em desc
          if (sortOrders[existingIndex] === "asc") {
            sortOrders[existingIndex] = "desc";
            sortBy.value = [...sortKeys];
            sortOrder.value = [...sortOrders];
            emit("sort", sortKeys, sortOrders);
          } else {
            // Remover da ordenação
            sortKeys.splice(existingIndex, 1);
            sortOrders.splice(existingIndex, 1);
            sortBy.value = sortKeys.length > 0 ? sortKeys : [];
            sortOrder.value = sortOrders.length > 0 ? sortOrders : [];
            emit("sort", sortKeys, sortOrders);
          }
        } else {
          // Adicionar nova coluna à ordenação
          sortKeys.push(key);
          sortOrders.push("asc");
          sortBy.value = sortKeys;
          sortOrder.value = sortOrders;
          emit("sort", sortKeys, sortOrders);
        }
      } else {
        // Ordenação única
        if (sortBy.value === key) {
          sortOrder.value = sortOrder.value === "asc" ? "desc" : "asc";
        } else {
          sortBy.value = key;
          sortOrder.value = "asc";
        }
        emit("sort", key, sortOrder.value as "asc" | "desc");

        // Emitir evento server-side
        if (props.serverSide) {
          emit("server-sort", key, sortOrder.value as "asc" | "desc");
        }
      }

      // Se server-side, fazer refresh
      if (props.serverSide && props.fetchData) {
        refresh();
      }
    } catch (error) {
      errorHandler.handleComponentError(error, "TorqDataTable", "sort", {
        source: "handleSort",
        metadata: { column: key, multiSort: props.multiSort },
      });
    } finally {
      updateLoadingState({ sorting: false });
    }
  }

  function toggleExpand(row: unknown, index: number): void {
    const key = getRowKey(row, index);
    if (expandedRows.value.has(key)) {
      expandedRows.value.delete(key);
      emit("collapse", row);
    } else {
      expandedRows.value.add(key);
      emit("expand", row);
    }
    emit("update:expanded", Array.from(expandedRows.value));
  }

  function isExpanded(row: unknown, index: number): boolean {
    const key = getRowKey(row, index);
    return expandedRows.value.has(key);
  }

  function setColumnFilter(key: string, value: unknown): void {
    updateLoadingState({ filtering: true });

    if (value === null || value === undefined || value === "") {
      delete columnFilters.value[key];
    } else {
      columnFilters.value[key] = value;
    }
    emit("filter", { ...columnFilters.value });

    // Emitir evento server-side
    if (props.serverSide) {
      emit("server-filter", { ...columnFilters.value });
    }

    // Se server-side, fazer refresh
    if (props.serverSide && props.fetchData) {
      refresh().finally(() => {
        updateLoadingState({ filtering: false });
      });
    } else {
      loadingState.value.filtering = false;
    }
  }

  function getItemClass(item: unknown): string {
    if (typeof props.itemClass === "function") {
      return props.itemClass(item as T);
    }
    return props.itemClass || "";
  }

  function getItemStyle(item: unknown): Record<string, string> {
    if (typeof props.itemStyle === "function") {
      return props.itemStyle(item as T);
    }
    if (typeof props.itemStyle === "string") {
      return {};
    }
    return props.itemStyle || {};
  }

  function getCellClass(col: DataTableColumn, row: unknown, value: unknown): string {
    if (!col.cellClass) return "";
    if (typeof col.cellClass === "function") {
      return col.cellClass(row, value);
    }
    return col.cellClass;
  }

  function getCellStyle(
    col: DataTableColumn,
    row: unknown,
    value: unknown,
  ): Record<string, string> {
    if (!col.cellStyle) return {};
    if (typeof col.cellStyle === "function") {
      return col.cellStyle(row, value);
    }
    if (typeof col.cellStyle === "string") {
      return {};
    }
    return col.cellStyle;
  }

  function getSortInfo(col: DataTableColumn): { sorted: boolean; order?: "asc" | "desc" } {
    if (props.multiSort && Array.isArray(sortBy.value)) {
      const index = sortBy.value.indexOf(col.key);
      if (index >= 0 && Array.isArray(sortOrder.value)) {
        return { sorted: true, order: sortOrder.value[index] as "asc" | "desc" };
      }
    } else if (!props.multiSort && typeof sortBy.value === "string" && sortBy.value === col.key) {
      return { sorted: true, order: sortOrder.value as "asc" | "desc" };
    }
    return { sorted: false };
  }

  function handleScroll(event: Event): void {
    const target = event.target as HTMLElement;
    scrollTop.value = target.scrollTop;
  }

  function isColumnVisible(key: string): boolean {
    return !hiddenColumns.value.has(key);
  }

  function toggleColumn(key: string): void {
    if (hiddenColumns.value.has(key)) hiddenColumns.value.delete(key);
    else hiddenColumns.value.add(key);
  }

  function startEdit(row: unknown, colKey: string, index: number): void {
    try {
      const rowKey = getRowKey(row, index);
      props.onUpdateEditingCell?.({ rowKey, colKey });
      props.onUpdateEditValue?.(String(getCellValue(row, colKey) ?? ""));
      // keyboardState.isEditing é gerenciado pelo próprio composable
      if (keyboardState.isEditing.value !== true) {
        // Atualizar via callback se disponível
        const keyboardOptions = keyboardState as unknown as {
          onUpdateIsEditing?: (v: boolean) => void;
        };
        keyboardOptions.onUpdateIsEditing?.(true);
      }
      nextTick(() => {
        const input = document.querySelector(
          '[data-testid="torq-datatable-edit-input"]',
        ) as HTMLInputElement;
        input?.focus();
      });
    } catch (error) {
      errorHandler.handleComponentError(error, "TorqDataTable", "edit_start", {
        source: "startEdit",
        metadata: { column: colKey },
      });
    }
  }

  function saveEdit(): void {
    try {
      if (editingCell.value) {
        const row = filteredData.value.find(
          (r, idx) => getRowKey(r, idx) === editingCell.value?.rowKey,
        );
        const colKey = editingCell.value.colKey;
        if (row) {
          const oldValue = getCellValue(row, colKey);

          // Optimistic update
          if (props.onEdit) {
            // Atualizar localmente imediatamente
            const index = filteredData.value.findIndex(
              (r, idx) => getRowKey(r, idx) === editingCell.value?.rowKey,
            );
            if (index !== -1 && Array.isArray(props.data)) {
              const dataArray = props.data as T[];
              const dataIndex = dataArray.findIndex(
                (r) => getRowKey(r, 0) === editingCell.value?.rowKey,
              );
              if (dataIndex !== -1) {
                (dataArray[dataIndex] as Record<string, unknown>)[colKey] = editValue.value;
                emit("update:data", [...dataArray]);
              }
            }

            // Enviar para servidor
            props.onEdit(row as T, colKey, editValue.value).catch((error) => {
              // Reverter em caso de erro
              if (index !== -1 && Array.isArray(props.data)) {
                const dataArray = props.data as T[];
                const dataIndex = dataArray.findIndex(
                  (r) => getRowKey(r, 0) === editingCell.value?.rowKey,
                );
                if (dataIndex !== -1) {
                  (dataArray[dataIndex] as Record<string, unknown>)[colKey] = oldValue;
                  emit("update:data", [...dataArray]);
                }
              }
              errorHandler.handleComponentError(error, "TorqDataTable", "edit_save", {
                source: "saveEdit",
              });
            });
          } else {
            // Sem optimistic update, apenas emitir evento
            emit("edit", row, colKey, editValue.value);
          }
        }
      }
      // keyboardState.isEditing é gerenciado pelo próprio composable
      const keyboardOptions = keyboardState as unknown as {
        onUpdateIsEditing?: (v: boolean) => void;
      };
      keyboardOptions.onUpdateIsEditing?.(false);
      cancelEdit();
    } catch (error) {
      errorHandler.handleComponentError(error, "TorqDataTable", "edit_save", {
        source: "saveEdit",
      });
    }
  }

  function cancelEdit(): void {
    editingCell.value = null;
    editValue.value = "";
    // Notificar keyboardState que a edição foi cancelada
    if (keyboardState.isEditing.value) {
      // keyboardState.isEditing é gerenciado pelo próprio composable
      const keyboardOptions = keyboardState as unknown as {
        onUpdateIsEditing?: (v: boolean) => void;
      };
      keyboardOptions.onUpdateIsEditing?.(false);
    }
  }

  function changePage(page: number): void {
    if (page < 1 || page > totalPages.value) return;

    updateLoadingState({ paginating: true });
    currentPage.value = page;
    emit("update:page", page);
    emit("paginate", page, currentItemsPerPage.value);
    if (containerRef.value) containerRef.value.scrollTop = 0;

    // Se server-side, fazer refresh
    if (props.serverSide && props.fetchData) {
      refresh().finally(() => {
        updateLoadingState({ paginating: false });
      });
    } else {
      loadingState.value.paginating = false;
    }
  }

  function changeItemsPerPage(itemsPerPage: number): void {
    currentItemsPerPage.value = itemsPerPage;
    currentPage.value = 1;
    emit("update:itemsPerPage", itemsPerPage);
    emit("update:page", 1);
    emit("paginate", 1, itemsPerPage);
  }

  function goToFirstPage(): void {
    changePage(1);
  }
  function goToLastPage(): void {
    changePage(totalPages.value);
  }
  function goToPreviousPage(): void {
    changePage(currentPage.value - 1);
  }
  function goToNextPage(): void {
    changePage(currentPage.value + 1);
  }

  function handleClickOutside(event: MouseEvent): void {
    const target = event.target as HTMLElement;
    if (
      showColumnSelector.value &&
      !target.closest('[data-testid="torq-datatable-column-selector"]') &&
      !target.closest('[data-testid="torq-datatable-column-selector-panel"]')
    ) {
      showColumnSelector.value = false;
    }
  }

  // Watchers para server-side
  watch(
    () => debouncedSearchQuery.value,
    (newQuery) => {
      if (props.serverSide && props.fetchData) {
        emit("server-search", newQuery);
        refresh();
      }
    },
  );

  watch(
    () => currentPage.value,
    () => {
      if (props.serverSide && props.fetchData) {
        refresh();
      }
    },
  );

  watch(
    () => currentItemsPerPage.value,
    () => {
      if (props.serverSide && props.fetchData) {
        refresh();
      }
    },
  );

  // Carregar dados iniciais se server-side
  if (props.serverSide && props.fetchData) {
    nextTick(() => {
      refresh();
    });
  }

  onMounted(() => {
    document.addEventListener("click", handleClickOutside);

    // Iniciar polling se habilitado
    if (props.polling?.enabled) {
      startPolling();
    }
  });

  onUnmounted(() => {
    // Cleanup debounce timer
    if (searchDebounceTimer !== null) {
      clearTimeout(searchDebounceTimer);
    }

    // Cancelar requisição pendente
    if (abortController.value) {
      abortController.value.abort();
    }

    // Parar polling
    stopPolling();

    document.removeEventListener("click", handleClickOutside);
  });

  return {
    containerRef,
    searchQuery,
    sortBy,
    sortOrder,
    selectedRows,
    hiddenColumns,
    showColumnSelector,
    scrollTop,
    editingCell,
    editValue,
    currentPage,
    currentItemsPerPage,
    visibleColumns,
    columnCount,
    filteredData,
    visibleRows,
    startIndex,
    endIndex,
    offsetBefore,
    offsetAfter,
    isAllSelected,
    totalItemsComputed,
    totalPages,
    paginationInfo,
    rowHeight,
    expandedRows,
    columnFilters,
    getCellValue,
    getRowKey,
    isRowSelected,
    toggleRow,
    toggleSelectAll,
    handleSort,
    handleScroll,
    isColumnVisible,
    toggleColumn,
    startEdit,
    saveEdit,
    cancelEdit,
    changePage,
    changeItemsPerPage,
    goToFirstPage,
    goToLastPage,
    goToPreviousPage,
    goToNextPage,
    toggleExpand,
    isExpanded,
    setColumnFilter,
    getItemClass,
    getItemStyle,
    getCellClass,
    getCellStyle,
    getSortInfo,
    keyboardState,
    // Novas funcionalidades para API
    errorState,
    loadingState,
    refresh,
    refetch: refresh,
    startPolling,
    stopPolling,
  } as const;
}
