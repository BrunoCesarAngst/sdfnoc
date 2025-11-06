<script setup lang="ts">
import { ref, computed, useAttrs } from "vue";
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
  emit(event as any, ...(args as [any]));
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

// classes do input (100% tailwind)
const inputClasses = computed(() => {
  const baseClasses = [
    "w-full",
    "rounded-md",
    "border",
    "bg-white",
    "text-gray-900",
    "placeholder:text-gray-400",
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
    default: ["border-gray-300", "focus:border-primary-500", "focus:ring-primary-300"],
    success: ["border-success-500", "focus:border-success-500", "focus:ring-success-300"],
    warning: ["border-warning-500", "focus:border-warning-500", "focus:ring-warning-300"],
    error: ["error", "border-danger-600", "focus:border-danger-600", "focus:ring-danger-300"],
  };

  const disabledClasses = state.isDisabled.value ? ["bg-gray-50"] : [];

  return [
    ...baseClasses,
    sizeClasses[props.size],
    ...variantClasses[state.computedVariant.value],
    ...disabledClasses,
  ];
});

// expor métodos
defineExpose({
  ...state,
  focus: () => inputRef.value?.focus(),
  blur: () => inputRef.value?.blur(),
});
</script>

<template>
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
    :role="inputRole"
    :class="inputClasses"
    :data-testid="testId"
    v-bind="filteredAttrs"
    @input="state.handleInput"
    @change="state.handleChange"
    @blur="state.handleBlur"
    @focus="state.handleFocus"
    @click="state.handleClick"
  />
</template>
