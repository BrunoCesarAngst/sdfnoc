import { computed, watch, onMounted, onUnmounted, type ComputedRef } from "vue";
import { useTorqNotifications } from "@/composables/feedback/useTorqNotifications";

export interface CrudField {
  id: string;
  value: string;
  text: string;
  tipo: "text" | "decimal" | "number" | "date" | "email" | "tel";
  obrigatorio?: boolean;
  maxlength?: number;
  decimais?: number;
  [key: string]: unknown;
}

export interface UseTorqCrudListOptions {
  urlApi: string;
  placeholder: string;
  campos?: CrudField[];
  novoAcao?: boolean;
  editarAcao?: boolean;
  excluirAcao?: boolean;
  fetchItems?: (params: {
    pagina: number;
    tamanhoPagina: number;
    filtro: string;
  }) => Promise<{ registros: unknown[]; total: number }>;
  createItem?: (item: Record<string, unknown>) => Promise<unknown>;
  updateItem?: (item: Record<string, unknown>) => Promise<unknown>;
  deleteItem?: (id: string | number) => Promise<void>;
  fetchItem?: (id: string | number) => Promise<Record<string, unknown>>;
  baseHeight?: number;
  rowHeight?: number;
  /** Props controladas para tornar o componente stateless */
  registros?: unknown[];
  item?: Record<string, unknown>;
  filtro?: string;
  dialog?: boolean;
  dialogConfirmacao?: boolean;
  loading?: boolean;
  totalItems?: number;
  page?: number;
  itemsPerPage?: number;
  onUpdateRegistros?: (value: unknown[]) => void;
  onUpdateItem?: (value: Record<string, unknown>) => void;
  onUpdateFiltro?: (value: string) => void;
  onUpdateDialog?: (value: boolean) => void;
  onUpdateDialogConfirmacao?: (value: boolean) => void;
  onUpdateLoading?: (value: boolean) => void;
  onUpdateTotalItems?: (value: number) => void;
  onUpdatePage?: (value: number) => void;
  onUpdateItemsPerPage?: (value: number) => void;
}

export interface UseTorqCrudListReturn {
  registros: ComputedRef<unknown[]>;
  item: ComputedRef<Record<string, unknown>>;
  filtro: ComputedRef<string>;
  dialog: ComputedRef<boolean>;
  dialogConfirmacao: ComputedRef<boolean>;
  loading: ComputedRef<boolean>;
  totalItems: ComputedRef<number>;
  page: ComputedRef<number>;
  itemsPerPage: ComputedRef<number>;
  pageCount: ComputedRef<number>;
  buscarItens: () => Promise<void>;
  novoItem: () => void;
  abrirItem: (item: unknown) => Promise<void>;
  removerItem: (item: unknown) => void;
  confirmaExclusao: () => Promise<void>;
  salvar: () => Promise<void>;
  resetItem: () => void;
}

export function useTorqCrudList(options: UseTorqCrudListOptions): UseTorqCrudListReturn {
  const {
    placeholder,
    fetchItems,
    createItem,
    updateItem,
    deleteItem,
    fetchItem,
    baseHeight = 175,
    rowHeight = 48,
    onUpdateRegistros,
    onUpdateItem,
    onUpdateFiltro,
    onUpdateDialog,
    onUpdateDialogConfirmacao,
    onUpdateLoading,
    onUpdateTotalItems,
    onUpdatePage,
    onUpdateItemsPerPage,
  } = options;

  const notifications = useTorqNotifications();

  // ===== estado controlado (stateless pattern) =====
  const registros = computed({
    get: () => options.registros ?? [],
    set: (v) => onUpdateRegistros?.(v),
  });

  const item = computed({
    get: () => options.item ?? {},
    set: (v) => onUpdateItem?.(v),
  });

  const filtro = computed({
    get: () => options.filtro ?? "",
    set: (v) => onUpdateFiltro?.(v),
  });

  const dialog = computed({
    get: () => options.dialog ?? false,
    set: (v) => onUpdateDialog?.(v),
  });

  const dialogConfirmacao = computed({
    get: () => options.dialogConfirmacao ?? false,
    set: (v) => onUpdateDialogConfirmacao?.(v),
  });

  const loading = computed({
    get: () => options.loading ?? false,
    set: (v) => onUpdateLoading?.(v),
  });

  const totalItems = computed({
    get: () => options.totalItems ?? 0,
    set: (v) => onUpdateTotalItems?.(v),
  });

  const page = computed({
    get: () => options.page ?? 1,
    set: (v) => onUpdatePage?.(v),
  });

  const itemsPerPage = computed({
    get: () => options.itemsPerPage ?? 8,
    set: (v) => onUpdateItemsPerPage?.(v),
  });

  // ===== computed =====
  const pageCount = computed(() => {
    if (totalItems.value === 0) return 1;
    return Math.ceil(totalItems.value / itemsPerPage.value);
  });

  // Função padrão para buscar itens
  const defaultFetchItems = async (params: {
    pagina: number;
    tamanhoPagina: number;
    filtro: string;
  }): Promise<{ registros: unknown[]; total: number }> => {
    void params;
    // Esta função deve ser substituída pela implementação real
    // Por exemplo, usando axios ou fetch
    throw new Error(
      "fetchItems não implementado. Forneça uma função customizada ou use uma implementação padrão.",
    );
  };

  // Função padrão para criar item
  const defaultCreateItem = async (itemData: Record<string, unknown>): Promise<unknown> => {
    void itemData;
    throw new Error("createItem não implementado.");
  };

  // Função padrão para atualizar item
  const defaultUpdateItem = async (itemData: Record<string, unknown>): Promise<unknown> => {
    void itemData;
    throw new Error("updateItem não implementado.");
  };

  // Função padrão para deletar item
  const defaultDeleteItem = async (id: string | number): Promise<void> => {
    void id;
    throw new Error("deleteItem não implementado.");
  };

  // Função padrão para buscar item por ID
  const defaultFetchItem = async (id: string | number): Promise<Record<string, unknown>> => {
    void id;
    throw new Error("fetchItem não implementado.");
  };

  const fetchItemsFn = fetchItems || defaultFetchItems;
  const createItemFn = createItem || defaultCreateItem;
  const updateItemFn = updateItem || defaultUpdateItem;
  const deleteItemFn = deleteItem || defaultDeleteItem;
  const fetchItemFn = fetchItem || defaultFetchItem;

  // ===== métodos =====
  const handleResize = (): void => {
    const tam = Math.trunc((window.innerHeight - baseHeight) / rowHeight);
    const novoTam = Math.max(3, tam) - 1;
    if (novoTam !== itemsPerPage.value) {
      onUpdateItemsPerPage?.(novoTam);
    }
  };

  const buscarItens = async (): Promise<void> => {
    onUpdateLoading?.(true);
    try {
      const result = await fetchItemsFn({
        pagina: page.value,
        tamanhoPagina: itemsPerPage.value,
        filtro: filtro.value,
      });

      onUpdateRegistros?.(result.registros);
      onUpdateTotalItems?.(result.total);

      // Ajustar página se necessário
      if (page.value > pageCount.value && pageCount.value > 0) {
        onUpdatePage?.(1);
      }
    } catch {
      notifications.error(`Erro ao buscar ${placeholder.toLowerCase()}`, "Erro");
    } finally {
      onUpdateLoading?.(false);
    }
  };

  const novoItem = (): void => {
    resetItem();
    onUpdateDialog?.(true);
  };

  const abrirItem = async (itemData: unknown): Promise<void> => {
    const itemObj = itemData as Record<string, unknown>;
    const itemId = itemObj.id;
    if (!itemId || (typeof itemId !== "string" && typeof itemId !== "number")) {
      notifications.error("Item selecionado não possui ID válido.", "Erro");
      return;
    }

    try {
      onUpdateLoading?.(true);
      const fetchedItem = await fetchItemFn(itemId);
      onUpdateItem?.(fetchedItem);
      onUpdateDialog?.(true);
    } catch {
      notifications.error(`Erro ao carregar ${placeholder.toLowerCase()}`, "Erro");
    } finally {
      onUpdateLoading?.(false);
    }
  };

  const removerItem = (itemData: unknown): void => {
    onUpdateItem?.(itemData as Record<string, unknown>);
    onUpdateDialogConfirmacao?.(true);
  };

  const confirmaExclusao = async (): Promise<void> => {
    onUpdateDialogConfirmacao?.(false);
    const itemId = item.value.id;
    if (!itemId || (typeof itemId !== "string" && typeof itemId !== "number")) {
      notifications.error("Item selecionado não possui ID válido.", "Erro");
      return;
    }

    try {
      onUpdateLoading?.(true);
      await deleteItemFn(itemId);
      resetItem();
      notifications.success(`${placeholder} deletado!`, "Sucesso");
      await buscarItens();
    } catch {
      notifications.error(`Erro ao deletar ${placeholder.toLowerCase()}`, "Erro");
    } finally {
      onUpdateLoading?.(false);
    }
  };

  const salvar = async (): Promise<void> => {
    onUpdateDialog?.(false);

    try {
      onUpdateLoading?.(true);
      if (item.value.id) {
        // Atualizar
        await updateItemFn(item.value);
        notifications.success(`${placeholder} atualizado com sucesso!`, "Sucesso");
      } else {
        // Criar
        await createItemFn(item.value);
        notifications.success(`${placeholder} salvo com sucesso!`, "Sucesso");
      }
      resetItem();
      await buscarItens();
    } catch {
      notifications.error(`Erro ao salvar ${placeholder.toLowerCase()}`, "Erro");
      onUpdateDialog?.(true); // Reabre o diálogo em caso de erro
    } finally {
      onUpdateLoading?.(false);
    }
  };

  const resetItem = (): void => {
    onUpdateItem?.({});
  };

  // ===== watchers =====
  watch(page, () => {
    buscarItens();
  });

  watch(itemsPerPage, () => {
    buscarItens();
  });

  watch(filtro, () => {
    onUpdatePage?.(1); // Resetar para primeira página ao filtrar
    buscarItens();
  });

  // Lifecycle
  onMounted(() => {
    handleResize();
    window.addEventListener("resize", handleResize);
    buscarItens();
  });

  onUnmounted(() => {
    window.removeEventListener("resize", handleResize);
  });

  return {
    registros,
    item,
    filtro,
    dialog,
    dialogConfirmacao,
    loading,
    totalItems,
    page,
    itemsPerPage,
    pageCount,
    buscarItens,
    novoItem,
    abrirItem,
    removerItem,
    confirmaExclusao,
    salvar,
    resetItem,
  };
}
