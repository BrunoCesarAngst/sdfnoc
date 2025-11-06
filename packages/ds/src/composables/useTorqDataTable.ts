import { ref, computed, nextTick, onMounted, onUnmounted } from "vue";

export interface DataTableColumn {
  readonly key: string;
  readonly label: string;
  readonly width?: string;
  readonly sortable?: boolean;
  readonly editable?: boolean;
  readonly fixed?: "left" | "right" | false;
  readonly format?: (value: unknown) => string;
  readonly hidden?: boolean;
}

export interface UseTorqDataTableProps<T = Record<string, unknown>> {
  data: readonly T[];
  columns: readonly DataTableColumn[];
  height?: number;
  rowHeight?: number;
  itemKey?: string;
  selectable?: boolean;
  loading?: boolean;
  hideToolbar?: boolean;
  hideSearch?: boolean;
  hideColumnSelector?: boolean;
  hideFooter?: boolean;
  page?: number;
  itemsPerPage?: number;
  totalItems?: number;
  serverSide?: boolean;
  hidePagination?: boolean;
}

export interface UseTorqDataTableEmits {
  (e: "select", rows: readonly unknown[]): void;
  (e: "sort", column: string, order: "asc" | "desc"): void;
  (e: "edit", row: unknown, column: string, value: unknown): void;
  (e: "update:page", page: number): void;
  (e: "update:itemsPerPage", itemsPerPage: number): void;
  (e: "paginate", page: number, itemsPerPage: number): void;
  (e: "filter", filters: Record<string, unknown>): void;
}

export function useTorqDataTable<T = Record<string, unknown>>(
  props: UseTorqDataTableProps<T>,
  emit: (event: string, ...args: unknown[]) => void
) {
  const containerRef = ref<HTMLElement | null>(null);
  const searchQuery = ref("");
  const sortBy = ref<string>("");
  const sortOrder = ref<"asc" | "desc">("asc");
  const selectedRows = ref<Set<string | number>>(new Set());
  const hiddenColumns = ref<Set<string>>(new Set());
  const showColumnSelector = ref(false);
  const scrollTop = ref(0);
  const editingCell = ref<{ rowKey: string | number; colKey: string } | null>(null);
  const editValue = ref("");
  const currentPage = ref(props.page || 1);
  const currentItemsPerPage = ref(props.itemsPerPage || 50);

  const visibleColumns = computed(() =>
    props.columns.filter((col) => !col.hidden && !hiddenColumns.value.has(col.key))
  );

  const columnCount = computed(() => visibleColumns.value.length + (props.selectable ? 1 : 0));

  const filteredAndSortedData = computed(() => {
    let result = [...props.data];
    if (searchQuery.value) {
      const query = searchQuery.value.toLowerCase();
      result = result.filter((row) =>
        visibleColumns.value.some((col) => {
          const value = getCellValue(row, col.key);
          return String(value).toLowerCase().includes(query);
        })
      );
    }
    if (sortBy.value && !props.serverSide) {
      result.sort((a, b) => {
        const aVal = getCellValue(a, sortBy.value);
        const bVal = getCellValue(b, sortBy.value);
        if (aVal === bVal) return 0;
        const aCoerced = aVal == null ? "" : aVal;
        const bCoerced = bVal == null ? "" : bVal;
        const comparison = aCoerced < bCoerced ? -1 : 1;
        return sortOrder.value === "asc" ? comparison : -comparison;
      });
    }
    return result;
  });

  const totalItemsComputed = computed(() =>
    props.serverSide ? props.totalItems || 0 : filteredAndSortedData.value.length
  );

  const totalPages = computed(() =>
    Math.ceil(totalItemsComputed.value / currentItemsPerPage.value)
  );

  const paginatedData = computed(() => {
    if (props.serverSide || props.hidePagination) return filteredAndSortedData.value;
    const start = (currentPage.value - 1) * currentItemsPerPage.value;
    const end = start + currentItemsPerPage.value;
    return filteredAndSortedData.value.slice(start, end);
  });

  const filteredData = computed(() => paginatedData.value);

  const visibleRowCount = computed(() => {
    const rowHeight = props.rowHeight || 40;
    const containerHeight = props.height || 600;
    // renderiza mais linhas do que o visível para scroll suave (buffer de 3 linhas)
    return Math.ceil(containerHeight / rowHeight) + 3;
  });

  const startIndex = computed(() => {
    const rowHeight = props.rowHeight || 40;
    // buffer negativo para renderizar linhas acima da viewport
    return Math.max(0, Math.floor(scrollTop.value / rowHeight) - 1);
  });

  const endIndex = computed(() => {
    return Math.min(filteredData.value.length, startIndex.value + visibleRowCount.value);
  });

  const visibleRows = computed(() => {
    return filteredData.value.slice(startIndex.value, endIndex.value);
  });

  const offsetBefore = computed(() => {
    const rowHeight = props.rowHeight || 40;
    return startIndex.value * rowHeight;
  });

  const offsetAfter = computed(() => {
    const rowHeight = props.rowHeight || 40;
    const remainingRows = filteredData.value.length - endIndex.value;
    return Math.max(0, remainingRows * rowHeight);
  });

  const isAllSelected = computed(
    () => filteredData.value.length > 0 && filteredData.value.every((row) => isRowSelected(row))
  );

  const paginationInfo = computed(() => {
    const start = (currentPage.value - 1) * currentItemsPerPage.value + 1;
    const end = Math.min(currentPage.value * currentItemsPerPage.value, totalItemsComputed.value);
    return `${start}-${end} de ${totalItemsComputed.value}`;
  });

  function getCellValue(row: unknown, key: string): unknown {
    if (typeof row === "object" && row !== null) {
      return (row as Record<string, unknown>)[key];
    }
    return undefined;
  }

  function getRowKey(row: unknown, index: number): string | number {
    const value = getCellValue(row, props.itemKey || "id");
    if (value !== undefined && (typeof value === "string" || typeof value === "number"))
      return value;
    return index;
  }

  function isRowSelected(row: unknown): boolean {
    const key = getRowKey(row, 0);
    return selectedRows.value.has(key);
  }

  function toggleRow(row: unknown): void {
    const key = getRowKey(row, 0);
    if (selectedRows.value.has(key)) selectedRows.value.delete(key);
    else selectedRows.value.add(key);
    emitSelection();
  }

  function toggleSelectAll(): void {
    if (isAllSelected.value) selectedRows.value.clear();
    else filteredData.value.forEach((row, index) => selectedRows.value.add(getRowKey(row, index)));
    emitSelection();
  }

  function emitSelection(): void {
    const selected = filteredData.value.filter((row, index) =>
      selectedRows.value.has(getRowKey(row, index))
    );
    emit("select", selected);
  }

  function handleSort(key: string): void {
    if (sortBy.value === key) sortOrder.value = sortOrder.value === "asc" ? "desc" : "asc";
    else {
      sortBy.value = key;
      sortOrder.value = "asc";
    }
    emit("sort", key, sortOrder.value);
  }

  function handleScroll(event: Event): void {
    const target = event.target as HTMLElement;
    scrollTop.value = target.scrollTop;
  }

  function isColumnVisible(key: string): boolean {
    return !hiddenColumns.value.has(key);
  }

  function toggleColumn(key: string): void {
    if (hiddenColumns.value.has(key)) hiddenColumns.value.delete(key);
    else hiddenColumns.value.add(key);
  }

  function startEdit(row: unknown, colKey: string, index: number): void {
    const rowKey = getRowKey(row, index);
    editingCell.value = { rowKey, colKey };
    editValue.value = String(getCellValue(row, colKey) ?? "");
    nextTick(() => {
      const input = document.querySelector(
        '[data-testid="torq-datatable-edit-input"]'
      ) as HTMLInputElement;
      input?.focus();
    });
  }

  function saveEdit(): void {
    if (editingCell.value) {
      const row = filteredData.value.find(
        (r, idx) => getRowKey(r, idx) === editingCell.value?.rowKey
      );
      const colKey = editingCell.value.colKey;
      if (row) emit("edit", row, colKey, editValue.value);
    }
    cancelEdit();
  }

  function cancelEdit(): void {
    editingCell.value = null;
    editValue.value = "";
  }

  function changePage(page: number): void {
    if (page < 1 || page > totalPages.value) return;
    currentPage.value = page;
    emit("update:page", page);
    emit("paginate", page, currentItemsPerPage.value);
    if (containerRef.value) containerRef.value.scrollTop = 0;
  }

  function changeItemsPerPage(itemsPerPage: number): void {
    currentItemsPerPage.value = itemsPerPage;
    currentPage.value = 1;
    emit("update:itemsPerPage", itemsPerPage);
    emit("update:page", 1);
    emit("paginate", 1, itemsPerPage);
  }

  function goToFirstPage(): void {
    changePage(1);
  }
  function goToLastPage(): void {
    changePage(totalPages.value);
  }
  function goToPreviousPage(): void {
    changePage(currentPage.value - 1);
  }
  function goToNextPage(): void {
    changePage(currentPage.value + 1);
  }

  function handleClickOutside(event: MouseEvent): void {
    const target = event.target as HTMLElement;
    if (
      showColumnSelector.value &&
      !target.closest('[data-testid="torq-datatable-column-selector"]') &&
      !target.closest('[data-testid="torq-datatable-column-selector-panel"]')
    ) {
      showColumnSelector.value = false;
    }
  }

  onMounted(() => {
    document.addEventListener("click", handleClickOutside);
  });
  onUnmounted(() => {
    document.removeEventListener("click", handleClickOutside);
  });

  return {
    containerRef,
    searchQuery,
    sortBy,
    sortOrder,
    selectedRows,
    hiddenColumns,
    showColumnSelector,
    scrollTop,
    editingCell,
    editValue,
    currentPage,
    currentItemsPerPage,
    visibleColumns,
    columnCount,
    filteredData,
    visibleRows,
    startIndex,
    endIndex,
    offsetBefore,
    offsetAfter,
    isAllSelected,
    totalItemsComputed,
    totalPages,
    paginationInfo,
    getCellValue,
    getRowKey,
    isRowSelected,
    toggleRow,
    toggleSelectAll,
    handleSort,
    handleScroll,
    isColumnVisible,
    toggleColumn,
    startEdit,
    saveEdit,
    cancelEdit,
    changePage,
    changeItemsPerPage,
    goToFirstPage,
    goToLastPage,
    goToPreviousPage,
    goToNextPage,
  } as const;
}
