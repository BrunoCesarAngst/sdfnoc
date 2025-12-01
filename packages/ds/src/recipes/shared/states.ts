/**
 * States Recipe - State layers universais
 *
 * Define estados interativos universais (hover, focus, active, disabled, readonly)
 * usados consistentemente em todos os componentes interativos.
 * Garante experiência de usuário consistente e acessibilidade WCAG.
 */

import type { SemanticVariant } from "./variants";

/**
 * Estado hover para variantes semânticas sólidas
 * @param variant - Variante semântica
 * @param intensity - Intensidade do hover (normal, strong)
 */
export function stateHoverSolid(
  variant: SemanticVariant,
  intensity: "normal" | "strong" = "normal",
): string[] {
  const variants: Record<SemanticVariant, { normal: string[]; strong: string[] }> = {
    primary: {
      // WCAG AAA: base é primary-700, então hover é primary-800
      normal: ["hover:bg-primary-800", "dark:hover:bg-primary-600"],
      strong: ["hover:bg-primary-900", "dark:hover:bg-primary-700"],
    },
    success: {
      // WCAG AAA: base é success-700, então hover normal é success-800
      normal: ["hover:bg-success-800", "dark:hover:bg-success-600"],
      strong: ["hover:bg-success-900", "dark:hover:bg-success-700"],
    },
    warning: {
      normal: ["hover:bg-warning-600", "dark:hover:bg-warning-700"],
      strong: ["hover:bg-warning-700", "dark:hover:bg-warning-800"],
    },
    danger: {
      // WCAG AAA: base é error-700, então hover normal é error-800
      normal: ["hover:bg-error-800", "dark:hover:bg-error-500"],
      strong: ["hover:bg-error-900", "dark:hover:bg-error-600"],
    },
    error: {
      normal: ["hover:bg-error-600", "dark:hover:bg-error-500"],
      strong: ["hover:bg-error-700", "dark:hover:bg-error-600"],
    },
    info: {
      // WCAG AAA: base é info-700, então hover normal é info-800
      normal: ["hover:bg-info-800", "dark:hover:bg-info-600"],
      strong: ["hover:bg-info-900", "dark:hover:bg-info-700"],
    },
  };

  return variants[variant]?.[intensity] || variants.primary.normal;
}

/**
 * Estado hover para variantes suaves/chips
 * @param variant - Variante semântica
 */
export function stateHoverSoft(variant: SemanticVariant): string[] {
  const variants: Record<SemanticVariant, string[]> = {
    primary: ["hover:bg-primary-200", "dark:hover:bg-primary-900"],
    success: ["hover:bg-success-200", "dark:hover:bg-success-900"],
    warning: ["hover:bg-warning-200", "dark:hover:bg-warning-900"],
    danger: ["hover:bg-danger-200", "dark:hover:bg-danger-900"],
    error: ["hover:bg-error-200", "dark:hover:bg-error-900"],
    info: ["hover:bg-info-200", "dark:hover:bg-info-900"],
  };

  return variants[variant] || variants.primary;
}

/**
 * Estado hover neutro - para backgrounds neutros
 */
export function stateHoverNeutral(): string[] {
  return ["hover:bg-bg-secondary", "hover:text-fg"];
}

/**
 * Estado hover terciário - para backgrounds terciários
 */
export function stateHoverTertiary(): string[] {
  return ["hover:bg-bg-tertiary", "hover:text-fg"];
}

/**
 * Estado active/pressed para variantes semânticas sólidas
 * @param variant - Variante semântica
 */
export function stateActiveSolid(variant: SemanticVariant): string[] {
  const variants: Record<SemanticVariant, string[]> = {
    // WCAG AAA: base é primary-700, então active é primary-900
    primary: ["active:bg-primary-900", "dark:active:bg-primary-700"],
    // WCAG AAA: base é success-700, então active é success-900
    success: ["active:bg-success-900", "dark:active:bg-success-700"],
    warning: ["active:bg-warning-700", "dark:active:bg-warning-800"],
    // WCAG AAA: base é error-700, então active é error-900
    danger: ["active:bg-error-900", "dark:active:bg-error-600"],
    error: ["active:bg-error-700", "dark:active:bg-error-600"],
    // WCAG AAA: base é info-700, então active é info-900
    info: ["active:bg-info-900", "dark:active:bg-info-700"],
  };

  return variants[variant] || variants.primary;
}

/**
 * Estado active/pressed neutro
 */
export function stateActiveNeutral(): string[] {
  return ["active:bg-bg-tertiary"];
}

/**
 * Estado disabled - cursor não permitido + opacidade reduzida
 * @param opacity - Opacidade (50 ou 60)
 */
export function stateDisabled(opacity: 50 | 60 = 50): string[] {
  return [`opacity-${opacity}`, "cursor-not-allowed", "pointer-events-none"];
}

/**
 * Estado readonly - cursor padrão, sem interação
 */
export function stateReadonly(): string[] {
  return ["cursor-default"];
}

/**
 * Estado de cursor pointer - para elementos clicáveis
 */
export function stateCursorPointer(): string[] {
  return ["cursor-pointer"];
}

/**
 * Estado de cursor wait - para loading states
 */
export function stateCursorWait(): string[] {
  return ["cursor-wait"];
}

/**
 * Estado de escala no active - para feedback tátil
 * @param scale - Escala (0.97, 0.98, 0.99)
 */
export function stateActiveScale(scale: 0.97 | 0.98 | 0.99 = 0.97): string[] {
  return [`active:scale-[${scale}]`];
}

/**
 * Estado de transformação no hover - elevação sutil
 */
export function stateHoverLift(): string[] {
  return ["hover:-translate-y-0.5", "active:translate-y-0"];
}

/**
 * Estado de sombra no hover - para elevação visual
 * @param intensity - Intensidade (sm, md, lg)
 */
export function stateHoverShadow(intensity: "sm" | "md" | "lg" = "md"): string[] {
  const shadows = {
    sm: ["hover:shadow-sm"],
    md: ["hover:shadow-md"],
    lg: ["hover:shadow-lg"],
  };
  return shadows[intensity];
}

/**
 * Estado de sombra no active - reduz sombra após press
 */
export function stateActiveShadow(): string[] {
  return ["active:shadow-md"];
}
