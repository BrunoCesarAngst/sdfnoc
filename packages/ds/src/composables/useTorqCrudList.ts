import { ref, computed, watch, onMounted, onUnmounted, type Ref, type ComputedRef } from "vue";
import { useTorqNotifications } from "./useTorqNotifications";

export interface CrudField {
  id: string;
  value: string; // chave do campo no objeto
  text: string; // label do campo
  tipo: "text" | "decimal" | "number" | "date" | "email" | "tel";
  obrigatorio?: boolean;
  maxlength?: number;
  decimais?: number; // para campos decimal
  [key: string]: unknown;
}

export interface UseTorqCrudListOptions {
  /** URL da API para CRUD */
  urlApi: string;
  /** Título/placeholder da listagem */
  placeholder: string;
  /** Campos do formulário de criação/edição */
  campos?: CrudField[];
  /** Se permite criar novos itens */
  novoAcao?: boolean;
  /** Se permite editar itens */
  editarAcao?: boolean;
  /** Se permite excluir itens */
  excluirAcao?: boolean;
  /** Função customizada para buscar itens (substitui a padrão) */
  fetchItems?: (params: {
    pagina: number;
    tamanhoPagina: number;
    filtro: string;
  }) => Promise<{ registros: unknown[]; total: number }>;
  /** Função customizada para criar item */
  createItem?: (item: Record<string, unknown>) => Promise<unknown>;
  /** Função customizada para atualizar item */
  updateItem?: (item: Record<string, unknown>) => Promise<unknown>;
  /** Função customizada para deletar item */
  deleteItem?: (id: string | number) => Promise<void>;
  /** Função customizada para buscar item por ID */
  fetchItem?: (id: string | number) => Promise<Record<string, unknown>>;
  /** Altura base para calcular itens por página (padrão: 175) */
  baseHeight?: number;
  /** Altura de cada linha (padrão: 48) */
  rowHeight?: number;
}

export interface UseTorqCrudListReturn {
  /** Lista de registros */
  registros: Ref<unknown[]>;
  /** Item sendo editado/criado */
  item: Ref<Record<string, unknown>>;
  /** Filtro de busca */
  filtro: Ref<string>;
  /** Diálogo de criação/edição aberto */
  dialog: Ref<boolean>;
  /** Diálogo de confirmação de exclusão aberto */
  dialogConfirmacao: Ref<boolean>;
  /** Se está carregando */
  loading: Ref<boolean>;
  /** Total de itens */
  totalItems: Ref<number>;
  /** Página atual */
  page: Ref<number>;
  /** Itens por página */
  itemsPerPage: Ref<number>;
  /** Total de páginas */
  pageCount: ComputedRef<number>;
  /** Buscar itens */
  buscarItens: () => Promise<void>;
  /** Abrir diálogo para novo item */
  novoItem: () => void;
  /** Abrir diálogo para editar item */
  abrirItem: (item: unknown) => Promise<void>;
  /** Abrir diálogo de confirmação de exclusão */
  removerItem: (item: unknown) => void;
  /** Confirmar exclusão */
  confirmaExclusao: () => Promise<void>;
  /** Salvar item (criar ou atualizar) */
  salvar: () => Promise<void>;
  /** Resetar item */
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
  } = options;

  const notifications = useTorqNotifications();
  const registros = ref<unknown[]>([]);
  const item = ref<Record<string, unknown>>({});
  const filtro = ref("");
  const dialog = ref(false);
  const dialogConfirmacao = ref(false);
  const loading = ref(false);
  const totalItems = ref(0);
  const page = ref(1);
  const itemsPerPage = ref(8);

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

  // Ajustar itens por página baseado na altura da tela
  const handleResize = (): void => {
    const tam = Math.trunc((window.innerHeight - baseHeight) / rowHeight);
    const novoTam = Math.max(3, tam) - 1;
    if (novoTam !== itemsPerPage.value) {
      itemsPerPage.value = novoTam;
    }
  };

  // Buscar itens
  const buscarItens = async (): Promise<void> => {
    loading.value = true;
    try {
      const result = await fetchItemsFn({
        pagina: page.value,
        tamanhoPagina: itemsPerPage.value,
        filtro: filtro.value,
      });

      registros.value = result.registros;
      totalItems.value = result.total;

      // Ajustar página se necessário
      if (page.value > pageCount.value && pageCount.value > 0) {
        page.value = 1;
      }
    } catch {
      notifications.error(`Erro ao buscar ${placeholder.toLowerCase()}`, "Erro");
    } finally {
      loading.value = false;
    }
  };

  // Novo item
  const novoItem = (): void => {
    resetItem();
    dialog.value = true;
  };

  // Abrir item para edição
  const abrirItem = async (itemData: unknown): Promise<void> => {
    const itemObj = itemData as Record<string, unknown>;
    const itemId = itemObj.id;
    if (!itemId || (typeof itemId !== "string" && typeof itemId !== "number")) {
      notifications.error("Item selecionado não possui ID válido.", "Erro");
      return;
    }

    try {
      loading.value = true;
      const fetchedItem = await fetchItemFn(itemId);
      item.value = fetchedItem;
      dialog.value = true;
    } catch {
      notifications.error(`Erro ao carregar ${placeholder.toLowerCase()}`, "Erro");
    } finally {
      loading.value = false;
    }
  };

  // Remover item
  const removerItem = (itemData: unknown): void => {
    item.value = itemData as Record<string, unknown>;
    dialogConfirmacao.value = true;
  };

  // Confirmar exclusão
  const confirmaExclusao = async (): Promise<void> => {
    dialogConfirmacao.value = false;
    const itemId = item.value.id;
    if (!itemId || (typeof itemId !== "string" && typeof itemId !== "number")) {
      notifications.error("Item selecionado não possui ID válido.", "Erro");
      return;
    }

    try {
      loading.value = true;
      await deleteItemFn(itemId);
      resetItem();
      notifications.success(`${placeholder} deletado!`, "Sucesso");
      await buscarItens();
    } catch {
      notifications.error(`Erro ao deletar ${placeholder.toLowerCase()}`, "Erro");
    } finally {
      loading.value = false;
    }
  };

  // Salvar item (criar ou atualizar)
  const salvar = async (): Promise<void> => {
    dialog.value = false;

    try {
      loading.value = true;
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
      dialog.value = true; // Reabre o diálogo em caso de erro
    } finally {
      loading.value = false;
    }
  };

  // Resetar item
  const resetItem = (): void => {
    item.value = {};
  };

  // Observar mudanças
  watch(page, () => {
    buscarItens();
  });

  watch(itemsPerPage, () => {
    buscarItens();
  });

  watch(filtro, () => {
    page.value = 1; // Resetar para primeira página ao filtrar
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
