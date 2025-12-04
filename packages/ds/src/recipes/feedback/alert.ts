import {
  transitionBase,
  semanticVariantBordered,
  semanticVariantText,
  transitionOpacity,
} from "@/recipes/shared";

/**
 * Alert Recipe - Ponto único de verdade para estilos do alert
 *
 * Usa recipes globais compartilhados para variantes e estados.
 * Mantém apenas layout específico e close button.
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
    `torq-alert--${variant}`,
    "flex",
    "items-start",
    "gap-3",
    "rounded-lg",
    "border",
    "p-4",
    ...transitionBase(),
  ];

  // Variantes - usa surfaceSoft com borda (semanticVariantBordered)
  const variants: Record<AlertVariant, string[]> = {
    info: semanticVariantBordered("info", true),
    success: semanticVariantBordered("success", true),
    warning: semanticVariantBordered("warning", true),
    error: semanticVariantBordered("error", true),
  };

  const iconBase = ["flex-shrink-0", "mt-0.5"];

  // Ícones - usa semanticVariantText
  const iconVariants: Record<AlertVariant, string[]> = {
    info: semanticVariantText("info", true),
    success: semanticVariantText("success", true),
    warning: semanticVariantText("warning", true),
    error: semanticVariantText("error", true),
  };

  const content = ["flex-1"];

  const closeButton = [
    "text-current",
    "opacity-60",
    "hover:opacity-100",
    ...transitionOpacity(),
    "flex-shrink-0",
  ];

  return {
    container: [...base, ...variants[variant]],
    icon: [...iconBase, ...iconVariants[variant]],
    content,
    closeButton,
  };
}
