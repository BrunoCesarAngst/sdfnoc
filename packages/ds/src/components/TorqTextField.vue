<script setup lang="ts">
import { computed, ref, watch } from "vue";
import TorqInput from "./TorqInput.vue";
import TorqIcon from "./TorqIcon.vue";
import { useTorqTextField, type UseTorqTextFieldProps } from "../composables/useTorqTextField";
import type { InputVariant } from "../composables/useTorqInput";

export interface TorqTextFieldProps extends UseTorqTextFieldProps {
  /** Tipo do input HTML */
  type?: "text" | "email" | "tel" | "url" | "password" | "search";
  /** Tamanho do input */
  size?: "sm" | "md" | "lg";
  /** Nome do campo */
  name?: string;
  /** ID do campo */
  id?: string;
  /** Autocompletar */
  autocomplete?: string;
  /** Autofocus */
  autofocus?: boolean;
}

const props = withDefaults(defineProps<TorqTextFieldProps>(), {
  value: "",
  habilitado: true,
  readonly: false,
  label: "",
  name: "",
  id: "",
  autocomplete: "",
  persistentHint: false,
  type: "text",
  size: "md",
  validateOnBlur: true,
  validateOnInput: false,
  showDirty: false,
  variant: "default",
});

const emit = defineEmits<{
  (e: "update:modelValue", v: string | number | null): void;
  (e: "input", v: string | number | null): void;
  (e: "change", v: string | number | null): void;
  (e: "alterouCampoRegras", v: string | number | null, atributo: unknown): void;
  (e: "click", event?: MouseEvent): void;
  (e: "clear", event?: MouseEvent): void;
  (e: "blur", event?: Event): void;
  (e: "focus", event?: Event): void;
  (e: "validation-error", error: string): void;
  (e: "validation-success"): void;
}>();

// refs
const inputRef = ref<InstanceType<typeof TorqInput>>();

// lógica headless (gerenciamento de estado)
const state = useTorqTextField(props, () => {
  // eventos já são tratados pelos manipuladores abaixo
});

// computado
const inputType = computed(() => {
  if (props.numero || props.decimal) return "text";
  return props.type || "text";
});

const inputVariant = computed((): InputVariant => {
  if (state.error.value) return "error";
  if (state.computedVariant.value === "danger") return "error";
  if (state.computedVariant.value === "warning") return "warning";
  if (state.computedVariant.value === "success") return "success";
  return "default";
});

// Classes do container - simplificado (o input interno já usa recipe)
const containerClasses = computed(() => {
  const base = [
    "relative",
    "flex",
    "items-center",
    "rounded-md",
    "border",
    "bg-white",
    "dark:bg-gray-800",
    "transition-all",
    "duration-200",
  ];

  const sizes = {
    sm: "h-8",
    md: "h-10",
    lg: "h-12",
  };

  const variants: Record<InputVariant, string[]> = {
    default: [
      "border-gray-300",
      "dark:border-gray-600",
      "focus-within:border-primary-500",
      "dark:focus-within:border-primary-400",
      "focus-within:ring-2",
      "focus-within:ring-primary-300",
      "dark:focus-within:ring-primary-800",
    ],
    success: [
      "border-success-500",
      "dark:border-success-400",
      "ring-2",
      "ring-success-300",
      "dark:ring-success-800",
    ],
    warning: [
      "border-warning-500",
      "dark:border-warning-400",
      "ring-2",
      "ring-warning-300",
      "dark:ring-warning-800",
    ],
    error: [
      "border-danger-600",
      "dark:border-danger-500",
      "ring-2",
      "ring-danger-300",
      "dark:ring-danger-800",
    ],
  };

  const disabled = state.isDisabled.value
    ? ["bg-gray-50", "dark:bg-gray-800", "cursor-not-allowed"]
    : [];

  return [...base, sizes[props.size], ...variants[inputVariant.value], ...disabled];
});

// observar prop modelValue
watch(
  () => props.modelValue,
  (newVal) => {
    if (newVal !== undefined && newVal !== state.internalValue.value) {
      state.internalValue.value = newVal;
    }
  },
);

// manipuladores
function handleUpdate(value: string | number | null) {
  state.internalValue.value = value;
  emit("update:modelValue", value);
}

function handleInput(value: string | number | null) {
  state.handleInput({ target: { value } } as any);
  emit("input", value);
}

function handleChange(value: string | number | null) {
  state.handleChange();
  emit("change", value);
  if (props.atributoRegras) {
    emit("alterouCampoRegras", value, props.atributoRegras);
  }
}

function handleBlur(event: Event) {
  state.handleBlur(event as FocusEvent);
  emit("blur", event);
}

function handleFocus(event: Event) {
  state.handleFocus(event as FocusEvent);
  emit("focus", event);
}

function handleClick(event: MouseEvent) {
  state.handleClick(event);
  emit("click", event);
}

function handleClear() {
  state.handleClear();
  emit("clear");
}

function handleValidationError(error: string) {
  state.setError(error);
  emit("validation-error", error);
}

function handleValidationSuccess() {
  state.clearError();
  emit("validation-success");
}

// expor métodos
defineExpose({
  validate: state.validate,
  reset: state.reset,
  setError: state.setError,
  setWarning: state.setWarning,
  clearError: state.clearError,
  clearWarning: state.clearWarning,
  focus: () => inputRef.value?.focus(),
  blur: () => inputRef.value?.blur(),
});
</script>

<template>
  <div
    v-if="state.visible.value"
    class="w-full"
    data-testid="torq-textfield-wrapper"
  >
    <!-- Label -->
    <div class="mb-1">
      <label
        v-if="label"
        :for="state.id"
        class="text-fg mb-1 block text-sm font-medium"
      >
        {{ label }}
        <span
          v-if="state.isRequired.value"
          class="text-danger-600"
          >*</span
        >
      </label>
    </div>

    <!-- Input Container com Prefix/Suffix/Clear -->
    <div
      :class="containerClasses"
      data-testid="torq-textfield-container"
    >
      <!-- Prefix -->
      <span
        v-if="prefix"
        class="flex items-center px-2 text-sm text-gray-600 select-none"
      >
        {{ prefix }}
      </span>

      <!-- TorqInput Base (Átomo) -->
      <TorqInput
        :id="state.id"
        ref="inputRef"
        v-model="state.internalValue.value"
        :type="inputType"
        :placeholder="hint"
        :disabled="state.isDisabled.value"
        :readonly="state.isReadonly.value"
        :required="state.isRequired.value"
        :variant="inputVariant"
        :size="size"
        :maxlength="maxlength"
        :minlength="minlength"
        :autocomplete="autocomplete"
        :autofocus="autofocus"
        :name="name"
        :validate-on-blur="validateOnBlur"
        :validate-on-input="validateOnInput"
        :aria-describedby="
          state.error.value
            ? `${state.id}-error`
            : state.warning.value
              ? `${state.id}-warning`
              : persistentHint && hint
                ? `${state.id}-hint`
                : undefined
        "
        class="flex-1 border-none focus:ring-0"
        data-testid="torq-textfield-input"
        @update:model-value="handleUpdate"
        @input="handleInput"
        @change="handleChange"
        @blur="handleBlur"
        @focus="handleFocus"
        @click="handleClick"
        @clear="handleClear"
        @validation-error="handleValidationError"
        @validation-success="handleValidationSuccess"
      />

      <!-- Suffix -->
      <span
        v-if="suffix"
        class="flex items-center px-2 text-sm text-gray-600 select-none"
      >
        {{ suffix }}
      </span>

      <!-- Clear Button -->
      <button
        v-if="state.showClearButton.value"
        type="button"
        class="mr-2 flex h-6 w-6 cursor-pointer items-center justify-center rounded border-none bg-transparent p-0 text-gray-600 transition-all hover:bg-gray-100 hover:text-gray-800 active:bg-gray-200"
        data-testid="torq-textfield-clear"
        aria-label="Limpar campo"
        @click="handleClear"
      >
        <TorqIcon
          icon="mdi:close"
          size="16"
          :aria-hidden="true"
        />
      </button>
    </div>

    <!-- Error Message -->
    <div
      v-if="state.error.value"
      class="mt-1"
    >
      <p
        :id="`${state.id}-error`"
        class="text-danger-700 flex items-start gap-1 text-xs"
        data-testid="torq-textfield-error"
      >
        <TorqIcon
          icon="mdi:alert-circle"
          size="14"
          class="mt-0.5 flex-shrink-0"
          :aria-hidden="true"
        />
        <span>{{ state.error.value }}</span>
      </p>
    </div>

    <!-- Warning Message -->
    <div
      v-if="state.warning.value && !state.error.value"
      class="mt-1"
    >
      <p
        :id="`${state.id}-warning`"
        class="text-warning-700 flex items-start gap-1 text-xs"
        data-testid="torq-textfield-warning"
      >
        <TorqIcon
          icon="mdi:alert"
          size="14"
          class="mt-0.5 flex-shrink-0"
          :aria-hidden="true"
        />
        <span>{{ state.warning.value }}</span>
      </p>
    </div>

    <!-- Persistent Hint -->
    <div
      v-if="persistentHint && hint && !state.error.value && !state.warning.value"
      class="mt-1"
    >
      <p
        :id="`${state.id}-hint`"
        class="text-xs text-gray-500"
        data-testid="torq-textfield-hint"
      >
        {{ hint }}
      </p>
    </div>

    <!-- Character Count -->
    <div
      v-if="state.showCharacterCount.value"
      class="mt-1 text-right"
    >
      <span
        class="text-xs text-gray-500"
        data-testid="torq-textfield-character-count"
      >
        {{ state.characterCount.value }} / {{ maxlength }}
      </span>
    </div>
  </div>
</template>
