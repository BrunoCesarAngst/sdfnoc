import { ref, computed, watch } from "vue";
import { errorHandler } from "../utils/error";

export interface TorqTreeItem {
  [key: string]: unknown;
}

export interface TorqTreeItemType {
  icon?: string;
  color?: string;
  class?: string | ((item: TorqTreeItem) => string);
  muted?: boolean;
  badge?: (item: TorqTreeItem) => string | number | null;
}

export interface TorqTreeTypes {
  readonly [key: string]: TorqTreeItemType;
}

export interface UseTorqTreeViewProps {
  items: readonly TorqTreeItem[];
  itemKey?: string;
  itemText?: string;
  itemChildren?: string;
  open?: readonly (string | number)[];
  openAll?: boolean;
  search?: string;
  activatable?: boolean;
  active?: readonly (string | number)[];
  returnObject?: boolean;
  color?: string;
  dense?: boolean;
  types?: TorqTreeTypes;
  /** Função para carregar filhos assincronamente */
  loadChildren?: (item: TorqTreeItem) => Promise<TorqTreeItem[]>;
  /** Debounce para search (ms) */
  searchDebounce?: number;
  /** ⭐ NOVO: Função alternativa para obter filhos (suporta paths aninhados) */
  getChildren?: (item: TorqTreeItem) => readonly TorqTreeItem[] | undefined;
  /** ⭐ NOVO: Validação antes de ativar */
  onBeforeActivate?: (item: TorqTreeItem) => boolean | Promise<boolean>;
}

export interface UseTorqTreeViewEmits {
  (e: "update:open", value: readonly (string | number)[]): void;
  (e: "update:active", value: readonly (string | number)[]): void;
  (e: "contextmenu", event: MouseEvent, item: TorqTreeItem): void;
}

export function useTorqTreeView(
  props: UseTorqTreeViewProps,
  emit: (event: string, ...args: unknown[]) => void,
) {
  // estado
  const openItemsSet = ref<Set<string | number>>(new Set(props.open));
  const activeItemsSet = ref<Set<string | number>>(new Set(props.active));
  const loadingItemsSet = ref<Set<string | number>>(new Set());
  const loadedChildrenMap = ref<Map<string | number, TorqTreeItem[]>>(new Map());
  const debouncedSearch = ref(props.search || "");

  // debounce timer
  let searchDebounceTimer: number | null = null;

  // auxiliares
  function getItemKey(item: TorqTreeItem, index?: number): string | number {
    const key = props.itemKey || "id";
    const value = item[key];

    if (value !== undefined && (typeof value === "string" || typeof value === "number")) {
      return value;
    }

    return index ?? 0;
  }

  function getItemText(item: TorqTreeItem): string {
    const textKey = props.itemText || "name";
    const value = item[textKey];
    return typeof value === "string" ? value : "";
  }

  function getItemChildren(item: TorqTreeItem): readonly TorqTreeItem[] | undefined {
    const key = getItemKey(item);

    // Se já carregou filhos dinamicamente, retorna eles
    if (loadedChildrenMap.value.has(key)) {
      return loadedChildrenMap.value.get(key);
    }

    // ⭐ NOVO: Se getChildren foi fornecido, usar ele (suporta paths aninhados)
    if (typeof props.getChildren === "function") {
      const children = props.getChildren(item);
      return children;
    }

    // Fallback para itemChildren padrão
    const childrenKey = props.itemChildren || "children";
    const value = item[childrenKey];
    return Array.isArray(value) ? value : undefined;
  }

  function isLoading(item: TorqTreeItem): boolean {
    const key = getItemKey(item);
    return loadingItemsSet.value.has(key);
  }

  // Sincroniza com props
  watch(
    () => props.open,
    (newOpen) => {
      openItemsSet.value = new Set(newOpen);
    },
    { deep: true },
  );

  watch(
    () => props.active,
    (newActive) => {
      activeItemsSet.value = new Set(newActive);
    },
    { deep: true },
  );

  // Debounce search
  watch(
    () => props.search,
    (newSearch) => {
      if (searchDebounceTimer !== null) {
        clearTimeout(searchDebounceTimer);
      }

      const debounceTime = props.searchDebounce ?? 300;

      if (debounceTime === 0) {
        debouncedSearch.value = newSearch || "";
      } else {
        searchDebounceTimer = window.setTimeout(() => {
          debouncedSearch.value = newSearch || "";
          searchDebounceTimer = null;
        }, debounceTime);
      }
    },
  );

  // Se openAll está ativo, abre todos os itens
  watch(
    () => props.openAll,
    (openAll) => {
      if (openAll) {
        const allKeys = new Set<string | number>();

        const collectKeys = (items: readonly TorqTreeItem[]): void => {
          items.forEach((item) => {
            const key = getItemKey(item);
            const children = getItemChildren(item);

            if (children && children.length > 0) {
              allKeys.add(key);
              collectKeys(children);
            }
          });
        };

        collectKeys(props.items);

        openItemsSet.value = allKeys;
        emit("update:open", Array.from(allKeys));
      }
    },
    { immediate: true },
  );

  // Filtra itens com base na busca (com debounce)
  const filteredItems = computed((): readonly TorqTreeItem[] => {
    if (!debouncedSearch.value) return props.items;

    const searchLower = debouncedSearch.value.toLowerCase();

    const filterItems = (items: readonly TorqTreeItem[]): TorqTreeItem[] => {
      return items.reduce((acc: TorqTreeItem[], item) => {
        const text = getItemText(item).toLowerCase();
        const children = getItemChildren(item);
        const filteredChildren = children ? filterItems(children) : [];

        // Item corresponde ou tem filhos que correspondem
        if (text.includes(searchLower) || filteredChildren.length > 0) {
          const newItem = { ...item };

          if (filteredChildren.length > 0) {
            const childrenKey = props.itemChildren || "children";
            newItem[childrenKey] = filteredChildren;

            // auto-expande itens com resultados
            const key = getItemKey(item);
            openItemsSet.value.add(key);
          }

          acc.push(newItem);
        }

        return acc;
      }, []);
    };

    return filterItems(props.items);
  });

  // manipuladores
  async function handleToggle(item: TorqTreeItem): Promise<void> {
    const key = getItemKey(item);

    if (openItemsSet.value.has(key)) {
      // Fechar
      openItemsSet.value.delete(key);
      emit("update:open", Array.from(openItemsSet.value));
    } else {
      // Abrir - verificar se precisa carregar filhos
      const children = getItemChildren(item);
      const hasLoadFunction = typeof props.loadChildren === "function";
      const needsLoading = hasLoadFunction && !children && !loadedChildrenMap.value.has(key);

      if (needsLoading) {
        // Carregar filhos assincronamente
        loadingItemsSet.value.add(key);

        try {
          const loadedChildren = await props.loadChildren!(item);
          loadedChildrenMap.value.set(key, loadedChildren);

          // ⭐ NOVO: Emitir observações se existirem após carregar filhos
          if (
            item.observacoesInternacionalizada &&
            typeof item.observacoesInternacionalizada === "string" &&
            item.observacoesInternacionalizada.length > 0
          ) {
            emit("observations-shown", item, item.observacoesInternacionalizada);
          }

          // Abrir após carregar
          openItemsSet.value.add(key);
          emit("update:open", Array.from(openItemsSet.value));
        } catch (error) {
          errorHandler.handleComponentError(
            error instanceof Error ? error : new Error(String(error)),
            "TorqTreeView",
            "loadChildren",
            {
              source: "useTorqTreeView",
              action: "loadChildren",
              metadata: { itemKey: key },
            },
          );
          emit("load-error", error, item);
        } finally {
          loadingItemsSet.value.delete(key);
        }
      } else {
        // Apenas abrir
        openItemsSet.value.add(key);
        emit("update:open", Array.from(openItemsSet.value));
      }
    }
  }

  async function handleActivate(item: TorqTreeItem): Promise<void> {
    if (!props.activatable) return;

    // ⭐ NOVO: Validação antes de ativar
    if (typeof props.onBeforeActivate === "function") {
      try {
        const result = props.onBeforeActivate(item);
        const canActivate = result instanceof Promise ? await result : result;
        if (!canActivate) {
          return; // Cancelar ativação
        }
      } catch (error) {
        console.error("Erro na validação onBeforeActivate:", error);
        return; // Cancelar ativação em caso de erro
      }
    }

    const key = props.returnObject ? (item as unknown as string | number) : getItemKey(item);

    // Toggle ou substitui
    if (activeItemsSet.value.has(key)) {
      activeItemsSet.value.delete(key);
    } else {
      activeItemsSet.value.clear();
      activeItemsSet.value.add(key);
    }

    emit("update:active", Array.from(activeItemsSet.value));
  }

  function handleContextMenu(event: MouseEvent, item: TorqTreeItem): void {
    emit("contextmenu", event, item);
  }

  return {
    // estado
    openItemsSet,
    activeItemsSet,
    filteredItems,
    loadingItemsSet,
    loadedChildrenMap,
    debouncedSearch,

    // auxiliares
    getItemKey,
    getItemText,
    getItemChildren,
    isLoading,

    // manipuladores
    handleToggle,
    handleActivate,
    handleContextMenu,
  };
}
