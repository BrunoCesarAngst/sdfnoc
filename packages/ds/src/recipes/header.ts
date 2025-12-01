import { transitionSlow, semanticVariantSolid } from "./shared";

/**
 * Header Recipe - Ponto único de verdade para estilos do header
 *
 * Usa recipes globais compartilhados para transitions e variantes.
 * Mantém apenas lógica específica do header.
 */
export interface HeaderRecipeReturn {
  header: string[];
  container: string[];
  badge: string[];
  badgeSmall: string[];
}

export function headerRecipe(isScrolled: boolean = false): HeaderRecipeReturn {
  const headerBase = ["fixed", "top-0", "z-[9999]", "w-full", ...transitionSlow(), "ease-in-out"];

  const headerScrolled = isScrolled ? ["torq-header-scrolled"] : [];

  const container = ["max-w-7xl", "mx-auto", "flex", "items-center", "justify-between"];

  const badge = [
    ...semanticVariantSolid("error", false), // bg-danger-600, text-white
    "flex",
    "h-[20px]",
    "min-w-[20px]",
    "items-center",
    "justify-center",
    "rounded-full",
    "px-1.5",
    "text-xs",
    "font-bold",
  ];

  const badgeSmall = [
    ...semanticVariantSolid("error", false),
    "absolute",
    "-top-1",
    "-right-1",
    "flex",
    "h-[18px]",
    "min-w-[18px]",
    "items-center",
    "justify-center",
    "rounded-full",
    "px-1",
    "text-xs",
    "font-bold",
  ];

  return {
    header: [...headerBase, ...headerScrolled],
    container,
    badge,
    badgeSmall,
  };
}
