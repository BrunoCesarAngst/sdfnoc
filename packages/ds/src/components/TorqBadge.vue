<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    variant?: "default" | "primary" | "success" | "warning" | "error" | "info";
    size?: "sm" | "md" | "lg";
  }>(),
  {
    variant: "default",
    size: "md",
  }
);

const { variant, size } = props;

const sizeClasses = {
  sm: "px-2 py-0.5 text-xs",
  md: "px-3 py-1 text-sm",
  lg: "px-4 py-1.5 text-base",
};
</script>

<template>
  <span
    :class="[
      'inline-flex items-center rounded-full font-medium',
      sizeClasses[size],
    ]"
    :data-variant="variant"
  >
    <slot />
  </span>
</template>

<style scoped>
span[data-variant="default"] {
  background-color: var(--color-gray-100);
  color: var(--color-gray-700);
}

span[data-variant="primary"] {
  background-color: var(--color-brand-100);
  color: var(--color-brand-700);
}

span[data-variant="success"] {
  background-color: var(--color-success-50);
  color: var(--color-success-700);
}

span[data-variant="warning"] {
  background-color: var(--color-warning-50);
  color: var(--color-warning-700);
}

span[data-variant="error"] {
  background-color: var(--color-error-50);
  color: var(--color-error-700);
}

span[data-variant="info"] {
  background-color: var(--color-brand-50);
  color: var(--color-brand-600);
}
</style>
