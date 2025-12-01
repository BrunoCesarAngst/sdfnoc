import { ref, computed, watch, onMounted, type Ref, type ComputedRef } from "vue";
import { generateId } from "../utils/id-generator";

// ==================== types ====================

export interface UseTorqComboFieldProps<T = Record<string, unknown>> {
  modelValue?: T | null;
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
  // Novos recursos
  remoteUrl?: string;
  remoteParams?: Record<string, string | number | boolean | null | undefined>;
  searchDebounce?: number;
  cacheTimeout?: number; // em ms
  fallbackItems?: readonly T[];
  returnObject?: boolean; // Se true, retorna objeto completo, se false retorna itemValue
}

export interface UseTorqComboFieldEmits<T = Record<string, unknown>> {
  (e: "update:modelValue", v: T | null): void;
  (e: "change", v: T | null): void;
  (e: "input", v: T | null): void;
  (e: "alterouCampoRegras", v: T | null, atributo: unknown): void;
  (e: "click", event?: MouseEvent): void;
  (e: "remote-error", error: Error): void;
  (e: "remote-success", items: T[]): void;
}

interface CacheEntry<T> {
  data: T[];
  timestamp: number;
}

export interface UseTorqComboFieldState<T> {
  id: string;
  searchQuery: Ref<string>;
  menuOpen: Ref<boolean>;
  highlightedIndex: Ref<number>;
  error: Ref<string>;
  visible: Ref<boolean>;
  editable: Ref<boolean>;
  inputRef: Ref<HTMLInputElement | null>;
  selectedItem: ComputedRef<T | null | undefined>;
  displayText: ComputedRef<string>;
  filteredItems: ComputedRef<readonly T[]>;
  isRequired: ComputedRef<boolean>;
  isReadonly: ComputedRef<boolean>;
  isDisabled: ComputedRef<boolean>;
  isLoading: Ref<boolean>;
  isOnline: Ref<boolean>;
  openMenu: () => void;
  closeMenu: () => void;
  selectItem: (item: T | null) => void;
  handleClear: (event?: MouseEvent) => void;
  handleClick: (event?: MouseEvent) => void;
  handleKeyDown: (event: KeyboardEvent) => void;
  handleSearchInput: (event: Event) => void;
  handleBlur: () => void;
  validate: () => void;
  clearCache: () => void;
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
  // estado
  const searchQuery = ref("");
  const menuOpen = ref(false);
  const highlightedIndex = ref(0);
  const error = ref("");
  const visible = ref(true);
  const editable = ref(false);
  const inputRef = ref<HTMLInputElement | null>(null);
  const isLoading = ref(false);
  const isOnline = ref(navigator.onLine);
  const remoteItems = ref<T[]>([]);
  const searchTimeoutId = ref<ReturnType<typeof setTimeout> | null>(null);

  const id = generateId("torq-combo");

  // detecção de online/offline
  onMounted(() => {
    window.addEventListener("online", () => (isOnline.value = true));
    window.addEventListener("offline", () => (isOnline.value = false));
  });

  // ==================== computed ====================

  const selectedItem = computed(() => props.modelValue);

  const displayText = computed(() => {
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

  const filteredItems = computed(() => {
    if (!searchQuery.value.trim()) return availableItems.value;

    const query = searchQuery.value.toLowerCase();
    return availableItems.value.filter((item) => {
      const itemObj = item as Record<string, unknown>;
      const textKey = props.itemText || "nome";
      const text = String(itemObj[textKey] || "").toLowerCase();
      const code = String(itemObj["codigo"] || "").toLowerCase();
      return text.includes(query) || code.includes(query);
    });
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
      remoteItems.value = cachedData as T[];
      emit("remote-success", cachedData as T[]);
      return;
    }

    // se offline, tenta usar fallback
    if (!isOnline.value) {
      if (props.fallbackItems) {
        remoteItems.value = [...props.fallbackItems] as T[];
      }
      return;
    }

    // fazer requisição
    isLoading.value = true;
    error.value = "";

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

      remoteItems.value = items;

      // salvar no cache
      cacheManager.set(cacheKey, items, cacheTimeout);

      emit("remote-success", items);
    } catch (err) {
      const errorObj = err instanceof Error ? err : new Error("Erro ao carregar dados");
      error.value = errorObj.message;
      emit("remote-error", errorObj);

      // fallback em caso de erro
      if (props.fallbackItems) {
        remoteItems.value = [...props.fallbackItems] as T[];
      }
    } finally {
      isLoading.value = false;
    }
  }

  // ==================== permissões ====================

  function checkPermissions(type: "view" | "edit"): void {
    const permissionProp = type === "view" ? props.visualizar : props.editar;
    if (!permissionProp?.trim()) {
      if (type === "view") visible.value = true;
      if (type === "edit") editable.value = true;
      return;
    }

    const userPermissions = localStorage.getItem("permissions");
    if (!userPermissions) {
      if (type === "view") visible.value = false;
      if (type === "edit") editable.value = false;
      return;
    }

    const userProfiles = userPermissions.split(",").map((v) => v.trim());
    const allowedProfiles = permissionProp.split(",").map((v) => v.trim());
    const hasPermission = allowedProfiles.some((v) => userProfiles.includes(v));

    if (type === "view") visible.value = hasPermission;
    if (type === "edit") editable.value = hasPermission;
  }

  // ==================== validação ====================

  function validate(): void {
    error.value = "";
    if (isRequired.value && !selectedItem.value) {
      error.value = `O campo ${props.label || "este"} é obrigatório`;
    }
  }

  // ==================== menu ====================

  function openMenu(): void {
    if (isReadonly.value || isDisabled.value) return;
    menuOpen.value = true;
    searchQuery.value = "";
    highlightedIndex.value = 0;

    // buscar dados remotos ao abrir se ainda não tem dados
    if (props.remoteUrl && remoteItems.value.length === 0) {
      fetchRemoteData();
    }
  }

  function closeMenu(): void {
    menuOpen.value = false;
    searchQuery.value = "";
    highlightedIndex.value = 0;
  }

  // ==================== seleção ====================

  function selectItem(item: T | null): void {
    let valueToEmit: T | null | unknown = item;

    // se returnObject é false e tem itemValue, retorna apenas o valor
    if (item && !props.returnObject && props.itemValue) {
      const itemObj = item as Record<string, unknown>;
      valueToEmit = itemObj[props.itemValue];
    }

    emit("update:modelValue", valueToEmit);
    emit("change", valueToEmit);
    emit("input", valueToEmit);

    if (props.atributoRegras) {
      emit("alterouCampoRegras", valueToEmit, props.atributoRegras);
    }

    closeMenu();
    validate();
  }

  function handleClear(event?: MouseEvent): void {
    if (event) event.stopPropagation();
    selectItem(null);
  }

  function handleClick(event?: MouseEvent): void {
    emit("click", event);
    openMenu();
  }

  // ==================== teclado ====================

  function handleKeyDown(event: KeyboardEvent): void {
    if (!menuOpen.value) {
      if (event.key === "Enter" || event.key === " " || event.key === "ArrowDown") {
        event.preventDefault();
        openMenu();
      }
      return;
    }

    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        highlightedIndex.value = Math.min(
          highlightedIndex.value + 1,
          filteredItems.value.length - 1,
        );
        break;
      case "ArrowUp":
        event.preventDefault();
        highlightedIndex.value = Math.max(highlightedIndex.value - 1, 0);
        break;
      case "Enter":
        event.preventDefault();
        if (filteredItems.value[highlightedIndex.value]) {
          selectItem(filteredItems.value[highlightedIndex.value] || null);
        }
        break;
      case "Escape":
        event.preventDefault();
        closeMenu();
        break;
    }
  }

  // ==================== busca ====================

  function handleSearchInput(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    searchQuery.value = value;
    highlightedIndex.value = 0;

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
      closeMenu();
      validate();
    }, 200);
  }

  // ==================== cache ====================

  function clearCache(): void {
    cacheManager.clear();
  }

  // ==================== watchers ====================

  watch(
    () => props.habilitado,
    (enabled) => {
      if (!enabled) {
        editable.value = false;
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
    selectedItem,
    displayText,
    filteredItems,
    isRequired,
    isReadonly,
    isDisabled,
    isLoading,
    isOnline,
    openMenu,
    closeMenu,
    selectItem,
    handleClear,
    handleClick,
    handleKeyDown,
    handleSearchInput,
    handleBlur,
    validate,
    clearCache,
  };
}
