import {
  transitionBase,
  focusRing,
  stateDisabled,
  stateReadonly,
  stateCursorPointer,
} from "@/recipes/shared";

/**
 * Checkbox Recipe - Ponto único de verdade para estilos do checkbox
 *
 * Usa recipes globais compartilhados para focus rings e estados.
 * Mantém apenas lógica específica: estados checked/indeterminate.
 */
export type CheckboxSize = "sm" | "md" | "lg";

export function checkboxRecipe(
  size: CheckboxSize = "md",
  checked: boolean = false,
  indeterminate: boolean = false,
  disabled: boolean = false,
  readonly: boolean = false,
  error: boolean = false,
): string[] {
  const base = [
    "appearance-none",
    "rounded", // usa --checkbox-base-radius
    "border-2", // usa --checkbox-base-border-width
    ...transitionBase(),
    ...focusRing(error ? "error" : "primary", 2),
  ];

  const sizes: Record<CheckboxSize, string[]> = {
    sm: ["w-4", "h-4"], // usa --checkbox-size-sm
    md: ["w-5", "h-5"], // usa --checkbox-size-md
    lg: ["w-6", "h-6"], // usa --checkbox-size-lg
  };

  // Estados de background e border
  const stateClasses: string[] = [];

  if (checked || indeterminate) {
    if (disabled) {
      stateClasses.push("bg-primary/40", "border-primary/40"); // usa --checkbox-bg-checked + disabled
    } else {
      stateClasses.push("bg-primary", "border-primary"); // usa --checkbox-bg-checked, --checkbox-border-checked
    }
  } else {
    if (disabled) {
      stateClasses.push("bg-elevated", "border-base"); // usa --checkbox-bg-disabled
    } else {
      stateClasses.push("bg-base", "border-base"); // usa --checkbox-bg-unchecked, --checkbox-border-unchecked
    }
  }

  // Estados interativos - usando recipes globais
  const interactiveClasses: string[] = [];
  if (disabled) {
    interactiveClasses.push(...stateDisabled(50));
  } else if (readonly) {
    interactiveClasses.push(...stateReadonly());
  } else if (!checked && !indeterminate) {
    interactiveClasses.push("hover:border-primary", ...stateCursorPointer());
  }

  // Erro - já está no base via focusRing, mas precisa border também
  const errorClasses = error ? ["border-danger", "ring-danger", "ring-2", "ring-offset-0"] : [];

  return [...base, ...sizes[size], ...stateClasses, ...interactiveClasses, ...errorClasses];
}
