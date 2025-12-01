/**
 * Focus Recipe - Focus rings e outlines universais
 *
 * Define padrões de focus visível para acessibilidade WCAG.
 * Garante que todos os componentes focáveis tenham indicadores visíveis consistentes.
 */

export type SemanticVariant =
  | "primary"
  | "success"
  | "warning"
  | "danger"
  | "error"
  | "info"
  | "default";

/**
 * Focus ring base - outline removido e ring configurado
 */
export function focusBase(): string[] {
  return ["outline-none", "focus-visible:outline-none"];
}

/**
 * Focus ring padrão - ring-2 com offset
 * @param variant - Variante semântica para cor do ring
 * @param size - Tamanho do ring (2, 4)
 */
export function focusRing(variant: SemanticVariant = "primary", size: 2 | 4 = 2): string[] {
  const ringSize = size === 4 ? "ring-4" : "ring-2";
  const ringOffset = size === 4 ? "ring-offset-2" : "ring-offset-1";

  const variantRings: Record<SemanticVariant, string[]> = {
    primary: [
      `focus-visible:${ringSize}`,
      `focus-visible:ring-primary-300`,
      "dark:focus-visible:ring-primary-400",
      ringOffset,
    ],
    success: [
      `focus-visible:${ringSize}`,
      `focus-visible:ring-success-300`,
      "dark:focus-visible:ring-success-400",
      ringOffset,
    ],
    warning: [
      `focus-visible:${ringSize}`,
      `focus-visible:ring-warning-300`,
      "dark:focus-visible:ring-warning-400",
      ringOffset,
    ],
    danger: [
      `focus-visible:${ringSize}`,
      `focus-visible:ring-danger-300`,
      "dark:focus-visible:ring-danger-400",
      ringOffset,
    ],
    error: [
      `focus-visible:${ringSize}`,
      `focus-visible:ring-error-300`,
      "dark:focus-visible:ring-error-400",
      ringOffset,
    ],
    info: [
      `focus-visible:${ringSize}`,
      `focus-visible:ring-info-300`,
      "dark:focus-visible:ring-info-400",
      ringOffset,
    ],
    default: [`focus-visible:${ringSize}`, `focus-visible:ring-gray-400`, ringOffset],
  };

  return [...focusBase(), ...variantRings[variant]];
}

/**
 * Focus ring com offset customizado
 * @param variant - Variante semântica
 * @param offset - Offset customizado (1, 2)
 */
export function focusRingWithOffset(
  variant: SemanticVariant = "primary",
  offset: 1 | 2 = 2,
): string[] {
  const ringOffset = offset === 1 ? "ring-offset-1" : "ring-offset-2";
  return focusRing(variant, 2).map((cls) =>
    cls === "ring-offset-1" || cls === "ring-offset-2" ? ringOffset : cls,
  );
}

/**
 * Focus ring para inputs - WCAG 2.2 compliant
 * Usa focus-visible para aparecer apenas em navegação por teclado
 * Ring externo com offset adequado para contraste ≥ 3:1
 * @param _variant - Variante semântica (reservado para uso futuro)
 */
export function focusRingInput(_variant: SemanticVariant = "primary"): string[] {
  return [
    "focus:outline-none",
    "focus-visible:outline-none",
    // Ring será aplicado no wrapper via CSS :has()
    // Aqui apenas removemos outline padrão do input
  ];
}

/**
 * Focus outline simples - para elementos que não usam ring
 */
export function focusOutline(): string[] {
  return [
    "focus:outline-none",
    "focus-visible:outline-2",
    "focus-visible:outline-offset-2",
    "focus-visible:outline-primary-500",
  ];
}
