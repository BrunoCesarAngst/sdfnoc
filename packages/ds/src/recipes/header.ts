/**
 * Header Recipe - Ponto único de verdade para estilos do header
 */
export interface HeaderRecipeReturn {
  header: string[];
  container: string[];
  badge: string[];
  badgeSmall: string[];
}

export function headerRecipe(isScrolled: boolean = false): HeaderRecipeReturn {
  const headerBase = [
    "fixed",
    "top-0",
    "z-[9999]",
    "w-full",
    "transition-all",
    "duration-300",
    "ease-in-out",
  ];

  const headerScrolled = isScrolled ? ["torq-header-scrolled"] : [];

  const container = ["max-w-7xl", "mx-auto", "flex", "items-center", "justify-between"];

  const badge = [
    "bg-danger-600",
    "flex",
    "h-[20px]",
    "min-w-[20px]",
    "items-center",
    "justify-center",
    "rounded-full",
    "px-1.5",
    "text-xs",
    "font-bold",
    "text-white",
  ];

  const badgeSmall = [
    "bg-danger-600",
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
    "text-white",
  ];

  return {
    header: [...headerBase, ...headerScrolled],
    container,
    badge,
    badgeSmall,
  };
}
