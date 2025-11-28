import { ref, watch, onMounted, computed } from "vue";
import { z, type ZodSchema } from "zod";
import { generateId } from "../utils/id-generator";
import { checkboxRecipe } from "../recipes/checkbox";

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
}

export interface UseTorqCheckboxEmits {
  (e: "update:modelValue", value: boolean | null): void;
  (e: "change", value: boolean | null): void;
  (e: "update:indeterminate", value: boolean): void;
}

export function useTorqCheckbox(
  props: UseTorqCheckboxProps,
  emit: (event: string, ...args: unknown[]) => void,
) {
  // estado
  const id = generateId("torq-checkbox");
  const checked = ref<boolean | null>(props.modelValue ?? false);
  const initialValue = ref<boolean | null>(props.modelValue ?? false);
  const isIndeterminate = ref(props.indeterminate ?? false);
  const error = ref("");
  const isFocused = ref(false);

  // computado
  const isDirty = computed(() => checked.value !== initialValue.value);
  const isPristine = computed(() => !isDirty.value);

  const isDisabled = computed(() => {
    return !!props.disabled;
  });

  const isReadonly = computed(() => {
    return !!props.readonly;
  });

  const isInteractive = computed(() => {
    return !isDisabled.value && !isReadonly.value;
  });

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

  // Validação
  function validate(): boolean {
    error.value = "";

    // Validação obrigatório
    if (props.required && !checked.value) {
      error.value = `${props.label || "Este campo"} é obrigatório`;
      return false;
    }

    // Validação Zod
    if (props.zodSchema) {
      try {
        props.zodSchema.parse(checked.value);
      } catch (zodError) {
        if (zodError instanceof z.ZodError) {
          error.value = zodError.issues[0]?.message || "Erro de validação";
          return false;
        }
      }
    }

    return true;
  }

  // toggle
  function toggle(): void {
    if (!isInteractive.value) return;

    // ciclo: false -> true -> false (ou false -> indeterminate -> true -> false)
    if (isIndeterminate.value) {
      // se está indeterminado, vai para checked
      checked.value = true;
      isIndeterminate.value = false;
      emit("update:indeterminate", false);
    } else {
      // toggle normal
      checked.value = !checked.value;
    }

    validate();
    emit("update:modelValue", checked.value);
    emit("change", checked.value);
  }

  // reset
  function reset(): void {
    checked.value = initialValue.value;
    isIndeterminate.value = props.indeterminate ?? false;
    error.value = "";
  }

  // definir valor
  function setValue(value: boolean | null): void {
    if (!isInteractive.value) return;

    checked.value = value;
    isIndeterminate.value = value === null;

    validate();
    emit("update:modelValue", checked.value);
    emit("change", checked.value);
    emit("update:indeterminate", isIndeterminate.value);
  }

  // definir indeterminado
  function setIndeterminate(value: boolean): void {
    isIndeterminate.value = value;
    if (value) {
      checked.value = null;
    }
    emit("update:indeterminate", value);
    emit("update:modelValue", checked.value);
  }

  // manipulador de teclado
  function onKeydown(e: KeyboardEvent): void {
    if (!isInteractive.value) return;

    if (e.key === " ") {
      e.preventDefault();
      toggle();
    }
  }

  // handlers de foco
  function onFocus(): void {
    isFocused.value = true;
  }

  function onBlur(): void {
    isFocused.value = false;
    validate();
  }

  // observadores
  watch(
    () => props.modelValue,
    (newValue) => {
      if (newValue !== undefined && newValue !== checked.value) {
        checked.value = newValue;
      }
    },
  );

  watch(
    () => props.indeterminate,
    (newValue) => {
      if (newValue !== undefined) {
        isIndeterminate.value = newValue;
        if (newValue) {
          checked.value = null;
        }
      }
    },
  );

  // ciclo de vida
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
