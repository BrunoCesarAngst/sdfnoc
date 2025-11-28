/**
 * Stepper Recipe - Ponto único de verdade para estilos do stepper
 */
export interface StepperStepRecipeReturn {
  step: string[];
  stepColor: string[];
}

export function stepperStepRecipe(
  active: boolean = false,
  complete: boolean = false,
  disabled: boolean = false,
): StepperStepRecipeReturn {
  const stepBase = ["torq-stepper-step"];

  const stepStates = [
    active && "torq-stepper-step--active",
    complete && "torq-stepper-step--complete",
    disabled && "torq-stepper-step--disabled",
  ].filter(Boolean) as string[];

  const colorBase: string[] = [];

  const stepColor = active
    ? ["text-secondary-600", "dark:text-secondary-400"]
    : complete
      ? ["text-primary-600", "dark:text-primary-400"]
      : ["text-gray-400", "dark:text-gray-500"];

  return {
    step: [...stepBase, ...stepStates],
    stepColor: [...colorBase, ...stepColor],
  };
}
