import { ref, computed, type ComputedRef } from "vue";

export interface FlatTreeNode<T = any> {
  item: T;
  level: number;
  hasChildren: boolean;
  isOpen: boolean;
  parent?: FlatTreeNode<T>;
}

export interface UseVirtualScrollOptions {
  itemHeight: number;
  containerHeight: number;
  buffer?: number;
  enabled?: boolean;
  /** Props controladas para tornar o componente stateless */
  scrollTop?: number;
  onUpdateScrollTop?: (value: number) => void;
}

export interface UseVirtualScrollState {
  visibleItems: ComputedRef<FlatTreeNode[]>;
  totalHeight: ComputedRef<number>;
  offsetTop: ComputedRef<number>;
  handleScroll: (event: Event) => void;
  scrollToIndex: (index: number) => void;
}

export function useTorqVirtualScroll<T = any>(
  flatNodes: ReturnType<typeof ref<FlatTreeNode<T>[]>>,
  options: UseVirtualScrollOptions,
): UseVirtualScrollState {
  const { itemHeight, containerHeight, buffer = 5, enabled = true, onUpdateScrollTop } = options;

  // ===== estado controlado (stateless pattern) =====
  const scrollTop = computed({
    get: () => options.scrollTop ?? 0,
    set: (v) => onUpdateScrollTop?.(v),
  });

  const containerRef = ref<HTMLElement | null>(null);

  const visibleItems = computed(() => {
    if (!enabled || !flatNodes.value || flatNodes.value.length === 0) return [];

    const startIndex = Math.max(0, Math.floor(scrollTop.value / itemHeight) - buffer);
    const endIndex = Math.min(
      flatNodes.value.length - 1,
      Math.ceil((scrollTop.value + containerHeight) / itemHeight) + buffer,
    );

    return flatNodes.value.slice(startIndex, endIndex + 1);
  });

  const totalHeight = computed(() => (flatNodes.value?.length ?? 0) * itemHeight);

  const offsetTop = computed(() => {
    if (!enabled || !flatNodes.value) return 0;
    const startIndex = Math.max(0, Math.floor(scrollTop.value / itemHeight) - buffer);
    return startIndex * itemHeight;
  });

  function handleScroll(event: Event): void {
    if (!enabled) return;

    const target = event.target as HTMLElement;
    onUpdateScrollTop?.(target.scrollTop);
  }

  function scrollToIndex(index: number): void {
    if (!enabled || !containerRef.value) return;

    const targetScrollTop = index * itemHeight;
    containerRef.value.scrollTop = targetScrollTop;
  }

  return {
    visibleItems,
    totalHeight,
    offsetTop,
    handleScroll,
    scrollToIndex,
  };
}

export function flattenTree<T = any>(
  items: readonly T[],
  getChildren: (item: T) => readonly T[] | undefined,
  getKey: (item: T) => string | number,
  openItems: Set<string | number>,
  level = 0,
  parent?: FlatTreeNode<T>,
): FlatTreeNode<T>[] {
  const result: FlatTreeNode<T>[] = [];

  items.forEach((item) => {
    const key = getKey(item);
    const children = getChildren(item);
    const hasChildren = children !== undefined && children.length > 0;
    const isOpen = openItems.has(key);

    const node: FlatTreeNode<T> = {
      item,
      level,
      hasChildren,
      isOpen,
      parent,
    };

    result.push(node);

    // Se tem filhos e está aberto, adiciona recursivamente
    if (hasChildren && isOpen) {
      const childNodes = flattenTree(children, getChildren, getKey, openItems, level + 1, node);
      result.push(...childNodes);
    }
  });

  return result;
}
