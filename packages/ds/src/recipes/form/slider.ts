import { transitionBase, stateDisabled, stateReadonly, stateCursorPointer } from "@/recipes/shared";

/**
 * Slider Recipe - Ponto único de verdade para estilos do slider
 *
 * Usa recipes globais compartilhados para transitions e estados.
 * Mantém apenas lógica específica do slider.
 */
export interface SliderRecipeReturn {
  input: string[];
  label: string[];
  value: string[];
}

export function sliderRecipe(
  disabled: boolean = false,
  readonly: boolean = false,
  interactive: boolean = true,
): SliderRecipeReturn {
  const inputBase = [
    "torq-slider",
    "h-2",
    "w-full",
    ...stateCursorPointer(),
    "appearance-none",
    "rounded-lg",
    "bg-gray-200",
    ...transitionBase(),
    "outline-none",
    "dark:bg-gray-700",
  ];

  const inputStates = [
    disabled && stateDisabled(60).join(" "),
    readonly && stateReadonly().join(" "),
    interactive && !disabled && !readonly && "hover:bg-gray-300 dark:hover:bg-gray-600",
  ].filter(Boolean) as string[];

  const labelBase = ["text-sm", "font-medium", ...transitionBase(), "select-none"];

  const labelStates = disabled
    ? ["text-gray-500", "dark:text-gray-500"]
    : ["text-gray-900", "dark:text-gray-100"];

  const valueBase = ["text-sm", "font-medium"];

  const valueStates = disabled
    ? ["text-gray-400", "dark:text-gray-500"]
    : ["text-gray-700", "dark:text-gray-300"];

  return {
    input: [...inputBase, ...inputStates],
    label: [...labelBase, ...labelStates],
    value: [...valueBase, ...valueStates],
  };
}
