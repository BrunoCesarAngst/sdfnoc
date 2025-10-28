<script setup lang="ts">
import { computed } from "vue";
import { useTorqBtn, type UseTorqBtnProps } from "../composables/useTorqBtn";

defineOptions({
  name: "TorqBtn",
});

interface Props extends UseTorqBtnProps {}

const props = withDefaults(defineProps<Props>(), {
  variant: "primary",
  size: "md",
  disabled: false,
  loading: false,
  block: false,
  type: "button",
});

const emit = defineEmits<{
  (e: "click", event: MouseEvent): void;
}>();

// Headless logic (state management)
const {
  isDisabled,
  handleClick,
  buttonClasses: btnState,
} = useTorqBtn(props, (event: string, ...args: unknown[]) => {
  if (event === "click") emit("click", args[0] as MouseEvent);
});

// Visual presentation - 100% Tailwind CSS
const buttonClasses = computed(() => {
  const baseClasses = [
    "inline-flex",
    "items-center",
    "justify-center",
    "gap-2",
    "rounded-lg",
    "font-semibold",
    "transition-all",
    "duration-200",
    "ease-in-out",
    "outline-none",
    "focus:ring-2",
    "focus:ring-offset-2",
  ];

  const variantClasses = {
    primary: [
      "bg-brand-600",
      "text-white",
      "shadow-sm",
      "hover:bg-brand-700",
      "hover:-translate-y-0.5",
      "hover:shadow-lg",
      "active:translate-y-0",
      "active:bg-brand-800",
      "active:shadow-md",
      "focus:ring-brand-500",
    ],
    secondary: [
      "bg-gray-100",
      "text-gray-900",
      "border-2",
      "border-gray-300",
      "shadow-sm",
      "hover:bg-gray-200",
      "hover:border-gray-400",
      "hover:-translate-y-0.5",
      "hover:shadow-md",
      "active:translate-y-0",
      "active:bg-gray-300",
      "focus:ring-brand-500",
    ],
    ghost: [
      "bg-transparent",
      "text-brand-600",
      "shadow-none",
      "hover:bg-brand-50",
      "hover:shadow-none",
      "active:bg-brand-100",
      "focus:ring-brand-500",
    ],
    danger: [
      "bg-error-600",
      "text-white",
      "shadow-sm",
      "hover:bg-error-700",
      "hover:-translate-y-0.5",
      "hover:shadow-lg",
      "active:translate-y-0",
      "active:bg-error-800",
      "active:shadow-md",
      "focus:ring-error-500",
    ],
    success: [
      "bg-success-600",
      "text-white",
      "shadow-sm",
      "hover:bg-success-700",
      "hover:-translate-y-0.5",
      "hover:shadow-lg",
      "active:translate-y-0",
      "active:bg-success-800",
      "focus:ring-success-500",
    ],
    warning: [
      "bg-warning-600",
      "text-white",
      "shadow-sm",
      "hover:bg-warning-700",
      "hover:-translate-y-0.5",
      "hover:shadow-lg",
      "active:translate-y-0",
      "active:bg-warning-800",
      "focus:ring-warning-500",
    ],
    info: [
      "bg-brand-500",
      "text-white",
      "shadow-sm",
      "hover:bg-brand-600",
      "hover:-translate-y-0.5",
      "hover:shadow-lg",
      "active:translate-y-0",
      "active:bg-brand-700",
      "focus:ring-brand-500",
    ],
  };

  const sizeClasses = {
    sm: ["px-4", "py-2", "text-sm", "min-h-[32px]"],
    md: ["px-6", "py-3", "text-base", "min-h-[40px]"],
    lg: ["px-8", "py-4", "text-lg", "min-h-[48px]"],
  };

  const disabledClasses = isDisabled.value
    ? ["opacity-60", "cursor-not-allowed", "pointer-events-none", "shadow-none"]
    : ["cursor-pointer", "hover:scale-[1.02]", "active:scale-[0.98]"];

  const blockClasses = btnState.value.isBlock ? ["w-full"] : [];

  return [
    ...baseClasses,
    ...variantClasses[btnState.value.variant],
    ...sizeClasses[btnState.value.size],
    ...disabledClasses,
    ...blockClasses,
  ].join(" ");
});
</script>

<template>
  <button
    :disabled="isDisabled || undefined"
    :class="buttonClasses"
    :aria-busy="loading ? 'true' : undefined"
    data-testid="torq-btn"
    :data-variant="variant"
    :data-loading="loading"
    :type="type"
    @click="handleClick"
  >
    <slot name="prepend" />
    <slot />
    <slot v-if="loading" name="loading">
      <span class="ml-2 animate-pulse" data-testid="torq-btn-loading">•••</span>
    </slot>
    <slot name="append" />
  </button>
</template>
