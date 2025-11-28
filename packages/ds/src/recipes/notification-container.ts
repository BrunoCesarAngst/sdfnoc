/**
 * Notification Container Recipe - Ponto único de verdade para estilos do notification container
 */
export interface NotificationContainerRecipeReturn {
  container: string[];
  wrapper: string[];
}

export function notificationContainerRecipe(): NotificationContainerRecipeReturn {
  const container = ["pointer-events-none", "fixed"];

  const wrapper = [
    "flex",
    "w-[calc(100vw-var(--spacing-4))]",
    "max-w-[calc(100vw-var(--spacing-4))]",
    "min-w-[280px]",
    "flex-col",
    "gap-2",
    "sm:max-w-[420px]",
    "sm:min-w-[320px]",
  ];

  return {
    container,
    wrapper,
  };
}
