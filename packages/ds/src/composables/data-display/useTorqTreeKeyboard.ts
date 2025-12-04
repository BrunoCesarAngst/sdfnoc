import { ref, computed, watch, onMounted, onUnmounted, type ComputedRef } from "vue";

export interface FlatTreeNode<T = unknown> {
  item: T;
  level: number;
  hasChildren: boolean;
  isOpen: boolean;
  parent?: FlatTreeNode<T>;
}

export interface UseTreeKeyboardOptions<T = unknown> {
  flatNodes: ReturnType<typeof ref<FlatTreeNode<T>[]>>;
  onToggle: (item: T) => void;
  onActivate: (item: T) => void;
  getItemKey: (item: T) => string | number;
  enabled?: boolean;
  containerRef?: ReturnType<typeof ref<HTMLElement | null>>;
  /** Props controladas para tornar o componente stateless */
  focusedIndex?: number;
  hasFocus?: boolean;
  onUpdateFocusedIndex?: (value: number) => void;
  onUpdateHasFocus?: (value: boolean) => void;
}

export interface TreeKeyboardState<T = unknown> {
  focusedIndex: ComputedRef<number>;
  focusedItem: ComputedRef<T | null>;
  hasFocus: ComputedRef<boolean>;
  handleKeydown: (event: KeyboardEvent) => void;
  focusIndex: (index: number) => void;
  focusItem: (item: T) => void;
  focusNext: () => void;
  focusPrevious: () => void;
  getContainerAttrs: () => Record<string, string>;
  getItemAttrs: (item: T, index: number) => Record<string, string | number | boolean | undefined>;
}

export function useTorqTreeKeyboard<T = unknown>(
  options: UseTreeKeyboardOptions<T>,
): TreeKeyboardState<T> {
  const {
    flatNodes,
    onToggle,
    onActivate,
    getItemKey,
    enabled = true,
    containerRef,
    onUpdateFocusedIndex,
    onUpdateHasFocus,
  } = options;

  // ===== estado controlado (stateless pattern) =====
  const focusedIndex = computed({
    get: () => options.focusedIndex ?? 0,
    set: (v) => onUpdateFocusedIndex?.(v),
  });

  const hasFocus = computed({
    get: () => options.hasFocus ?? false,
    set: (v) => onUpdateHasFocus?.(v),
  });

  // ===== computed =====
  const focusedItem = computed(() => {
    if (!flatNodes.value) return null;
    const node = flatNodes.value[focusedIndex.value];
    return node ? node.item : null;
  });

  // ===== métodos =====
  function focusIndex(index: number): void {
    if (!enabled || !flatNodes.value) return;

    const maxIndex = flatNodes.value.length - 1;
    const newIndex = Math.max(0, Math.min(index, maxIndex));
    onUpdateFocusedIndex?.(newIndex);

    // Scroll para o item focado
    scrollToFocused();
  }

  function focusItem(item: T): void {
    if (!enabled || !item || !flatNodes.value) return;

    const key = getItemKey(item);
    const index = flatNodes.value.findIndex((node) => getItemKey(node.item) === key);

    if (index !== -1) {
      focusIndex(index);
    }
  }

  function focusNext(): void {
    focusIndex(focusedIndex.value + 1);
  }

  function focusPrevious(): void {
    focusIndex(focusedIndex.value - 1);
  }

  function focusFirst(): void {
    focusIndex(0);
  }

  function focusLast(): void {
    if (!flatNodes.value) return;
    focusIndex(flatNodes.value.length - 1);
  }

  function scrollToFocused(): void {
    if (!containerRef?.value || !focusedItem.value) return;

    // Encontrar o elemento DOM do item focado
    const key = getItemKey(focusedItem.value);
    const element = containerRef.value.querySelector(
      `[data-tree-item-key="${key}"]`,
    ) as HTMLElement;

    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
    }
  }

  // manipuladores de teclado
  function handleKeydown(event: KeyboardEvent): void {
    if (!enabled || !flatNodes.value || flatNodes.value.length === 0) return;

    const currentNode = flatNodes.value[focusedIndex.value];
    if (!currentNode) return;

    let handled = false;

    switch (event.key) {
      // Navegação vertical
      case "ArrowDown":
        focusNext();
        handled = true;
        break;

      case "ArrowUp":
        focusPrevious();
        handled = true;
        break;

      case "Home":
        focusFirst();
        handled = true;
        break;

      case "End":
        focusLast();
        handled = true;
        break;

      // Navegação horizontal (expandir/colapsar)
      case "ArrowRight":
        if (currentNode.hasChildren) {
          if (!currentNode.isOpen) {
            // Expandir
            onToggle(currentNode.item);
          } else {
            // Já está aberto, move para o primeiro filho
            focusNext();
          }
        }
        handled = true;
        break;

      case "ArrowLeft":
        if (currentNode.hasChildren && currentNode.isOpen) {
          // Colapsar
          onToggle(currentNode.item);
        } else if (currentNode.parent && flatNodes.value) {
          // Move para o pai
          const parentKey = getItemKey(currentNode.parent.item);
          const parentIndex = flatNodes.value.findIndex(
            (node) => getItemKey(node.item) === parentKey,
          );
          if (parentIndex !== -1) {
            focusIndex(parentIndex);
          }
        }
        handled = true;
        break;

      // Ativar item
      case "Enter":
      case " ":
        onActivate(currentNode.item);
        handled = true;
        break;

      // Expandir/colapsar com * (expandir todos os irmãos)
      case "*":
        if (currentNode.hasChildren && flatNodes.value) {
          // Expandir todos no mesmo nível
          const currentLevel = currentNode.level;
          flatNodes.value.forEach((node) => {
            if (node.level === currentLevel && node.hasChildren && !node.isOpen) {
              onToggle(node.item);
            }
          });
        }
        handled = true;
        break;

      // Busca por tipo (type-ahead)
      default:
        if (event.key.length === 1 && !event.ctrlKey && !event.metaKey) {
          handleTypeAhead(event.key);
          handled = true;
        }
        break;
    }

    if (handled) {
      event.preventDefault();
      event.stopPropagation();
    }
  }

  // busca por tipo (type-ahead)
  let typeAheadTimeout: number | null = null;
  let typeAheadQuery = "";

  function handleTypeAhead(char: string): void {
    // limpar timeout anterior
    if (typeAheadTimeout !== null) {
      clearTimeout(typeAheadTimeout);
    }

    // adicionar caractere à query
    typeAheadQuery += char.toLowerCase();

    // buscar próximo item que corresponde
    if (!flatNodes.value) return;
    const startIndex = focusedIndex.value + 1;
    const searchArray = [
      ...flatNodes.value.slice(startIndex),
      ...flatNodes.value.slice(0, startIndex),
    ];

    const matchIndex = searchArray.findIndex((node) => {
      // assumir que o item tem uma propriedade 'name' ou 'label'
      const getItemText = (item: T): string => {
        if (typeof item === "object" && item !== null) {
          const obj = item as Record<string, unknown>;
          return String(obj.name || obj.label || "");
        }
        return String(item);
      };
      const text = getItemText(node.item).toLowerCase();
      return text.startsWith(typeAheadQuery);
    });

    if (matchIndex !== -1 && flatNodes.value) {
      const actualIndex = (startIndex + matchIndex) % flatNodes.value.length;
      focusIndex(actualIndex);
    }

    // reset query após 500ms
    typeAheadTimeout = window.setTimeout(() => {
      typeAheadQuery = "";
      typeAheadTimeout = null;
    }, 500);
  }

  // handlers de foco
  function handleFocus(): void {
    onUpdateHasFocus?.(true);
  }

  function handleBlur(): void {
    onUpdateHasFocus?.(false);
  }

  // atributos aria
  function getContainerAttrs(): Record<string, string> {
    return {
      role: "tree",
      tabindex: "0",
      "aria-multiselectable": "false",
      "aria-label": "Árvore de navegação",
    };
  }

  function getItemAttrs(
    item: T,
    index: number,
  ): Record<string, string | number | boolean | undefined> {
    if (!flatNodes.value) return {};
    const node = flatNodes.value[index];
    const isFocused = index === focusedIndex.value;

    return {
      role: "treeitem",
      tabindex: isFocused ? 0 : -1,
      "aria-level": node ? node.level + 1 : 1,
      "aria-expanded": node?.hasChildren ? node.isOpen : undefined,
      "aria-selected": isFocused,
      "data-tree-item-key": getItemKey(item),
    };
  }

  // setup
  onMounted(() => {
    if (enabled && containerRef?.value) {
      containerRef.value.addEventListener("focus", handleFocus);
      containerRef.value.addEventListener("blur", handleBlur);
      containerRef.value.addEventListener("keydown", handleKeydown);
    }
  });

  // cleanup
  onUnmounted(() => {
    if (typeAheadTimeout !== null) {
      clearTimeout(typeAheadTimeout);
    }

    if (containerRef?.value) {
      containerRef.value.removeEventListener("focus", handleFocus);
      containerRef.value.removeEventListener("blur", handleBlur);
      containerRef.value.removeEventListener("keydown", handleKeydown);
    }
  });

  // observar para resetar foco se a lista mudar
  watch(
    () => flatNodes.value?.length ?? 0,
    (newLength, oldLength) => {
      if (newLength !== oldLength && focusedIndex.value >= newLength) {
        focusIndex(Math.max(0, newLength - 1));
      }
    },
  );

  return {
    focusedIndex,
    focusedItem,
    hasFocus,
    handleKeydown,
    focusIndex,
    focusItem,
    focusNext,
    focusPrevious,
    getContainerAttrs,
    getItemAttrs,
  };
}
