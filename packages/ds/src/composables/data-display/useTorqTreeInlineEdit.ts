import { ref, computed, watch, nextTick, type ComputedRef } from "vue";

export interface UseTorqTreeInlineEditOptions {
  initialValue: string;
  validator?: (value: string) => boolean | string;
  onSave?: (value: string) => void | Promise<void>;
  onCancel?: () => void;
  /** Props controladas para tornar o componente stateless */
  isEditing?: boolean;
  editingValue?: string;
  error?: string | null;
  onUpdateIsEditing?: (value: boolean) => void;
  onUpdateEditingValue?: (value: string) => void;
  onUpdateError?: (value: string | null) => void;
}

export interface UseTorqTreeInlineEditReturn {
  isEditing: ComputedRef<boolean>;
  editingValue: ComputedRef<string>;
  error: ComputedRef<string | null>;
  startEdit: () => void;
  saveEdit: () => Promise<void>;
  cancelEdit: () => void;
}

/**
 * Composable para edição inline de labels em TreeView
 * Gerencia estados de edição, validação e callbacks
 */
export function useTorqTreeInlineEdit(
  options: UseTorqTreeInlineEditOptions,
): UseTorqTreeInlineEditReturn {
  const { initialValue, validator, onSave, onCancel, onUpdateIsEditing, onUpdateEditingValue, onUpdateError } = options;

  // ===== estado controlado (stateless pattern) =====
  const isEditing = computed({
    get: () => options.isEditing ?? false,
    set: (v) => onUpdateIsEditing?.(v),
  });

  const editingValue = computed({
    get: () => options.editingValue ?? initialValue,
    set: (v) => onUpdateEditingValue?.(v),
  });

  const error = computed({
    get: () => options.error ?? null,
    set: (v) => onUpdateError?.(v),
  });

  const inputRef = ref<HTMLElement | null>(null);

  /**
   * Valida o valor atual
   */
  function validate(value: string): { valid: boolean; message: string | null } {
    if (!validator) {
      return { valid: true, message: null };
    }

    const result = validator(value);

    if (result === true) {
      return { valid: true, message: null };
    }

    if (typeof result === "string") {
      return { valid: false, message: result };
    }

    return { valid: false, message: "Valor inválido" };
  }

  // ===== métodos =====
  function startEdit(): void {
    onUpdateIsEditing?.(true);
    onUpdateError?.(null);
    onUpdateEditingValue?.(initialValue);

    // Auto-focus no input após próximo tick
    nextTick(() => {
      if (inputRef.value) {
        if (
          inputRef.value instanceof HTMLInputElement ||
          inputRef.value instanceof HTMLTextAreaElement
        ) {
          inputRef.value.focus();
          inputRef.value.select();
        }
      }
    });
  }

  async function saveEdit(): Promise<void> {
    const value = editingValue.value.trim();
    const validation = validate(value);

    if (!validation.valid) {
      onUpdateError?.(validation.message);
      return;
    }

    onUpdateError?.(null);

    try {
      if (onSave) {
        await onSave(value);
      }
      onUpdateIsEditing?.(false);
    } catch (err) {
      const errorMsg = err instanceof Error ? err.message : "Erro ao salvar";
      onUpdateError?.(errorMsg);
    }
  }

  function cancelEdit(): void {
    onUpdateIsEditing?.(false);
    onUpdateEditingValue?.(initialValue);
    onUpdateError?.(null);

    if (onCancel) {
      onCancel();
    }
  }

  // Sincronizar initialValue quando mudar
  watch(
    () => initialValue,
    (newValue) => {
      if (!isEditing.value) {
        onUpdateEditingValue?.(newValue);
      }
    },
  );

  return {
    isEditing,
    editingValue,
    error,
    startEdit,
    saveEdit,
    cancelEdit,
    // Expor ref para uso no componente
    inputRef: inputRef as Ref<HTMLElement | null>,
  };
}
