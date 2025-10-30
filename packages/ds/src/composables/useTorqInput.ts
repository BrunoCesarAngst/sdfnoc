/**
 * useTorqInput - Composable Headless para Input Base
 *
 * Lógica reutilizável para inputs de formulário.
 * Gerencia estado, validação, eventos e acessibilidade.
 */
import { ref, computed, watch, type Ref, type ComputedRef } from 'vue';
import { z, type ZodSchema } from 'zod';

// ==================== Types ====================

export type InputVariant = 'default' | 'success' | 'warning' | 'error';
export type InputSize = 'sm' | 'md' | 'lg';
export type InputType = 'text' | 'email' | 'password' | 'number' | 'tel' | 'url' | 'search';

export interface UseTorqInputProps {
  /** Valor do input (v-model) */
  modelValue?: string | number | null;
  /** Tipo do input */
  type?: InputType;
  /** Placeholder */
  placeholder?: string;
  /** Label do campo */
  label?: string;
  /** Mensagem de ajuda */
  hint?: string;
  /** Input desabilitado */
  disabled?: boolean;
  /** Input somente leitura */
  readonly?: boolean;
  /** Campo obrigatório */
  required?: boolean;
  /** Variante visual */
  variant?: InputVariant;
  /** Tamanho do input */
  size?: InputSize;
  /** Comprimento máximo */
  maxlength?: number;
  /** Comprimento mínimo */
  minlength?: number;
  /** Limpar valor (botão X) */
  clearable?: boolean;
  /** Prefixo (ex: R$) */
  prefix?: string;
  /** Sufixo (ex: kg) */
  suffix?: string;
  /** Schema Zod para validação */
  zodSchema?: ZodSchema;
  /** Validar ao perder foco */
  validateOnBlur?: boolean;
  /** Validar durante digitação */
  validateOnInput?: boolean;
  /** Mostrar indicador de modificado */
  showDirty?: boolean;
  /** Autocompletar */
  autocomplete?: string;
  /** Nome do campo */
  name?: string;
  /** ID do campo */
  id?: string;
  /** Autofocus */
  autofocus?: boolean;
}

export interface UseTorqInputEmits {
  (e: 'update:modelValue', value: string | number | null): void;
  (e: 'input', value: string | number | null): void;
  (e: 'change', value: string | number | null): void;
  (e: 'blur', event: FocusEvent): void;
  (e: 'focus', event: FocusEvent): void;
  (e: 'click', event: MouseEvent): void;
  (e: 'clear'): void;
  (e: 'validation-error', error: string): void;
  (e: 'validation-success'): void;
}

export interface UseTorqInputState {
  // Refs
  id: string;
  internalValue: Ref<string | number | null>;
  error: Ref<string | null>;
  focused: Ref<boolean>;
  initialValue: Ref<string | number | null>;

  // Computed
  displayValue: ComputedRef<string>;
  isDirty: ComputedRef<boolean>;
  isPristine: ComputedRef<boolean>;
  isValid: ComputedRef<boolean>;
  isInvalid: ComputedRef<boolean>;
  isRequired: ComputedRef<boolean>;
  isDisabled: ComputedRef<boolean>;
  isReadonly: ComputedRef<boolean>;
  computedVariant: ComputedRef<InputVariant>;
  characterCount: ComputedRef<number>;
  hasError: ComputedRef<boolean>;
  showClearButton: ComputedRef<boolean>;

  // Methods
  handleInput: (event: Event) => void;
  handleChange: (event: Event) => void;
  handleBlur: (event: FocusEvent) => void;
  handleFocus: (event: FocusEvent) => void;
  handleClick: (event: MouseEvent) => void;
  handleClear: () => void;
  validate: () => Promise<boolean>;
  reset: () => void;
  setError: (message: string | null) => void;
  clearError: () => void;
}

// ==================== Composable ====================

export function useTorqInput(
  props: UseTorqInputProps,
  emit: (event: string, ...args: unknown[]) => void
): UseTorqInputState {
  // ===== State =====
  const id = props.id || `torq-input-${Math.random().toString(36).substr(2, 9)}`;
  const internalValue = ref<string | number | null>(props.modelValue ?? null);
  const initialValue = ref<string | number | null>(props.modelValue ?? null);
  const error = ref<string | null>(null);
  const focused = ref(false);

  // ===== Computed =====

  // Valor para exibição
  const displayValue = computed(() => {
    if (internalValue.value === null || internalValue.value === undefined) {
      return '';
    }
    return String(internalValue.value);
  });

  // Campo modificado
  const isDirty = computed(() => {
    return internalValue.value !== initialValue.value;
  });

  // Campo não modificado
  const isPristine = computed(() => !isDirty.value);

  // Campo válido
  const isValid = computed(() => !error.value);

  // Campo inválido
  const isInvalid = computed(() => !!error.value);

  // Campo obrigatório
  const isRequired = computed(() => props.required ?? false);

  // Campo desabilitado
  const isDisabled = computed(() => props.disabled ?? false);

  // Campo somente leitura
  const isReadonly = computed(() => props.readonly ?? false);

  // Tem erro
  const hasError = computed(() => !!error.value);

  // Variante computada
  const computedVariant = computed<InputVariant>(() => {
    if (error.value) return 'error';
    return props.variant ?? 'default';
  });

  // Contagem de caracteres
  const characterCount = computed(() => displayValue.value.length);

  // Mostrar botão de limpar
  const showClearButton = computed((): boolean => {
    return !!(props.clearable && !isDisabled.value && !isReadonly.value && displayValue.value);
  });

  // ===== Methods =====

  // Validar valor
  async function validate(): Promise<boolean> {
    // Limpar erro anterior
    error.value = null;

    // Validação de obrigatoriedade
    if (isRequired.value && !internalValue.value) {
      error.value = 'Campo obrigatório';
      emit('validation-error', error.value);
      return false;
    }

    // Validação de comprimento mínimo
    if (props.minlength && displayValue.value.length < props.minlength) {
      error.value = `Mínimo de ${props.minlength} caracteres`;
      emit('validation-error', error.value);
      return false;
    }

    // Validação com Zod Schema
    if (props.zodSchema) {
      try {
        await props.zodSchema.parseAsync(internalValue.value);
        emit('validation-success');
        return true;
      } catch (err) {
        if (err instanceof z.ZodError) {
          error.value = err.issues[0]?.message ?? 'Erro de validação';
          emit('validation-error', error.value);
          return false;
        }
      }
    }

    emit('validation-success');
    return true;
  }

  // Resetar para valor inicial
  function reset(): void {
    internalValue.value = initialValue.value;
    error.value = null;
    focused.value = false;
    emit('update:modelValue', internalValue.value);
  }

  // Definir erro manualmente
  function setError(message: string | null): void {
    error.value = message;
    if (message) {
      emit('validation-error', message);
    }
  }

  // Limpar erro
  function clearError(): void {
    error.value = null;
  }

  // Handler: Input
  function handleInput(event: Event): void {
    const target = event.target as HTMLInputElement;
    let value: string | number | null = target.value;

    // Converter para número se tipo = number
    if (props.type === 'number' && value) {
      value = Number(value);
    }

    // Atualizar valor interno
    internalValue.value = value;

    // Emitir eventos
    emit('update:modelValue', value);
    emit('input', value);

    // Validar se configurado
    if (props.validateOnInput) {
      validate();
    }
  }

  // Handler: Change
  function handleChange(event: Event): void {
    const target = event.target as HTMLInputElement;
    let value: string | number | null = target.value;

    if (props.type === 'number' && value) {
      value = Number(value);
    }

    emit('change', value);
  }

  // Handler: Blur
  function handleBlur(event: FocusEvent): void {
    focused.value = false;
    emit('blur', event);

    // Validar se configurado
    if (props.validateOnBlur) {
      validate();
    }
  }

  // Handler: Focus
  function handleFocus(event: FocusEvent): void {
    focused.value = true;
    emit('focus', event);
  }

  // Handler: Click
  function handleClick(event: MouseEvent): void {
    emit('click', event);
  }

  // Handler: Clear
  function handleClear(): void {
    internalValue.value = null;
    error.value = null;
    emit('update:modelValue', null);
    emit('clear');
  }

  // ===== Watchers =====

  // Sincronizar modelValue com internalValue
  watch(
    () => props.modelValue,
    (newValue) => {
      if (newValue !== internalValue.value) {
        internalValue.value = newValue ?? null;
      }
    }
  );

  // ===== Return State =====

  return {
    // Refs
    id,
    internalValue,
    error,
    focused,
    initialValue,

    // Computed
    displayValue,
    isDirty,
    isPristine,
    isValid,
    isInvalid,
    isRequired,
    isDisabled,
    isReadonly,
    computedVariant,
    characterCount,
    hasError,
    showClearButton,

    // Methods
    handleInput,
    handleChange,
    handleBlur,
    handleFocus,
    handleClick,
    handleClear,
    validate,
    reset,
    setError,
    clearError,
  };
}

