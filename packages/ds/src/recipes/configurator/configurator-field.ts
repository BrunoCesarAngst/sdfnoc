/**
 * Configurator Field Recipe - Ponto único de verdade para estilos do configurator field
 */
export interface ConfiguratorFieldRecipeReturn {
  listContainer: string[];
  listCard: string[];
  listHeader: string[];
  listTitle: string[];
  listHint: string[];
}

export function configuratorFieldRecipe(): ConfiguratorFieldRecipeReturn {
  const listContainer = ["torq-configurator-list"];

  const listCard = ["p-0", "overflow-hidden"];

  const listHeader = ["flex", "flex-col"];

  const listTitle = ["text-lg", "font-semibold", "text-torq-neutral-900"];

  const listHint = ["text-sm", "text-torq-neutral-500"];

  return {
    listContainer,
    listCard,
    listHeader,
    listTitle,
    listHint,
  };
}
