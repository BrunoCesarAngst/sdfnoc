/**
 * Timeline Item Recipe - Ponto único de verdade para estilos do timeline item
 *
 * Mantém variantes inline pois precisa de border matching bg.
 * Poderia usar semanticVariantSolid no futuro se necessário.
 */
export type TimelineItemVariant = "default" | "primary" | "success" | "warning" | "error" | "info";
export type TimelineItemSize = "sm" | "md" | "lg";
export type TimelineItemPosition = "left" | "right";

export interface TimelineItemRecipeReturn {
  item: string[];
  marker: string[];
  content: string[];
}

export function timelineItemRecipe(
  variant: TimelineItemVariant = "default",
  size: TimelineItemSize = "md",
  position: TimelineItemPosition = "left",
): TimelineItemRecipeReturn {
  const itemBase = ["relative", "flex", "gap-4", "pb-6"];

  const itemPosition =
    position === "right" ? ["flex-row-reverse", "text-right"] : ["flex-row", "text-left"];

  const markerBase = ["flex", "items-center", "justify-center", "rounded-full", "border-2"];

  const markerSizes: Record<TimelineItemSize, string[]> = {
    sm: ["w-4", "h-4"],
    md: ["w-5", "h-5"],
    lg: ["w-6", "h-6"],
  };

  // Variantes - usa semanticVariantSolid e adiciona border da mesma cor
  const markerVariants: Record<TimelineItemVariant, string[]> = {
    default: ["bg-gray-500", "border-gray-500"],
    primary: ["bg-primary-600", "border-primary-600"],
    success: ["bg-success-600", "border-success-600"],
    warning: ["bg-warning-600", "border-warning-600"],
    error: ["bg-danger-600", "border-danger-600"],
    info: ["bg-info-600", "border-info-600"],
  };

  const contentBase = ["flex-1"];

  const contentPosition = position === "right" ? ["pr-4"] : ["pl-4"];

  return {
    item: [...itemBase, ...itemPosition],
    marker: [...markerBase, ...markerSizes[size], ...markerVariants[variant]],
    content: [...contentBase, ...contentPosition],
  };
}
