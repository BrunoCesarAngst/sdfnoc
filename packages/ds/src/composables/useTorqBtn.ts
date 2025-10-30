import { type ComputedRef, computed } from "vue";

export interface UseTorqBtnProps {
  variant?:
    | "primary"
    | "secondary"
    | "ghost"
    | "danger"
    | "success"
    | "warning"
    | "info";
  size?: "sm" | "md" | "lg";
  disabled?: boolean;
  loading?: boolean;
  block?: boolean;
  type?: "button" | "submit" | "reset";
}

export interface UseTorqBtnEmits {
  (e: "click", event: MouseEvent): void;
}

export interface UseTorqBtnReturn {
  isDisabled: ComputedRef<boolean>;
  handleClick: (event: MouseEvent) => void;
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
  emit: (event: string, ...args: unknown[]) => void
): UseTorqBtnReturn {
  const isDisabled = computed(() => !!(props.disabled || props.loading));

  const handleClick = (event: MouseEvent): void => {
    if (isDisabled.value) {
      event.preventDefault();
      return;
    }
    emit("click", event);
  };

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
    buttonClasses,
  };
}
