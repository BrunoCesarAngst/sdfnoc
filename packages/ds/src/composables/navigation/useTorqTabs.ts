import { computed, type ComputedRef } from "vue";

export interface TabItem {
  /** ID único da tab */
  id?: string | number;
  /** Label da tab */
  label?: string;
  /** Ícone MDI */
  icon?: string;
  /** Badge (número de notificações, etc) */
  badge?: string | number;
  /** Se a tab está desabilitada */
  disabled?: boolean;
  /** Se a tab está modificada (unsaved) */
  modified?: boolean;
  /** Se a tab está fixada (pinned) */
  pinned?: boolean;
  /** Se não pode ser fechada */
  disableClose?: boolean;
  /** Dados customizados */
  [key: string]: unknown;
}

export interface UseTorqTabsOptions {
  /** Tabs iniciais */
  initialTabs?: TabItem[];
  /** Tab ativa inicial */
  initialActive?: string | number;
  /** Número máximo de tabs */
  maxTabs?: number;
  /** Se deve ativar a tab ao adicionar */
  activateOnAdd?: boolean;
  /** Se deve permitir fechar a última tab */
  allowCloseAll?: boolean;
  /** Callback quando uma tab é fechada */
  onClose?: (tab: TabItem) => boolean | void | Promise<boolean | void>;
  /** Callback quando uma tab é adicionada */
  onAdd?: (tab: TabItem) => void;
  /** Callback quando a tab ativa muda */
  onChange?: (tab: TabItem | null) => void;
  /** Props controladas para tornar o componente stateless */
  tabs?: TabItem[];
  activeTab?: string | number;
  onUpdateTabs?: (tabs: TabItem[]) => void;
  onUpdateActiveTab?: (tabId: string | number | undefined) => void;
}

export interface UseTorqTabsReturn {
  /** Lista de tabs (controlada) */
  tabs: ComputedRef<TabItem[]>;
  /** Tab ativa (controlada) */
  activeTab: ComputedRef<string | number | undefined>;
  /** Tab ativa (objeto completo) */
  activeTabObject: ComputedRef<TabItem | null>;
  /** Adicionar tab */
  add: (tab: TabItem) => boolean;
  /** Remover tab */
  remove: (tabId: string | number) => Promise<boolean>;
  /** Fechar tab (alias para remove) */
  close: (tabId: string | number) => Promise<boolean>;
  /** Fechar tab por índice */
  closeByIndex: (index: number) => Promise<boolean>;
  /** Fechar todas as tabs */
  closeAll: () => Promise<void>;
  /** Fechar outras tabs (exceto a especificada) */
  closeOthers: (tabId: string | number) => Promise<void>;
  /** Fechar tabs à direita */
  closeToRight: (tabId: string | number) => Promise<void>;
  /** Fechar tabs à esquerda */
  closeToLeft: (tabId: string | number) => Promise<void>;
  /** Definir tab ativa */
  setActive: (tabId: string | number) => void;
  /** Ativar próxima tab */
  activateNext: () => void;
  /** Ativar tab anterior */
  activatePrevious: () => void;
  /** Encontrar tab por ID */
  find: (tabId: string | number) => TabItem | undefined;
  /** Encontrar índice da tab */
  findIndex: (tabId: string | number) => number;
  /** Verificar se tab existe */
  has: (tabId: string | number) => boolean;
  /** Atualizar tab */
  update: (tabId: string | number, updates: Partial<TabItem>) => boolean;
  /** Marcar tab como modificada */
  markModified: (tabId: string | number, modified?: boolean) => boolean;
  /** Fixar/desfixar tab */
  togglePin: (tabId: string | number) => boolean;
  /** Reordenar tabs */
  reorder: (fromIndex: number, toIndex: number) => void;
  /** Limpar todas as tabs */
  clear: () => void;
}

/**
 * Composable para gerenciar tabs (STATELESS)
 */
export function useTorqTabs(options: UseTorqTabsOptions = {}): UseTorqTabsReturn {
  const {
    initialTabs = [],
    initialActive = undefined,
    maxTabs = Infinity,
    activateOnAdd = true,
    allowCloseAll = false,
    onClose,
    onAdd,
    onChange,
    onUpdateTabs,
    onUpdateActiveTab,
  } = options;

  // ===== estado controlado (stateless pattern) =====
  const tabs = computed({
    get: () => options.tabs ?? initialTabs,
    set: (value) => onUpdateTabs?.(value),
  });

  const activeTab = computed({
    get: () => options.activeTab ?? initialActive,
    set: (value) => onUpdateActiveTab?.(value),
  });

  // ===== computed =====
  const activeTabObject = computed(() => {
    if (activeTab.value === undefined) return null;
    return tabs.value.find((t) => getTabId(t) === activeTab.value) || null;
  });

  // helper para obter id da tab
  const getTabId = (tab: TabItem): string | number => {
    return (tab.id ?? tab.key ?? tab.label ?? "") as string | number;
  };

  // ===== métodos =====
  const add = (tab: TabItem): boolean => {
    // Verificar limite
    if (tabs.value.length >= maxTabs) {
      return false;
    }

    // Verificar se já existe
    const tabId = getTabId(tab);
    if (has(tabId)) {
      // Se já existe, apenas ativar
      setActive(tabId);
      return false;
    }

    // Adicionar tab
    const newTabs = [...tabs.value, tab];
    onUpdateTabs?.(newTabs);

    // Ativar se configurado
    if (activateOnAdd) {
      setActive(tabId);
    }

    // Callback
    onAdd?.(tab);

    return true;
  };

  const remove = async (tabId: string | number): Promise<boolean> => {
    const index = findIndex(tabId);
    if (index === -1) return false;

    const tab = tabs.value[index];

    // Verificar se pode fechar
    if (!allowCloseAll && tabs.value.length === 1) {
      return false;
    }

    // Callback de confirmação
    if (onClose) {
      const result = await onClose(tab);
      if (result === false) {
        return false;
      }
    }

    // Se a tab ativa está sendo fechada, ativar outra
    if (getTabId(tab) === activeTab.value) {
      // Tentar ativar a próxima, ou a anterior
      if (index < tabs.value.length - 1) {
        const nextTab = tabs.value[index + 1];
        onUpdateActiveTab?.(getTabId(nextTab));
      } else if (index > 0) {
        const prevTab = tabs.value[index - 1];
        onUpdateActiveTab?.(getTabId(prevTab));
      } else {
        onUpdateActiveTab?.(undefined);
      }
    }

    // Remover tab
    const newTabs = tabs.value.filter((_, i) => i !== index);
    onUpdateTabs?.(newTabs);

    return true;
  };

  const close = remove;

  const closeByIndex = async (index: number): Promise<boolean> => {
    if (index < 0 || index >= tabs.value.length) return false;
    const tab = tabs.value[index];
    return remove(getTabId(tab));
  };

  const closeAll = async (): Promise<void> => {
    // Fechar tabs não fixadas
    const tabsToClose = tabs.value.filter((t) => !t.pinned);
    for (const tab of tabsToClose) {
      await remove(getTabId(tab));
    }
  };

  const closeOthers = async (tabId: string | number): Promise<void> => {
    const tabsToClose = tabs.value.filter((t) => {
      const id = getTabId(t);
      return id !== tabId && !t.pinned;
    });
    for (const tab of tabsToClose) {
      await remove(getTabId(tab));
    }
  };

  const closeToRight = async (tabId: string | number): Promise<void> => {
    const index = findIndex(tabId);
    if (index === -1) return;
    const tabsToClose = tabs.value.slice(index + 1).filter((t) => !t.pinned);
    for (const tab of tabsToClose) {
      await remove(getTabId(tab));
    }
  };

  const closeToLeft = async (tabId: string | number): Promise<void> => {
    const index = findIndex(tabId);
    if (index === -1) return;
    const tabsToClose = tabs.value.slice(0, index).filter((t) => !t.pinned);
    for (const tab of tabsToClose) {
      await remove(getTabId(tab));
    }
  };

  const setActive = (tabId: string | number): void => {
    const tab = find(tabId);
    if (!tab || tab.disabled) return;
    onUpdateActiveTab?.(tabId);
    onChange?.(tab);
  };

  const activateNext = (): void => {
    if (tabs.value.length === 0) return;
    const currentIndex = activeTab.value ? findIndex(activeTab.value) : -1;
    const nextIndex = (currentIndex + 1) % tabs.value.length;
    const nextTab = tabs.value[nextIndex];
    if (nextTab && !nextTab.disabled) {
      setActive(getTabId(nextTab));
    }
  };

  const activatePrevious = (): void => {
    if (tabs.value.length === 0) return;
    const currentIndex = activeTab.value ? findIndex(activeTab.value) : 0;
    const prevIndex = currentIndex === 0 ? tabs.value.length - 1 : currentIndex - 1;
    const prevTab = tabs.value[prevIndex];
    if (prevTab && !prevTab.disabled) {
      setActive(getTabId(prevTab));
    }
  };

  const find = (tabId: string | number): TabItem | undefined => {
    return tabs.value.find((t) => getTabId(t) === tabId);
  };

  const findIndex = (tabId: string | number): number => {
    return tabs.value.findIndex((t) => getTabId(t) === tabId);
  };

  const has = (tabId: string | number): boolean => {
    return findIndex(tabId) !== -1;
  };

  const update = (tabId: string | number, updates: Partial<TabItem>): boolean => {
    const index = findIndex(tabId);
    if (index === -1) return false;
    const newTabs = [...tabs.value];
    newTabs[index] = { ...newTabs[index], ...updates };
    onUpdateTabs?.(newTabs);
    return true;
  };

  const markModified = (tabId: string | number, modified = true): boolean => {
    return update(tabId, { modified });
  };

  const togglePin = (tabId: string | number): boolean => {
    const tab = find(tabId);
    if (!tab) return false;
    return update(tabId, { pinned: !tab.pinned });
  };

  const reorder = (fromIndex: number, toIndex: number): void => {
    if (
      fromIndex < 0 ||
      fromIndex >= tabs.value.length ||
      toIndex < 0 ||
      toIndex >= tabs.value.length
    ) {
      return;
    }
    const newTabs = [...tabs.value];
    const [movedTab] = newTabs.splice(fromIndex, 1);
    newTabs.splice(toIndex, 0, movedTab);
    onUpdateTabs?.(newTabs);
  };

  const clear = (): void => {
    onUpdateTabs?.([]);
    onUpdateActiveTab?.(undefined);
  };

  return {
    tabs,
    activeTab,
    activeTabObject,
    add,
    remove,
    close,
    closeByIndex,
    closeAll,
    closeOthers,
    closeToRight,
    closeToLeft,
    setActive,
    activateNext,
    activatePrevious,
    find,
    findIndex,
    has,
    update,
    markModified,
    togglePin,
    reorder,
    clear,
  };
}

/**
 * Helper para criar tabs a partir de uma lista de items
 */
export function createTabsFromItems<T>(
  items: T[],
  mapFn: (item: T, index: number) => TabItem,
): TabItem[] {
  return items.map(mapFn);
}

/**
 * Helper para criar tab a partir de um arquivo
 */
export function createFileTab(filePath: string, options: Partial<TabItem> = {}): TabItem {
  const fileName = filePath.split("/").pop() || filePath;
  const extension = fileName.split(".").pop()?.toLowerCase();

  // Mapear extensões para ícones
  const iconMap: Record<string, string> = {
    vue: "vuejs",
    js: "language-javascript",
    ts: "language-typescript",
    jsx: "language-javascript",
    tsx: "language-typescript",
    html: "language-html5",
    css: "language-css3",
    scss: "sass",
    json: "code-json",
    md: "language-markdown",
    py: "language-python",
    java: "language-java",
    go: "language-go",
    rs: "language-rust",
    txt: "file-document",
  };

  const icon = extension ? iconMap[extension] || "file-code" : "file";

  return {
    id: filePath,
    label: fileName,
    icon,
    ...options,
  };
}

/**
 * Helper para criar tab a partir de um nó de árvore
 */
export function createTreeTab(node: unknown, options: Partial<TabItem> = {}): TabItem {
  return {
    id: ((node as Record<string, unknown>).id || (node as Record<string, unknown>).key) as
      | string
      | number
      | undefined,
    label: ((node as Record<string, unknown>).label ||
      (node as Record<string, unknown>).name ||
      (node as Record<string, unknown>).title) as string | undefined,
    icon: (node as Record<string, unknown>).icon as string | undefined,
    ...options,
  };
}
