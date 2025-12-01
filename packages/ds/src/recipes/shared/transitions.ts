/**
 * Transitions Recipe - Transitions base universais
 *
 * Define transições padrão usadas em todos os componentes.
 * Garante consistência de animações em todo o design system.
 */

/**
 * Transition base padrão - usado na maioria dos componentes
 * transition-all + duration-200
 */
export function transitionBase(): string[] {
  return ["transition-all", "duration-200"];
}

/**
 * Transition rápida - para interações mais responsivas
 * transition-all + duration-150
 */
export function transitionFast(): string[] {
  return ["transition-all", "duration-150"];
}

/**
 * Transition lenta - para animações mais suaves
 * transition-all + duration-300
 */
export function transitionSlow(): string[] {
  return ["transition-all", "duration-300"];
}

/**
 * Transition com easing específico
 * Respeita prefers-reduced-motion automaticamente via CSS media query
 */
export function transitionEaseInOut(): string[] {
  return ["transition-all", "duration-200", "ease-in-out"];
}

/**
 * Transition apenas de opacity - para hover states sutis
 */
export function transitionOpacity(): string[] {
  return ["transition-opacity", "duration-200"];
}

/**
 * Transition apenas de colors - para mudanças de cor
 */
export function transitionColors(): string[] {
  return ["transition-colors", "duration-200"];
}
