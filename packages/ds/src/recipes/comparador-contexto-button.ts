/**
 * Comparador Contexto Button Recipe - Ponto único de verdade para estilos do comparador contexto button
 */
export interface ComparadorContextoButtonRecipeReturn {
  filterContainer: string[];
  filterIcon: string[];
  filterInput: string[];
  contentContainer: string[];
  jsonContainer: string[];
  jsonPre: string[];
  emptyState: string[];
}

export function comparadorContextoButtonRecipe(): ComparadorContextoButtonRecipeReturn {
  const filterContainer = ["mb-4", "px-6"];

  const filterIcon = [
    "pointer-events-none",
    "absolute",
    "top-1/2",
    "left-3",
    "z-10",
    "-translate-y-1/2",
    "text-gray-400",
  ];

  const filterInput = ["bg-gray-50", "pl-10"];

  const contentContainer = ["px-6", "pb-6"];

  const jsonContainer = ["rounded-lg", "border", "p-4"];

  const jsonPre = ["max-h-[600px]", "overflow-auto", "text-sm"];

  const emptyState = ["py-8", "text-center", "text-gray-500"];

  return {
    filterContainer,
    filterIcon,
    filterInput,
    contentContainer,
    jsonContainer,
    jsonPre,
    emptyState,
  };
}
