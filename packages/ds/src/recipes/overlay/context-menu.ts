import {
  transitionBase,
  surfaceSoft,
  semanticVariantText,
  stateHoverNeutral,
  stateActiveScale,
  stateCursorPointer,
} from "@/recipes/shared";

/**
 * Context Menu Recipe - Ponto único de verdade para estilos do context menu
 *
 * Usa recipes globais compartilhados para estados e variantes.
 * Mantém apenas lógica específica: sizes e layout.
 */
export interface ContextMenuRecipeReturn {
  container: string[];
  itemsContainer: (dense: boolean) => string[];
  divider: string[];
  item: string[];
  label: string[];
  shortcut: string[];
  icon: string[];
}

export function contextMenuItemRecipe(
  dense: boolean = false,
  active: boolean = false,
  disabled: boolean = false,
  danger: boolean = false,
): string[] {
  const base = [
    "flex",
    "items-center",
    "gap-3",
    "w-full",
    "border-0",
    "rounded-lg", // usa --context-menu-base-radius
    "bg-transparent", // usa --context-menu-item-bg
    "text-left",
    ...stateCursorPointer(),
    ...transitionBase(),
    "outline-none",
  ];

  const sizes = dense
    ? [
        "px-3", // usa --context-menu-size-dense-padding-x
        "py-1.5", // usa --context-menu-size-dense-padding-y
        "text-[13px]", // usa --context-menu-size-dense-text
      ]
    : [
        "px-3", // usa --context-menu-size-normal-padding-x
        "py-2.5", // usa --context-menu-size-normal-padding-y
        "text-sm", // usa --context-menu-size-normal-text
      ];

  // Estados - usando recipes globais
  const stateClasses: string[] = [];

  if (active && !disabled) {
    stateClasses.push(
      ...surfaceSoft("primary", false, true), // bg-primary-50 com dark
      ...semanticVariantText("primary", true),
    );
  } else if (!disabled) {
    stateClasses.push(
      "text-gray-900", // usa --context-menu-item-text
      "dark:text-gray-100",
      ...stateHoverNeutral(),
      ...stateActiveScale(0.98),
    );
  } else {
    stateClasses.push(
      "text-gray-400", // usa --context-menu-item-text-disabled
      "dark:text-gray-500",
      "opacity-40", // opacity específica para context menu
      "cursor-not-allowed",
    );
  }

  const dangerClasses =
    danger && !disabled
      ? [...semanticVariantText("error", true), "hover:bg-danger-50", "dark:hover:bg-danger-950"]
      : [];

  return [...base, ...sizes, ...stateClasses, ...dangerClasses];
}

export function contextMenuRecipe(_dense: boolean = false): ContextMenuRecipeReturn {
  const container = [
    "torq-context-menu",
    "fixed",
    "z-[9999]",
    "overflow-hidden",
    "rounded-xl",
    "border",
    "border-gray-200",
    "bg-white",
    "shadow-2xl",
    "backdrop-blur-sm",
    "outline-none",
    "dark:border-gray-700",
    "dark:bg-gray-900",
  ];

  const itemsContainer = (dense: boolean): string[] => {
    const padding = dense ? ["p-1"] : ["p-2"];
    return [...padding, "max-h-80", "overflow-y-auto"];
  };

  const divider = [
    "my-2",
    "h-px",
    "border-t",
    "border-gray-200",
    "opacity-50",
    "dark:border-gray-700",
  ];

  const label = ["flex-1", "overflow-hidden", "font-medium", "text-ellipsis", "whitespace-nowrap"];

  const shortcut = ["font-mono", "text-xs", "text-gray-400", "opacity-70", "dark:text-gray-500"];

  const icon = ["flex-shrink-0"];

  return {
    container,
    itemsContainer,
    divider,
    item: [], // será preenchido por contextMenuItemRecipe
    label,
    shortcut,
    icon,
  };
}
