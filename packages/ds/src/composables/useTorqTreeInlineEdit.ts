import { ref, watch, nextTick, type Ref } from "vue";

export interface UseTorqTreeInlineEditOptions {
  /** Valor inicial */
  initialValue: string;
  /** Validador customizado (retorna true/string de erro) */
  validator?: (value: string) => boolean | string;
  /** Callback ao salvar */
  onSave?: (value: string) => void | Promise<void>;
  /** Callback ao cancelar */
  onCancel?: () => void;
}

export interface UseTorqTreeInlineEditReturn {
  /** Se está em modo de edição */
  isEditing: Ref<boolean>;
  /** Valor sendo editado */
  editingValue: Ref<string>;
  /** Mensagem de erro (se houver) */
  error: Ref<string | null>;
  /** Inicia edição */
  startEdit: () => void;
  /** Salva edição */
  saveEdit: () => Promise<void>;
  /** Cancela edição */
  cancelEdit: () => void;
}

/**
 * Composable para edição inline de labels em TreeView
 * Gerencia estados de edição, validação e callbacks
 */
export function useTorqTreeInlineEdit(
  options: UseTorqTreeInlineEditOptions,
): UseTorqTreeInlineEditReturn {
  const { initialValue, validator, onSave, onCancel } = options;

  const isEditing = ref(false);
  const editingValue = ref(initialValue);
  const error = ref<string | null>(null);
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

  /**
   * Inicia modo de edição
   */
  function startEdit(): void {
    isEditing.value = true;
    error.value = null;
    editingValue.value = initialValue;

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

  /**
   * Salva edição
   */
  async function saveEdit(): Promise<void> {
    const value = editingValue.value.trim();
    const validation = validate(value);

    if (!validation.valid) {
      error.value = validation.message;
      return;
    }

    error.value = null;

    try {
      if (onSave) {
        await onSave(value);
      }
      isEditing.value = false;
    } catch (err) {
      error.value = err instanceof Error ? err.message : "Erro ao salvar";
    }
  }

  /**
   * Cancela edição
   */
  function cancelEdit(): void {
    isEditing.value = false;
    editingValue.value = initialValue;
    error.value = null;

    if (onCancel) {
      onCancel();
    }
  }

  // Sincronizar initialValue quando mudar
  watch(
    () => initialValue,
    (newValue) => {
      if (!isEditing.value) {
        editingValue.value = newValue;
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
