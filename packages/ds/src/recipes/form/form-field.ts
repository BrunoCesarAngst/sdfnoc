import { transitionColors, focusRingInput, stateDisabled } from "@/recipes/shared";

/**
 * Form Field Recipe - Ponto único de verdade para estilos de campos de formulário
 * Usado por ComboField, DateField, MoneyField e outros campos wrapper
 *
 * Usa recipes globais compartilhados para focus rings e estados.
 * Mantém apenas lógica específica do form field.
 */
export interface FormFieldRecipeReturn {
  container: string[];
  input: string[];
}

export function formFieldRecipe(
  hasError: boolean = false,
  disabled: boolean = false,
  dense: boolean = false,
  rounded: boolean = false,
): FormFieldRecipeReturn {
  const containerBase = [
    "flex",
    "items-center",
    "rounded-md",
    "border",
    "bg-white",
    ...transitionColors(),
    "dark:bg-gray-800",
  ];

  const containerStates = hasError
    ? [
        "border-danger-600",
        "dark:border-danger-500",
        "ring-danger-300",
        "dark:ring-danger-800",
        "ring-2",
      ]
    : [
        "border-gray-300",
        "dark:border-gray-600",
        "focus-within:border-primary-500",
        "dark:focus-within:border-primary-400",
        ...focusRingInput("primary").map((cls) => cls.replace("focus:", "focus-within:")),
      ];

  const containerDisabled = disabled ? stateDisabled(60) : [];

  const containerSize = dense ? ["h-10"] : ["h-12"];

  const containerRounded = rounded ? ["rounded-lg"] : ["rounded-md"];

  const inputBase = [
    "text-high",
    "w-full",
    "rounded-lg",
    "border",
    "px-3",
    "py-2",
    "focus:border-primary-500",
    "dark:focus:border-primary-400",
    ...focusRingInput("primary"),
    "disabled:bg-elevated",
    "disabled:cursor-not-allowed",
    "dark:bg-gray-800",
  ];

  return {
    container: [
      ...containerBase,
      ...containerStates,
      ...containerDisabled,
      ...containerSize,
      ...containerRounded,
    ],
    input: inputBase,
  };
}
