/**
 * Divider Recipe - Ponto único de verdade para estilos do divider
 */
export type DividerThickness = "sm" | "md" | "lg";

export interface DividerRecipeReturn {
  line: string[];
  container: string[];
  text: string[];
}

export function dividerRecipe(
  vertical: boolean = false,
  thickness: DividerThickness = "md",
  hasText: boolean = false,
): DividerRecipeReturn {
  const thicknessMap: Record<DividerThickness, { horizontal: string; vertical: string }> = {
    sm: {
      horizontal: "h-px",
      vertical: "w-px",
    },
    md: {
      horizontal: "h-0.5",
      vertical: "w-0.5",
    },
    lg: {
      horizontal: "h-[2px]",
      vertical: "w-[2px]",
    },
  };

  const lineBase = ["flex-1", "border-gray-200", "dark:border-gray-700"];

  const lineClasses = vertical
    ? [...lineBase, "border-l", thicknessMap[thickness].vertical]
    : [...lineBase, "border-t", thicknessMap[thickness].horizontal];

  const containerBase = vertical
    ? ["divider-vertical", "flex", "flex-col", "items-center"]
    : ["divider-horizontal", "flex", "items-center"];

  const containerClasses = hasText ? [...containerBase, "gap-2"] : containerBase;

  const textClasses = [
    "text-sm",
    "text-gray-500",
    "dark:text-gray-400",
    "whitespace-nowrap",
    vertical ? "py-2" : "px-2",
  ];

  return {
    line: lineClasses,
    container: containerClasses,
    text: textClasses,
  };
}
