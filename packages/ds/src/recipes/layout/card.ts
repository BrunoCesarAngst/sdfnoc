import { transitionBase, stateHoverShadow, stateHoverLift, stateCursorPointer } from "@/recipes/shared";

/**
 * Card Recipe - Ponto único de verdade para estilos do card
 *
 * Usa recipes globais compartilhados para transitions e estados.
 * Mantém apenas lógica específica: variants, padding e layout.
 */
export type CardVariant = "default" | "elevated" | "outlined";
export type CardPadding = "sm" | "md" | "lg";

export interface CardRecipeReturn {
  card: string[];
  footer: string[];
  media: string[];
  header: string[];
  headerContent: string[];
  titleContainer: string[];
  title: string[];
  subtitle: string[];
  actions: string[];
  content: string[];
}

export function cardRecipe(
  variant: CardVariant = "default",
  padding: CardPadding = "md",
  clickable: boolean = false,
): CardRecipeReturn {
  const base = [
    "rounded-lg", // usa --card-base-radius
    "border", // usa --card-base-border-width
    ...transitionBase(),
    "bg-white", // usa --card-base-bg
    "dark:bg-gray-800",
    "border-gray-200", // usa --card-base-border
    "dark:border-gray-700",
  ];

  const variants: Record<CardVariant, string[]> = {
    default: ["shadow-sm"], // usa --card-default-shadow
    elevated: ["shadow-md", "hover:shadow-lg"], // usa --card-elevated-shadow, --card-elevated-shadow-hover
    outlined: ["shadow-none"], // usa --card-outlined-shadow
  };

  const paddings: Record<CardPadding, string[]> = {
    sm: ["p-4"], // usa --card-padding-sm
    md: ["p-6"], // usa --card-padding-md
    lg: ["p-8"], // usa --card-padding-lg
  };

  const clickableClasses = clickable
    ? [...stateCursorPointer(), ...stateHoverShadow("md"), ...stateHoverLift()]
    : [];

  const footer = ["mt-4", "border-t", "border-gray-200", "pt-4", "dark:border-gray-700"];

  const media = ["-mx-4", "-mt-4", "mb-4", "overflow-hidden", "first:rounded-t-lg"];

  const header = ["flex", "items-start", "justify-between", "gap-4"];

  const headerContent = ["flex-1"];

  const titleContainer = ["mb-4"];

  const title = ["ds-text-h4", "text-fg", "font-semibold"];

  const subtitle = ["ds-text-body-sm", "text-fg-secondary", "mt-1"];

  const actions = ["flex", "flex-shrink-0", "items-center", "gap-2"];

  const content = ["text-fg"];

  return {
    card: [...base, ...variants[variant], ...paddings[padding], ...clickableClasses],
    footer,
    media,
    header,
    headerContent,
    titleContainer,
    title,
    subtitle,
    actions,
    content,
  };
}
