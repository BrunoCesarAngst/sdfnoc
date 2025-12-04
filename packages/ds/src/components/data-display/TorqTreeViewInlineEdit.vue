<script setup lang="ts">
import { ref, computed, watch, nextTick, onMounted } from "vue";
import {
  useTorqTreeInlineEdit,
  type UseTorqTreeInlineEditOptions,
} from "@/composables/data-display/useTorqTreeInlineEdit";
import { inputRecipe } from "@/recipes/form/input";

defineOptions({
  name: "TorqTreeViewInlineEdit",
  inheritAttrs: false,
});

export interface TorqTreeViewInlineEditProps {
  /** Valor atual */
  value: string;
  /** Placeholder */
  placeholder?: string;
  /** Se é multiline (textarea) */
  multiline?: boolean;
  /** Tamanho máximo de caracteres */
  maxLength?: number;
  /** Validar ao perder foco */
  validateOnBlur?: boolean;
  /** Validador customizado */
  validator?: (value: string) => boolean | string;
  /** Classe CSS adicional */
  class?: string;
}

const props = withDefaults(defineProps<TorqTreeViewInlineEditProps>(), {
  placeholder: "",
  multiline: false,
  maxLength: undefined,
  validateOnBlur: true,
  validator: undefined,
  class: "",
});

const emit = defineEmits<{
  save: [value: string];
  cancel: [];
  validate: [isValid: boolean, message?: string];
}>();

// Configurar composable
const options: UseTorqTreeInlineEditOptions = {
  initialValue: props.value,
  validator: props.validator,
  onSave: (value) => {
    emit("save", value);
  },
  onCancel: () => {
    emit("cancel");
  },
};

const { isEditing, editingValue, error, startEdit, saveEdit, cancelEdit } =
  useTorqTreeInlineEdit(options);

// Refs para elementos
const inputElementRef = ref<HTMLInputElement | HTMLTextAreaElement | null>(null);

// Sincronizar value externo
watch(
  () => props.value,
  (newValue) => {
    if (!isEditing.value) {
      editingValue.value = newValue;
    }
  },
);

// Auto-focus e select ao iniciar edição
watch(isEditing, (editing) => {
  if (editing) {
    nextTick(() => {
      if (inputElementRef.value) {
        inputElementRef.value.focus();
        inputElementRef.value.select();
      }
    });
  }
});

// Auto-resize para textarea
const textareaRef = ref<HTMLTextAreaElement | null>(null);
const autoResize = () => {
  if (textareaRef.value && props.multiline) {
    textareaRef.value.style.height = "auto";
    textareaRef.value.style.height = `${textareaRef.value.scrollHeight}px`;
  }
};

watch(editingValue, () => {
  if (props.multiline) {
    nextTick(autoResize);
  }
});

// Handler de teclado
function handleKeydown(event: KeyboardEvent): void {
  if (props.multiline) {
    // Multiline: Ctrl+Enter salva, Escape cancela
    if (event.ctrlKey && event.key === "Enter") {
      event.preventDefault();
      saveEdit();
    } else if (event.key === "Escape") {
      event.preventDefault();
      cancelEdit();
    }
  } else {
    // Single-line: Enter salva, Escape cancela
    if (event.key === "Enter") {
      event.preventDefault();
      saveEdit();
    } else if (event.key === "Escape") {
      event.preventDefault();
      cancelEdit();
    }
  }
}

// Handler de blur
function handleBlur(): void {
  if (props.validateOnBlur && isEditing.value) {
    const validation = props.validator ? props.validator(editingValue.value) : true;

    if (validation === true) {
      saveEdit();
    } else {
      // Manter em modo de edição se houver erro
      // O usuário pode corrigir ou pressionar Escape para cancelar
    }
  }
}

// Classes do input - usa inputRecipe (ponto único de verdade)
const inputClasses = computed(() => {
  const recipeClasses = inputRecipe(
    error.value ? "error" : "default",
    "sm", // tamanho pequeno para inline edit
    false, // não disabled
    false, // não readonly
  );

  // Classes adicionais específicas para inline edit (padding menor)
  const inlineEditClasses = ["px-2", "py-1"];

  return [...recipeClasses, ...inlineEditClasses, props.class].join(" ");
});

// Iniciar edição ao montar se necessário
onMounted(() => {
  // Não iniciar automaticamente, esperar chamada explícita de startEdit
  // Mas podemos expor o método se necessário
});

// Expor métodos
defineExpose({
  startEdit,
  saveEdit,
  cancelEdit,
  isEditing,
});
</script>

<template>
  <div class="torq-tree-inline-edit">
    <!-- Input single-line -->
    <input
      v-if="!multiline"
      ref="inputElementRef"
      v-model="editingValue"
      :class="inputClasses"
      :placeholder="placeholder"
      :maxlength="maxLength"
      data-testid="torq-tree-inline-edit-input"
      @keydown="handleKeydown"
      @blur="handleBlur"
    />

    <!-- Textarea multiline -->
    <textarea
      v-else
      ref="textareaRef"
      v-model="editingValue"
      :class="inputClasses"
      :placeholder="placeholder"
      :maxlength="maxLength"
      rows="3"
      data-testid="torq-tree-inline-edit-textarea"
      @keydown="handleKeydown"
      @blur="handleBlur"
      @input="autoResize"
    />

    <!-- Mensagem de erro -->
    <div
      v-if="error"
      class="text-danger-600 dark:text-danger-400 mt-1 text-xs"
      data-testid="torq-tree-inline-edit-error"
    >
      {{ error }}
    </div>
  </div>
</template>

<style scoped>
.torq-tree-inline-edit {
  min-width: 200px;
}
</style>
