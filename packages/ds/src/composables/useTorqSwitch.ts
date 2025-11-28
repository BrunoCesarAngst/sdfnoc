import { ref, watch, onMounted, computed } from "vue";
import { z, type ZodSchema } from "zod";
import { generateId } from "../utils/id-generator";
import { switchRecipe } from "../recipes/switch";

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
}

export interface UseTorqSwitchEmits {
  (e: "update:modelValue", value: boolean): void;
  (e: "change", value: boolean): void;
}

export function useTorqSwitch(
  props: UseTorqSwitchProps,
  emit: (event: string, ...args: unknown[]) => void,
) {
  // estado
  const id = generateId("torq-switch");
  const checked = ref(props.modelValue ?? false);
  const initialValue = ref(props.modelValue ?? false);
  const error = ref("");
  const isFocused = ref(false);

  // computado
  const isDirty = computed(() => checked.value !== initialValue.value);
  const isPristine = computed(() => !isDirty.value);

  const isDisabled = computed(() => {
    return !!(props.disabled || props.loading);
  });

  const isReadonly = computed(() => {
    return !!props.readonly;
  });

  const isInteractive = computed(() => {
    return !isDisabled.value && !isReadonly.value;
  });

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

    checked.value = !checked.value;

    validate();
    emit("update:modelValue", checked.value);
    emit("change", checked.value);
  }

  // reset
  function reset(): void {
    checked.value = initialValue.value;
    error.value = "";
  }

  // definir valor
  function setValue(value: boolean): void {
    if (!isInteractive.value) return;

    checked.value = value;

    validate();
    emit("update:modelValue", checked.value);
    emit("change", checked.value);
  }

  // manipulador de teclado
  function onKeydown(e: KeyboardEvent): void {
    if (!isInteractive.value) return;

    if (e.key === " " || e.key === "Enter") {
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

  // ciclo de vida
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
