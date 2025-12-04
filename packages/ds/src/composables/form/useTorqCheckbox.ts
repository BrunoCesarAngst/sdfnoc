import { computed, onMounted, type ComputedRef } from "vue";
import { z, type ZodSchema } from "zod";
import { generateId } from "@/utils/id-generator";
import { checkboxRecipe } from "@/recipes/form/checkbox";

export interface UseTorqCheckboxProps {
  modelValue?: boolean | null;
  disabled?: boolean;
  readonly?: boolean;
  label?: string;
  description?: string;
  required?: boolean;
  indeterminate?: boolean;
  zodSchema?: ZodSchema;
  size?: "sm" | "md" | "lg";
  /** Props controladas para tornar o componente stateless */
  focused?: boolean;
  error?: string;
  initialValue?: boolean | null;
}

export interface UseTorqCheckboxEmits {
  (e: "update:modelValue", value: boolean | null): void;
  (e: "update:focused", value: boolean): void;
  (e: "update:error", value: string): void;
  (e: "update:initial-value", value: boolean | null): void;
  (e: "update:indeterminate", value: boolean): void;
  (e: "change", value: boolean | null): void;
  (e: "validation-error", error: string): void;
  (e: "validation-success"): void;
}

export interface UseTorqCheckboxReturn {
  id: string;
  checked: ComputedRef<boolean | null>;
  initialValue: ComputedRef<boolean | null>;
  isIndeterminate: ComputedRef<boolean>;
  error: ComputedRef<string>;
  isFocused: ComputedRef<boolean>;
  isDirty: ComputedRef<boolean>;
  isPristine: ComputedRef<boolean>;
  isDisabled: ComputedRef<boolean>;
  isReadonly: ComputedRef<boolean>;
  isInteractive: ComputedRef<boolean>;
  classes: ComputedRef<string>;
  sizeClasses: ComputedRef<string>;
  toggle: () => void;
  reset: () => void;
  setValue: (value: boolean | null) => void;
  setIndeterminate: (value: boolean) => void;
  validate: () => boolean;
  onKeydown: (e: KeyboardEvent) => void;
  onFocus: () => void;
  onBlur: () => void;
}

export function useTorqCheckbox(
  props: UseTorqCheckboxProps,
  emit: (event: string, ...args: unknown[]) => void,
): UseTorqCheckboxReturn {
  // ===== estado controlado (stateless pattern) =====
  const id = generateId("torq-checkbox");

  const checked = computed({
    get: () => props.modelValue ?? false,
    set: (value) => emit("update:modelValue", value),
  });

  const initialValue = computed({
    get: () => props.initialValue ?? props.modelValue ?? false,
    set: (value) => emit("update:initial-value", value),
  });

  const isIndeterminate = computed({
    get: () => props.indeterminate ?? false,
    set: (value) => emit("update:indeterminate", value),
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

  const isDisabled = computed(() => !!props.disabled);
  const isReadonly = computed(() => !!props.readonly);
  const isInteractive = computed(() => !isDisabled.value && !isReadonly.value);

  // Classes CSS geradas pelo recipe (ponto único de verdade)
  const classes = computed(() =>
    checkboxRecipe(
      props.size || "md",
      checked.value || false,
      isIndeterminate.value,
      isDisabled.value,
      isReadonly.value,
      !!error.value,
    ).join(" "),
  );

  // Manter sizeClasses para compatibilidade (usado no template)
  const sizeClasses = computed(() => {
    const sizes = {
      sm: "w-4 h-4",
      md: "w-5 h-5",
      lg: "w-6 h-6",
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

    // ciclo: false -> true -> false (ou false -> indeterminate -> true -> false)
    if (isIndeterminate.value) {
      // se está indeterminado, vai para checked
      emit("update:modelValue", true);
      emit("update:indeterminate", false);
    } else {
      // toggle normal
      emit("update:modelValue", !checked.value);
    }

    validate();
    emit("change", checked.value);
  }

  function reset(): void {
    emit("update:modelValue", initialValue.value);
    emit("update:indeterminate", props.indeterminate ?? false);
    emit("update:error", "");
  }

  function setValue(value: boolean | null): void {
    if (!isInteractive.value) return;

    const isIndet = value === null;
    emit("update:modelValue", value);
    emit("update:indeterminate", isIndet);

    validate();
    emit("change", value);
  }

  function setIndeterminate(value: boolean): void {
    emit("update:indeterminate", value);
    if (value) {
      emit("update:modelValue", null);
    }
  }

  function onKeydown(e: KeyboardEvent): void {
    if (!isInteractive.value) return;

    if (e.key === " ") {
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
    isIndeterminate,
    error,
    isFocused,
    isDirty,
    isPristine,
    isDisabled,
    isReadonly,
    isInteractive,
    classes,
    sizeClasses,

    // métodos
    toggle,
    reset,
    setValue,
    setIndeterminate,
    validate,
    onKeydown,
    onFocus,
    onBlur,
  };
}
