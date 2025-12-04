import { ref, computed, watch, onMounted, onUnmounted, type ComputedRef } from "vue";

export interface DataTableKeyboardRow<T = unknown> {
  item: T;
  index: number;
  key: string | number;
}

export interface UseDataTableKeyboardOptions<T = unknown> {
  visibleRows: ReturnType<typeof ref<DataTableKeyboardRow<T>[]>>;
  totalRows: ReturnType<typeof ref<number>>;
  getRowKey: (item: T, index: number) => string | number;
  onSelect?: (item: T, index: number) => void;
  onActivate?: (item: T, index: number) => void;
  onStartEdit?: (item: T, colKey: string, index: number) => void;
  onCancelEdit?: () => void;
  enabled?: boolean;
  containerRef?: ReturnType<typeof ref<HTMLElement | null>>;
  selectable?: boolean;
  editable?: boolean;
  editableColumns?: ReturnType<typeof ref<Array<{ key: string; editable?: boolean }>>>;
  /** Props controladas para tornar o componente stateless */
  focusedRowIndex?: number;
  focusedColIndex?: number;
  hasFocus?: boolean;
  isEditing?: boolean;
  onUpdateFocusedRowIndex?: (value: number) => void;
  onUpdateFocusedColIndex?: (value: number) => void;
  onUpdateHasFocus?: (value: boolean) => void;
  onUpdateIsEditing?: (value: boolean) => void;
}

export interface DataTableKeyboardState<T = unknown> {
  focusedRowIndex: ComputedRef<number>;
  focusedColIndex: ComputedRef<number>;
  focusedRow: ComputedRef<T | null>;
  hasFocus: ComputedRef<boolean>;
  isEditing: ComputedRef<boolean>;
  handleKeydown: (event: KeyboardEvent) => void;
  focusRow: (index: number) => void;
  focusCell: (rowIndex: number, colIndex: number) => void;
  focusNextRow: () => void;
  focusPreviousRow: () => void;
  focusFirstRow: () => void;
  focusLastRow: () => void;
  getContainerAttrs: () => Record<string, string>;
  getRowAttrs: (rowIndex: number) => Record<string, string | number | boolean | undefined>;
}

export function useTorqDataTableKeyboard<T = unknown>(
  options: UseDataTableKeyboardOptions<T>,
): DataTableKeyboardState<T> {
  const {
    visibleRows,
    totalRows,
    onSelect,
    onActivate,
    onStartEdit,
    onCancelEdit,
    enabled = true,
    containerRef,
    selectable = false,
    editable = false,
    editableColumns,
    onUpdateFocusedRowIndex,
    onUpdateFocusedColIndex,
    onUpdateHasFocus,
    onUpdateIsEditing,
  } = options;

  // ===== estado controlado (stateless pattern) =====
  const focusedRowIndex = computed({
    get: () => options.focusedRowIndex ?? 0,
    set: (v) => onUpdateFocusedRowIndex?.(v),
  });

  const focusedColIndex = computed({
    get: () => options.focusedColIndex ?? 0,
    set: (v) => onUpdateFocusedColIndex?.(v),
  });

  const hasFocus = computed({
    get: () => options.hasFocus ?? false,
    set: (v) => onUpdateHasFocus?.(v),
  });

  const isEditing = computed({
    get: () => options.isEditing ?? false,
    set: (v) => onUpdateIsEditing?.(v),
  });

  // ===== computed =====
  const focusedRow = computed(() => {
    if (!visibleRows.value) return null;
    const row = visibleRows.value[focusedRowIndex.value];
    return row ? row.item : null;
  });

  // ===== métodos =====
  function focusRow(index: number): void {
    if (!enabled || isEditing.value || !visibleRows.value) return;

    const maxIndex = visibleRows.value.length - 1;
    const newRowIndex = Math.max(0, Math.min(index, maxIndex));
    onUpdateFocusedRowIndex?.(newRowIndex);
    onUpdateFocusedColIndex?.(0); // Reset coluna ao mudar de linha

    // Scroll para a linha focada
    scrollToFocused();
  }

  function focusCell(rowIndex: number, colIndex: number): void {
    if (!enabled || isEditing.value || !visibleRows.value) return;

    const maxRowIndex = visibleRows.value.length - 1;
    const newRowIndex = Math.max(0, Math.min(rowIndex, maxRowIndex));
    onUpdateFocusedRowIndex?.(newRowIndex);

    if (editable && editableColumns?.value) {
      const editableCols = editableColumns.value.filter((col) => col.editable);
      const maxColIndex = editableCols.length - 1;
      const newColIndex = Math.max(0, Math.min(colIndex, maxColIndex));
      onUpdateFocusedColIndex?.(newColIndex);
    } else {
      onUpdateFocusedColIndex?.(0);
    }

    scrollToFocused();
  }

  function focusNextRow(): void {
    focusRow(focusedRowIndex.value + 1);
  }

  function focusPreviousRow(): void {
    focusRow(focusedRowIndex.value - 1);
  }

  function focusFirstRow(): void {
    focusRow(0);
  }

  function focusLastRow(): void {
    if (!visibleRows.value) return;
    focusRow(visibleRows.value.length - 1);
  }

  function scrollToFocused(): void {
    if (!containerRef?.value || !focusedRow.value || !visibleRows.value) return;

    const row = visibleRows.value[focusedRowIndex.value];
    if (!row) return;

    // Encontrar o elemento DOM da linha focada
    const element = containerRef.value.querySelector(
      `[data-testid="torq-datatable-row-${row.index}"]`,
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
    if (!enabled || !visibleRows.value || visibleRows.value.length === 0) return;

    const currentRow = visibleRows.value[focusedRowIndex.value];
    if (!currentRow) return;

    let handled = false;

    // Se estiver editando, apenas Esc cancela
    if (isEditing.value) {
      if (event.key === "Escape") {
        onCancelEdit?.();
        isEditing.value = false;
        handled = true;
      }
      if (handled) {
        event.preventDefault();
        event.stopPropagation();
      }
      return;
    }

    switch (event.key) {
      // Navegação vertical
      case "ArrowDown":
        focusNextRow();
        handled = true;
        break;

      case "ArrowUp":
        focusPreviousRow();
        handled = true;
        break;

      case "Home":
        if (event.ctrlKey || event.metaKey) {
          focusFirstRow();
        }
        handled = true;
        break;

      case "End":
        if (event.ctrlKey || event.metaKey) {
          focusLastRow();
        }
        handled = true;
        break;

      // Navegação horizontal (apenas se editável)
      case "ArrowLeft":
        if (editable && editableColumns?.value) {
          const editableCols = editableColumns.value.filter((col) => col.editable);
          if (focusedColIndex.value > 0 && focusedColIndex.value < editableCols.length) {
            focusCell(focusedRowIndex.value, focusedColIndex.value - 1);
          }
        }
        handled = true;
        break;

      case "ArrowRight":
        if (editable && editableColumns?.value) {
          const editableCols = editableColumns.value.filter((col) => col.editable);
          if (focusedColIndex.value < editableCols.length - 1) {
            focusCell(focusedRowIndex.value, focusedColIndex.value + 1);
          }
        }
        handled = true;
        break;

      // Ativar/selecionar linha
      case "Enter":
        if (editable && editableColumns?.value) {
          const editableCols = editableColumns.value.filter((col) => col.editable);
          if (editableCols.length > 0) {
            const colIndex = Math.min(focusedColIndex.value, editableCols.length - 1);
            const col = editableCols[colIndex] || editableCols[0];
            onStartEdit?.(currentRow.item, col.key, currentRow.index);
            isEditing.value = true;
          }
        } else {
          onActivate?.(currentRow.item, currentRow.index);
        }
        handled = true;
        break;

      case " ":
      case "Space":
        if (selectable) {
          onSelect?.(currentRow.item, currentRow.index);
        }
        handled = true;
        break;

      // Cancelar (se houver edição)
      case "Escape":
        onCancelEdit?.();
        handled = true;
        break;

      // Busca por tipo (type-ahead)
      default:
        if (event.key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) {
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

    // buscar próxima linha que corresponde
    if (!visibleRows.value) return;
    const startIndex = focusedRowIndex.value + 1;
    const searchArray = [
      ...visibleRows.value.slice(startIndex),
      ...visibleRows.value.slice(0, startIndex),
    ];

    const matchIndex = searchArray.findIndex((row) => {
      // assumir que o item tem propriedades que podem ser pesquisadas
      const getRowText = (item: T): string => {
        if (typeof item === "object" && item !== null) {
          const obj = item as Record<string, unknown>;
          // Tentar encontrar propriedades comuns como name, label, title, etc.
          return String(obj.name || obj.label || obj.title || obj.text || "");
        }
        return String(item);
      };
      const text = getRowText(row.item).toLowerCase();
      return text.startsWith(typeAheadQuery);
    });

    if (matchIndex !== -1) {
      if (!visibleRows.value) return;
      const actualIndex = (startIndex + matchIndex) % visibleRows.value.length;
      focusRow(actualIndex);
    }

    // reset query após 500ms
    typeAheadTimeout = window.setTimeout(() => {
      typeAheadQuery = "";
      typeAheadTimeout = null;
    }, 500);
  }

  // handlers de foco
  function handleFocus(): void {
    hasFocus.value = true;
  }

  function handleBlur(): void {
    hasFocus.value = false;
  }

  // atributos aria
  function getContainerAttrs(): Record<string, string> {
    return {
      role: "grid",
      tabindex: "0",
      "aria-label": "Tabela de dados",
      "aria-rowcount": String(totalRows.value),
    };
  }

  function getRowAttrs(rowIndex: number): Record<string, string | number | boolean | undefined> {
    const isFocused = rowIndex === focusedRowIndex.value;
    if (!visibleRows.value) return {};
    const row = visibleRows.value[rowIndex];

    return {
      role: "row",
      tabindex: isFocused ? 0 : -1,
      "aria-rowindex": row ? row.index + 1 : undefined,
      "aria-selected": selectable && isFocused ? "true" : undefined,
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
    () => visibleRows.value?.length ?? 0,
    (newLength, oldLength) => {
      if (newLength !== oldLength && focusedRowIndex.value >= newLength) {
        focusRow(Math.max(0, newLength - 1));
      }
    },
  );

  // Observar mudanças no estado de edição (removido - será gerenciado externamente)

  return {
    focusedRowIndex,
    focusedColIndex,
    focusedRow,
    hasFocus,
    isEditing,
    handleKeydown,
    focusRow,
    focusCell,
    focusNextRow,
    focusPreviousRow,
    focusFirstRow,
    focusLastRow,
    getContainerAttrs,
    getRowAttrs,
  };
}
