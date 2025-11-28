/**
 * Alert Recipe - Ponto único de verdade para estilos do alert
 */
export type AlertVariant = "info" | "success" | "warning" | "error";

export interface AlertRecipeReturn {
  container: string[];
  icon: string[];
  content: string[];
  closeButton: string[];
}

export function alertRecipe(variant: AlertVariant = "info"): AlertRecipeReturn {
  const base = [
    "torq-alert",
    "flex",
    "items-start",
    "gap-3",
    "rounded-lg",
    "border",
    "p-4",
    "transition-all",
    "duration-200",
  ];

  const variants: Record<AlertVariant, string[]> = {
    info: [
      "bg-info-50",
      "dark:bg-info-950",
      "border-info-200",
      "dark:border-info-800",
      "text-info-900",
      "dark:text-info-100",
    ],
    success: [
      "bg-success-50",
      "dark:bg-success-950",
      "border-success-200",
      "dark:border-success-800",
      "text-success-900",
      "dark:text-success-100",
    ],
    warning: [
      "bg-warning-50",
      "dark:bg-warning-950",
      "border-warning-200",
      "dark:border-warning-800",
      "text-warning-900",
      "dark:text-warning-100",
    ],
    error: [
      "bg-danger-50",
      "dark:bg-danger-950",
      "border-danger-200",
      "dark:border-danger-800",
      "text-danger-900",
      "dark:text-danger-100",
    ],
  };

  const iconBase = ["flex-shrink-0", "mt-0.5"];

  const iconVariants: Record<AlertVariant, string[]> = {
    info: ["text-info-600", "dark:text-info-400"],
    success: ["text-success-600", "dark:text-success-400"],
    warning: ["text-warning-600", "dark:text-warning-400"],
    error: ["text-danger-600", "dark:text-danger-400"],
  };

  const content = ["flex-1"];

  const closeButton = [
    "text-current",
    "opacity-60",
    "hover:opacity-100",
    "transition-opacity",
    "flex-shrink-0",
  ];

  return {
    container: [...base, ...variants[variant]],
    icon: [...iconBase, ...iconVariants[variant]],
    content,
    closeButton,
  };
}
