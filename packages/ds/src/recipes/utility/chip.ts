import type { UseTorqChipProps } from "@/composables/utility/useTorqChip";
import {
  transitionBase,
  focusRing,
  surfaceSolid,
  surfaceChip,
  stateHoverShadow,
  stateDisabled,
  stateCursorPointer,
  type SemanticVariant,
} from "@/recipes/shared";

/**
 * Chip Recipe - Ponto único de verdade para estilos do chip
 *
 * Usa recipes globais compartilhados para variantes e estados.
 * Mantém apenas lógica específica: active/inactive states e sizes.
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
    ...transitionBase(),
    ...focusRing("default", 2),
  ];

  // Variantes - quando ativo usa surfaceSolid, quando inativo usa surfaceChip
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
            ...surfaceSolid("primary", false, true), // sem hover aqui, adiciona depois
            "shadow-md",
            ...stateHoverShadow("lg"),
          ]
        : [...surfaceChip("primary", true, true)],
    success: (active) =>
      active
        ? [...surfaceSolid("success", false, true), "shadow-md", ...stateHoverShadow("lg")]
        : [...surfaceChip("success", true, true)],
    warning: (active) =>
      active
        ? [...surfaceSolid("warning", false, true), "shadow-md", ...stateHoverShadow("lg")]
        : [...surfaceChip("warning", true, true)],
    danger: (active) =>
      active
        ? [...surfaceSolid("danger", false, true), "shadow-md", ...stateHoverShadow("lg")]
        : [...surfaceChip("danger", true, true)],
    info: (active) =>
      active
        ? [...surfaceSolid("info", false, true), "shadow-md", ...stateHoverShadow("lg")]
        : [...surfaceChip("info", true, true)],
  };

  // Focus rings por variante - extrai apenas as classes de ring do focusRing
  const getFocusRingClasses = (variant: SemanticVariant): string[] => {
    const rings = focusRing(variant, 2);
    return rings.filter(
      (cls) => cls.startsWith("focus-visible:ring-") || cls.startsWith("dark:focus-visible:ring-"),
    );
  };

  const focusRings: Record<NonNullable<UseTorqChipProps["variant"]>, string[]> = {
    default: ["focus-visible:ring-gray-400"], // usa --chip-default-focus-ring
    primary: getFocusRingClasses("primary"),
    success: getFocusRingClasses("success"),
    warning: getFocusRingClasses("warning"),
    danger: getFocusRingClasses("danger"),
    info: getFocusRingClasses("info"),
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

  // Estados - usando recipes globais
  const states = {
    interactive: clickable && !disabled ? stateCursorPointer() : ["cursor-default"],
    disabled: disabled ? [...stateDisabled(60), "grayscale"] : [],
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
