<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    variant?: "primary" | "secondary" | "ghost" | "danger";
    size?: "sm" | "md" | "lg";
    disabled?: boolean;
  }>(),
  {
    variant: "primary",
    size: "md",
    disabled: false,
  }
);

const { variant, size, disabled } = props;

const emit = defineEmits<{
  click: [MouseEvent];
}>();

function onClick(e: MouseEvent) {
  if (!props.disabled) emit("click", e);
}

const sizeClasses = {
  sm: "px-3 py-1_5 text-sm",
  md: "px-4 py-2 text-base",
  lg: "px-6 py-3 text-lg",
};

const variantClasses = {
  primary:
    "bg-primary text-white hover:bg-primary-hover active:bg-primary-active",
  secondary:
    "bg-bg-secondary text-fg border border-border hover:bg-bg-tertiary",
  ghost: "bg-transparent text-fg hover:bg-bg-secondary",
  danger: "bg-error text-white hover:bg-error-700",
};
</script>

<template>
  <button
    :class="[
      'inline-flex items-center justify-center rounded-md font-medium transition-colors',
      'focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2',
      'disabled:opacity-50 disabled:pointer-events-none',
      sizeClasses[size],
      variantClasses[variant],
    ]"
    :aria-disabled="disabled || undefined"
    @click="onClick"
  >
    <slot />
  </button>
</template>
