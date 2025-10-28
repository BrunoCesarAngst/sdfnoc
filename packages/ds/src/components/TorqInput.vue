<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    modelValue?: string;
    placeholder?: string;
    disabled?: boolean;
    error?: boolean;
    size?: "sm" | "md" | "lg";
  }>(),
  {
    modelValue: "",
    placeholder: "",
    disabled: false,
    error: false,
    size: "md",
  }
);

const { modelValue, placeholder, disabled, error, size } = props;

const emit = defineEmits<{
  "update:modelValue": [value: string];
}>();

function handleInput(e: Event) {
  const target = e.target as HTMLInputElement;
  emit("update:modelValue", target.value);
}

const sizeClasses = {
  sm: "px-3 py-1_5 text-sm",
  md: "px-4 py-2 text-base",
  lg: "px-6 py-3 text-lg",
};
</script>

<template>
  <input
    :value="modelValue"
    :placeholder="placeholder"
    :disabled="disabled"
    :class="[
      'w-full rounded-md border transition-colors',
      'focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
      'disabled:opacity-50 disabled:pointer-events-none',
      sizeClasses[size],
    ]"
    :data-error="error || undefined"
    @input="handleInput"
  />
</template>

<style scoped>
input {
  background-color: var(--color-bg);
  color: var(--color-fg);
  border-color: var(--color-border);
}

input:focus {
  border-color: var(--color-primary);
  ring-color: var(--color-primary);
}

input[data-error="true"] {
  border-color: var(--color-error);
}

input[data-error="true"]:focus {
  ring-color: var(--color-error);
}

input::placeholder {
  color: var(--color-fg-tertiary);
}
</style>
