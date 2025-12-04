import { computed, watch, type ComputedRef } from "vue";

export interface UseTorqToolbarOptions {
  /** Densidade inicial */
  initialDense?: boolean;
  /** Query de busca inicial */
  initialSearchQuery?: string;
  /** Se deve persistir densidade em localStorage */
  persistDensity?: boolean;
  /** Chave para persistência */
  storageKey?: string;
  /** Callback ao mudar densidade */
  onDensityChange?: (dense: boolean) => void;
  /** Callback ao buscar */
  onSearch?: (query: string) => void;
  /** Debounce da busca (ms) */
  searchDebounce?: number;
  /** Props controladas para tornar o componente stateless */
  dense?: boolean;
  searchQuery?: string;
  onUpdateDense?: (value: boolean) => void;
  onUpdateSearchQuery?: (value: string) => void;
}

export interface UseTorqToolbarReturn {
  /** Se está em modo denso (controlado) */
  dense: ComputedRef<boolean>;
  /** Query de busca (controlada) */
  searchQuery: ComputedRef<string>;
  /** Alternar densidade */
  toggleDensity: () => void;
  /** Definir densidade */
  setDensity: (value: boolean) => void;
  /** Definir query de busca */
  setSearchQuery: (query: string) => void;
  /** Limpar busca */
  clearSearch: () => void;
  /** Se há busca ativa */
  hasSearch: ComputedRef<boolean>;
}

/**
 * Composable para gerenciar toolbar (STATELESS)
 */
export function useTorqToolbar(options: UseTorqToolbarOptions = {}): UseTorqToolbarReturn {
  const {
    initialDense = false,
    initialSearchQuery = "",
    persistDensity = false,
    storageKey = "torq-toolbar",
    onDensityChange,
    onSearch,
    searchDebounce = 300,
    onUpdateDense,
    onUpdateSearchQuery,
  } = options;

  // carregar densidade persistida
  const loadDensity = (): boolean => {
    if (!persistDensity || typeof window === "undefined") {
      return initialDense;
    }
    try {
      const stored = localStorage.getItem(`${storageKey}:density`);
      return stored !== null ? JSON.parse(stored) : initialDense;
    } catch {
      return initialDense;
    }
  };

  // ===== estado controlado (stateless pattern) =====
  const dense = computed({
    get: () => options.dense ?? loadDensity(),
    set: (value) => onUpdateDense?.(value),
  });

  const searchQuery = computed({
    get: () => options.searchQuery ?? initialSearchQuery,
    set: (value) => onUpdateSearchQuery?.(value),
  });

  let searchTimeout: ReturnType<typeof setTimeout> | null = null;

  // ===== computed =====
  const hasSearch = computed(() => searchQuery.value.trim().length > 0);

  // ===== métodos =====
  const toggleDensity = (): void => {
    onUpdateDense?.(!dense.value);
  };

  const setDensity = (value: boolean): void => {
    onUpdateDense?.(value);
  };

  const setSearchQuery = (query: string): void => {
    onUpdateSearchQuery?.(query);
  };

  const clearSearch = (): void => {
    onUpdateSearchQuery?.("");
  };

  // ===== watchers =====
  // observar densidade para persistência
  if (persistDensity && typeof window !== "undefined") {
    watch(dense, (newValue) => {
      try {
        localStorage.setItem(`${storageKey}:density`, JSON.stringify(newValue));
      } catch {
        // falha silenciosamente se localStorage não estiver disponível
      }
      onDensityChange?.(newValue);
    });
  } else if (onDensityChange) {
    watch(dense, onDensityChange);
  }

  // observar query de busca com debounce
  if (onSearch) {
    watch(searchQuery, (newQuery) => {
      if (searchTimeout) {
        clearTimeout(searchTimeout);
      }
      searchTimeout = setTimeout(() => {
        onSearch(newQuery);
      }, searchDebounce);
    });
  }

  return {
    dense,
    searchQuery,
    toggleDensity,
    setDensity,
    setSearchQuery,
    clearSearch,
    hasSearch,
  };
}

/**
 * useTorqToolbarSearch - Composable específico para busca em toolbar
 */
export interface UseTorqToolbarSearchOptions {
  /** Query inicial */
  initialQuery?: string;
  /** Callback ao buscar */
  onSearch?: (query: string) => void;
  /** Debounce (ms) */
  debounce?: number;
  /** Mínimo de caracteres para buscar */
  minLength?: number;
}

export interface UseTorqToolbarSearchReturn {
  /** Query de busca */
  query: Ref<string>;
  /** Definir query */
  setQuery: (value: string) => void;
  /** Limpar busca */
  clear: () => void;
  /** Se há busca ativa */
  hasQuery: Ref<boolean>;
  /** Se pode buscar (mínimo de caracteres) */
  canSearch: Ref<boolean>;
}

export function useTorqToolbarSearch(
  options: UseTorqToolbarSearchOptions = {},
): UseTorqToolbarSearchReturn {
  const { initialQuery = "", onSearch, debounce = 300, minLength = 0 } = options;

  const query = ref(initialQuery);
  let searchTimeout: ReturnType<typeof setTimeout> | null = null;

  const hasQuery = computed(() => query.value.trim().length > 0);

  const canSearch = computed(() => query.value.trim().length >= minLength);

  const setQuery = (value: string): void => {
    query.value = value;
  };

  const clear = (): void => {
    query.value = "";
  };

  // observar com debounce
  if (onSearch) {
    watch(query, (newQuery) => {
      if (searchTimeout) {
        clearTimeout(searchTimeout);
      }
      if (canSearch.value || newQuery === "") {
        searchTimeout = setTimeout(() => {
          onSearch(newQuery);
        }, debounce);
      }
    });
  }

  return {
    query,
    setQuery,
    clear,
    hasQuery,
    canSearch,
  };
}

/**
 * useTorqToolbarActions - Composable para gerenciar ações de toolbar
 */
export interface TorqToolbarAction {
  /** ID da ação */
  id: string;
  /** Label */
  label: string;
  /** Ícone MDI */
  icon?: string;
  /** Se está desabilitada */
  disabled?: boolean;
  /** Se está visível */
  visible?: boolean;
  /** Handler */
  handler: () => void | Promise<void>;
  /** Dados customizados */
  [key: string]: unknown;
}

export interface UseTorqToolbarActionsOptions {
  /** Ações iniciais */
  initialActions?: TorqToolbarAction[];
  /** Máximo de ações visíveis */
  maxVisible?: number;
  /** Props controladas para tornar o componente stateless */
  actions?: TorqToolbarAction[];
  onUpdateActions?: (actions: TorqToolbarAction[]) => void;
}

export interface UseTorqToolbarActionsReturn {
  /** Lista de ações (controlada) */
  actions: ComputedRef<TorqToolbarAction[]>;
  /** Ações visíveis */
  visibleActions: ComputedRef<TorqToolbarAction[]>;
  /** Ações no overflow */
  overflowActions: ComputedRef<TorqToolbarAction[]>;
  /** Adicionar ação */
  addAction: (action: TorqToolbarAction) => void;
  /** Remover ação */
  removeAction: (id: string) => void;
  /** Executar ação */
  executeAction: (id: string) => Promise<void>;
  /** Atualizar ação */
  updateAction: (id: string, updates: Partial<TorqToolbarAction>) => boolean;
}

export function useTorqToolbarActions(
  options: UseTorqToolbarActionsOptions = {},
): UseTorqToolbarActionsReturn {
  const { initialActions = [], maxVisible = Infinity, onUpdateActions } = options;

  // ===== estado controlado (stateless pattern) =====
  const actions = computed({
    get: () => options.actions ?? initialActions,
    set: (value) => onUpdateActions?.(value),
  });

  // ===== computed =====
  const visibleActions = computed(() => {
    const visible = actions.value.filter((a) => a.visible !== false);
    return visible.slice(0, maxVisible);
  });

  const overflowActions = computed(() => {
    const visible = actions.value.filter((a) => a.visible !== false);
    return visible.slice(maxVisible);
  });

  // ===== métodos =====
  const addAction = (action: TorqToolbarAction): void => {
    const newActions = [...actions.value];
    const index = newActions.findIndex((a) => a.id === action.id);
    if (index !== -1) {
      newActions[index] = action;
    } else {
      newActions.push(action);
    }
    onUpdateActions?.(newActions);
  };

  const removeAction = (id: string): void => {
    const newActions = actions.value.filter((a) => a.id !== id);
    onUpdateActions?.(newActions);
  };

  const executeAction = async (id: string): Promise<void> => {
    const action = actions.value.find((a) => a.id === id);
    if (!action || action.disabled) return;

    try {
      await action.handler();
    } catch {
      // falha silenciosamente em erro de ação
    }
  };

  const updateAction = (id: string, updates: Partial<TorqToolbarAction>): boolean => {
    const index = actions.value.findIndex((a) => a.id === id);
    if (index === -1) return false;

    const newActions = [...actions.value];
    newActions[index] = { ...newActions[index], ...updates };
    onUpdateActions?.(newActions);
    return true;
  };

  return {
    actions,
    visibleActions,
    overflowActions,
    addAction,
    removeAction,
    executeAction,
    updateAction,
  };
}
