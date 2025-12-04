/**
 * useTorqInput - Composable Headless para Input Base
 *
 * Lógica reutilizável para inputs de formulário.
 * Gerencia estado, validação, eventos e acessibilidade.
 */
import { computed, type ComputedRef } from "vue";
import { z, type ZodSchema } from "zod";
import { generateId } from "@/utils/id-generator";
import { inputRecipe } from "@/recipes/form/input";

// ==================== types ====================

export type InputVariant = "default" | "success" | "warning" | "error";
export type InputSize = "sm" | "md" | "lg";
export type InputType = "text" | "email" | "password" | "number" | "tel" | "url" | "search";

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
  /** Mostrar contador de caracteres */
  showCharacterCount?: boolean;
  /** Estado de carregamento (mostra spinner) */
  loading?: boolean;
  /** Props controladas para tornar o componente stateless */
  focused?: boolean;
  error?: string | null;
  initialValue?: string | number | null;
}

export interface UseTorqInputEmits {
  (e: "update:modelValue", value: string | number | null): void;
  (e: "update:focused", value: boolean): void;
  (e: "update:error", value: string | null): void;
  (e: "update:initial-value", value: string | number | null): void;
  (e: "input", value: string | number | null): void;
  (e: "change", value: string | number | null): void;
  (e: "blur", event: FocusEvent): void;
  (e: "focus", event: FocusEvent): void;
  (e: "click", event: MouseEvent): void;
  (e: "clear"): void;
  (e: "validation-error", error: string): void;
  (e: "validation-success"): void;
}

export interface UseTorqInputState {
  // refs (agora são computados para padrão stateless)
  id: string;
  internalValue: ComputedRef<string | number | null>;
  error: ComputedRef<string | null>;
  focused: ComputedRef<boolean>;
  initialValue: ComputedRef<string | number | null>;

  // computado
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
  classes: ComputedRef<string>;

  // métodos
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

// ==================== composable ====================

export function useTorqInput(
  props: UseTorqInputProps,
  emit: (event: string, ...args: unknown[]) => void,
): UseTorqInputState {
  // ===== estado controlado (stateless pattern) =====
  const id = props.id || generateId("torq-input");

  // Estados agora são computados a partir das props
  const internalValue = computed({
    get: () => props.modelValue ?? null,
    set: (value) => {
      emit("update:modelValue", value);
    },
  });

  const initialValue = computed({
    get: () => props.initialValue ?? props.modelValue ?? null,
    set: (value) => {
      emit("update:initial-value", value);
    },
  });

  const error = computed({
    get: () => props.error ?? null,
    set: (value) => {
      emit("update:error", value);
    },
  });

  const focused = computed({
    get: () => props.focused ?? false,
    set: (value) => {
      emit("update:focused", value);
    },
  });

  // ===== computed =====

  // valor para exibição
  const displayValue = computed(() => {
    if (internalValue.value === null || internalValue.value === undefined) {
      return "";
    }
    return String(internalValue.value);
  });

  // campo modificado
  const isDirty = computed(() => {
    return internalValue.value !== initialValue.value;
  });

  // campo não modificado
  const isPristine = computed(() => !isDirty.value);

  // campo válido
  const isValid = computed(() => !error.value);

  // campo inválido
  const isInvalid = computed(() => !!error.value);

  // campo obrigatório
  const isRequired = computed(() => props.required ?? false);

  // campo desabilitado
  const isDisabled = computed(() => props.disabled ?? false);

  // campo somente leitura
  const isReadonly = computed(() => props.readonly ?? false);

  // tem erro
  const hasError = computed(() => !!error.value);

  // variante computada
  const computedVariant = computed<InputVariant>(() => {
    if (error.value) return "error";
    return props.variant ?? "default";
  });

  // contagem de caracteres
  const characterCount = computed(() => displayValue.value.length);

  // mostrar botão de limpar
  const showClearButton = computed((): boolean => {
    return !!(props.clearable && !isDisabled.value && !isReadonly.value && displayValue.value);
  });

  // Classes CSS geradas pelo recipe (ponto único de verdade)
  const classes = computed(() =>
    inputRecipe(computedVariant.value, props.size || "md", isDisabled.value, isReadonly.value).join(
      " ",
    ),
  );

  // ===== métodos =====

  // validar valor
  async function validate(): Promise<boolean> {
    // limpar erro anterior
    emit("update:error", null);

    // validação de obrigatoriedade
    if (isRequired.value && !internalValue.value) {
      const errorMsg = "Campo obrigatório";
      emit("update:error", errorMsg);
      emit("validation-error", errorMsg);
      return false;
    }

    // validação de comprimento mínimo
    if (props.minlength && displayValue.value.length < props.minlength) {
      const errorMsg = `Mínimo de ${props.minlength} caracteres`;
      emit("update:error", errorMsg);
      emit("validation-error", errorMsg);
      return false;
    }

    // validação com zod schema
    if (props.zodSchema) {
      try {
        await props.zodSchema.parseAsync(internalValue.value);
        emit("validation-success");
        return true;
      } catch (err) {
        if (err instanceof z.ZodError) {
          const errorMsg = err.issues[0]?.message ?? "Erro de validação";
          emit("update:error", errorMsg);
          emit("validation-error", errorMsg);
          return false;
        }
      }
    }

    emit("validation-success");
    return true;
  }

  // resetar para valor inicial
  function reset(): void {
    emit("update:modelValue", initialValue.value);
    emit("update:error", null);
    emit("update:focused", false);
  }

  // definir erro manualmente
  function setError(message: string | null): void {
    emit("update:error", message);
    if (message) {
      emit("validation-error", message);
    }
  }

  // limpar erro
  function clearError(): void {
    emit("update:error", null);
  }

  // manipulador: input
  function handleInput(event: Event): void {
    const target = event.target as HTMLInputElement;
    let value: string | number | null = target.value;

    // converter para número se tipo = number
    if (props.type === "number" && value) {
      value = Number(value);
    }

    // emitir eventos
    emit("update:modelValue", value);
    emit("input", value);

    // validar se configurado
    if (props.validateOnInput) {
      validate();
    }
  }

  // manipulador: change
  function handleChange(event: Event): void {
    const target = event.target as HTMLInputElement;
    let value: string | number | null = target.value;

    if (props.type === "number" && value) {
      value = Number(value);
    }

    emit("change", value);
  }

  // manipulador: blur
  function handleBlur(event: FocusEvent): void {
    emit("update:focused", false);
    emit("blur", event);

    // validar se configurado
    if (props.validateOnBlur) {
      validate();
    }
  }

  // manipulador: focus
  function handleFocus(event: FocusEvent): void {
    emit("update:focused", true);
    emit("focus", event);
  }

  // manipulador: click
  function handleClick(event: MouseEvent): void {
    emit("click", event);
  }

  // manipulador: clear
  function handleClear(): void {
    emit("update:modelValue", null);
    emit("update:error", null);
    emit("clear");
  }

  // ===== retorno =====

  return {
    // refs
    id,
    internalValue,
    error,
    focused,
    initialValue,

    // computado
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
    classes,

    // métodos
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
