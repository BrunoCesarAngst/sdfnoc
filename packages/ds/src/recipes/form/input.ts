import type { InputVariant, InputSize } from "@/composables/form/useTorqInput";
import {
  transitionBase,
  focusRingInput,
  semanticVariantSoft,
  stateDisabled,
  stateReadonly,
} from "@/recipes/shared";

/**
 * Input Recipe - Ponto único de verdade para estilos do input
 *
 * Usa recipes globais compartilhados para focus rings e estados.
 * Mantém apenas lógica específica: variants e sizes.
 */
export function inputRecipe(
  variant: InputVariant = "default",
  size: InputSize = "md",
  disabled: boolean = false,
  readonly: boolean = false,
): string[] {
  const base = [
    "w-full",
    "rounded-md", // usa --input-base-radius (0.5rem)
    "border", // 1px - usa --input-base-border-width
    ...transitionBase(),
    ...focusRingInput("primary"), // remove outline padrão, ring será no wrapper
  ];

  const variants: Record<InputVariant, string[]> = {
    default: [
      "bg-white", // usa --input-default-bg
      "dark:bg-gray-800",
      "border-gray-300", // usa --input-default-border (1px)
      "dark:border-gray-600",
      "hover:border-gray-400", // usa --input-default-border-hover
      "dark:hover:border-gray-500",
      "text-gray-900", // usa --input-default-text
      "dark:!text-white",
      "placeholder:text-gray-400", // usa --input-default-placeholder
      "dark:placeholder:text-gray-400",
      "focus-visible:border-primary-500", // usa --input-default-border-focus
      "dark:focus-visible:border-primary-400",
      ...focusRingInput("primary"),
    ],
    success: [
      ...semanticVariantSoft("success", false), // bg-success-50 sem dark (usa dark:bg-gray-800)
      "dark:bg-gray-800",
      "border-success-500", // usa --input-success-border (1px)
      "dark:border-success-400",
      "hover:border-success-600", // usa --input-success-border-hover
      "dark:hover:border-success-500",
      "text-gray-900", // usa --input-success-text
      "focus-visible:border-success-600", // usa --input-success-border-focus
      "dark:focus-visible:border-success-400",
      ...focusRingInput("success"),
    ],
    warning: [
      ...semanticVariantSoft("warning", false),
      "dark:bg-gray-800",
      "border-warning-500", // usa --input-warning-border (1px)
      "dark:border-warning-400",
      "hover:border-warning-600", // usa --input-warning-border-hover
      "dark:hover:border-warning-500",
      "text-gray-900", // usa --input-warning-text
      "focus-visible:border-warning-600", // usa --input-warning-border-focus
      "dark:focus-visible:border-warning-400",
      ...focusRingInput("warning"),
    ],
    error: [
      ...semanticVariantSoft("error", false),
      "dark:bg-gray-800",
      "border-danger-600", // usa --input-error-border (1px)
      "dark:border-danger-500",
      "hover:border-danger-700", // usa --input-error-border-hover
      "dark:hover:border-danger-600",
      "text-gray-900", // usa --input-error-text
      "focus-visible:border-danger-700", // usa --input-error-border-focus
      "dark:focus-visible:border-danger-500",
      ...focusRingInput("error"),
    ],
  };

  const sizes: Record<InputSize, string[]> = {
    sm: [
      "px-3", // usa --input-size-sm-padding-x
      "py-1.5", // usa --input-size-sm-padding-y
      "text-sm", // usa --input-size-sm-text
      "h-8", // usa --input-size-sm-height
    ],
    md: [
      "px-4", // usa --input-size-md-padding-x
      "py-2", // usa --input-size-md-padding-y
      "text-base", // usa --input-size-md-text
      "h-10", // usa --input-size-md-height
    ],
    lg: [
      "px-6", // usa --input-size-lg-padding-x
      "py-3", // usa --input-size-lg-padding-y
      "text-lg", // usa --input-size-lg-text
      "h-12", // usa --input-size-lg-height
    ],
  };

  // Estados - usando recipes globais
  const states = {
    disabled: disabled
      ? [
          ...stateDisabled(50),
          "bg-gray-50",
          "dark:bg-gray-800",
          "border-gray-200", // usa --input-default-border-disabled
          "dark:border-gray-700",
        ]
      : [],
    readonly: readonly ? stateReadonly() : [],
  };

  return [...base, ...variants[variant], ...sizes[size], ...states.disabled, ...states.readonly];
}
