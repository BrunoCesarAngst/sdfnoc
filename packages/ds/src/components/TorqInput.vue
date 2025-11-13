<script setup lang="ts">
import { ref, computed, useAttrs } from "vue";
import TorqIcon from "./TorqIcon.vue";
import { useTorqInput, type UseTorqInputProps } from "../composables/useTorqInput";

defineOptions({
  name: "TorqInput",
  inheritAttrs: false,
});

export interface TorqInputProps extends UseTorqInputProps {}

const props = withDefaults(defineProps<TorqInputProps>(), {
  type: "text",
  variant: "default",
  size: "md",
  disabled: false,
  readonly: false,
  required: false,
  validateOnBlur: true,
  validateOnInput: false,
  label: undefined,
});

const emit = defineEmits<{
  "update:modelValue": [value: string | number | null];
  input: [value: string | number | null];
  change: [value: string | number | null];
  blur: [event: FocusEvent];
  focus: [event: FocusEvent];
  click: [event: MouseEvent];
  clear: [];
  "validation-error": [error: string];
  "validation-success": [];
}>();

// lógica headless
const state = useTorqInput(props, (event: string, ...args: unknown[]) => {
  // Type-safe emit
  if (
    event === "update:modelValue" &&
    (typeof args[0] === "string" || typeof args[0] === "number" || args[0] === null)
  ) {
    emit("update:modelValue", args[0]);
  } else if (
    event === "input" &&
    (typeof args[0] === "string" || typeof args[0] === "number" || args[0] === null)
  ) {
    emit("input", args[0]);
  } else if (
    event === "change" &&
    (typeof args[0] === "string" || typeof args[0] === "number" || args[0] === null)
  ) {
    emit("change", args[0]);
  } else if (event === "blur" && args[0] instanceof FocusEvent) {
    emit("blur", args[0]);
  } else if (event === "focus" && args[0] instanceof FocusEvent) {
    emit("focus", args[0]);
  } else if (event === "click" && args[0] instanceof MouseEvent) {
    emit("click", args[0]);
  } else if (event === "clear") {
    emit("clear");
  } else if (event === "validation-error" && typeof args[0] === "string") {
    emit("validation-error", args[0]);
  } else if (event === "validation-success") {
    emit("validation-success");
  }
});

// ref do input
const inputRef = ref<HTMLInputElement | null>(null);

// id único se não fornecido
const id = computed(() => props.id || state.id);

// atributos que não são props (para passar ao input)
const attrs = useAttrs();

// data testid: usa o passado via $attrs ou fallback para "torq-input"
const testId = computed(() => {
  return (attrs["data-testid"] as string) || "torq-input";
});

// role para acessibilidade: textbox para tipos de texto, undefined para outros
const inputRole = computed(() => {
  const textboxTypes = ["text", "email", "tel", "url", "search", "password"];
  return textboxTypes.includes(props.type) ? "textbox" : undefined;
});

// atributos filtrados (remove data-testid pois será usado explicitamente)
const filteredAttrs = computed(() => {
  const result = { ...attrs } as Record<string, unknown>;
  delete result["data-testid"];
  return result;
});

// aria-describedby: garante que seja sempre string | undefined
const ariaDescribedBy = computed((): string | undefined => {
  const fromAttrs = attrs["aria-describedby"];
  // Garante que o valor seja string ou undefined, nunca objeto vazio
  if (typeof fromAttrs === "string" && fromAttrs.length > 0) {
    return fromAttrs;
  }
  return state.hasError.value ? `${id.value}-error` : undefined;
});

// mostrar label apenas quando há foco ou valor
const showLabel = computed(() => {
  if (!props.label) return false;
  // Mostra o label se o campo está focado ou se tem valor
  return state.focused.value || !!state.displayValue.value;
});

// classes do input (100% tailwind)
const inputClasses = computed(() => {
  const baseClasses = [
    "w-full",
    "rounded-md",
    "border-2",
    "bg-white",
    "dark:bg-gray-800",
    "text-gray-900",
    "dark:!text-white",
    "placeholder:text-gray-400",
    "dark:placeholder:text-gray-400",
    "transition-all",
    "duration-200",
    "outline-none",
    "focus:ring-2",
    "focus:ring-offset-1",
    "disabled:opacity-50",
    "disabled:cursor-not-allowed",
    "readonly:cursor-default",
  ];

  const sizeClasses = {
    sm: "px-3 py-1.5 text-sm h-8",
    md: "px-4 py-2 text-base h-10",
    lg: "px-6 py-3 text-lg h-12",
  };

  const variantClasses = {
    default: [
      "border-gray-300",
      "dark:border-gray-600",
      "focus:border-primary-500",
      "dark:focus:border-primary-400",
      "focus:ring-primary-300",
      "dark:focus:ring-primary-800",
    ],
    success: [
      "border-success-500",
      "dark:border-success-400",
      "bg-success-50",
      "dark:bg-gray-800",
      "focus:border-success-600",
      "dark:focus:border-success-400",
      "focus:ring-success-300",
      "dark:focus:ring-success-800",
    ],
    warning: [
      "border-warning-500",
      "dark:border-warning-400",
      "bg-warning-50",
      "dark:bg-gray-800",
      "focus:border-warning-600",
      "dark:focus:border-warning-400",
      "focus:ring-warning-300",
      "dark:focus:ring-warning-800",
    ],
    error: [
      "border-danger-600",
      "dark:border-danger-500",
      "bg-danger-50",
      "dark:bg-gray-800",
      "focus:border-danger-700",
      "dark:focus:border-danger-500",
      "focus:ring-danger-300",
      "dark:focus:ring-danger-800",
    ],
  };

  const disabledClasses = state.isDisabled.value
    ? ["bg-gray-50", "dark:bg-gray-800"]
    : [];

  return [
    ...baseClasses,
    sizeClasses[props.size],
    ...variantClasses[state.computedVariant.value],
    ...disabledClasses,
  ];
});

// Ícone para cada variante
const variantIcon = computed(() => {
  switch (state.computedVariant.value) {
    case "success":
      return "mdi:check-circle";
    case "warning":
      return "mdi:alert";
    case "error":
      return "mdi:alert-circle";
    default:
      return null;
  }
});

const variantIconColor = computed(() => {
  switch (state.computedVariant.value) {
    case "success":
      return "text-success-600 dark:text-success-400";
    case "warning":
      return "text-warning-600 dark:text-warning-400";
    case "error":
      return "text-danger-600 dark:text-danger-400";
    default:
      return "";
  }
});



// expor métodos
defineExpose({
  ...state,
  focus: () => inputRef.value?.focus(),
  blur: () => inputRef.value?.blur(),
});
</script>

<template>
  <div class="w-full" data-testid="torq-input-wrapper">
    <!-- Label - aparece quando há foco ou valor -->
    <label
      v-if="showLabel"
      :for="id"
      class="block text-sm font-medium text-gray-900 dark:text-gray-100 mb-1 transition-opacity duration-200"
    >
      {{ label }}
      <span v-if="state.isRequired.value" class="text-danger-600">*</span>
    </label>

    <!-- Input Container com Ícone -->
    <div class="relative">
      <!-- Input -->
      <input
        :id="id"
        ref="inputRef"
        :type="type"
        :value="state.displayValue.value"
        :placeholder="placeholder"
        :disabled="state.isDisabled.value"
        :readonly="state.isReadonly.value"
        :required="state.isRequired.value"
        :maxlength="maxlength"
        :minlength="minlength"
        :name="name"
        :autocomplete="autocomplete"
        :autofocus="autofocus"
        :aria-invalid="
          state.hasError.value || state.computedVariant.value === 'error' ? 'true' : 'false'
        "
        :aria-required="state.isRequired.value"
        :aria-readonly="state.isReadonly.value ? 'true' : undefined"
        :aria-disabled="state.isDisabled.value ? 'true' : undefined"
        :aria-describedby="ariaDescribedBy"
        :aria-label="label || undefined"
        :role="inputRole"
        :class="[
          inputClasses,
          variantIcon ? 'pr-10' : '',
        ]"
        :data-testid="testId"
        v-bind="filteredAttrs"
        @input="state.handleInput"
        @change="state.handleChange"
        @blur="state.handleBlur"
        @focus="state.handleFocus"
        @click="state.handleClick"
      />

      <!-- Ícone de Variante -->
      <div
        v-if="variantIcon && !state.isDisabled.value"
        class="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
        :class="variantIconColor"
      >
        <TorqIcon :icon="variantIcon" size="20" />
      </div>
    </div>

    <!-- Error message -->
    <p
      v-if="state.hasError.value"
      :id="`${id}-error`"
      class="mt-1 text-sm text-danger-600 dark:text-danger-400 flex items-center gap-1"
      data-testid="torq-input-error"
    >
      <TorqIcon icon="mdi:alert-circle" size="16" class="flex-shrink-0" />
      <span>{{ state.error.value }}</span>
    </p>
  </div>
</template>
