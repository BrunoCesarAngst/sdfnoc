import { computed, watch, onMounted, type ComputedRef } from "vue";
import { useTorqFieldPermissions } from "@/composables/utility/useTorqFieldPermissions";
import { z, type ZodSchema } from "zod";
import { generateId } from "@/utils/id-generator";

// ==================== types ====================

export type TextFieldVariant = "default" | "success" | "warning" | "danger";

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
  variant?: TextFieldVariant;
  zodSchema?: ZodSchema;
  mask?: string | string[];
  rules?: ((value: string | number | null) => boolean | string)[];
  validateOnBlur?: boolean;
  validateOnInput?: boolean;
  showDirty?: boolean;
  /** Props controladas para tornar o componente stateless */
  initialValue?: string | number | null;
  error?: string;
  warning?: string;
  focused?: boolean;
  visible?: boolean;
  editable?: boolean;
  touched?: boolean;
  onUpdateInitialValue?: (v: string | number | null) => void;
  onUpdateError?: (v: string) => void;
  onUpdateWarning?: (v: string) => void;
  onUpdateFocused?: (v: boolean) => void;
  onUpdateVisible?: (v: boolean) => void;
  onUpdateEditable?: (v: boolean) => void;
  onUpdateTouched?: (v: boolean) => void;
}

export interface UseTorqTextFieldEmits {
  (e: "update:modelValue", v: string | number | null): void;
  (e: "update:initial-value", v: string | number | null): void;
  (e: "update:error", v: string): void;
  (e: "update:warning", v: string): void;
  (e: "update:focused", v: boolean): void;
  (e: "update:visible", v: boolean): void;
  (e: "update:editable", v: boolean): void;
  (e: "update:touched", v: boolean): void;
  (e: "input", v: string | number | null): void;
  (e: "change", v: string | number | null): void;
  (e: "alterouCampoRegras", v: string | number | null, atributo: unknown): void;
  (e: "click", event?: MouseEvent): void;
  (e: "clear", event?: MouseEvent): void;
  (e: "blur", event?: FocusEvent): void;
  (e: "focus", event?: FocusEvent): void;
  (e: "validation-error", error: string): void;
  (e: "validation-success"): void;
}

export interface UseTorqTextFieldState {
  id: string;
  internalValue: ComputedRef<string | number | null>;
  displayValue: ComputedRef<string>;
  error: ComputedRef<string>;
  warning: ComputedRef<string>;
  focused: ComputedRef<boolean>;
  visible: ComputedRef<boolean>;
  editable: ComputedRef<boolean>;
  touched: ComputedRef<boolean>;
  initialValue: ComputedRef<string | number | null>;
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

// ==================== composable ====================

export function useTorqTextField(
  props: UseTorqTextFieldProps,
  emit: (event: string, ...args: unknown[]) => void,
): UseTorqTextFieldState {
  // ===== estado controlado (stateless pattern) =====
  const id = generateId("torq-textfield");

  const internalValue = computed({
    get: () => props.modelValue ?? props.value ?? "",
    set: (v) => emit("update:modelValue", v),
  });

  const initialValue = computed({
    get: () => props.initialValue ?? props.modelValue ?? props.value ?? "",
    set: (v) => {
      emit("update:initial-value", v);
      props.onUpdateInitialValue?.(v);
    },
  });

  const error = computed({
    get: () => props.error ?? "",
    set: (v) => {
      emit("update:error", v);
      props.onUpdateError?.(v);
    },
  });

  const warning = computed({
    get: () => props.warning ?? "",
    set: (v) => {
      emit("update:warning", v);
      props.onUpdateWarning?.(v);
    },
  });

  const focused = computed({
    get: () => props.focused ?? false,
    set: (v) => {
      emit("update:focused", v);
      props.onUpdateFocused?.(v);
    },
  });

  const visible = computed({
    get: () => props.visible ?? true,
    set: (v) => {
      emit("update:visible", v);
      props.onUpdateVisible?.(v);
    },
  });

  const editable = computed({
    get: () => props.editable ?? false,
    set: (v) => {
      emit("update:editable", v);
      props.onUpdateEditable?.(v);
    },
  });

  const touched = computed({
    get: () => props.touched ?? false,
    set: (v) => {
      emit("update:touched", v);
      props.onUpdateTouched?.(v);
    },
  });

  // ===== computed =====
  const displayValue = computed(() => {
    if (typeof internalValue.value === "number") {
      return String(internalValue.value);
    }
    return internalValue.value || "";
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

  // dirty state: campo foi modificado?
  const isDirty = computed(() => {
    return internalValue.value !== initialValue.value;
  });

  const isPristine = computed(() => {
    return !isDirty.value;
  });

  // valid state
  const isValid = computed(() => !error.value && touched.value);
  const isInvalid = computed(() => !!error.value && touched.value);

  // variant computed
  const computedVariant = computed<TextFieldVariant>(() => {
    if (props.variant) return props.variant;
    if (error.value) return "danger";
    if (warning.value) return "warning";
    if (isValid.value && isDirty.value) return "success";
    return "default";
  });

  // mostrar botão de limpar
  const showClearButton = computed(() => {
    return !!(props.clearable && !isDisabled.value && !isReadonly.value && displayValue.value);
  });

  // ==================== permissões ====================

  const { visible: permVisible, editable: permEditable } = useTorqFieldPermissions(
    props.visualizar as string | undefined,
    props.editar as string | undefined,
  );

  // ==================== validação ====================

  async function validate(): Promise<boolean> {
    error.value = "";
    warning.value = "";

    // validação obrigatória
    if (isRequired.value && !internalValue.value) {
      error.value = `O campo ${props.label || "este"} é obrigatório`;
      emit("validation-error", error.value);
      return false;
    }

    // validação de comprimento mínimo
    if (props.minlength && String(displayValue.value).length < props.minlength) {
      error.value = `Mínimo de ${props.minlength} caracteres`;
      emit("validation-error", error.value);
      return false;
    }

    // validação de comprimento máximo
    if (props.maxlength && String(displayValue.value).length > props.maxlength) {
      error.value = `Máximo de ${props.maxlength} caracteres`;
      emit("validation-error", error.value);
      return false;
    }

    // validação com schema zod
    if (props.zodSchema && internalValue.value) {
      try {
        await props.zodSchema.parseAsync(internalValue.value);
      } catch (zodError) {
        if (zodError instanceof z.ZodError) {
          error.value = zodError.issues[0]?.message || "Erro de validação";
        } else {
          error.value = "Erro de validação";
        }
        emit("validation-error", error.value);
        return false;
      }
    }

    // validação com regras customizadas
    if (props.rules && props.rules.length > 0) {
      for (const rule of props.rules) {
        const result = rule(internalValue.value);
        if (result !== true) {
          error.value = typeof result === "string" ? result : "Campo inválido";
          emit("validation-error", error.value);
          return false;
        }
      }
    }

    emit("validation-success");
    return true;
  }

  // ==================== formatadores ====================

  function formatCPF(value: string): string {
    const cleaned = value.replace(/\D/g, "");
    if (cleaned.length <= 3) return cleaned;
    if (cleaned.length <= 6) return `${cleaned.slice(0, 3)}.${cleaned.slice(3)}`;
    if (cleaned.length <= 9)
      return `${cleaned.slice(0, 3)}.${cleaned.slice(3, 6)}.${cleaned.slice(6)}`;
    return `${cleaned.slice(0, 3)}.${cleaned.slice(3, 6)}.${cleaned.slice(6, 9)}-${cleaned.slice(9, 11)}`;
  }

  function formatNumber(value: string): number | null {
    const cleaned = value.replace(/[^\d.-]/g, "");
    const numValue = Number(cleaned);
    return isNaN(numValue) ? null : numValue;
  }

  function formatDecimal(value: string): number | null {
    // permite números decimais com ponto ou vírgula
    const cleaned = value.replace(/[^\d.,-]/g, "").replace(",", ".");
    const numValue = parseFloat(cleaned);
    return isNaN(numValue) ? null : numValue;
  }

  // ==================== handlers ====================

  function handleInput(event: Event): void {
    let value = (event.target as HTMLInputElement).value;

    // aplicar formatadores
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

    emit("input", internalValue.value);
    emit("update:modelValue", internalValue.value);

    if (props.atributoRegras) {
      emit("alterouCampoRegras", internalValue.value, props.atributoRegras);
    }

    // validar durante digitação se habilitado
    if (props.validateOnInput) {
      validate();
    }
  }

  function handleChange(): void {
    emit("change", internalValue.value);
    validate();
  }

  function handleClear(event?: MouseEvent): void {
    internalValue.value = "";
    touched.value = true;
    emit("update:modelValue", "");
    emit("clear", event);
    validate();
  }

  function handleClick(event?: MouseEvent): void {
    emit("click", event);
  }

  function handleFocus(event?: FocusEvent): void {
    focused.value = true;
    emit("focus", event);
  }

  function handleBlur(event?: FocusEvent): void {
    focused.value = false;
    touched.value = true;
    emit("blur", event);

    // validar ao perder foco se habilitado (padrão)
    if (props.validateOnBlur !== false) {
      validate();
    }
  }

  // ==================== métodos auxiliares ====================

  function setError(message: string): void {
    error.value = message;
  }

  function setWarning(message: string): void {
    warning.value = message;
  }

  function clearError(): void {
    error.value = "";
  }

  function clearWarning(): void {
    warning.value = "";
  }

  function reset(): void {
    emit("update:modelValue", initialValue.value);
    emit("update:error", "");
    emit("update:warning", "");
    emit("update:touched", false);
    emit("update:focused", false);
  }

  // ==================== watchers ====================

  watch(
    () => props.modelValue,
    (newVal) => {
      if (newVal !== undefined && newVal !== internalValue.value) {
        // Usar o setter do computed via emit
        emit("update:modelValue", newVal);
      }
    },
  );

  watch(
    () => props.habilitado,
    (enabled) => {
      if (!enabled) {
        editable.value = false;
      } else {
        visible.value = permVisible.value;
        editable.value = permEditable.value;
      }
    },
  );

  // ==================== lifecycle ====================

  onMounted(() => {
    visible.value = permVisible.value;
    if (props.habilitado) editable.value = permEditable.value;
  });

  // ==================== retorno ====================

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
