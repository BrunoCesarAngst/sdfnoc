/**
 * Product Configurator Recipe - Ponto único de verdade para estilos do product configurator
 */
export interface ProductConfiguratorRecipeReturn {
  title: string[];
  subtitle: string[];
  viewModeContainer: string[];
  viewModeIcon: string[];
  viewModeText: string[];
  footer: string[];
  footerActions: string[];
  footerLeft: string[];
  footerRight: string[];
  invalidWarning: string[];
}

export function productConfiguratorRecipe(): ProductConfiguratorRecipeReturn {
  const title = ["text-2xl", "font-bold", "text-gray-900", "dark:text-gray-100"];

  const subtitle = ["text-sm", "text-gray-600", "dark:text-gray-400", "mt-1"];

  const viewModeContainer = ["flex", "items-center", "gap-2"];

  const viewModeIcon = ["text-gray-500"];

  const viewModeText = ["text-sm", "text-gray-600", "dark:text-gray-400"];

  const footer = [
    "flex",
    "items-center",
    "justify-between",
    "pt-4",
    "border-t",
    "border-gray-200",
    "dark:border-gray-700",
  ];

  const footerActions = ["flex", "items-center", "gap-3"];

  const footerLeft = ["flex", "items-center", "gap-3"];

  const footerRight = ["flex", "items-center", "gap-3"];

  const invalidWarning = ["flex", "items-center", "gap-2", "text-sm", "text-warning-600"];

  return {
    title,
    subtitle,
    viewModeContainer,
    viewModeIcon,
    viewModeText,
    footer,
    footerActions,
    footerLeft,
    footerRight,
    invalidWarning,
  };
}
