import {
  transitionColors,
  focusRingInput,
  surfaceSolid,
  stateHoverTertiary,
  stateActiveNeutral,
  stateHoverNeutral,
  stateDisabled,
  stateCursorPointer,
  semanticVariantSoft,
} from "@/recipes/shared";

/**
 * Data Table Recipe - Ponto único de verdade para estilos do data table
 *
 * Usa recipes globais compartilhados para estados e variantes.
 * Mantém apenas layout específico da tabela.
 */
export interface DataTableRecipeReturn {
  searchInput: string[];
  createButton: string[];
  createButtonMobile: string[];
  columnSelectorButton: string[];
  columnSelectorPanel: string[];
  columnSelectorItem: string[];
  columnSelectorCheckbox: string[];
  container: string[];
  table: string[];
  thead: string[];
  th: string[];
  thSortable: string[];
  thFixed: string[];
  tbody: string[];
  tr: string[];
  trSelected: string[];
  trEditing: string[];
  trFocused: string[];
  td: string[];
  tdDense: string[];
  tdFixed: string[];
  checkbox: string[];
  actionButton: string[];
  actionButtonEdit: string[];
  actionButtonDelete: string[];
  editInput: string[];
  emptyState: string[];
  loadingState: string[];
  footer: string[];
  footerCell: string[];
  footerCellDense: string[];
  pagination: string[];
  paginationSelect: string[];
  paginationButton: string[];
  paginationInfo: string[];
  retryButton: string[];
}

export function dataTableRecipe(dense: boolean = false): DataTableRecipeReturn {
  const searchInput = [
    "w-full",
    "pl-9",
    "pr-3",
    "py-2",
    "text-sm",
    "border",
    "border-border",
    "bg-bg",
    "text-fg",
    "rounded-lg",
    ...focusRingInput("primary"),
    "focus:border-primary-600",
    ...transitionColors(),
    "placeholder:text-fg-tertiary",
  ];

  const createButton = [
    "px-4",
    "py-2.5",
    "min-h-[44px]",
    "text-sm",
    "font-medium",
    ...surfaceSolid("primary", true, true),
    "rounded-lg",
    ...transitionColors(),
    "flex",
    "items-center",
    "justify-center",
    "gap-2",
    "touch-manipulation",
  ];

  const createButtonMobile = [
    "px-3",
    "py-2",
    "min-h-[44px]",
    "text-sm",
    "font-medium",
    ...surfaceSolid("primary", true, true),
    "rounded-lg",
    ...transitionColors(),
    "flex",
    "items-center",
    "justify-center",
    "gap-1.5",
    "touch-manipulation",
    "flex-1",
  ];

  const columnSelectorButton = [
    "px-3",
    "py-2.5",
    "min-h-[44px]",
    "min-w-[44px]",
    "text-sm",
    "text-fg-secondary",
    "hover:bg-bg-tertiary",
    "active:bg-bg-secondary",
    "rounded-lg",
    "transition-colors",
    "flex",
    "items-center",
    "justify-center",
    "flex-shrink-0",
    "touch-manipulation",
  ];

  const columnSelectorPanel = [
    "fixed",
    "sm:absolute",
    "right-2",
    "sm:right-4",
    "top-20",
    "sm:top-auto",
    "z-50",
    "w-[calc(100vw-2rem)]",
    "sm:w-64",
    "max-w-sm",
    "bg-bg",
    "border",
    "border-border",
    "rounded-lg",
    "shadow-xl",
    "p-3",
    "sm:p-4",
    "transition-colors",
  ];

  const columnSelectorItem = [
    "flex",
    "items-center",
    "gap-2",
    "sm:gap-3",
    "text-sm",
    ...stateCursorPointer(),
    ...stateHoverNeutral(),
    ...stateActiveNeutral(),
    "p-2.5",
    "sm:p-2",
    "rounded",
    "text-fg",
    ...transitionColors(),
    "min-h-[44px]",
    "sm:min-h-auto",
    "touch-manipulation",
  ];

  const columnSelectorCheckbox = [
    "w-4",
    "h-4",
    "sm:w-4",
    "sm:h-4",
    "rounded",
    "border-border",
    "text-primary-600",
    "focus:ring-2",
    "focus:ring-primary-500",
    "bg-bg",
    "transition-colors",
    "flex-shrink-0",
  ];

  const container = [
    "relative",
    "overflow-x-auto",
    "border-x",
    "border-border",
    "bg-bg",
    "transition-colors",
    "focus:outline-none",
    "focus:ring-2",
    "focus:ring-primary-500",
    "focus:ring-offset-2",
    "torq-datatable-container",
  ];

  const table = ["w-full", "min-w-full", "table-fixed", "sm:table-auto"];

  const thead = [
    "bg-bg-secondary",
    "sticky",
    "top-0",
    "z-10",
    "border-b",
    "border-border",
    "transition-colors",
  ];

  const thBase = [
    "text-left",
    "font-semibold",
    "text-fg-secondary",
    "uppercase",
    "tracking-wider",
    "transition-colors",
    "whitespace-nowrap",
  ];
  const th = dense
    ? [...thBase, "px-2", "py-1.5", "text-xs"]
    : [...thBase, "px-2", "sm:px-4", "py-2", "sm:py-3"];

  const thSortable = [...stateCursorPointer(), ...stateHoverTertiary()];

  const thFixed = ["sticky", "z-20", "bg-bg-secondary"];

  const tbody = ["relative"];

  const trBase = [...transitionColors()];
  const tr = trBase;

  const trSelected = [...semanticVariantSoft("primary", true), "dark:bg-primary-950/30"];

  const trEditing = [...semanticVariantSoft("warning", true), "dark:bg-warning-950/30"];

  const trFocused = ["ring-2", "ring-primary-500", "ring-offset-1"];

  const tdBase = ["text-fg", "transition-colors"];
  const td = dense
    ? [...tdBase, "px-2", "py-1", "text-xs"]
    : [...tdBase, "px-2", "sm:px-4", "py-2", "text-xs", "sm:text-sm"];
  const tdDense = ["px-2", "py-1", "text-xs"];

  const tdFixed = ["sticky", "z-10", "bg-bg"];

  const checkbox = [
    "rounded",
    "border-border",
    "text-primary-600",
    "focus:ring-primary-500",
    "bg-bg",
    "transition-colors",
    "w-4",
    "h-4",
  ];

  const actionButton = [
    "px-2",
    "sm:px-2.5",
    "py-2",
    "sm:py-1.5",
    "min-h-[36px]",
    "sm:min-h-[32px]",
    "min-w-[36px]",
    "sm:min-w-auto",
    "text-xs",
    "sm:text-xs",
    "rounded",
    "transition-colors",
    "flex",
    "items-center",
    "justify-center",
    "gap-1",
    "touch-manipulation",
  ];

  const actionButtonEdit = [
    ...actionButton,
    "text-primary-600",
    "hover:bg-primary-50",
    "dark:hover:bg-primary-900/20",
    "active:bg-primary-100",
  ];

  const actionButtonDelete = [
    ...actionButton,
    "text-red-600",
    "hover:bg-red-50",
    "dark:hover:bg-red-900/20",
    "active:bg-red-100",
  ];

  const editInput = [
    "w-full",
    "px-2",
    "py-1",
    "border",
    "border-primary-500",
    "rounded",
    "focus:outline-none",
    "focus:ring-2",
    "focus:ring-primary-500",
    "bg-bg",
    "text-fg",
    "transition-colors",
  ];

  const emptyState = ["px-4", "py-8", "text-center", "text-fg-tertiary"];

  const loadingState = ["px-4", "py-8", "text-center"];

  const footer = [
    "flex",
    "flex-col",
    "sm:flex-row",
    "sm:items-center",
    "sm:justify-between",
    "gap-3",
    "p-3",
    "border-x",
    "border-b",
    "border-t",
    "border-border",
    "bg-bg-secondary",
    "transition-colors",
  ];

  const footerCell = dense
    ? ["px-2", "py-1", "text-xs"]
    : ["px-2", "sm:px-4", "py-2", "text-xs", "sm:text-sm"];
  const footerCellDense = ["px-2", "py-1", "text-xs"];

  const pagination = [
    "flex",
    "flex-col",
    "sm:flex-row",
    "items-stretch",
    "sm:items-center",
    "gap-3",
    "sm:gap-4",
  ];

  const paginationSelect = [
    "px-2",
    "py-1",
    "text-xs",
    "sm:text-sm",
    "border",
    "border-border",
    "rounded-lg",
    "bg-bg",
    "text-fg",
    "focus:ring-2",
    "focus:ring-primary-500",
    "focus:border-primary-600",
    "transition-colors",
  ];

  const paginationButton = [
    "px-2",
    "sm:px-2",
    "py-1.5",
    "text-xs",
    "sm:text-sm",
    "text-fg-secondary",
    ...stateHoverTertiary(),
    "rounded",
    ...stateDisabled(50),
    ...transitionColors(),
    "flex-shrink-0",
  ];

  const paginationInfo = [
    "px-2",
    "py-1",
    "text-xs",
    "sm:text-sm",
    "text-fg",
    "font-medium",
    "min-w-[3rem]",
    "text-center",
  ];

  const retryButton = [
    "px-4",
    "py-2",
    ...surfaceSolid("primary", true, true),
    "rounded",
    ...transitionColors(),
    "text-sm",
  ];

  return {
    searchInput,
    createButton,
    createButtonMobile,
    columnSelectorButton,
    columnSelectorPanel,
    columnSelectorItem,
    columnSelectorCheckbox,
    container,
    table,
    thead,
    th,
    thSortable,
    thFixed,
    tbody,
    tr,
    trSelected,
    trEditing,
    trFocused,
    td,
    tdDense,
    tdFixed,
    checkbox,
    actionButton,
    actionButtonEdit,
    actionButtonDelete,
    editInput,
    emptyState,
    loadingState,
    footer,
    footerCell,
    footerCellDense,
    pagination,
    paginationSelect,
    paginationButton,
    paginationInfo,
    retryButton,
  };
}
