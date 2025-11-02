import { ref, watch, onMounted, computed } from 'vue';
import { z, type ZodSchema } from 'zod';

export interface UseTorqSwitchProps {
  modelValue?: boolean;
  disabled?: boolean;
  readonly?: boolean;
  label?: string;
  description?: string;
  required?: boolean;
  loading?: boolean;
  zodSchema?: ZodSchema;
  size?: 'sm' | 'md' | 'lg';
}

export interface UseTorqSwitchEmits {
  (e: 'update:modelValue', value: boolean): void;
  (e: 'change', value: boolean): void;
}

export function useTorqSwitch(
  props: UseTorqSwitchProps,
  emit: (event: string, ...args: unknown[]) => void
) {
  // State
  const id = `torq-switch-${Math.random().toString(36).slice(2)}`;
  const checked = ref(props.modelValue ?? false);
  const initialValue = ref(props.modelValue ?? false);
  const error = ref('');
  const isFocused = ref(false);

  // Computed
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

  // Sizes
  const sizeClasses = computed(() => {
    const sizes = {
      sm: {
        container: 'w-9 h-5',
        thumb: 'w-4 h-4',
        translate: 'translate-x-4',
      },
      md: {
        container: 'w-11 h-6',
        thumb: 'w-5 h-5',
        translate: 'translate-x-5',
      },
      lg: {
        container: 'w-14 h-7',
        thumb: 'w-6 h-6',
        translate: 'translate-x-7',
      },
    };
    return sizes[props.size || 'md'];
  });

  // Validação
  function validate(): boolean {
    error.value = '';

    // Validação obrigatório
    if (props.required && !checked.value) {
      error.value = `${props.label || 'Este campo'} é obrigatório`;
      return false;
    }

    // Validação Zod
    if (props.zodSchema) {
      try {
        props.zodSchema.parse(checked.value);
      } catch (zodError) {
        if (zodError instanceof z.ZodError) {
          error.value = zodError.issues[0]?.message || 'Erro de validação';
          return false;
        }
      }
    }

    return true;
  }

  // Toggle
  function toggle(): void {
    if (!isInteractive.value) return;

    checked.value = !checked.value;

    validate();
    emit('update:modelValue', checked.value);
    emit('change', checked.value);
  }

  // Reset
  function reset(): void {
    checked.value = initialValue.value;
    error.value = '';
  }

  // Set value
  function setValue(value: boolean): void {
    if (!isInteractive.value) return;

    checked.value = value;

    validate();
    emit('update:modelValue', checked.value);
    emit('change', checked.value);
  }

  // Keyboard handler
  function onKeydown(e: KeyboardEvent): void {
    if (!isInteractive.value) return;

    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      toggle();
    }
  }

  // Focus handlers
  function onFocus(): void {
    isFocused.value = true;
  }

  function onBlur(): void {
    isFocused.value = false;
    validate();
  }

  // Watchers
  watch(
    () => props.modelValue,
    (newValue) => {
      if (newValue !== undefined && newValue !== checked.value) {
        checked.value = newValue;
      }
    }
  );

  // Lifecycle
  onMounted(() => {
    validate();
  });

  return {
    // State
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
    sizeClasses,

    // Methods
    toggle,
    reset,
    setValue,
    validate,
    onKeydown,
    onFocus,
    onBlur,
  };
}

