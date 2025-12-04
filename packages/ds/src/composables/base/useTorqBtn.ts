import { type ComputedRef, computed } from "vue";
import { buttonRecipe } from "@/recipes/base/button";

export interface UseTorqBtnProps {
  variant?: "primary" | "secondary" | "ghost" | "danger" | "success" | "warning" | "info";
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
  loading?: boolean;
  block?: boolean;
  type?: "button" | "submit" | "reset";
  /** Nome do ícone (ex: "mdi:download") - renderiza ícone automaticamente */
  icon?: string;
  /** Posição do ícone em relação ao texto */
  iconPosition?: "left" | "right";
  /** Label de acessibilidade - obrigatório quando não há texto (botão só com ícone) */
  ariaLabel?: string;
}

export interface UseTorqBtnEmits {
  (e: "click", event: MouseEvent): void;
}

export interface UseTorqBtnReturn {
  isDisabled: ComputedRef<boolean>;
  handleClick: (event: MouseEvent) => void;
  classes: ComputedRef<string>;
  recipe: ComputedRef<ReturnType<typeof buttonRecipe>>;
  buttonClasses: ComputedRef<{
    variant: string;
    size: string;
    isDisabled: boolean;
    isLoading: boolean;
    isBlock: boolean;
  }>;
}

export function useTorqBtn(
  props: UseTorqBtnProps,
  emit: (event: string, ...args: unknown[]) => void,
): UseTorqBtnReturn {
  const isDisabled = computed(() => !!(props.disabled || props.loading));

  const handleClick = (event: MouseEvent): void => {
    if (isDisabled.value) {
      event.preventDefault();
      return;
    }
    emit("click", event);
  };

  // Classes CSS geradas pelo recipe (ponto único de verdade)
  const recipe = computed(() =>
    buttonRecipe(props.variant, props.size, isDisabled.value, props.loading, props.block),
  );
  const classes = computed(() => recipe.value.button.join(" "));

  // Manter buttonClasses para compatibilidade (se necessário)
  const buttonClasses = computed(() => ({
    variant: props.variant || "primary",
    size: props.size || "md",
    isDisabled: isDisabled.value,
    isLoading: props.loading || false,
    isBlock: props.block || false,
  }));

  return {
    isDisabled,
    handleClick,
    classes,
    recipe,
    buttonClasses,
  };
}
