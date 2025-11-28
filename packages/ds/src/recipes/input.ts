import type { InputVariant, InputSize } from "../composables/useTorqInput";

/**
 * Input Recipe - Ponto único de verdade para estilos do input
 */
export function inputRecipe(
  variant: InputVariant = "default",
  size: InputSize = "md",
  disabled: boolean = false,
  readonly: boolean = false,
): string[] {
  const base = [
    "w-full",
    "rounded-md", // usa --input-base-radius
    "border-2", // usa --input-base-border-width
    "transition-all",
    "duration-200", // usa --input-base-transition
    "outline-none",
    "focus:ring-2",
    "focus:ring-offset-1",
  ];

  const variants: Record<InputVariant, string[]> = {
    default: [
      "bg-white", // usa --input-default-bg
      "dark:bg-gray-800",
      "border-gray-300", // usa --input-default-border
      "dark:border-gray-600",
      "text-gray-900", // usa --input-default-text
      "dark:!text-white",
      "placeholder:text-gray-400", // usa --input-default-placeholder
      "dark:placeholder:text-gray-400",
      "focus:border-primary-500", // usa --input-default-border-focus
      "dark:focus:border-primary-400",
      "focus:ring-primary-300", // usa --input-default-focus-ring
      "dark:focus:ring-primary-800",
    ],
    success: [
      "bg-success-50", // usa --input-success-bg
      "dark:bg-gray-800",
      "border-success-500", // usa --input-success-border
      "dark:border-success-400",
      "text-gray-900", // usa --input-success-text
      "focus:border-success-600", // usa --input-success-border-focus
      "dark:focus:border-success-400",
      "focus:ring-success-300", // usa --input-success-focus-ring
      "dark:focus:ring-success-800",
    ],
    warning: [
      "bg-warning-50", // usa --input-warning-bg
      "dark:bg-gray-800",
      "border-warning-500", // usa --input-warning-border
      "dark:border-warning-400",
      "text-gray-900", // usa --input-warning-text
      "focus:border-warning-600", // usa --input-warning-border-focus
      "dark:focus:border-warning-400",
      "focus:ring-warning-300", // usa --input-warning-focus-ring
      "dark:focus:ring-warning-800",
    ],
    error: [
      "bg-danger-50", // usa --input-error-bg
      "dark:bg-gray-800",
      "border-danger-600", // usa --input-error-border
      "dark:border-danger-500",
      "text-gray-900", // usa --input-error-text
      "focus:border-danger-700", // usa --input-error-border-focus
      "dark:focus:border-danger-500",
      "focus:ring-danger-300", // usa --input-error-focus-ring
      "dark:focus:ring-danger-800",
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

  const states = {
    disabled: disabled
      ? ["opacity-50", "cursor-not-allowed", "bg-gray-50", "dark:bg-gray-800"]
      : [],
    readonly: readonly ? ["cursor-default"] : [],
  };

  return [...base, ...variants[variant], ...sizes[size], ...states.disabled, ...states.readonly];
}
