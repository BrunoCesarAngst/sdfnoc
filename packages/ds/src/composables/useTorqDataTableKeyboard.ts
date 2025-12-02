import { ref, computed, watch, onMounted, onUnmounted, type Ref } from "vue";

export interface DataTableKeyboardRow<T = unknown> {
  item: T;
  index: number;
  key: string | number;
}

export interface UseDataTableKeyboardOptions<T = unknown> {
  /** Lista de linhas visíveis (para navegação) */
  visibleRows: Ref<DataTableKeyboardRow<T>[]>;
  /** Total de linhas (para navegação Home/End) */
  totalRows: Ref<number>;
  /** Callback para obter a key do item */
  getRowKey: (item: T, index: number) => string | number;
  /** Callback para selecionar linha */
  onSelect?: (item: T, index: number) => void;
  /** Callback para ativar/expandir linha */
  onActivate?: (item: T, index: number) => void;
  /** Callback para iniciar edição */
  onStartEdit?: (item: T, colKey: string, index: number) => void;
  /** Callback para cancelar edição */
  onCancelEdit?: () => void;
  /** Se navegação por teclado está habilitada */
  enabled?: boolean;
  /** Container da tabela */
  containerRef?: Ref<HTMLElement | null>;
  /** Se a tabela permite seleção */
  selectable?: boolean;
  /** Se a tabela permite edição */
  editable?: boolean;
  /** Colunas editáveis */
  editableColumns?: Ref<Array<{ key: string; editable?: boolean }>>;
}

export interface DataTableKeyboardState<T = unknown> {
  /** Índice da linha focado */
  focusedRowIndex: Ref<number>;
  /** Índice da coluna focado (para navegação horizontal) */
  focusedColIndex: Ref<number>;
  /** Linha atualmente focada */
  focusedRow: Ref<T | null>;
  /** Se o container tem foco */
  hasFocus: Ref<boolean>;
  /** Se está em modo de edição */
  isEditing: Ref<boolean>;
  /** Handler de teclado */
  handleKeydown: (event: KeyboardEvent) => void;
  /** Foca em uma linha específica */
  focusRow: (index: number) => void;
  /** Foca em uma célula específica */
  focusCell: (rowIndex: number, colIndex: number) => void;
  /** Move o foco para a próxima linha */
  focusNextRow: () => void;
  /** Move o foco para a linha anterior */
  focusPreviousRow: () => void;
  /** Move o foco para a primeira linha */
  focusFirstRow: () => void;
  /** Move o foco para a última linha */
  focusLastRow: () => void;
  /** Retorna atributos ARIA para o container */
  getContainerAttrs: () => Record<string, string>;
  /** Retorna atributos ARIA para uma linha */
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
  } = options;

  // estado
  const focusedRowIndex = ref(0);
  const focusedColIndex = ref(0);
  const hasFocus = ref(false);
  const isEditing = ref(false);

  // computado
  const focusedRow = computed(() => {
    const row = visibleRows.value[focusedRowIndex.value];
    return row ? row.item : null;
  });

  // auxiliares
  function focusRow(index: number): void {
    if (!enabled || isEditing.value) return;

    const maxIndex = visibleRows.value.length - 1;
    focusedRowIndex.value = Math.max(0, Math.min(index, maxIndex));
    focusedColIndex.value = 0; // Reset coluna ao mudar de linha

    // Scroll para a linha focada
    scrollToFocused();
  }

  function focusCell(rowIndex: number, colIndex: number): void {
    if (!enabled || isEditing.value) return;

    const maxRowIndex = visibleRows.value.length - 1;
    focusedRowIndex.value = Math.max(0, Math.min(rowIndex, maxRowIndex));

    if (editable && editableColumns?.value) {
      const editableCols = editableColumns.value.filter((col) => col.editable);
      const maxColIndex = editableCols.length - 1;
      focusedColIndex.value = Math.max(0, Math.min(colIndex, maxColIndex));
    } else {
      focusedColIndex.value = 0;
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
    focusRow(visibleRows.value.length - 1);
  }

  function scrollToFocused(): void {
    if (!containerRef?.value || !focusedRow.value) return;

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
    if (!enabled || visibleRows.value.length === 0) return;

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
    () => visibleRows.value.length,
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
