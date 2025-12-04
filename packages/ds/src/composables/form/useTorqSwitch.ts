import { computed, onMounted, type ComputedRef } from "vue";
import { z, type ZodSchema } from "zod";
import { generateId } from "@/utils/id-generator";
import { switchRecipe } from "@/recipes/form/switch";

export interface UseTorqSwitchProps {
  modelValue?: boolean;
  disabled?: boolean;
  readonly?: boolean;
  label?: string;
  description?: string;
  required?: boolean;
  loading?: boolean;
  zodSchema?: ZodSchema;
  size?: "sm" | "md" | "lg";
  /** Props controladas para tornar o componente stateless */
  focused?: boolean;
  error?: string;
  initialValue?: boolean;
}

export interface UseTorqSwitchEmits {
  (e: "update:modelValue", value: boolean): void;
  (e: "update:focused", value: boolean): void;
  (e: "update:error", value: string): void;
  (e: "update:initial-value", value: boolean): void;
  (e: "change", value: boolean): void;
  (e: "validation-error", error: string): void;
  (e: "validation-success"): void;
}

export interface UseTorqSwitchReturn {
  id: string;
  checked: ComputedRef<boolean>;
  initialValue: ComputedRef<boolean>;
  error: ComputedRef<string>;
  isFocused: ComputedRef<boolean>;
  isDirty: ComputedRef<boolean>;
  isPristine: ComputedRef<boolean>;
  isDisabled: ComputedRef<boolean>;
  isReadonly: ComputedRef<boolean>;
  isInteractive: ComputedRef<boolean>;
  switchClasses: ComputedRef<ReturnType<typeof switchRecipe>>;
  sizeClasses: ComputedRef<{ container: string; thumb: string; translate: string }>;
  toggle: () => void;
  reset: () => void;
  setValue: (value: boolean) => void;
  validate: () => boolean;
  onKeydown: (e: KeyboardEvent) => void;
  onFocus: () => void;
  onBlur: () => void;
}

export function useTorqSwitch(
  props: UseTorqSwitchProps,
  emit: (event: string, ...args: unknown[]) => void,
): UseTorqSwitchReturn {
  // ===== estado controlado (stateless pattern) =====
  const id = generateId("torq-switch");

  const checked = computed({
    get: () => props.modelValue ?? false,
    set: (value) => emit("update:modelValue", value),
  });

  const initialValue = computed({
    get: () => props.initialValue ?? props.modelValue ?? false,
    set: (value) => emit("update:initial-value", value),
  });

  const error = computed({
    get: () => props.error ?? "",
    set: (value) => emit("update:error", value),
  });

  const isFocused = computed({
    get: () => props.focused ?? false,
    set: (value) => emit("update:focused", value),
  });

  // ===== computed =====
  const isDirty = computed(() => checked.value !== initialValue.value);
  const isPristine = computed(() => !isDirty.value);
  const isDisabled = computed(() => !!(props.disabled || props.loading));
  const isReadonly = computed(() => !!props.readonly);
  const isInteractive = computed(() => !isDisabled.value && !isReadonly.value);

  // Classes CSS geradas pelo recipe (ponto único de verdade)
  const switchClasses = computed(() =>
    switchRecipe(
      props.size || "md",
      checked.value,
      isDisabled.value,
      isReadonly.value,
      !!error.value,
    ),
  );

  // Manter sizeClasses para compatibilidade (usado no template)
  const sizeClasses = computed(() => {
    const sizes = {
      sm: {
        container: "w-9 h-5",
        thumb: "w-4 h-4",
        translate: "translate-x-4",
      },
      md: {
        container: "w-11 h-6",
        thumb: "w-5 h-5",
        translate: "translate-x-5",
      },
      lg: {
        container: "w-14 h-7",
        thumb: "w-6 h-6",
        translate: "translate-x-7",
      },
    };
    return sizes[props.size || "md"];
  });

  // ===== Métodos =====
  function validate(): boolean {
    emit("update:error", "");

    // Validação obrigatório
    if (props.required && !checked.value) {
      const errorMsg = `${props.label || "Este campo"} é obrigatório`;
      emit("update:error", errorMsg);
      emit("validation-error", errorMsg);
      return false;
    }

    // Validação Zod
    if (props.zodSchema) {
      try {
        props.zodSchema.parse(checked.value);
      } catch (zodError) {
        if (zodError instanceof z.ZodError) {
          const errorMsg = zodError.issues[0]?.message || "Erro de validação";
          emit("update:error", errorMsg);
          emit("validation-error", errorMsg);
          return false;
        }
      }
    }

    emit("validation-success");
    return true;
  }

  function toggle(): void {
    if (!isInteractive.value) return;

    const newValue = !checked.value;
    emit("update:modelValue", newValue);
    emit("change", newValue);
    validate();
  }

  function reset(): void {
    emit("update:modelValue", initialValue.value);
    emit("update:error", "");
  }

  function setValue(value: boolean): void {
    if (!isInteractive.value) return;

    emit("update:modelValue", value);
    emit("change", value);
    validate();
  }

  function onKeydown(e: KeyboardEvent): void {
    if (!isInteractive.value) return;

    if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      toggle();
    }
  }

  function onFocus(): void {
    emit("update:focused", true);
  }

  function onBlur(): void {
    emit("update:focused", false);
    validate();
  }

  // ===== lifecycle =====
  onMounted(() => {
    validate();
  });

  return {
    // estado
    id,
    checked,
    initialValue,
    error,
    isFocused,
    isDirty,
    isPristine,
    isDisabled,
    isReadonly,
    isInteractive,
    switchClasses,
    sizeClasses,

    // métodos
    toggle,
    reset,
    setValue,
    validate,
    onKeydown,
    onFocus,
    onBlur,
  };
}
