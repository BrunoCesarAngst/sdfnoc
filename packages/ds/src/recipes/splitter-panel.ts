/**
 * Splitter Panel Recipe - Ponto único de verdade para estilos do splitter
 */
export type SplitterOrientation = "horizontal" | "vertical";

export interface SplitterGutterRecipeReturn {
  gutter: string[];
  handle: string[];
}

export function splitterGutterRecipe(
  orientation: SplitterOrientation = "vertical",
): SplitterGutterRecipeReturn {
  const gutterBase = [
    "flex-shrink-0",
    "bg-gray-200",
    "dark:bg-gray-700",
    "hover:bg-gray-300",
    "dark:hover:bg-gray-600",
    "transition-colors",
    "duration-200",
    "relative",
  ];

  const gutterOrientation =
    orientation === "horizontal" ? ["w-2", "cursor-col-resize"] : ["h-2", "cursor-row-resize"];

  const handleBase = [
    "absolute",
    "inset-0",
    "flex",
    "items-center",
    "justify-center",
    "opacity-0",
    "hover:opacity-100",
    "transition-opacity",
    "duration-200",
  ];

  return {
    gutter: [...gutterBase, ...gutterOrientation],
    handle: handleBase,
  };
}
