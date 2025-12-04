import { ref, computed, watch, onMounted, nextTick, type ComputedRef } from "vue";
import { generateId } from "@/utils/id-generator";
import {
  fuzzyMatch,
  calculateRelevanceScore,
  splitTextForHighlight,
  type TextPart,
} from "@/utils/text-normalize";

// ==================== types ====================

export interface UseTorqComboFieldProps<T = Record<string, unknown>> {
  modelValue?: T | null | T[];
  itens?: readonly T[];
  itemText?: string;
  itemValue?: string;
  label?: string;
  hint?: string;
  persistentHint?: boolean;
  habilitado?: boolean;
  readonly?: boolean;
  obrigatorio?: boolean;
  clearable?: boolean;
  mostraCodigo?: boolean;
  visualizar?: string;
  editar?: string;
  atributoRegras?: unknown;
  remoteUrl?: string;
  remoteParams?: Record<string, string | number | boolean | null | undefined>;
  searchDebounce?: number;
  cacheTimeout?: number;
  fallbackItems?: readonly T[];
  returnObject?: boolean;
  multiple?: boolean;
  maxSelections?: number;
  creatable?: boolean;
  createText?: string;
  groupBy?: string;
  virtual?: boolean;
  itemHeight?: number;
  /** Props controladas para tornar o componente stateless */
  searchQuery?: string;
  menuOpen?: boolean;
  highlightedIndex?: number;
  error?: string;
  visible?: boolean;
  editable?: boolean;
  isLoading?: boolean;
  isOnline?: boolean;
  remoteItems?: readonly T[];
  onUpdateSearchQuery?: (v: string) => void;
  onUpdateMenuOpen?: (v: boolean) => void;
  onUpdateHighlightedIndex?: (v: number) => void;
  onUpdateError?: (v: string) => void;
  onUpdateVisible?: (v: boolean) => void;
  onUpdateEditable?: (v: boolean) => void;
  onUpdateIsLoading?: (v: boolean) => void;
  onUpdateIsOnline?: (v: boolean) => void;
  onUpdateRemoteItems?: (v: T[]) => void;
}

export interface UseTorqComboFieldEmits<T = Record<string, unknown>> {
  (e: "update:modelValue", v: T | null | T[]): void;
  (e: "update:search-query", v: string): void;
  (e: "update:menu-open", v: boolean): void;
  (e: "update:highlighted-index", v: number): void;
  (e: "update:error", v: string): void;
  (e: "update:visible", v: boolean): void;
  (e: "update:editable", v: boolean): void;
  (e: "update:is-loading", v: boolean): void;
  (e: "update:is-online", v: boolean): void;
  (e: "update:remote-items", v: T[]): void;
  (e: "change", v: T | null | T[]): void;
  (e: "input", v: T | null | T[]): void;
  (e: "alterouCampoRegras", v: T | null, atributo: unknown): void;
  (e: "click", event?: MouseEvent): void;
  (e: "remote-error", error: Error): void;
  (e: "remote-success", items: T[]): void;
  (e: "search", query: string): void;
  (e: "select", item: T | null): void;
  (e: "open"): void;
  (e: "close"): void;
  (e: "create", value: string): void;
  (e: "remove-chip", item: T): void;
  (e: "validation-error", error: string): void;
  (e: "validation-success"): void;
}

interface CacheEntry<T> {
  data: T[];
  timestamp: number;
}

export interface FilteredItemWithScore<T> {
  item: T;
  score: number;
}

export interface GroupedItem<T> {
  group: string;
  items: T[];
}

export interface UseTorqComboFieldState<T> {
  id: string;
  searchQuery: ComputedRef<string>;
  menuOpen: ComputedRef<boolean>;
  highlightedIndex: ComputedRef<number>;
  error: ComputedRef<string>;
  visible: ComputedRef<boolean>;
  editable: ComputedRef<boolean>;
  inputRef: Ref<HTMLInputElement | null>;
  listboxRef: Ref<HTMLElement | null>;
  selectedItem: ComputedRef<T | null | undefined>;
  selectedItems: ComputedRef<T[]>;
  displayText: ComputedRef<string>;
  inputValue: ComputedRef<string>;
  filteredItems: ComputedRef<readonly T[]>;
  filteredItemsWithScore: ComputedRef<readonly FilteredItemWithScore<T>[]>;
  groupedItems: ComputedRef<readonly GroupedItem<T>[]>;
  canCreate: ComputedRef<boolean>;
  createLabel: ComputedRef<string>;
  isRequired: ComputedRef<boolean>;
  isReadonly: ComputedRef<boolean>;
  isDisabled: ComputedRef<boolean>;
  isLoading: ComputedRef<boolean>;
  isOnline: ComputedRef<boolean>;
  openMenu: () => void;
  closeMenu: () => void;
  selectItem: (item: T | null) => void;
  removeChip: (item: T) => void;
  createItem: (value: string) => T | null;
  handleClear: (event?: MouseEvent) => void;
  handleClick: (event?: MouseEvent) => void;
  handleKeyDown: (event: KeyboardEvent) => void;
  handleSearchInput: (event: Event) => void;
  handleBlur: () => void;
  validate: () => void;
  clearCache: () => void;
  scrollToHighlighted: () => void;
  scrollToSelected: () => void;
  getHighlightedText: (text: string) => TextPart[];
  isItemSelected: (item: T) => boolean;
}

// ==================== gerenciador de cache ====================

class ComboFieldCacheManager<T> {
  private cache = new Map<string, CacheEntry<T>>();

  set(key: string, data: T[], timeout: number): void {
    this.cache.set(key, {
      data,
      timestamp: Date.now(),
    });

    // limpeza automática após timeout
    setTimeout(() => {
      this.cache.delete(key);
    }, timeout);
  }

  get(key: string, timeout: number): T[] | null {
    const entry = this.cache.get(key);
    if (!entry) return null;

    const isExpired = Date.now() - entry.timestamp > timeout;
    if (isExpired) {
      this.cache.delete(key);
      return null;
    }

    return entry.data;
  }

  clear(): void {
    this.cache.clear();
  }

  has(key: string, timeout: number): boolean {
    return this.get(key, timeout) !== null;
  }
}

// cache global singleton
const cacheManager = new ComboFieldCacheManager();

// ==================== composable ====================

export function useTorqComboField<T = Record<string, unknown>>(
  props: UseTorqComboFieldProps<T>,
  emit: (event: string, ...args: unknown[]) => void,
): UseTorqComboFieldState<T> {
  // ===== estado controlado (stateless pattern) =====
  const id = generateId("torq-combo");

  const searchQuery = computed({
    get: () => props.searchQuery ?? "",
    set: (v) => {
      emit("update:search-query", v);
      props.onUpdateSearchQuery?.(v);
    },
  });

  const menuOpen = computed({
    get: () => props.menuOpen ?? false,
    set: (v) => {
      emit("update:menu-open", v);
      props.onUpdateMenuOpen?.(v);
    },
  });

  const highlightedIndex = computed({
    get: () => props.highlightedIndex ?? 0,
    set: (v) => {
      emit("update:highlighted-index", v);
      props.onUpdateHighlightedIndex?.(v);
    },
  });

  const error = computed({
    get: () => props.error ?? "",
    set: (v) => {
      emit("update:error", v);
      props.onUpdateError?.(v);
    },
  });

  const visible = computed({
    get: () => props.visible ?? true,
    set: (v) => {
      emit("update:visible", v);
      props.onUpdateVisible?.(v);
    },
  });

  const editable = computed({
    get: () => props.editable ?? false,
    set: (v) => {
      emit("update:editable", v);
      props.onUpdateEditable?.(v);
    },
  });

  const isLoading = computed({
    get: () => props.isLoading ?? false,
    set: (v) => {
      emit("update:is-loading", v);
      props.onUpdateIsLoading?.(v);
    },
  });

  const isOnline = computed({
    get: () => props.isOnline ?? navigator.onLine,
    set: (v) => {
      emit("update:is-online", v);
      props.onUpdateIsOnline?.(v);
    },
  });

  const remoteItems = computed({
    get: () => props.remoteItems ?? [],
    set: (v) => {
      emit("update:remote-items", v);
      props.onUpdateRemoteItems?.(v);
    },
  });

  const inputRef = ref<HTMLInputElement | null>(null);
  const listboxRef = ref<HTMLElement | null>(null);
  const searchTimeoutId = ref<ReturnType<typeof setTimeout> | null>(null);

  // detecção de online/offline
  onMounted(() => {
    window.addEventListener("online", () => props.onUpdateIsOnline?.(true));
    window.addEventListener("offline", () => props.onUpdateIsOnline?.(false));
  });

  // ==================== computed ====================

  const selectedItem = computed(() => {
    if (props.multiple) {
      return null; // Em modo múltiplo, não há selectedItem único
    }
    return props.modelValue as T | null;
  });

  // Itens selecionados (para múltipla seleção)
  const selectedItems = computed(() => {
    if (!props.multiple) return [];
    const value = props.modelValue;
    if (!value) return [];
    if (Array.isArray(value)) {
      return value as T[];
    }
    return [];
  });

  const displayText = computed(() => {
    // Em modo múltiplo, não mostra texto no input (usa chips)
    if (props.multiple) {
      return "";
    }

    if (!selectedItem.value) return "";

    // Se returnObject é false, o modelValue pode ser um valor primitivo
    // Nesse caso, precisamos encontrar o item correspondente na lista
    if (!props.returnObject && props.itemValue) {
      const primitiveValue = selectedItem.value;
      const foundItem = availableItems.value.find((item) => {
        const itemObj = item as Record<string, unknown>;
        return itemObj[props.itemValue!] === primitiveValue;
      });

      if (foundItem) {
        const item = foundItem as Record<string, unknown>;
        const textKey = props.itemText || "nome";
        const codeKey = "codigo";

        if (props.mostraCodigo && item[codeKey]) {
          return `${item[codeKey]} - ${item[textKey]}`;
        }
        return String(item[textKey] || "");
      }

      // Se não encontrou, retorna o valor primitivo como string
      return String(primitiveValue);
    }

    // Se returnObject é true, o modelValue é um objeto
    const item = selectedItem.value as Record<string, unknown>;
    const textKey = props.itemText || "nome";
    const codeKey = "codigo";

    if (props.mostraCodigo && item[codeKey]) {
      return `${item[codeKey]} - ${item[textKey]}`;
    }
    return String(item[textKey] || "");
  });

  // Input value: mostra searchQuery quando menu está aberto, displayText quando fechado
  const inputValue = computed(() => {
    if (menuOpen.value) {
      return searchQuery.value;
    }
    return displayText.value;
  });

  // fonte de itens: remoto ou local
  const availableItems = computed(() => {
    // se está carregando remoto, não mostra nada ainda
    if (isLoading.value && remoteItems.value.length === 0) {
      return [] as readonly T[];
    }

    // se tem remote URL, usa remoteItems
    if (props.remoteUrl) {
      // fallback offline: usa fallbackItems se offline e sem cache
      if (!isOnline.value && remoteItems.value.length === 0 && props.fallbackItems) {
        return props.fallbackItems as readonly T[];
      }
      return remoteItems.value as readonly T[];
    }

    // caso contrário, usa itens locais
    return (props.itens || []) as readonly T[];
  });

  // Filtro inteligente com ranking por relevância
  const filteredItemsWithScore = computed(() => {
    if (!searchQuery.value.trim()) {
      return availableItems.value.map((item) => ({ item, score: 0 }));
    }

    const query = searchQuery.value.trim();
    const results: FilteredItemWithScore<T>[] = [];

    for (const item of availableItems.value) {
      const itemObj = item as Record<string, unknown>;
      const textKey = props.itemText || "nome";
      const text = String(itemObj[textKey] || "");
      const code = String(itemObj["codigo"] || "");

      // Verificar match no texto principal
      const textMatches = fuzzyMatch(text, query);
      const codeMatches = code ? fuzzyMatch(code, query) : false;

      if (textMatches || codeMatches) {
        // Calcular score de relevância
        const textScore = calculateRelevanceScore(text, query);
        const codeScore = code ? calculateRelevanceScore(code, query) : 0;
        const score = Math.max(textScore, codeScore);

        results.push({ item, score });
      }
    }

    // Ordenar por score (maior primeiro)
    return results.sort((a, b) => b.score - a.score);
  });

  const filteredItems = computed(() => {
    return filteredItemsWithScore.value.map((r) => r.item);
  });

  // Agrupamento de itens
  const groupedItems = computed(() => {
    if (!props.groupBy || !filteredItems.value.length) {
      return [] as readonly GroupedItem<T>[];
    }

    const groups = new Map<string, T[]>();

    for (const item of filteredItems.value) {
      const itemObj = item as Record<string, unknown>;
      const groupKey = String(itemObj[props.groupBy!] || "Sem categoria");
      if (!groups.has(groupKey)) {
        groups.set(groupKey, []);
      }
      groups.get(groupKey)!.push(item);
    }

    return Array.from(groups.entries()).map(([group, items]) => ({
      group,
      items: items as readonly T[],
    })) as readonly GroupedItem<T>[];
  });

  // Verificar se pode criar novo item
  const canCreate = computed(() => {
    if (!props.creatable) return false;
    const query = searchQuery.value.trim();
    if (!query) return false;

    // Verificar se já existe um item com esse texto
    const textKey = props.itemText || "nome";
    const exists = availableItems.value.some((item) => {
      const itemObj = item as Record<string, unknown>;
      const text = String(itemObj[textKey] || "").toLowerCase();
      return text === query.toLowerCase();
    });

    return !exists;
  });

  // Label para criar novo item
  const createLabel = computed(() => {
    if (!canCreate.value) return "";
    const query = searchQuery.value.trim();
    const createText = props.createText || "Criar";
    return `${createText} "${query}"`;
  });

  const isRequired = computed(() => !!props.obrigatorio);
  const isReadonly = computed(() => props.readonly || !editable.value);
  const isDisabled = computed(() => !props.habilitado);

  // ==================== busca de dados remotos ====================

  async function fetchRemoteData(searchTerm: string = ""): Promise<void> {
    if (!props.remoteUrl) return;

    // gerar chave de cache baseado na URL e parâmetros
    const cacheKey = `${props.remoteUrl}:${searchTerm}:${JSON.stringify(props.remoteParams || {})}`;
    const cacheTimeout = props.cacheTimeout || 5 * 60 * 1000; // 5 minutos default

    // verificar cache primeiro
    const cachedData = cacheManager.get(cacheKey, cacheTimeout);
    if (cachedData) {
      props.onUpdateRemoteItems?.(cachedData as T[]);
      emit("remote-success", cachedData as T[]);
      return;
    }

    // se offline, tenta usar fallback
    if (!isOnline.value) {
      if (props.fallbackItems) {
        props.onUpdateRemoteItems?.([...props.fallbackItems] as T[]);
      }
      return;
    }

    // fazer requisição
    props.onUpdateIsLoading?.(true);
    props.onUpdateError?.("");

    try {
      const url = new URL(props.remoteUrl);

      // adicionar parâmetros de busca
      if (searchTerm) {
        url.searchParams.set("q", searchTerm);
      }

      // adicionar parâmetros customizados
      if (props.remoteParams) {
        Object.entries(props.remoteParams).forEach(([key, value]) => {
          url.searchParams.set(key, String(value));
        });
      }

      const response = await fetch(url.toString());

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      const data = await response.json();

      // assume que API retorna array ou objeto com propriedade 'items'
      const items = Array.isArray(data) ? data : data.items || data.data || [];

      props.onUpdateRemoteItems?.(items);

      // salvar no cache
      cacheManager.set(cacheKey, items, cacheTimeout);

      emit("remote-success", items);
    } catch (err) {
      const errorObj = err instanceof Error ? err : new Error("Erro ao carregar dados");
      props.onUpdateError?.(errorObj.message);
      emit("remote-error", errorObj);

      // fallback em caso de erro
      if (props.fallbackItems) {
        props.onUpdateRemoteItems?.([...props.fallbackItems] as T[]);
      }
    } finally {
      props.onUpdateIsLoading?.(false);
    }
  }

  // ==================== permissões ====================

  function checkPermissions(type: "view" | "edit"): void {
    const permissionProp = type === "view" ? props.visualizar : props.editar;
    if (!permissionProp?.trim()) {
      if (type === "view") props.onUpdateVisible?.(true);
      if (type === "edit") props.onUpdateEditable?.(true);
      return;
    }

    const userPermissions = localStorage.getItem("permissions");
    if (!userPermissions) {
      if (type === "view") props.onUpdateVisible?.(false);
      if (type === "edit") props.onUpdateEditable?.(false);
      return;
    }

    const userProfiles = userPermissions.split(",").map((v) => v.trim());
    const allowedProfiles = permissionProp.split(",").map((v) => v.trim());
    const hasPermission = allowedProfiles.some((v) => userProfiles.includes(v));

    if (type === "view") props.onUpdateVisible?.(hasPermission);
    if (type === "edit") props.onUpdateEditable?.(hasPermission);
  }

  // ==================== validação ====================

  function validate(): void {
    props.onUpdateError?.("");
    if (isRequired.value && !selectedItem.value) {
      const errorMsg = `O campo ${props.label || "este"} é obrigatório`;
      props.onUpdateError?.(errorMsg);
      emit("validation-error", errorMsg);
    } else {
      emit("validation-success");
    }
  }

  // ==================== menu ====================

  function openMenu(): void {
    if (isReadonly.value || isDisabled.value) return;
    props.onUpdateMenuOpen?.(true);
    props.onUpdateSearchQuery?.(displayText.value);
    props.onUpdateHighlightedIndex?.(0);

    // buscar dados remotos ao abrir se ainda não tem dados
    if (props.remoteUrl && remoteItems.value.length === 0) {
      fetchRemoteData();
    }

    emit("open");

    // Scroll até item selecionado após abrir
    nextTick(() => {
      scrollToSelected();
    });
  }

  function closeMenu(): void {
    props.onUpdateMenuOpen?.(false);
    props.onUpdateSearchQuery?.("");
    props.onUpdateHighlightedIndex?.(0);
    emit("close");
  }

  // ==================== seleção ====================

  // Verificar se item está selecionado
  function isItemSelected(item: T): boolean {
    if (props.multiple) {
      return selectedItems.value.some((selected) => {
        if (props.itemValue) {
          const itemObj = item as Record<string, unknown>;
          const selectedObj = selected as Record<string, unknown>;
          return itemObj[props.itemValue] === selectedObj[props.itemValue];
        }
        return item === selected;
      });
    }
    return false;
  }

  function selectItem(item: T | null): void {
    if (!item) {
      // Limpar seleção
      if (props.multiple) {
        emit("update:modelValue", []);
        emit("change", []);
        emit("input", []);
      } else {
        emit("update:modelValue", null);
        emit("change", null);
        emit("input", null);
      }
      props.onUpdateSearchQuery?.("");
      closeMenu();
      validate();
      return;
    }

    if (props.multiple) {
      // Modo múltipla seleção
      const current = selectedItems.value;
      const isSelected = isItemSelected(item);

      let newSelection: T[];
      if (isSelected) {
        // Remover se já está selecionado
        newSelection = current.filter((selected) => {
          if (props.itemValue) {
            const itemObj = item as Record<string, unknown>;
            const selectedObj = selected as Record<string, unknown>;
            return itemObj[props.itemValue] !== selectedObj[props.itemValue];
          }
          return item !== selected;
        });
      } else {
        // Adicionar se não está selecionado
        if (props.maxSelections && current.length >= props.maxSelections) {
          const errorMsg = `Máximo de ${props.maxSelections} seleções permitidas`;
          props.onUpdateError?.(errorMsg);
          emit("validation-error", errorMsg);
          return;
        }
        newSelection = [...current, item];
      }

      emit("update:modelValue", newSelection);
      emit("change", newSelection);
      emit("input", newSelection);
      emit("select", item);

      // Não fechar menu em modo múltiplo, apenas limpar busca
      props.onUpdateSearchQuery?.("");
      props.onUpdateHighlightedIndex?.(0);
    } else {
      // Modo seleção única
      let valueToEmit: T | null | unknown = item;

      // se returnObject é false e tem itemValue, retorna apenas o valor
      if (!props.returnObject && props.itemValue) {
        const itemObj = item as Record<string, unknown>;
        valueToEmit = itemObj[props.itemValue];
      }

      emit("update:modelValue", valueToEmit);
      emit("change", valueToEmit);
      emit("input", valueToEmit);
      emit("select", item);

      if (props.atributoRegras) {
        emit("alterouCampoRegras", valueToEmit, props.atributoRegras);
      }

      // Limpar searchQuery antes de fechar para mostrar displayText
      props.onUpdateSearchQuery?.("");
      closeMenu();
    }

    validate();
  }

  // Remover chip (para múltipla seleção)
  function removeChip(item: T): void {
    if (!props.multiple) return;

    const current = selectedItems.value;
    const newSelection = current.filter((selected) => {
      if (props.itemValue) {
        const itemObj = item as Record<string, unknown>;
        const selectedObj = selected as Record<string, unknown>;
        return itemObj[props.itemValue] !== selectedObj[props.itemValue];
      }
      return item !== selected;
    });

    emit("update:modelValue", newSelection);
    emit("change", newSelection);
    emit("input", newSelection);
    emit("remove-chip", item);
    validate();
  }

  // Criar novo item
  function createItem(value: string): T | null {
    if (!props.creatable || !value.trim()) return null;

    const textKey = props.itemText || "nome";
    const newItem = {
      [textKey]: value.trim(),
      ...(props.itemValue
        ? { [props.itemValue]: value.trim().toLowerCase().replace(/\s+/g, "-") }
        : {}),
    } as T;

    emit("create", value.trim());
    selectItem(newItem);
    return newItem;
  }

  function handleClear(event?: MouseEvent): void {
    if (event) event.stopPropagation();
    props.onUpdateSearchQuery?.("");
    selectItem(null);
  }

  function handleClick(event?: MouseEvent): void {
    emit("click", event);
    openMenu();
  }

  // ==================== teclado ====================

  function handleKeyDown(event: KeyboardEvent): void {
    // Backspace para remover último chip (modo múltiplo, quando input está vazio)
    if (!menuOpen.value && props.multiple && event.key === "Backspace" && !searchQuery.value) {
      const current = selectedItems.value;
      if (current.length > 0) {
        event.preventDefault();
        removeChip(current[current.length - 1]);
      }
      return;
    }

    if (!menuOpen.value) {
      if (event.key === "Enter" || event.key === " " || event.key === "ArrowDown") {
        event.preventDefault();
        openMenu();
      }
      return;
    }

    const itemsCount = filteredItems.value.length;
    const hasCreateOption = canCreate.value;

    // Ctrl+Enter para criar novo item
    if ((event.ctrlKey || event.metaKey) && event.key === "Enter" && hasCreateOption) {
      event.preventDefault();
      const newItem = createItem(searchQuery.value);
      if (newItem) {
        props.onUpdateSearchQuery?.("");
        props.onUpdateHighlightedIndex?.(0);
      }
      return;
    }

    if (itemsCount === 0 && !hasCreateOption) {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu();
      }
      return;
    }

    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        // Se está no último item e pode criar, vai para opção de criar
        if (highlightedIndex.value >= itemsCount - 1 && hasCreateOption) {
          highlightedIndex.value = itemsCount; // Índice para opção de criar
        } else {
          highlightedIndex.value = Math.min(highlightedIndex.value + 1, itemsCount - 1);
        }
        scrollToHighlighted();
        break;
      case "ArrowUp":
        event.preventDefault();
        // Se está na opção de criar, volta para último item
        if (highlightedIndex.value === itemsCount && hasCreateOption) {
          highlightedIndex.value = Math.max(0, itemsCount - 1);
        } else {
          highlightedIndex.value = Math.max(highlightedIndex.value - 1, 0);
        }
        scrollToHighlighted();
        break;
      case "Home":
        event.preventDefault();
        props.onUpdateHighlightedIndex?.(0);
        scrollToHighlighted();
        break;
      case "End":
        event.preventDefault();
        // Se pode criar, vai para opção de criar, senão vai para último item
        highlightedIndex.value = hasCreateOption ? itemsCount : itemsCount - 1;
        scrollToHighlighted();
        break;
      case "PageDown": {
        event.preventDefault();
        const pageSize = 10; // Número de itens por página
        highlightedIndex.value = Math.min(highlightedIndex.value + pageSize, itemsCount - 1);
        scrollToHighlighted();
        break;
      }
      case "PageUp": {
        event.preventDefault();
        const pageSize = 10;
        highlightedIndex.value = Math.max(highlightedIndex.value - pageSize, 0);
        scrollToHighlighted();
        break;
      }
      case "Enter":
        event.preventDefault();
        // Se está na opção de criar
        if (highlightedIndex.value === itemsCount && hasCreateOption) {
          const newItem = createItem(searchQuery.value);
          if (newItem) {
            props.onUpdateSearchQuery?.("");
            props.onUpdateHighlightedIndex?.(0);
          }
        } else if (filteredItems.value[highlightedIndex.value]) {
          selectItem(filteredItems.value[highlightedIndex.value] || null);
        }
        break;
      case "Escape":
        event.preventDefault();
        closeMenu();
        inputRef.value?.blur();
        break;
      case "Tab":
      case "Shift+Tab":
        // Permitir Tab normal para navegação entre campos
        closeMenu();
        break;
    }
  }

  // ==================== busca ====================

  function handleSearchInput(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    props.onUpdateSearchQuery?.(value);
    props.onUpdateHighlightedIndex?.(0);

    // Emitir evento de busca
    emit("search", value);

    // type-to-search com debounce para remoto
    if (props.remoteUrl) {
      // cancelar busca anterior
      if (searchTimeoutId.value) {
        clearTimeout(searchTimeoutId.value);
      }

      // agendar nova busca
      const debounce = props.searchDebounce || 300;
      searchTimeoutId.value = setTimeout(() => {
        fetchRemoteData(value);
      }, debounce);
    }
  }

  function handleBlur(): void {
    // delay para permitir eventos de clique nos itens do menu
    setTimeout(() => {
      // Se não selecionou nada, limpar searchQuery para mostrar displayText
      if (menuOpen.value) {
        props.onUpdateSearchQuery?.("");
      }
      closeMenu();
      validate();
    }, 200);
  }

  // ==================== cache ====================

  function clearCache(): void {
    cacheManager.clear();
  }

  // ==================== scroll ====================

  function scrollToHighlighted(): void {
    nextTick(() => {
      if (!listboxRef.value) return;

      const optionId = `${id}-option-${highlightedIndex.value}`;
      const optionElement = listboxRef.value.querySelector(`#${optionId}`) as HTMLElement;

      if (optionElement) {
        optionElement.scrollIntoView({
          behavior: "smooth",
          block: "nearest",
        });
      }
    });
  }

  function scrollToSelected(): void {
    if (!selectedItem.value || !listboxRef.value) return;

    nextTick(() => {
      const selectedIndex = filteredItems.value.findIndex((item) => {
        if (!props.returnObject && props.itemValue) {
          const itemObj = item as Record<string, unknown>;
          const selectedValue = selectedItem.value;
          return itemObj[props.itemValue] === selectedValue;
        }
        return item === selectedItem.value;
      });

      if (selectedIndex >= 0) {
        highlightedIndex.value = selectedIndex;
        const optionId = `${id}-option-${selectedIndex}`;
        const optionElement = listboxRef.value.querySelector(`#${optionId}`) as HTMLElement;

        if (optionElement) {
          optionElement.scrollIntoView({
            behavior: "smooth",
            block: "nearest",
          });
        }
      }
    });
  }

  // ==================== highlight ====================

  function getHighlightedText(text: string): TextPart[] {
    return splitTextForHighlight(text, searchQuery.value);
  }

  // ==================== watchers ====================

  watch(
    () => props.habilitado,
    (enabled) => {
      if (!enabled) {
        props.onUpdateEditable?.(false);
      } else {
        checkPermissions("view");
        checkPermissions("edit");
      }
    },
  );

  // buscar dados remotos inicialmente
  watch(
    () => props.remoteUrl,
    (url) => {
      if (url) {
        fetchRemoteData();
      }
    },
    { immediate: true },
  );

  // ==================== lifecycle ====================

  onMounted(() => {
    checkPermissions("view");
    if (props.habilitado) {
      checkPermissions("edit");
    }
    validate();
  });

  // ==================== retorno ====================

  return {
    id,
    searchQuery,
    menuOpen,
    highlightedIndex,
    error,
    visible,
    editable,
    inputRef,
    listboxRef,
    selectedItem,
    selectedItems,
    displayText,
    inputValue,
    filteredItems,
    filteredItemsWithScore,
    groupedItems,
    canCreate,
    createLabel,
    isRequired,
    isReadonly,
    isDisabled,
    isLoading,
    isOnline,
    openMenu,
    closeMenu,
    selectItem,
    removeChip,
    createItem,
    handleClear,
    handleClick,
    handleKeyDown,
    handleSearchInput,
    handleBlur,
    validate,
    clearCache,
    scrollToHighlighted,
    scrollToSelected,
    getHighlightedText,
    isItemSelected,
  };
}
