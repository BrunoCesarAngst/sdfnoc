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
    "rounded-xl", // radius maior para destaque
    "font-semibold",
    "transition-all",
    "duration-200",
    "ease-in-out",
    "outline-none",
    "focus:ring-2",
    "focus:ring-offset-2",
    "border-2", // borda sutil para definição
    "border-transparent",
  ];

  const variantClasses = {
    primary: [
      "bg-brand-600",
      "text-white",
      "shadow-md", // sombra mais pronunciada
      "hover:bg-brand-700",
      "hover:-translate-y-1", // movimento mais evidente
      "hover:shadow-xl", // sombra maior no hover
      "hover:shadow-brand-600/30", // sombra colorida
      "active:translate-y-0",
      "active:bg-brand-800",
      "active:shadow-lg",
      "focus:ring-brand-500",
      "border-brand-700", // borda para profundidade
    ],
    secondary: [
      "bg-white",
      "text-gray-900",
      "border-gray-300", // já tem border do base
      "shadow-md", // sombra mais evidente
      "hover:bg-gray-50",
      "hover:border-gray-400",
      "hover:-translate-y-1",
      "hover:shadow-lg",
      "active:translate-y-0",
      "active:bg-gray-100",
      "focus:ring-brand-500",
    ],
    ghost: [
      "bg-transparent",
      "text-brand-600",
      "shadow-none",
      "border-transparent",
      "hover:bg-brand-50",
      "hover:shadow-sm",
      "hover:-translate-y-0.5",
      "active:bg-brand-100",
      "active:translate-y-0",
      "focus:ring-brand-500",
    ],
    danger: [
      "bg-error-600",
      "text-white",
      "shadow-md",
      "hover:bg-error-700",
      "hover:-translate-y-1",
      "hover:shadow-xl",
      "hover:shadow-error-600/30",
      "active:translate-y-0",
      "active:bg-error-800",
      "active:shadow-lg",
      "focus:ring-error-500",
      "border-error-700",
    ],
    success: [
      "bg-success-600",
      "text-white",
      "shadow-md",
      "hover:bg-success-700",
      "hover:-translate-y-1",
      "hover:shadow-xl",
      "hover:shadow-success-600/30",
      "active:translate-y-0",
      "active:bg-success-800",
      "focus:ring-success-500",
      "border-success-700",
    ],
    warning: [
      "bg-warning-600",
      "text-white",
      "shadow-md",
      "hover:bg-warning-700",
      "hover:-translate-y-1",
      "hover:shadow-xl",
      "hover:shadow-warning-600/30",
      "active:translate-y-0",
      "active:bg-warning-800",
      "focus:ring-warning-500",
      "border-warning-700",
    ],
    info: [
      "bg-brand-500",
      "text-white",
      "shadow-md",
      "hover:bg-brand-600",
      "hover:-translate-y-1",
      "hover:shadow-xl",
      "hover:shadow-brand-500/30",
      "active:translate-y-0",
      "active:bg-brand-700",
      "focus:ring-brand-500",
      "border-brand-600",
    ],
  };

  const sizeClasses = {
    sm: ["px-5", "py-2.5", "text-sm", "min-h-[36px]"], // padding aumentado
    md: ["px-7", "py-3.5", "text-base", "min-h-[44px]"], // mais robusto
    lg: ["px-10", "py-5", "text-lg", "min-h-[56px]"], // bem destacado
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
