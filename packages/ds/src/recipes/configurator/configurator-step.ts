/**
 * Configurator Step Recipe - Ponto único de verdade para estilos do configurator step
 */
export interface ConfiguratorStepRecipeReturn {
  description: string[];
  emptyState: string[];
}

export function configuratorStepRecipe(): ConfiguratorStepRecipeReturn {
  const description = ["text-sm", "text-gray-600", "dark:text-gray-400"];

  const emptyState = ["text-sm", "text-gray-500", "text-center", "py-8"];

  return {
    description,
    emptyState,
  };
}
