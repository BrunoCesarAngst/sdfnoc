/**
 * Icon Recipe - Ponto único de verdade para estilos do icon
 */
export interface IconRecipeReturn {
  icon: string[];
}

export function iconRecipe(): IconRecipeReturn {
  const icon = [
    "torq-icon-transform",
    "inline-block",
    "flex-shrink-0",
    "align-middle",
    "transition-transform",
    "duration-200",
  ];

  return {
    icon,
  };
}
