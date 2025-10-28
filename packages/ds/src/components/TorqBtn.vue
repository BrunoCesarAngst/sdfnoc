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
    "rounded-lg", // cantos arredondados modernos
    "font-semibold",
    "transition-all",
    "duration-300", // transição mais suave
    "ease-in-out",
    "outline-none",
    "focus:outline-none",
    "focus:ring-2",
    "focus:ring-offset-2",
    "active:scale-95", // efeito de "afundar" ao clicar
  ];

  const variantClasses = {
    primary: [
      "bg-blue-600",
      "text-white",
      "shadow", // sombra padrão
      "hover:bg-blue-700",
      "focus:ring-blue-400",
      "border-0", // sem borda
    ],
    secondary: [
      "bg-gray-200",
      "text-gray-700",
      "shadow",
      "hover:bg-gray-300",
      "focus:ring-blue-400",
      "border-0",
    ],
    ghost: [
      "border-2",
      "border-blue-500",
      "text-blue-500",
      "bg-transparent",
      "shadow-none",
      "hover:bg-blue-500",
      "hover:text-white",
      "focus:ring-blue-400",
    ],
    danger: [
      "bg-red-500",
      "text-white",
      "shadow",
      "hover:bg-red-600",
      "focus:ring-red-400",
      "border-0",
    ],
    success: [
      "bg-green-500",
      "text-white",
      "shadow",
      "hover:bg-green-600",
      "focus:ring-green-400",
      "border-0",
    ],
    warning: [
      "bg-yellow-500",
      "text-white",
      "shadow",
      "hover:bg-yellow-600",
      "focus:ring-yellow-400",
      "border-0",
    ],
    info: [
      "bg-gradient-to-r",
      "from-purple-400",
      "via-pink-500",
      "to-red-500",
      "text-white",
      "shadow",
      "hover:scale-105",
      "focus:ring-purple-400",
      "border-0",
    ],
  };

  const sizeClasses = {
    sm: ["px-3", "py-1.5", "text-sm"],
    md: ["px-4", "py-2", "text-base"],
    lg: ["px-6", "py-3", "text-lg"],
  };

  const disabledClasses = isDisabled.value
    ? ["opacity-60", "cursor-not-allowed", "pointer-events-none"]
    : ["cursor-pointer"];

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
