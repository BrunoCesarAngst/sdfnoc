import { ref, computed, watch, onMounted, type Ref, type ComputedRef } from 'vue';
import { z, type ZodSchema } from 'zod';

// ==================== Types ====================

export type TextFieldVariant = 'default' | 'success' | 'warning' | 'danger';

export interface UseTorqTextFieldProps {
  modelValue?: string | number | null;
  value?: string | number | null;
  label?: string;
  hint?: string;
  persistentHint?: boolean;
  habilitado?: boolean;
  readonly?: boolean;
  disabled?: boolean;
  obrigatorio?: boolean;
  numero?: boolean;
  decimal?: boolean;
  cpf?: boolean;
  maxlength?: number;
  minlength?: number;
  exibir_limitador_caracteres?: boolean;
  clearable?: boolean;
  prefix?: string;
  suffix?: string;
  visualizar?: string;
  editar?: string;
  atributoRegras?: unknown;
  // Novos recursos
  variant?: TextFieldVariant;
  zodSchema?: ZodSchema;
  mask?: string | string[]; // v-maska mask
  rules?: ((value: string | number | null) => boolean | string)[];
  validateOnBlur?: boolean;
  validateOnInput?: boolean;
  showDirty?: boolean;
}

export interface UseTorqTextFieldEmits {
  (e: 'update:modelValue', v: string | number | null): void;
  (e: 'input', v: string | number | null): void;
  (e: 'change', v: string | number | null): void;
  (e: 'alterouCampoRegras', v: string | number | null, atributo: unknown): void;
  (e: 'click', event?: MouseEvent): void;
  (e: 'clear', event?: MouseEvent): void;
  (e: 'blur', event?: FocusEvent): void;
  (e: 'focus', event?: FocusEvent): void;
  (e: 'validation-error', error: string): void;
  (e: 'validation-success'): void;
}

export interface UseTorqTextFieldState {
  id: string;
  internalValue: Ref<string | number | null>;
  displayValue: ComputedRef<string>;
  error: Ref<string>;
  warning: Ref<string>;
  focused: Ref<boolean>;
  visible: Ref<boolean>;
  editable: Ref<boolean>;
  isDirty: ComputedRef<boolean>;
  isPristine: ComputedRef<boolean>;
  isValid: ComputedRef<boolean>;
  isInvalid: ComputedRef<boolean>;
  characterCount: ComputedRef<number>;
  showCharacterCount: ComputedRef<boolean>;
  isRequired: ComputedRef<boolean>;
  isReadonly: ComputedRef<boolean>;
  isDisabled: ComputedRef<boolean>;
  computedVariant: ComputedRef<TextFieldVariant>;
  showClearButton: ComputedRef<boolean>;
  handleInput: (event: Event) => void;
  handleChange: () => void;
  handleClear: (event?: MouseEvent) => void;
  handleClick: (event?: MouseEvent) => void;
  handleFocus: (event?: FocusEvent) => void;
  handleBlur: (event?: FocusEvent) => void;
  validate: () => Promise<boolean>;
  reset: () => void;
  setError: (message: string) => void;
  setWarning: (message: string) => void;
  clearError: () => void;
  clearWarning: () => void;
}

// ==================== Composable ====================

export function useTorqTextField(
  props: UseTorqTextFieldProps,
  emit: (event: string, ...args: unknown[]) => void
): UseTorqTextFieldState {
  // State
  const internalValue = ref<string | number | null>(props.modelValue ?? props.value ?? '');
  const initialValue = ref<string | number | null>(props.modelValue ?? props.value ?? '');
  const error = ref('');
  const warning = ref('');
  const focused = ref(false);
  const visible = ref(true);
  const editable = ref(false);
  const touched = ref(false);
  const id = `torq-textfield-${Math.random().toString(36).slice(2)}`;

  // ==================== Computed ====================

  const displayValue = computed(() => {
    if (typeof internalValue.value === 'number') {
      return String(internalValue.value);
    }
    return internalValue.value || '';
  });

  const characterCount = computed(() => {
    return String(displayValue.value).length;
  });

  const showCharacterCount = computed(() => {
    return !!(props.exibir_limitador_caracteres && props.maxlength);
  });

  const isRequired = computed(() => !!props.obrigatorio);

  const isReadonly = computed(() => props.readonly || !editable.value);

  const isDisabled = computed(() => props.disabled || !props.habilitado);

  // Dirty state: campo foi modificado?
  const isDirty = computed(() => {
    return internalValue.value !== initialValue.value;
  });

  const isPristine = computed(() => {
    return !isDirty.value;
  });

  // Valid state
  const isValid = computed(() => !error.value && touched.value);
  const isInvalid = computed(() => !!error.value && touched.value);

  // Variant computed
  const computedVariant = computed<TextFieldVariant>(() => {
    if (props.variant) return props.variant;
    if (error.value) return 'danger';
    if (warning.value) return 'warning';
    if (isValid.value && isDirty.value) return 'success';
    return 'default';
  });

  // Mostrar botão de limpar
  const showClearButton = computed(() => {
    return !!(props.clearable && !isDisabled.value && !isReadonly.value && displayValue.value);
  });

  // ==================== Permissions ====================

  function checkPermissions(type: 'view' | 'edit'): void {
    const permissionProp = type === 'view' ? props.visualizar : props.editar;
    if (!permissionProp?.trim()) {
      if (type === 'view') visible.value = true;
      if (type === 'edit') editable.value = true;
      return;
    }

    const userPermissions = localStorage.getItem('permissions');
    if (!userPermissions) {
      if (type === 'view') visible.value = false;
      if (type === 'edit') editable.value = false;
      return;
    }

    const userProfiles = userPermissions.split(',').map((v) => v.trim());
    const allowedProfiles = permissionProp.split(',').map((v) => v.trim());
    const hasPermission = allowedProfiles.some((v) => userProfiles.includes(v));

    if (type === 'view') visible.value = hasPermission;
    if (type === 'edit') editable.value = hasPermission;
  }

  // ==================== Validation ====================

  async function validate(): Promise<boolean> {
    error.value = '';
    warning.value = '';

    // Required validation
    if (isRequired.value && !internalValue.value) {
      error.value = `O campo ${props.label || 'este'} é obrigatório`;
      emit('validation-error', error.value);
      return false;
    }

    // Minlength validation
    if (props.minlength && String(displayValue.value).length < props.minlength) {
      error.value = `Mínimo de ${props.minlength} caracteres`;
      emit('validation-error', error.value);
      return false;
    }

    // Maxlength validation
    if (props.maxlength && String(displayValue.value).length > props.maxlength) {
      error.value = `Máximo de ${props.maxlength} caracteres`;
      emit('validation-error', error.value);
      return false;
    }

    // Zod schema validation
    if (props.zodSchema && internalValue.value) {
      try {
        await props.zodSchema.parseAsync(internalValue.value);
      } catch (zodError) {
        if (zodError instanceof z.ZodError) {
          error.value = zodError.issues[0]?.message || 'Erro de validação';
        } else {
          error.value = 'Erro de validação';
        }
        emit('validation-error', error.value);
        return false;
      }
    }

    // Custom rules validation
    if (props.rules && props.rules.length > 0) {
      for (const rule of props.rules) {
        const result = rule(internalValue.value);
        if (result !== true) {
          error.value = typeof result === 'string' ? result : 'Campo inválido';
          emit('validation-error', error.value);
          return false;
        }
      }
    }

    emit('validation-success');
    return true;
  }

  // ==================== Formatters ====================

  function formatCPF(value: string): string {
    const cleaned = value.replace(/\D/g, '');
    if (cleaned.length <= 3) return cleaned;
    if (cleaned.length <= 6) return `${cleaned.slice(0, 3)}.${cleaned.slice(3)}`;
    if (cleaned.length <= 9)
      return `${cleaned.slice(0, 3)}.${cleaned.slice(3, 6)}.${cleaned.slice(6)}`;
    return `${cleaned.slice(0, 3)}.${cleaned.slice(3, 6)}.${cleaned.slice(6, 9)}-${cleaned.slice(9, 11)}`;
  }

  function formatNumber(value: string): number | null {
    const cleaned = value.replace(/[^\d.-]/g, '');
    const numValue = Number(cleaned);
    return isNaN(numValue) ? null : numValue;
  }

  function formatDecimal(value: string): number | null {
    // Permite números decimais com ponto ou vírgula
    const cleaned = value.replace(/[^\d.,-]/g, '').replace(',', '.');
    const numValue = parseFloat(cleaned);
    return isNaN(numValue) ? null : numValue;
  }

  // ==================== Handlers ====================

  function handleInput(event: Event): void {
    let value = (event.target as HTMLInputElement).value;

    // Apply formatters
    if (props.cpf) {
      value = formatCPF(value);
    }

    if (props.numero) {
      const numValue = formatNumber(value);
      internalValue.value = numValue;
    } else if (props.decimal) {
      const decValue = formatDecimal(value);
      internalValue.value = decValue;
    } else {
      internalValue.value = value;
    }

    emit('input', internalValue.value);
    emit('update:modelValue', internalValue.value);

    if (props.atributoRegras) {
      emit('alterouCampoRegras', internalValue.value, props.atributoRegras);
    }

    // Validate on input if enabled
    if (props.validateOnInput) {
      validate();
    }
  }

  function handleChange(): void {
    emit('change', internalValue.value);
    validate();
  }

  function handleClear(event?: MouseEvent): void {
    internalValue.value = '';
    touched.value = true;
    emit('update:modelValue', '');
    emit('clear', event);
    validate();
  }

  function handleClick(event?: MouseEvent): void {
    emit('click', event);
  }

  function handleFocus(event?: FocusEvent): void {
    focused.value = true;
    emit('focus', event);
  }

  function handleBlur(event?: FocusEvent): void {
    focused.value = false;
    touched.value = true;
    emit('blur', event);

    // Validate on blur if enabled (default)
    if (props.validateOnBlur !== false) {
      validate();
    }
  }

  // ==================== Helper Methods ====================

  function setError(message: string): void {
    error.value = message;
  }

  function setWarning(message: string): void {
    warning.value = message;
  }

  function clearError(): void {
    error.value = '';
  }

  function clearWarning(): void {
    warning.value = '';
  }

  function reset(): void {
    internalValue.value = initialValue.value;
    error.value = '';
    warning.value = '';
    touched.value = false;
    focused.value = false;
  }

  // ==================== Watchers ====================

  watch(
    () => props.modelValue,
    (newVal) => {
      if (newVal !== undefined && newVal !== internalValue.value) {
        internalValue.value = newVal;
      }
    }
  );

  watch(
    () => props.habilitado,
    (enabled) => {
      if (!enabled) {
        editable.value = false;
      } else {
        checkPermissions('view');
        checkPermissions('edit');
      }
    }
  );

  // ==================== Lifecycle ====================

  onMounted(() => {
    checkPermissions('view');
    if (props.habilitado) {
      checkPermissions('edit');
    }
  });

  // ==================== Return ====================

  return {
    id,
    internalValue,
    displayValue,
    error,
    warning,
    focused,
    visible,
    editable,
    isDirty,
    isPristine,
    isValid,
    isInvalid,
    characterCount,
    showCharacterCount,
    isRequired,
    isReadonly,
    isDisabled,
    computedVariant,
    showClearButton,
    handleInput,
    handleChange,
    handleClear,
    handleClick,
    handleFocus,
    handleBlur,
    validate,
    reset,
    setError,
    setWarning,
    clearError,
    clearWarning,
  };
}

