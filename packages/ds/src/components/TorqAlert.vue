<script setup lang="ts">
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
  info: "bg-bg-secondary text-fg border-l-4 border-l-primary",
  success: "bg-success-50 text-success-700 border-l-4 border-l-success",
  warning: "bg-warning-50 text-warning-700 border-l-4 border-l-warning",
  error: "bg-error-50 text-error-700 border-l-4 border-l-error",
};
</script>

<template>
  <div
    :class="['flex items-start gap-3 p-4 rounded-md', variantClasses[variant]]"
  >
    <div class="flex-1">
      <slot />
    </div>
    <button
      v-if="closable"
      @click="handleClose"
      class="text-current opacity-60 hover:opacity-100 transition-opacity"
      aria-label="Fechar"
    >
      <svg
        class="w-4 h-4"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M6 18L18 6M6 6l12 12"
        />
      </svg>
    </button>
  </div>
</template>
