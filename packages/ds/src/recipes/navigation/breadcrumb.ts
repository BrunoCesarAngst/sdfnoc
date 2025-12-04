import {
  transitionBase,
  transitionFast,
  stateHoverNeutral,
  stateActiveNeutral,
  stateCursorPointer,
} from "@/recipes/shared";

/**
 * Breadcrumb Recipe - Ponto único de verdade para estilos do breadcrumb
 *
 * Usa recipes globais compartilhados para estados.
 * Mantém apenas layout específico.
 */
export interface BreadcrumbRecipeReturn {
  nav: string[];
  list: string[];
  item: string[];
  itemButton: string[];
  itemButtonLast: string[];
  itemButtonClickable: string[];
  separator: string[];
  ellipsisButton: string[];
  ellipsisButtonDense: string[];
  dropdown: string[];
  dropdownItem: string[];
}

export function breadcrumbRecipe(dense: boolean = false): BreadcrumbRecipeReturn {
  const nav = ["flex", "items-center"];

  const list = ["m-0", "flex", "list-none", "flex-wrap", "items-center", "gap-1", "p-0"];

  const item = ["flex", "items-center", "gap-1"];

  const itemButtonBase = [
    "inline-flex",
    "items-center",
    "gap-1.5",
    "px-2",
    "py-1.5",
    "text-sm",
    "bg-transparent",
    "border-0",
    "rounded-md",
    "cursor-default",
    "no-underline",
    ...transitionBase(),
    "whitespace-nowrap",
  ];

  const itemButtonLast = ["font-medium", "text-fg"];

  const itemButtonClickable = [
    ...stateCursorPointer(),
    "text-primary-800",
    ...stateHoverNeutral(),
    "hover:text-primary-900",
    ...stateActiveNeutral(),
  ];

  const separator = ["text-fg-tertiary", "text-sm", "select-none"];

  const ellipsisButtonBase = [
    "text-fg-secondary",
    ...stateHoverNeutral(),
    "inline-flex",
    ...stateCursorPointer(),
    "items-center",
    "justify-center",
    "rounded-md",
    "border-0",
    "bg-transparent",
    "p-0",
    "font-medium",
    ...transitionBase(),
  ];

  const ellipsisButtonSize = dense ? ["h-7", "w-7"] : ["h-8", "w-8"];

  const dropdown = [
    "bg-bg",
    "border-border",
    "torq-breadcrumb-dropdown",
    "max-w-[300px]",
    "min-w-[200px]",
    "overflow-hidden",
    "rounded-lg",
    "border",
    "shadow-lg",
  ];

  const dropdownItem = [
    "text-fg",
    ...stateHoverNeutral(),
    ...stateActiveNeutral(),
    "flex",
    ...stateCursorPointer(),
    "items-center",
    "gap-2",
    "px-4",
    "py-2.5",
    "text-sm",
    ...transitionFast(),
  ];

  return {
    nav,
    list,
    item,
    itemButton: itemButtonBase,
    itemButtonLast,
    itemButtonClickable,
    separator,
    ellipsisButton: [...ellipsisButtonBase, ...ellipsisButtonSize],
    ellipsisButtonDense: dense ? ["h-7", "w-7"] : ["h-8", "w-8"],
    dropdown,
    dropdownItem,
  };
}
