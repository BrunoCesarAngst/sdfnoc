/**
 * Switch Recipe - Ponto único de verdade para estilos do switch
 */
export type SwitchSize = "sm" | "md" | "lg";

export interface SwitchRecipeReturn {
  container: string[];
  thumb: string[];
}

export function switchRecipe(
  size: SwitchSize = "md",
  checked: boolean = false,
  disabled: boolean = false,
  readonly: boolean = false,
  error: boolean = false,
): SwitchRecipeReturn {
  const containerBase = [
    "relative",
    "inline-flex",
    "items-center",
    "rounded-full", // usa --switch-base-radius
    "transition-all",
    "duration-300", // usa --switch-base-transition
    "ease-in-out",
    "focus:ring-2",
    "focus:ring-offset-2",
    "focus:outline-none",
  ];

  const containerSizes: Record<SwitchSize, string[]> = {
    sm: ["w-9", "h-5"], // usa --switch-size-sm-width, --switch-size-sm-height
    md: ["w-11", "h-6"], // usa --switch-size-md-width, --switch-size-md-height
    lg: ["w-14", "h-7"], // usa --switch-size-lg-width, --switch-size-lg-height
  };

  const containerStates: string[] = [];
  if (checked) {
    if (disabled) {
      containerStates.push("bg-primary-600/50", "shadow-none"); // usa --switch-bg-checked + disabled
    } else {
      containerStates.push("bg-primary-600", "dark:bg-primary-500", "shadow-md"); // usa --switch-bg-checked
    }
  } else {
    if (disabled) {
      containerStates.push("bg-gray-100"); // usa --switch-bg-disabled
    } else {
      containerStates.push("bg-gray-200", "dark:bg-gray-700"); // usa --switch-bg-unchecked
    }
  }

  const containerInteractive: string[] = [];
  if (disabled) {
    containerInteractive.push("cursor-not-allowed");
  } else if (readonly) {
    containerInteractive.push("cursor-default");
  } else {
    containerInteractive.push("cursor-pointer", "hover:opacity-90");
  }

  const containerFocus = error
    ? ["focus:ring-danger-300", "ring-danger-300", "ring-2", "ring-offset-2"]
    : ["focus:ring-primary-300"];

  const thumbBase = [
    "inline-block",
    "transform",
    "rounded-full",
    "shadow-xl",
    "transition-all",
    "duration-300",
    "ease-in-out",
  ];

  const thumbSizes: Record<SwitchSize, string[]> = {
    sm: ["w-4", "h-4"], // usa --switch-size-sm-thumb
    md: ["w-5", "h-5"], // usa --switch-size-md-thumb
    lg: ["w-6", "h-6"], // usa --switch-size-lg-thumb
  };

  const thumbStates: string[] = [];
  if (checked) {
    const translateClasses: Record<SwitchSize, string> = {
      sm: "translate-x-4", // usa --switch-size-sm translate
      md: "translate-x-5",
      lg: "translate-x-7",
    };
    thumbStates.push(translateClasses[size]);
  } else {
    thumbStates.push("translate-x-1");
  }

  const thumbBg = disabled
    ? ["bg-gray-300"] // usa --switch-thumb-bg-disabled
    : ["bg-white"]; // usa --switch-thumb-bg

  return {
    container: [
      ...containerBase,
      ...containerSizes[size],
      ...containerStates,
      ...containerInteractive,
      ...containerFocus,
    ],
    thumb: [...thumbBase, ...thumbSizes[size], ...thumbStates, ...thumbBg],
  };
}
