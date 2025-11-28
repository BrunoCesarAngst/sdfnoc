/**
 * Breadcrumb Recipe - Ponto único de verdade para estilos do breadcrumb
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
    "transition-all",
    "whitespace-nowrap",
  ];

  const itemButtonLast = ["font-medium", "text-fg"];

  const itemButtonClickable = [
    "cursor-pointer",
    "text-primary-800",
    "hover:bg-bg-secondary",
    "hover:text-primary-900",
    "active:bg-bg-tertiary",
  ];

  const separator = ["text-fg-tertiary", "text-sm", "select-none"];

  const ellipsisButtonBase = [
    "text-fg-secondary",
    "hover:bg-bg-secondary",
    "hover:text-fg",
    "inline-flex",
    "cursor-pointer",
    "items-center",
    "justify-center",
    "rounded-md",
    "border-0",
    "bg-transparent",
    "p-0",
    "font-medium",
    "transition-all",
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
    "hover:bg-bg-secondary",
    "active:bg-bg-tertiary",
    "flex",
    "cursor-pointer",
    "items-center",
    "gap-2",
    "px-4",
    "py-2.5",
    "text-sm",
    "transition-[background]",
    "duration-150",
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
