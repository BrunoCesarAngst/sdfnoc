/**
 * Módulo de Estado Básico do useTorqDataTable
 *
 * Este módulo contém:
 * - Estado reativo básico (refs)
 * - Computed simples (visibleColumns, columnCount, etc.)
 * - Funções auxiliares (getCellValue, getRowKey)
 */

import { ref, computed, type ComputedRef } from "vue";
import type { DataTableColumn } from "@/composables/data-display/useTorqDataTable/types";

export interface StateProps {
  columns: readonly DataTableColumn[];
  selectable?: boolean;
  itemKey?: string;
  expanded?: readonly (string | number)[];
  columnFilters?: Record<string, unknown>;
  /** Props controladas para tornar o componente stateless */
  searchQuery?: string;
  debouncedSearchQuery?: string;
  hiddenColumns?: Set<string>;
  showColumnSelector?: boolean;
  scrollTop?: number;
  editingCell?: { rowKey: string | number; colKey: string } | null;
  editValue?: string;
  expandedRows?: Set<string | number>;
  columnFiltersState?: Record<string, unknown>;
  selectedRows?: Set<string | number>;
  onUpdateSearchQuery?: (v: string) => void;
  onUpdateDebouncedSearchQuery?: (v: string) => void;
  onUpdateHiddenColumns?: (v: Set<string>) => void;
  onUpdateShowColumnSelector?: (v: boolean) => void;
  onUpdateScrollTop?: (v: number) => void;
  onUpdateEditingCell?: (v: { rowKey: string | number; colKey: string } | null) => void;
  onUpdateEditValue?: (v: string) => void;
  onUpdateExpandedRows?: (v: Set<string | number>) => void;
  onUpdateColumnFilters?: (v: Record<string, unknown>) => void;
  onUpdateSelectedRows?: (v: Set<string | number>) => void;
}

export interface BasicState {
  containerRef: ReturnType<typeof ref<HTMLElement | null>>;
  searchQuery: ComputedRef<string>;
  debouncedSearchQuery: ComputedRef<string>;
  hiddenColumns: ComputedRef<Set<string>>;
  showColumnSelector: ComputedRef<boolean>;
  scrollTop: ComputedRef<number>;
  editingCell: ComputedRef<{ rowKey: string | number; colKey: string } | null>;
  editValue: ComputedRef<string>;
  expandedRows: ComputedRef<Set<string | number>>;
  columnFilters: ComputedRef<Record<string, unknown>>;
  selectedRows: ComputedRef<Set<string | number>>;
  visibleColumns: ComputedRef<readonly DataTableColumn[]>;
  columnCount: ComputedRef<number>;
  getCellValue: (row: unknown, key: string) => unknown;
  getRowKey: (row: unknown, index: number) => string | number;
}

/**
 * Cria e retorna o estado básico do DataTable
 *
 * @param props - Propriedades do componente necessárias para o estado
 * @returns Objeto com todo o estado básico, computed e funções auxiliares
 */
export function createBasicState(props: StateProps): BasicState {
  // ===== estado controlado (stateless pattern) =====
  const containerRef = ref<HTMLElement | null>(null);

  const searchQuery = computed({
    get: () => props.searchQuery ?? "",
    set: (v) => props.onUpdateSearchQuery?.(v),
  });

  const debouncedSearchQuery = computed({
    get: () => props.debouncedSearchQuery ?? "",
    set: (v) => props.onUpdateDebouncedSearchQuery?.(v),
  });

  const hiddenColumns = computed({
    get: () => props.hiddenColumns ?? new Set<string>(),
    set: (v) => props.onUpdateHiddenColumns?.(v),
  });

  const showColumnSelector = computed({
    get: () => props.showColumnSelector ?? false,
    set: (v) => props.onUpdateShowColumnSelector?.(v),
  });

  const scrollTop = computed({
    get: () => props.scrollTop ?? 0,
    set: (v) => props.onUpdateScrollTop?.(v),
  });

  const editingCell = computed({
    get: () => props.editingCell ?? null,
    set: (v) => props.onUpdateEditingCell?.(v),
  });

  const editValue = computed({
    get: () => props.editValue ?? "",
    set: (v) => props.onUpdateEditValue?.(v),
  });

  const expandedRows = computed({
    get: () => props.expandedRows ?? new Set(props.expanded || []),
    set: (v) => props.onUpdateExpandedRows?.(v),
  });

  const columnFilters = computed({
    get: () => props.columnFiltersState ?? props.columnFilters ?? {},
    set: (v) => props.onUpdateColumnFilters?.(v),
  });

  const selectedRows = computed({
    get: () => props.selectedRows ?? new Set<string | number>(),
    set: (v) => props.onUpdateSelectedRows?.(v),
  });

  // ========== COMPUTED SIMPLES ==========

  /**
   * Colunas visíveis (não ocultas e não marcadas como hidden)
   * Filtra as colunas baseado em:
   * - Propriedade `hidden` da coluna
   * - Colunas ocultas pelo usuário através do seletor
   */
  const visibleColumns = computed(() =>
    props.columns.filter((col) => !col.hidden && !hiddenColumns.value.has(col.key)),
  );

  /**
   * Contagem total de colunas visíveis
   * Inclui a coluna de seleção se `selectable` estiver ativo
   */
  const columnCount = computed(() => visibleColumns.value.length + (props.selectable ? 1 : 0));

  // ========== FUNÇÕES AUXILIARES ==========

  /**
   * Obtém o valor de uma célula de uma linha
   *
   * Esta função acessa uma propriedade de um objeto de forma segura.
   * Se a linha for um objeto, retorna o valor da propriedade com a chave especificada.
   * Caso contrário, retorna undefined.
   *
   * @param row - A linha (objeto) da tabela
   * @param key - A chave da propriedade a ser acessada
   * @returns O valor da célula ou undefined se não existir
   *
   * @example
   * const row = { id: 1, name: "João", age: 30 };
   * getCellValue(row, "name"); // retorna "João"
   * getCellValue(row, "email"); // retorna undefined
   */
  function getCellValue(row: unknown, key: string): unknown {
    if (typeof row === "object" && row !== null) {
      return (row as Record<string, unknown>)[key];
    }
    return undefined;
  }

  /**
   * Obtém a chave única de uma linha
   *
   * Esta função tenta obter uma chave única para identificar uma linha.
   * Primeiro tenta usar a propriedade especificada em `itemKey` (padrão: "id").
   * Se essa propriedade não existir ou não for uma string/número válida,
   * usa o índice da linha como fallback.
   *
   * @param row - A linha da tabela
   * @param index - O índice da linha na lista
   * @returns A chave única da linha (string, número ou índice)
   *
   * @example
   * const row = { id: 123, name: "João" };
   * getRowKey(row, 0); // retorna 123 (se itemKey for "id")
   *
   * const row2 = { name: "Maria" }; // sem id
   * getRowKey(row2, 1); // retorna 1 (usa o índice)
   */
  function getRowKey(row: unknown, index: number): string | number {
    const itemKey = props.itemKey || "id";
    const value = getCellValue(row, itemKey);
    if (value !== undefined && (typeof value === "string" || typeof value === "number")) {
      return value;
    }
    return index;
  }

  // ========== RETORNO ==========

  return {
    // Estado reativo
    containerRef,
    searchQuery,
    debouncedSearchQuery,
    hiddenColumns,
    showColumnSelector,
    scrollTop,
    editingCell,
    editValue,
    expandedRows,
    columnFilters,
    selectedRows,

    // Computed
    visibleColumns,
    columnCount,

    // Funções auxiliares
    getCellValue,
    getRowKey,
  };
}
