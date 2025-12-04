/**
 * Crud List Recipe - Ponto único de verdade para estilos do crud list
 */
export interface CrudListRecipeReturn {
  container: string[];
  card: string[];
  toolbarTitle: string[];
  iconContainer: string[];
  titleContainer: string[];
  title: string[];
  subtitle: string[];
  actionsContainer: string[];
}

export function crudListRecipe(dense: boolean): CrudListRecipeReturn {
  const container = ["torq-crud-list", "w-full"];

  const card = ["overflow-hidden", "p-0"];

  const toolbarTitle = ["flex", "items-center", "gap-3"];

  const iconContainer = [
    "bg-torq-primary-50",
    "text-torq-primary-600",
    "flex",
    "h-10",
    "w-10",
    "items-center",
    "justify-center",
    "rounded-full",
  ];

  const titleContainer = ["flex", "flex-col"];

  const title = ["text-torq-neutral-900", "text-lg", "font-semibold"];

  const subtitle = ["text-torq-neutral-500", "text-sm"];

  const actionsContainer = ["flex", "items-center", ...(dense ? ["gap-2"] : ["gap-3"])];

  return {
    container,
    card,
    toolbarTitle,
    iconContainer,
    titleContainer,
    title,
    subtitle,
    actionsContainer,
  };
}
