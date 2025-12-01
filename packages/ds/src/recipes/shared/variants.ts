/**
 * Variants Recipe - Variantes semânticas universais
 *
 * Define variantes de cor semânticas (primary, success, warning, danger, info)
 * usadas consistentemente em todos os componentes.
 * Garante contraste WCAG AA e consistência visual.
 */

export type SemanticVariant = "primary" | "success" | "warning" | "danger" | "error" | "info";
export type VariantState = "default" | "hover" | "active" | "soft" | "solid";

/**
 * Variante semântica sólida - fundo colorido com texto branco
 * Usado em: buttons, badges, chips ativos
 */
export function semanticVariantSolid(variant: SemanticVariant, includeDark = true): string[] {
  const variants: Record<SemanticVariant, string[]> = {
    // WCAG AAA: usando primary-700 como base para contraste 7:1 com texto branco
    primary: ["bg-primary-700", "text-white", includeDark ? "dark:bg-primary-500" : ""].filter(
      Boolean,
    ),
    success: ["bg-success-600", "text-white", includeDark ? "dark:bg-success-500" : ""].filter(
      Boolean,
    ),
    warning: ["bg-warning-600", "text-white", includeDark ? "dark:bg-warning-500" : ""].filter(
      Boolean,
    ),
    danger: ["bg-danger-600", "text-white", includeDark ? "dark:bg-danger-500" : ""].filter(
      Boolean,
    ),
    error: ["bg-error-600", "text-white", includeDark ? "dark:bg-error-500" : ""].filter(Boolean),
    info: ["bg-info-600", "text-white", includeDark ? "dark:bg-info-500" : ""].filter(Boolean),
  };

  return variants[variant] || variants.primary;
}

/**
 * Variante semântica suave - fundo claro com texto escuro
 * Usado em: alerts, inputs com estado, backgrounds
 */
export function semanticVariantSoft(variant: SemanticVariant, includeDark = true): string[] {
  const variants: Record<SemanticVariant, string[]> = {
    primary: [
      "bg-primary-50",
      "text-primary-900",
      includeDark ? "dark:bg-primary-950" : "",
      includeDark ? "dark:text-primary-100" : "",
    ].filter(Boolean),
    success: [
      "bg-success-50",
      "text-success-900",
      includeDark ? "dark:bg-success-950" : "",
      includeDark ? "dark:text-success-100" : "",
    ].filter(Boolean),
    warning: [
      "bg-warning-50",
      "text-warning-900",
      includeDark ? "dark:bg-warning-950" : "",
      includeDark ? "dark:text-warning-100" : "",
    ].filter(Boolean),
    danger: [
      "bg-danger-50",
      "text-danger-900",
      includeDark ? "dark:bg-danger-950" : "",
      includeDark ? "dark:text-danger-100" : "",
    ].filter(Boolean),
    error: [
      "bg-error-50",
      "text-error-900",
      includeDark ? "dark:bg-error-950" : "",
      includeDark ? "dark:text-error-100" : "",
    ].filter(Boolean),
    info: [
      "bg-info-50",
      "text-info-900",
      includeDark ? "dark:bg-info-950" : "",
      includeDark ? "dark:text-info-100" : "",
    ].filter(Boolean),
  };

  return variants[variant] || variants.primary;
}

/**
 * Variante semântica com borda - fundo claro com borda colorida
 * Usado em: alerts, inputs com estado
 */
export function semanticVariantBordered(variant: SemanticVariant, includeDark = true): string[] {
  const base = semanticVariantSoft(variant, includeDark);
  const borders: Record<SemanticVariant, string[]> = {
    primary: ["border-primary-200", includeDark ? "dark:border-primary-800" : ""].filter(Boolean),
    success: ["border-success-200", includeDark ? "dark:border-success-800" : ""].filter(Boolean),
    warning: ["border-warning-200", includeDark ? "dark:border-warning-800" : ""].filter(Boolean),
    danger: ["border-danger-200", includeDark ? "dark:border-danger-800" : ""].filter(Boolean),
    error: ["border-error-200", includeDark ? "dark:border-error-800" : ""].filter(Boolean),
    info: ["border-info-200", includeDark ? "dark:border-info-800" : ""].filter(Boolean),
  };

  return [...base, ...borders[variant]];
}

/**
 * Variante semântica para texto/ícones - apenas cor de texto
 * Usado em: ícones, texto destacado
 */
export function semanticVariantText(variant: SemanticVariant, includeDark = true): string[] {
  const variants: Record<SemanticVariant, string[]> = {
    primary: [`text-primary-600`, includeDark ? "dark:text-primary-400" : ""].filter(Boolean),
    success: [`text-success-600`, includeDark ? "dark:text-success-400" : ""].filter(Boolean),
    warning: [`text-warning-600`, includeDark ? "dark:text-warning-400" : ""].filter(Boolean),
    danger: [`text-danger-600`, includeDark ? "dark:text-danger-400" : ""].filter(Boolean),
    error: [`text-error-600`, includeDark ? "dark:text-error-400" : ""].filter(Boolean),
    info: [`text-info-600`, includeDark ? "dark:text-info-400" : ""].filter(Boolean),
  };

  return variants[variant] || variants.primary;
}

/**
 * Variante semântica para chips/pills - fundo claro com texto escuro
 * Usado em: chips inativos, badges suaves
 */
export function semanticVariantChip(variant: SemanticVariant, includeDark = true): string[] {
  const variants: Record<SemanticVariant, string[]> = {
    primary: [
      "bg-primary-100",
      "text-primary-800",
      includeDark ? "dark:bg-primary-950" : "",
      includeDark ? "dark:text-primary-300" : "",
    ].filter(Boolean),
    success: [
      "bg-success-100",
      "text-success-800",
      includeDark ? "dark:bg-success-950" : "",
      includeDark ? "dark:text-success-300" : "",
    ].filter(Boolean),
    warning: [
      "bg-warning-100",
      "text-warning-800",
      includeDark ? "dark:bg-warning-950" : "",
      includeDark ? "dark:text-warning-300" : "",
    ].filter(Boolean),
    danger: [
      "bg-danger-100",
      "text-danger-800",
      includeDark ? "dark:bg-danger-950" : "",
      includeDark ? "dark:text-danger-300" : "",
    ].filter(Boolean),
    error: [
      "bg-error-100",
      "text-error-800",
      includeDark ? "dark:bg-error-950" : "",
      includeDark ? "dark:text-error-300" : "",
    ].filter(Boolean),
    info: [
      "bg-info-100",
      "text-info-800",
      includeDark ? "dark:bg-info-950" : "",
      includeDark ? "dark:text-info-300" : "",
    ].filter(Boolean),
  };

  return variants[variant] || variants.primary;
}
