import type { UseTorqChipProps } from "../composables/useTorqChip";

/**
 * Chip Recipe - Ponto único de verdade para estilos do chip
 */
export interface ChipRecipeReturn {
  chip: string[];
  badge: string[];
  closeButton: string[];
  closeIcon: string[];
}

export function chipRecipe(
  variant: UseTorqChipProps["variant"] = "default",
  size: UseTorqChipProps["size"] = "md",
  active: boolean = false,
  clickable: boolean = false,
  disabled: boolean = false,
): ChipRecipeReturn {
  const base = [
    "inline-flex",
    "items-center",
    "gap-2",
    "rounded-full", // usa --chip-base-radius
    "font-medium", // usa --chip-base-font-weight
    "transition-all",
    "duration-200",
    "outline-none",
    "focus-visible:outline-none",
    "focus-visible:ring-2",
    "focus-visible:ring-offset-2",
  ];

  const variants: Record<
    NonNullable<UseTorqChipProps["variant"]>,
    (active: boolean) => string[]
  > = {
    default: (active) =>
      active
        ? [
            "bg-gray-200", // usa --chip-default-bg-active
            "text-gray-900", // usa --chip-default-text
            "shadow-sm",
            "dark:bg-gray-700",
            "dark:text-gray-100",
          ]
        : [
            "bg-gray-100", // usa --chip-default-bg
            "text-gray-800",
            "hover:bg-gray-200", // usa --chip-default-bg-hover
            "dark:bg-gray-800",
            "dark:text-gray-200",
            "dark:hover:bg-gray-700",
          ],
    primary: (active) =>
      active
        ? [
            "bg-primary-600", // usa --chip-primary-bg-active
            "text-white", // usa --chip-primary-text-active
            "shadow-md",
            "hover:shadow-lg",
            "dark:bg-primary-500",
          ]
        : [
            "bg-primary-100", // usa --chip-primary-bg
            "text-primary-800", // usa --chip-primary-text
            "hover:bg-primary-200", // usa --chip-primary-bg-hover
            "dark:bg-primary-950",
            "dark:text-primary-300",
            "dark:hover:bg-primary-900",
          ],
    success: (active) =>
      active
        ? [
            "bg-success-600", // usa --chip-success-bg-active
            "text-white", // usa --chip-success-text-active
            "shadow-md",
            "hover:shadow-lg",
            "dark:bg-success-500",
          ]
        : [
            "bg-success-100", // usa --chip-success-bg
            "text-success-800", // usa --chip-success-text
            "hover:bg-success-200", // usa --chip-success-bg-hover
            "dark:bg-success-950",
            "dark:text-success-300",
            "dark:hover:bg-success-900",
          ],
    warning: (active) =>
      active
        ? [
            "bg-warning-600", // usa --chip-warning-bg-active
            "text-white", // usa --chip-warning-text-active
            "shadow-md",
            "hover:shadow-lg",
            "dark:bg-warning-500",
          ]
        : [
            "bg-warning-100", // usa --chip-warning-bg
            "text-warning-800", // usa --chip-warning-text
            "hover:bg-warning-200", // usa --chip-warning-bg-hover
            "dark:bg-warning-950",
            "dark:text-warning-300",
            "dark:hover:bg-warning-900",
          ],
    danger: (active) =>
      active
        ? [
            "bg-danger-600", // usa --chip-danger-bg-active
            "text-white", // usa --chip-danger-text-active
            "shadow-md",
            "hover:shadow-lg",
            "dark:bg-danger-500",
          ]
        : [
            "bg-danger-100", // usa --chip-danger-bg
            "text-danger-800", // usa --chip-danger-text
            "hover:bg-danger-200", // usa --chip-danger-bg-hover
            "dark:bg-danger-950",
            "dark:text-danger-300",
            "dark:hover:bg-danger-900",
          ],
    info: (active) =>
      active
        ? [
            "bg-info-600", // usa --chip-info-bg-active
            "text-white", // usa --chip-info-text-active
            "shadow-md",
            "hover:shadow-lg",
            "dark:bg-info-500",
          ]
        : [
            "bg-info-100", // usa --chip-info-bg
            "text-info-800", // usa --chip-info-text
            "hover:bg-info-200", // usa --chip-info-bg-hover
            "dark:bg-info-950",
            "dark:text-info-300",
            "dark:hover:bg-info-900",
          ],
  };

  const focusRings: Record<NonNullable<UseTorqChipProps["variant"]>, string[]> = {
    default: ["focus-visible:ring-gray-400"], // usa --chip-default-focus-ring
    primary: ["focus-visible:ring-primary-300"], // usa --chip-primary-focus-ring
    success: ["focus-visible:ring-success-300"], // usa --chip-success-focus-ring
    warning: ["focus-visible:ring-warning-300"], // usa --chip-warning-focus-ring
    danger: ["focus-visible:ring-danger-300"], // usa --chip-danger-focus-ring
    info: ["focus-visible:ring-info-300"], // usa --chip-info-focus-ring
  };

  const sizes: Record<NonNullable<UseTorqChipProps["size"]>, string[]> = {
    sm: [
      "text-xs", // usa --chip-size-sm-text
      "px-3", // usa --chip-size-sm-padding-x
      "py-1.5", // usa --chip-size-sm-padding-y
      "min-h-[24px]", // usa --chip-size-sm-min-height
    ],
    md: [
      "text-sm", // usa --chip-size-md-text
      "px-4", // usa --chip-size-md-padding-x
      "py-2", // usa --chip-size-md-padding-y
      "min-h-[32px]", // usa --chip-size-md-min-height
    ],
    lg: [
      "text-base", // usa --chip-size-lg-text
      "px-5", // usa --chip-size-lg-padding-x
      "py-2.5", // usa --chip-size-lg-padding-y
      "min-h-[40px]", // usa --chip-size-lg-min-height
    ],
  };

  const states = {
    interactive: clickable && !disabled ? ["cursor-pointer"] : ["cursor-default"],
    disabled: disabled ? ["cursor-not-allowed", "opacity-60", "grayscale"] : [],
  };

  const validVariant = variant || "default";
  const validSize = size || "md";

  const badge = ["bg-opacity-30", "rounded-full", "bg-white", "px-1.5", "py-0.5", "text-xs"];

  const closeButton = [
    "hover:bg-opacity-10",
    "-mr-1",
    "ml-1",
    "rounded-full",
    "p-0.5",
    "transition-colors",
    "hover:bg-black",
  ];

  const closeIcon = ["h-3", "w-3"];

  return {
    chip: [
      ...base,
      ...variants[validVariant](active),
      ...focusRings[validVariant],
      ...sizes[validSize],
      ...states.interactive,
      ...states.disabled,
    ],
    badge,
    closeButton,
    closeIcon,
  };
}
