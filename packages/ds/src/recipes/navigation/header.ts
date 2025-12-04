import { transitionSlow, semanticVariantSolid, focusRing } from "@/recipes/shared";

/**
 * Header Recipe - Ponto único de verdade para estilos do header
 *
 * Usa recipes globais compartilhados para transitions e variantes.
 * Fluxo: Tokens → Semantic Tokens → Shared Recipes → Component Recipe → Composable → Componente
 */
export interface HeaderRecipeReturn {
  header: string[];
  container: string[];
  leftZone: string[];
  navigation: string[];
  rightZone: string[];
  search: string[];
  searchInputWrapper: string[];
  searchInput: string[];
  kbd: string[];
  brandButton: string[];
  logo: string[];
  appName: string[];
  appNameText: string[];
  appSubtitle: string[];
  mobileMenu: string[];
  mobileMenuContent: string[];
  secondaryRow: string[];
  secondaryRowContent: string[];
  secondaryRight: string[];
  badge: string[];
  badgeSmall: string[];
}

export function headerRecipe(isScrolled: boolean = false): HeaderRecipeReturn {
  // Header base usando tokens semânticos
  const headerBase = [
    "fixed",
    "top-0",
    "z-[9999]",
    "w-full",
    "bg-[var(--color-bg-surface-elevated)]",
    "border-b",
    "border-[var(--color-border-subtle)]",
    "h-[var(--size-header-height)]",
    "opacity-100",
    ...transitionSlow(),
    "ease-in-out",
  ];

  const headerScrolled = isScrolled
    ? ["shadow-[var(--shadow-sm)]", "shadow-sm"]
    : [];

  // Container usando tokens semânticos
  const container = [
    "max-w-7xl",
    "mx-auto",
    "flex",
    "items-center",
    "justify-between",
    "px-[var(--spacing-4)]",
    "gap-[var(--spacing-4)]",
  ];

  // Left zone
  const leftZone = [
    "flex",
    "min-w-0",
    "flex-shrink-0",
    "items-center",
    "gap-[var(--spacing-3)]",
  ];

  // Brand button usando tokens
  const brandButton = [
    "flex",
    "touch-manipulation",
    "items-center",
    "text-left",
    "transition-colors",
    "focus-visible:outline-none",
    "gap-[var(--spacing-2_5)]",
    "rounded-[var(--radius-lg)]",
    "p-[var(--spacing-2)]",
    "text-[var(--color-fg-strong)]",
    "hover:bg-[var(--color-bg-hover)]",
    ...focusRing("primary", 2),
  ];

  // Logo usando tokens
  const logo = [
    "h-[var(--spacing-7)]",
    "w-[var(--spacing-7)]",
    "rounded-[var(--radius-md)]",
    "flex-shrink-0",
    "object-contain",
  ];

  // App name usando tokens
  const appName = [
    "flex",
    "min-w-0",
    "flex-col",
    "leading-[var(--line-height-tight)]",
  ];

  const appNameText = [
    "text-[var(--color-fg-strong)]",
    "text-[var(--text-sm)]",
    "font-[var(--font-weight-semibold)]",
    "truncate",
  ];

  const appSubtitle = [
    "text-[var(--color-fg-muted)]",
    "text-[var(--text-xs)]",
    "hidden",
    "truncate",
    "sm:block",
  ];

  // Navigation usando tokens
  const navigation = [
    "hidden",
    "flex-1",
    "items-center",
    "justify-center",
    "lg:flex",
    "gap-[var(--spacing-1)]",
    "px-[var(--spacing-4)]",
  ];

  // Right zone
  const rightZone = [
    "flex",
    "flex-shrink-0",
    "items-center",
    "gap-[var(--spacing-2)]",
  ];

  // Search usando tokens
  const search = [
    "hidden",
    "flex-shrink-0",
    "items-center",
    "md:flex",
    "gap-[var(--spacing-2)]",
  ];

  const searchInputWrapper = [
    "relative",
    "flex",
    "items-center",
    "w-56", // 14rem
  ];

  const searchInput = [
    "pl-[var(--spacing-10)]",
    "w-full",
  ];

  const kbd = [
    "bg-[var(--color-bg-subtle)]",
    "border",
    "border-[var(--color-border-subtle)]",
    "rounded",
    "px-1.5",
    "py-0.5",
  ];

  // Mobile menu usando tokens
  const mobileMenu = [
    "lg:hidden",
    "bg-[var(--color-bg-surface-elevated)]",
    "shadow-[var(--shadow-xl)]",
    "shadow-xl",
  ];

  const mobileMenuContent = [
    "mx-auto",
    "max-w-7xl",
    "p-[var(--spacing-4)]",
    "flex",
    "flex-col",
    "gap-[var(--spacing-2)]",
  ];

  // Secondary row usando tokens
  const secondaryRow = [
    "bg-[var(--color-bg-subtle)]",
    "border-t",
    "border-[var(--color-border-subtle)]",
  ];

  const secondaryRowContent = [
    "mx-auto",
    "flex",
    "max-w-7xl",
    "items-center",
    "justify-between",
    "p-[var(--spacing-2_5)]",
    "px-[var(--spacing-4)]",
    "gap-[var(--spacing-4)]",
  ];

  const secondaryRight = [
    "flex",
    "flex-shrink-0",
    "items-center",
    "gap-[var(--spacing-2)]",
  ];

  // Badges usando tokens semânticos
  const badge = [
    ...semanticVariantSolid("error", false),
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
    leftZone,
    navigation,
    rightZone,
    search,
    searchInputWrapper,
    searchInput,
    kbd,
    brandButton,
    logo,
    appName,
    appNameText,
    appSubtitle,
    mobileMenu,
    mobileMenuContent,
    secondaryRow,
    secondaryRowContent,
    secondaryRight,
    badge,
    badgeSmall,
  };
}
