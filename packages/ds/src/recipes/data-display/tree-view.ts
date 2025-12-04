/**
 * Tree View Recipe - Ponto único de verdade para estilos do tree view
 */
export interface TreeViewRecipeReturn {
  container: string[];
  searchLoading: string[];
}

export function treeViewRecipe(virtual: boolean = false): TreeViewRecipeReturn {
  const containerBase = ["focus-ring-primary", "relative", "w-full", "select-none"];

  const containerVirtual = virtual ? ["overflow-hidden"] : [];

  const searchLoading = [
    "bg-primary/10",
    "border-primary",
    "text-primary",
    "border-l-[3px]",
    "px-4",
    "py-2",
    "text-[13px]",
  ];

  return {
    container: [...containerBase, ...containerVirtual],
    searchLoading,
  };
}
