/**
 * Tree Node Recipe - Ponto único de verdade para estilos do tree node
 */
export type TreeNodeColor =
  | "brand"
  | "primary"
  | "success"
  | "warning"
  | "danger"
  | "error"
  | "info"
  | "gray"
  | "blue" // deprecated - mapeia para primary
  | "green" // deprecated - mapeia para success
  | "red" // deprecated - mapeia para danger
  | "yellow" // deprecated - mapeia para warning
  | "purple" // deprecated - mapeia para primary
  | "orange"; // deprecated - mapeia para warning

export function treeNodeColorRecipe(color: TreeNodeColor = "brand"): string[] {
  const colorMap: Record<TreeNodeColor, string[]> = {
    // Tokens do Design System
    brand: ["bg-brand/10", "text-high", "font-medium"],
    primary: ["bg-primary/10", "text-high", "font-medium"],
    success: ["bg-success/10", "text-high", "font-medium"],
    warning: ["bg-warning/10", "text-high", "font-medium"],
    danger: ["bg-danger/10", "text-high", "font-medium"],
    error: ["bg-error/10", "text-high", "font-medium"],
    info: ["bg-info/10", "text-high", "font-medium"],
    gray: ["bg-gray/10", "text-high", "font-medium"],
    // Compatibilidade com nomes antigos (deprecated)
    blue: ["bg-primary/10", "text-high", "font-medium"], // mapeia para primary/brand
    green: ["bg-success/10", "text-high", "font-medium"],
    red: ["bg-danger/10", "text-high", "font-medium"],
    yellow: ["bg-warning/10", "text-high", "font-medium"],
    purple: ["bg-primary/10", "text-high", "font-medium"], // mapeia para primary/brand
    orange: ["bg-warning/10", "text-high", "font-medium"],
  };

  return colorMap[color] || colorMap.brand;
}
