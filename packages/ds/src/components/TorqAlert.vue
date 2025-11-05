<script setup lang="ts">
import TorqIcon from "./TorqIcon.vue";

const props = withDefaults(
  defineProps<{
    variant?: "info" | "success" | "warning" | "error";
    closable?: boolean;
  }>(),
  {
    variant: "info",
    closable: false,
  }
);

const { variant, closable } = props;

const emit = defineEmits<{
  close: [];
}>();

function handleClose() {
  emit("close");
}

const variantClasses = {
  info: "border-l-4",
  success: "border-l-4",
  warning: "border-l-4",
  error: "border-l-4",
};
</script>

<template>
  <div
    :data-testid="'torq-alert'"
    :class="['flex items-start gap-3 p-4 rounded-md', variantClasses[variant]]"
    :data-variant="variant"
    :role="variant === 'error' || variant === 'warning' ? 'alert' : 'status'"
    :aria-live="variant === 'error' || variant === 'warning' ? 'assertive' : 'polite'"
  >
    <div class="flex-1">
      <slot />
    </div>
    <button
      v-if="closable"
      class="text-current opacity-60 hover:opacity-100 transition-opacity"
      aria-label="Fechar"
      @click="handleClose"
    >
      <TorqIcon icon="mdi:close" size="16" :aria-hidden="true" />
    </button>
  </div>
</template>

<style scoped>
div[data-variant="info"] {
  background-color: var(--color-bg-secondary);
  color: var(--color-fg);
  border-left-color: var(--color-primary);
}

div[data-variant="success"] {
  background-color: var(--color-success-50);
  color: var(--color-success-700);
  border-left-color: var(--color-success);
}

div[data-variant="warning"] {
  background-color: var(--color-warning-50);
  color: var(--color-warning-700);
  border-left-color: var(--color-warning);
}

div[data-variant="error"] {
  background-color: var(--color-error-50);
  color: var(--color-error-700);
  border-left-color: var(--color-error);
}
</style>
