import { computed, type ComputedRef } from "vue";
import type { BreadcrumbItem } from "@/components/types/breadcrumb-types";

export interface TreeNode {
  id?: string | number;
  label?: string;
  name?: string;
  title?: string;
  icon?: string;
  children?: TreeNode[];
  parent?: TreeNode;
  [key: string]: any;
}

export interface UseBreadcrumbOptions {
  homeLabel?: string;
  homeIcon?: string;
  labelKey?: string;
  iconKey?: string;
  includeHome?: boolean;
  /** Props controladas para tornar o componente stateless */
  items?: BreadcrumbItem[];
  onUpdateItems?: (items: BreadcrumbItem[]) => void;
}

export interface UseBreadcrumbReturn {
  items: ComputedRef<BreadcrumbItem[]>;
  setItems: (newItems: BreadcrumbItem[]) => void;
  push: (item: BreadcrumbItem) => void;
  pop: () => BreadcrumbItem | undefined;
  goTo: (index: number) => void;
  clear: () => void;
  fromPath: (
    path: string[],
    getIcon?: (segment: string, index: number) => string | undefined,
  ) => void;
  fromTreeNode: (node: TreeNode | null) => void;
  asString: ComputedRef<string>;
  current: ComputedRef<BreadcrumbItem | null>;
}

export function useTorqBreadcrumb(options: UseBreadcrumbOptions = {}): UseBreadcrumbReturn {
  const {
    homeLabel = "Home",
    homeIcon = "home",
    labelKey = "label",
    iconKey = "icon",
    includeHome = true,
    onUpdateItems,
  } = options;

  const defaultItems = includeHome ? [{ label: homeLabel, icon: homeIcon, isHome: true }] : [];

  // ===== estado controlado (stateless pattern) =====
  const items = computed({
    get: () => options.items ?? defaultItems,
    set: (value) => onUpdateItems?.(value),
  });

  // ===== computed =====
  const asString = computed(() => {
    return items.value.map((item) => (item as any)[labelKey] || item.label || "").join(" > ");
  });

  const current = computed(() => {
    const list = items.value;
    return list.length > 0 ? list[list.length - 1] : null;
  });

  // ===== métodos =====
  const setItems = (newItems: BreadcrumbItem[]) => {
    if (includeHome && newItems.length > 0 && !newItems[0].isHome) {
      onUpdateItems?.([{ label: homeLabel, icon: homeIcon, isHome: true }, ...newItems]);
    } else {
      onUpdateItems?.([...newItems]);
    }
  };

  const push = (item: BreadcrumbItem) => {
    onUpdateItems?.([...items.value, item]);
  };

  const pop = (): BreadcrumbItem | undefined => {
    if (includeHome && items.value.length <= 1) {
      return undefined;
    }
    const poppedItem = items.value[items.value.length - 1];
    onUpdateItems?.(items.value.slice(0, -1));
    return poppedItem;
  };

  const goTo = (index: number) => {
    if (index < 0 || index >= items.value.length) return;
    onUpdateItems?.(items.value.slice(0, index + 1));
  };

  const clear = () => {
    onUpdateItems?.(includeHome ? [{ label: homeLabel, icon: homeIcon, isHome: true }] : []);
  };

  const fromPath = (
    path: string[],
    getIcon?: (segment: string, index: number) => string | undefined,
  ) => {
    const pathItems: BreadcrumbItem[] = path.map((segment, index) => ({
      label: segment,
      icon: getIcon ? getIcon(segment, index) : undefined,
    }));
    setItems(pathItems);
  };

  const fromTreeNode = (node: TreeNode | null) => {
    if (!node) {
      clear();
      return;
    }
    const path: TreeNode[] = [];
    let cur: TreeNode | undefined = node;
    while (cur) {
      path.unshift(cur);
      cur = cur.parent;
    }
    const breadcrumbItems: BreadcrumbItem[] = path.map((n) => ({
      label: String((n as any)[labelKey] || n.label || n.name || n.title || "Sem título"),
      icon: (n as any)[iconKey] || n.icon,
      node: n,
    }));
    setItems(breadcrumbItems);
  };

  return {
    items,
    setItems,
    push,
    pop,
    goTo,
    clear,
    fromPath,
    fromTreeNode,
    asString,
    current,
  };
}

export function breadcrumbFromUrl(url: string, options?: UseBreadcrumbOptions): BreadcrumbItem[] {
  const segments = url.split("/").filter(Boolean);
  const items: BreadcrumbItem[] = segments.map((segment) => {
    const decoded = decodeURIComponent(segment);
    return { label: decoded.charAt(0).toUpperCase() + decoded.slice(1) };
  });
  if (options?.includeHome !== false) {
    items.unshift({
      label: options?.homeLabel || "Home",
      icon: options?.homeIcon || "home",
      isHome: true,
    });
  }
  return items;
}

export function breadcrumbFromNodes(
  nodes: TreeNode[],
  options?: UseBreadcrumbOptions,
): BreadcrumbItem[] {
  const labelKey = options?.labelKey || "label";
  const iconKey = options?.iconKey || "icon";
  const items: BreadcrumbItem[] = nodes.map((node) => ({
    label: String((node as any)[labelKey] || node.label || node.name || node.title || "Sem título"),
    icon: (node as any)[iconKey] || node.icon,
    node,
  }));
  if (options?.includeHome !== false) {
    items.unshift({
      label: options?.homeLabel || "Home",
      icon: options?.homeIcon || "home",
      isHome: true,
    });
  }
  return items;
}
