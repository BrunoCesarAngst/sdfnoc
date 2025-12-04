import { computed, ref, watch, type ComputedRef } from "vue";
import { generateId } from "@/utils/id-generator";
import { logger } from "@/utils/error/logger";

export type JsonEditorStatus = "empty" | "valid" | "invalid";

export interface UseTorqJsonEditorProps {
  modelValue?: string;
  value?: string;
  disabled?: boolean;
  readonly?: boolean;
  indent?: number;
  autoValidate?: boolean;
  validateDebounce?: number;
  /** Props controladas para tornar o componente stateless */
  initialValue?: string;
  error?: string | null;
  onUpdateInitialValue?: (value: string) => void;
  onUpdateError?: (value: string | null) => void;
}

export interface UseTorqJsonEditorEmits {
  (e: "update:modelValue", value: string): void;
  (e: "update:initial-value", value: string): void;
  (e: "update:error", value: string | null): void;
  (e: "input", value: string): void;
  (e: "change", value: string): void;
  (e: "validation-error", message: string): void;
  (e: "validation-success"): void;
  (e: "format", value: string): void;
  (e: "copy", value: string): void;
}

export interface UseTorqJsonEditorState {
  id: string;
  internalValue: ComputedRef<string>;
  initialValue: ComputedRef<string>;
  error: ComputedRef<string | null>;
  status: ComputedRef<JsonEditorStatus>;
  isDirty: ComputedRef<boolean>;
  isReadonly: ComputedRef<boolean>;
  isDisabled: ComputedRef<boolean>;
  lineCount: ComputedRef<number>;
  characterCount: ComputedRef<number>;
  parsedValue: ComputedRef<unknown | null>;
  handleInput(value: string): void;
  setValue(value: string, { emitUpdate }?: { emitUpdate?: boolean }): void;
  reset(): void;
  validate(): boolean;
  format(): boolean;
  copy(): Promise<boolean>;
  setError(message: string): void;
  clearError(emitSuccess?: boolean): void;
}

export function useTorqJsonEditor(
  props: UseTorqJsonEditorProps,
  emit: UseTorqJsonEditorEmits,
): UseTorqJsonEditorState {
  // ===== estado controlado (stateless pattern) =====
  const id = generateId("torq-json-editor");

  const initialValue = computed({
    get: () => props.initialValue ?? props.modelValue ?? props.value ?? "",
    set: (v) => {
      emit("update:initial-value", v);
      props.onUpdateInitialValue?.(v);
    },
  });

  const internalValue = computed({
    get: () => props.modelValue ?? props.value ?? "",
    set: (v) => emit("update:modelValue", v),
  });

  const error = computed({
    get: () => props.error ?? null,
    set: (v) => {
      emit("update:error", v);
      props.onUpdateError?.(v);
    },
  });

  const debounceTimer = ref<ReturnType<typeof setTimeout> | null>(null);

  // ===== computed =====
  const isReadonly = computed(() => !!props.readonly);
  const isDisabled = computed(() => !!props.disabled);

  const characterCount = computed(() => internalValue.value.length);

  const lineCount = computed(() => {
    if (!internalValue.value) return 1;
    return internalValue.value.split(/\r?\n/).length;
  });

  const parsedValue = computed(() => {
    if (!internalValue.value.trim()) return null;
    try {
      return JSON.parse(internalValue.value);
    } catch {
      return null;
    }
  });

  const status = computed<JsonEditorStatus>(() => {
    if (!internalValue.value.trim()) return "empty";
    return error.value ? "invalid" : "valid";
  });

  const isDirty = computed(() => internalValue.value !== initialValue.value);

  function scheduleValidation(): void {
    if (!props.autoValidate) return;
    if (debounceTimer.value !== null) {
      clearTimeout(debounceTimer.value);
    }
    const delay = props.validateDebounce ?? 250;
    if (delay <= 0) {
      validate();
      return;
    }
    debounceTimer.value = setTimeout(() => {
      validate();
    }, delay);
  }

  // ===== métodos =====
  function setValue(value: string, options: { emitUpdate?: boolean } = {}): void {
    if (options.emitUpdate) {
      emit("update:modelValue", value);
      emit("input", value);
      emit("change", value);
    }
    scheduleValidation();
  }

  function handleInput(value: string): void {
    setValue(value, { emitUpdate: true });
  }

  function reset(): void {
    emit("update:modelValue", initialValue.value);
    emit("input", initialValue.value);
    emit("change", initialValue.value);
    clearError(true);
  }

  function setError(message: string): void {
    props.onUpdateError?.(message);
    emit("validation-error", message);
  }

  function clearError(emitSuccess = false): void {
    const hadError = !!error.value;
    props.onUpdateError?.(null);
    if (emitSuccess || hadError) {
      emit("validation-success");
    }
  }

  function validate(): boolean {
    if (!internalValue.value.trim()) {
      clearError(true);
      return true;
    }

    try {
      JSON.parse(internalValue.value);
      clearError(true);
      return true;
    } catch (err) {
      setError((err as Error).message || "JSON inválido");
      return false;
    }
  }

  function format(): boolean {
    try {
      if (!internalValue.value.trim()) {
        clearError(true);
        emit("format", "");
        return true;
      }

      const parsed = JSON.parse(internalValue.value);
      const indent = Math.min(Math.max(Number(props.indent ?? 2), 0), 10);
      const formatted = JSON.stringify(parsed, null, indent || undefined);
      if (formatted !== internalValue.value) {
        emit("update:modelValue", formatted);
        emit("input", formatted);
        emit("change", formatted);
      }
      clearError(true);
      emit("format", formatted);
      return true;
    } catch (err) {
      setError((err as Error).message || "JSON inválido");
      return false;
    }
  }

  async function copy(): Promise<boolean> {
    const hasClipboard = typeof navigator !== "undefined" && !!navigator.clipboard;
    if (hasClipboard) {
      try {
        await navigator.clipboard?.writeText(internalValue.value ?? "");
        emit("copy", internalValue.value ?? "");
        return true;
      } catch (err) {
        logger.error("Falha ao copiar JSON", err instanceof Error ? err : new Error(String(err)));
      }
    }

    if (typeof document === "undefined") {
      return false;
    }

    try {
      const textarea = document.createElement("textarea");
      textarea.value = internalValue.value ?? "";
      textarea.setAttribute("readonly", "");
      textarea.style.position = "absolute";
      textarea.style.left = "-9999px";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      emit("copy", internalValue.value ?? "");
      return true;
    } catch (fallbackError) {
      logger.error(
        "Falha ao copiar JSON",
        fallbackError instanceof Error ? fallbackError : new Error(String(fallbackError)),
      );
      return false;
    }
  }

  // ===== retorno =====
  return {
    id,
    internalValue,
    initialValue,
    error,
    status,
    isDirty,
    isReadonly,
    isDisabled,
    lineCount,
    characterCount,
    parsedValue,
    handleInput,
    setValue,
    reset,
    validate,
    format,
    copy,
    setError,
    clearError,
  };
}
