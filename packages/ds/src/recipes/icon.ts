/**
 * Icon Recipe - Ponto único de verdade para estilos do icon
 *
 * Usa recipes globais compartilhados para transitions.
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
    "duration-200", // transition específica de transform, mantém
  ];

  return {
    icon,
  };
}
