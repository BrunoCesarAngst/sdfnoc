/**
 * Surfaces Recipe - Variantes de superfície universais
 *
 * Define tipos de superfície (solid, ghost, soft, inverted) usados
 * consistentemente em componentes como buttons, chips, badges, etc.
 */

import type { SemanticVariant } from "./variants";
import { semanticVariantSolid, semanticVariantSoft, semanticVariantChip } from "./variants";
import { stateHoverSolid, stateHoverSoft, stateHoverNeutral } from "./states";

/**
 * Superfície sólida - fundo colorido com texto branco
 * Usado em: buttons primários, chips ativos, badges
 * @param variant - Variante semântica
 * @param includeHover - Incluir estado hover
 * @param includeDark - Incluir dark mode
 */
export function surfaceSolid(
  variant: SemanticVariant,
  includeHover = true,
  includeDark = true,
): string[] {
  const base = semanticVariantSolid(variant, includeDark);
  const hover = includeHover ? stateHoverSolid(variant) : [];
  return [...base, ...hover];
}

/**
 * Superfície ghost - fundo transparente com hover sutil
 * Usado em: buttons ghost, links, elementos sutis
 * @param includeHover - Incluir estado hover
 */
export function surfaceGhost(includeHover = true): string[] {
  const base = ["bg-transparent", "text-fg"];
  const hover = includeHover ? stateHoverNeutral() : [];
  return [...base, ...hover];
}

/**
 * Superfície soft - fundo claro com texto escuro
 * Usado em: alerts, inputs com estado, backgrounds destacados
 * @param variant - Variante semântica
 * @param includeHover - Incluir estado hover
 * @param includeDark - Incluir dark mode
 */
export function surfaceSoft(
  variant: SemanticVariant,
  includeHover = false,
  includeDark = true,
): string[] {
  const base = semanticVariantSoft(variant, includeDark);
  const hover = includeHover ? stateHoverSoft(variant) : [];
  return [...base, ...hover];
}

/**
 * Superfície chip/pill - fundo claro com texto escuro, otimizado para chips
 * Usado em: chips inativos, pills, tags
 * @param variant - Variante semântica
 * @param includeHover - Incluir estado hover
 * @param includeDark - Incluir dark mode
 */
export function surfaceChip(
  variant: SemanticVariant,
  includeHover = true,
  includeDark = true,
): string[] {
  const base = semanticVariantChip(variant, includeDark);
  const hover = includeHover ? stateHoverSoft(variant) : [];
  return [...base, ...hover];
}

/**
 * Superfície invertida - fundo escuro com texto claro
 * Usado em: elementos em dark mode, contrastes altos
 * @param variant - Variante semântica (opcional, padrão neutro)
 */
export function surfaceInverted(variant?: SemanticVariant): string[] {
  if (variant) {
    // Para variantes semânticas invertidas
    const variants: Record<SemanticVariant, string[]> = {
      primary: [
        "bg-primary-900",
        "text-primary-50",
        "dark:bg-primary-950",
        "dark:text-primary-100",
      ],
      success: [
        "bg-success-900",
        "text-success-50",
        "dark:bg-success-950",
        "dark:text-success-100",
      ],
      warning: [
        "bg-warning-900",
        "text-warning-50",
        "dark:bg-warning-950",
        "dark:text-warning-100",
      ],
      danger: ["bg-danger-900", "text-danger-50", "dark:bg-danger-950", "dark:text-danger-100"],
      error: ["bg-error-900", "text-error-50", "dark:bg-error-950", "dark:text-error-100"],
      info: ["bg-info-900", "text-info-50", "dark:bg-info-950", "dark:text-info-100"],
    };
    return variants[variant];
  }

  // Neutro invertido
  return ["bg-gray-900", "text-gray-50", "dark:bg-gray-950", "dark:text-gray-100"];
}

/**
 * Superfície neutra secundária - fundo neutro claro
 * Usado em: buttons secundários, backgrounds neutros
 */
export function surfaceNeutralSecondary(): string[] {
  return ["bg-bg-secondary", "text-fg"];
}

/**
 * Superfície neutra terciária - fundo neutro mais claro
 * Usado em: hover states neutros, backgrounds sutis
 */
export function surfaceNeutralTertiary(): string[] {
  return ["bg-bg-tertiary", "text-fg"];
}
