import { transitionBase, surfaceSolid, stateHoverShadow, stateDisabled } from "@/recipes/shared";

/**
 * Dialog Recipe - Ponto único de verdade para estilos do dialog
 *
 * Usa recipes globais compartilhados para estados dos botões.
 * Mantém apenas layout específico do dialog.
 */
export interface DialogRecipeReturn {
  overlay: string[];
  container: string[];
  dialog: string[];
  header: string[];
  title: string[];
  content: string[];
  actions: string[];
  footer: string[];
  buttonSecondary: string[];
  buttonPrimary: string[];
  buttonPrimaryFull: string[];
}

// Re-export para garantir que o TypeScript reconheça a interface atualizada
export type { DialogRecipeReturn };

export function dialogRecipe(): DialogRecipeReturn {
  const overlay = ["torq-dialog-overlay", "fixed", "z-[9998]", "bg-black"];

  const container = [
    "torq-dialog-container",
    "fixed",
    "z-[9998]",
    "flex",
    "items-start",
    "justify-center",
    "overflow-y-auto",
    "p-3",
    "sm:items-center",
    "sm:p-4",
    "md:p-6",
  ];

  const dialog = [
    "animate-in",
    "fade-in",
    "zoom-in-95",
    "torq-dialog",
    "my-4",
    "w-full",
    "rounded-2xl",
    "border",
    "border-gray-200",
    "bg-white",
    "shadow-2xl",
    "duration-200",
    "outline-none",
    "sm:my-8",
    "dark:border-gray-800",
    "dark:bg-gray-900",
  ];

  const header = [
    "flex",
    "w-full",
    "items-center",
    "gap-3",
    "rounded-t-2xl",
    "border-b",
    "border-gray-200",
    "bg-gray-50",
    "px-4",
    "py-3",
    "sm:gap-4",
    "sm:px-6",
    "sm:py-4",
    "dark:border-gray-700",
    "dark:bg-gray-800",
  ];

  const title = [
    "text-fluid-lg",
    "sm:text-fluid-xl",
    "flex-1",
    "font-semibold",
    "text-gray-900",
    "dark:text-gray-100",
  ];

  const content = [
    "overflow-y-auto",
    "bg-white",
    "px-4",
    "py-4",
    "text-gray-700",
    "sm:px-6",
    "sm:py-5",
    "dark:bg-gray-900",
    "dark:text-gray-300",
  ];

  const actions = [
    "flex",
    "w-full",
    "flex-col-reverse",
    "items-stretch",
    "gap-3",
    "rounded-b-2xl",
    "border-t",
    "border-gray-200",
    "bg-gray-50",
    "px-4",
    "py-3",
    "sm:flex-row",
    "sm:items-center",
    "sm:px-6",
    "sm:py-4",
    "dark:border-gray-700",
    "dark:bg-gray-800",
  ];

  const footer = [
    "w-full",
    "rounded-b-2xl",
    "border-t",
    "border-gray-200",
    "bg-gray-50",
    "px-4",
    "py-3",
    "sm:px-6",
    "sm:py-4",
    "dark:border-gray-700",
    "dark:bg-gray-800",
  ];

  const buttonSecondary = [
    "min-h-[44px]",
    "rounded-lg",
    "border-2",
    "border-gray-300",
    "bg-white",
    "px-5",
    "py-3",
    "text-sm",
    "font-medium",
    "text-gray-900",
    ...transitionBase(),
    "hover:border-gray-400",
    "hover:bg-gray-50",
    ...stateDisabled(60),
    "dark:border-gray-600",
    "dark:bg-gray-800",
    "dark:text-gray-100",
    "dark:hover:border-gray-500",
    "dark:hover:bg-gray-700",
  ];

  const buttonPrimary = [
    ...surfaceSolid("primary", true, true),
    "min-h-[44px]",
    "rounded-lg",
    "px-5",
    "py-3",
    "text-sm",
    "font-medium",
    ...transitionBase(),
    ...stateHoverShadow("lg"),
    ...stateDisabled(60),
  ];

  const buttonPrimaryFull = [...buttonPrimary, "w-full", "sm:w-auto"];

  return {
    overlay,
    container,
    dialog,
    header,
    title,
    content,
    actions,
    footer,
    buttonSecondary,
    buttonPrimary,
    buttonPrimaryFull,
  };
}
