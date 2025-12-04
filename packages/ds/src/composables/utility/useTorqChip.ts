import { type ComputedRef, computed } from "vue";
import type { Component } from "vue";
import { chipRecipe } from "@/recipes/utility/chip";

export interface UseTorqChipProps {
  label: string;
  variant?: "default" | "primary" | "success" | "warning" | "danger" | "info";
  size?: "sm" | "md" | "lg";
  active?: boolean;
  clickable?: boolean;
  closable?: boolean;
  disabled?: boolean;
  icon?: Component;
  badge?: string | number;
}

export interface UseTorqChipEmits {
  (e: "click"): void;
  (e: "close"): void;
}

export interface UseTorqChipReturn {
  isClickable: ComputedRef<boolean>;
  isClosable: ComputedRef<boolean>;
  classes: ComputedRef<string>;
  recipe: ComputedRef<ReturnType<typeof chipRecipe>>;
  chipState: ComputedRef<{
    variant: string;
    size: string;
    active: boolean;
    disabled: boolean;
    clickable: boolean;
    closable: boolean;
  }>;
  handleClick: () => void;
  handleClose: (event?: Event) => void;
  testId: ComputedRef<string>;
}

export function useTorqChip(
  props: UseTorqChipProps,
  emit: (event: string, ...args: unknown[]) => void,
): UseTorqChipReturn {
  const isClickable = computed(() => !!(props.clickable && !props.disabled));
  const isClosable = computed(() => !!(props.closable && !props.disabled));

  // Classes CSS geradas pelo recipe (ponto único de verdade)
  const recipe = computed(() =>
    chipRecipe(
      props.variant,
      props.size,
      props.active || false,
      isClickable.value,
      props.disabled || false,
    ),
  );
  const classes = computed(() => recipe.value.chip.join(" "));

  const chipState = computed(() => ({
    variant: props.variant || "default",
    size: props.size || "md",
    active: props.active || false,
    disabled: props.disabled || false,
    clickable: isClickable.value,
    closable: isClosable.value,
  }));

  function handleClick(): void {
    if (isClickable.value) {
      emit("click");
    }
  }

  function handleClose(event?: Event): void {
    if (event) {
      event.stopPropagation();
    }
    if (isClosable.value) {
      emit("close");
    }
  }

  const testId = computed(() => {
    const label = String(props.label || "").trim() || "chip";
    // Garantir que label é uma string válida antes de chamar toLowerCase
    if (!label || typeof label !== "string") {
      return "torq-chip-unknown";
    }
    return `torq-chip-${label.toLowerCase().replace(/\s+/g, "-")}`;
  });

  return {
    isClickable,
    isClosable,
    classes,
    recipe,
    chipState,
    handleClick,
    handleClose,
    testId,
  };
}
