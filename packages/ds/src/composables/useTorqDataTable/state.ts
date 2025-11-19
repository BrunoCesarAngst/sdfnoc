/**
 * Módulo de Estado Básico do useTorqDataTable
 *
 * Este módulo contém:
 * - Estado reativo básico (refs)
 * - Computed simples (visibleColumns, columnCount, etc.)
 * - Funções auxiliares (getCellValue, getRowKey)
 */

import { ref, computed, type Ref, type ComputedRef } from "vue";
import type { DataTableColumn } from "./types";

/**
 * Interface para as props necessárias para o estado básico
 */
export interface StateProps {
  columns: readonly DataTableColumn[];
  selectable?: boolean;
  itemKey?: string;
  expanded?: readonly (string | number)[];
  columnFilters?: Record<string, unknown>;
}

/**
 * Estado básico retornado pelo módulo de estado
 */
export interface BasicState {
  // Refs de estado básico
  containerRef: Ref<HTMLElement | null>;
  searchQuery: Ref<string>;
  debouncedSearchQuery: Ref<string>;
  hiddenColumns: Ref<Set<string>>;
  showColumnSelector: Ref<boolean>;
  scrollTop: Ref<number>;
  editingCell: Ref<{ rowKey: string | number; colKey: string } | null>;
  editValue: Ref<string>;
  expandedRows: Ref<Set<string | number>>;
  columnFilters: Ref<Record<string, unknown>>;
  selectedRows: Ref<Set<string | number>>;

  // Computed simples
  visibleColumns: ComputedRef<readonly DataTableColumn[]>;
  columnCount: ComputedRef<number>;

  // Funções auxiliares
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
  // ========== ESTADO REATIVO BÁSICO (refs) ==========

  /**
   * Referência ao elemento container da tabela
   * Usado para scroll e navegação por teclado
   */
  const containerRef = ref<HTMLElement | null>(null);

  /**
   * Query de busca global (antes do debounce)
   * O debounce será aplicado em outro módulo
   */
  const searchQuery = ref("");

  /**
   * Query de busca após debounce
   * Esta é a query que será realmente usada para filtrar
   */
  const debouncedSearchQuery = ref("");

  /**
   * Conjunto de colunas ocultas pelo usuário
   * Usado para controlar quais colunas estão visíveis
   */
  const hiddenColumns = ref<Set<string>>(new Set());

  /**
   * Controla se o seletor de colunas está visível
   */
  const showColumnSelector = ref(false);

  /**
   * Posição do scroll vertical da tabela
   * Usado para virtualização e renderização de linhas visíveis
   */
  const scrollTop = ref(0);

  /**
   * Célula atualmente em edição
   * null quando nenhuma célula está sendo editada
   * Contém a chave da linha e a chave da coluna
   */
  const editingCell = ref<{ rowKey: string | number; colKey: string } | null>(null);

  /**
   * Valor temporário durante a edição de uma célula
   * Armazena o valor enquanto o usuário edita antes de confirmar
   */
  const editValue = ref("");

  /**
   * Conjunto de linhas expandidas
   * Usado para controlar quais linhas estão expandidas (útil para linhas com detalhes)
   */
  const expandedRows = ref<Set<string | number>>(new Set(props.expanded || []));

  /**
   * Filtros aplicados por coluna
   * Objeto onde cada chave é o nome da coluna e o valor é o filtro aplicado
   */
  const columnFilters = ref<Record<string, unknown>>(props.columnFilters || {});

  /**
   * Conjunto de linhas selecionadas
   * Armazena as chaves das linhas que foram selecionadas pelo usuário
   */
  const selectedRows = ref<Set<string | number>>(new Set());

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
