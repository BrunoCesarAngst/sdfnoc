<script setup lang="ts">
import { computed } from "vue";
import { useTorqChip, type UseTorqChipProps } from "../composables/useTorqChip";
import { useI18n } from "../i18n";
import { createEventMapper, type EmitFn } from "../utils/event-mapper";

defineOptions({
  name: "TorqChip",
});

interface Props extends UseTorqChipProps {}

const props = withDefaults(defineProps<Props>(), {
  variant: "default",
  size: "md",
  active: false,
  clickable: true,
  closable: false,
  disabled: false,
});

const emit = defineEmits<{
  (e: "click"): void;
  (e: "close"): void;
}>();

// lógica headless (gerenciamento de estado)
const state = useTorqChip(props, createEventMapper(emit as EmitFn));

// i18n
const { t } = useI18n();

// handlers locais
const closeButtonLabel = computed(() => `${t("common.remove")} ${props.label || ""}`);

// Garantir que label sempre existe
const safeLabel = computed(() => props.label || "");

function handleClick(): void {
  state.handleClick();
}

function handleClose(event?: Event): void {
  state.handleClose(event);
}

// apresentação visual - 100% tailwind css
const chipClasses = computed(() => {
  const baseClasses = [
    "inline-flex",
    "items-center",
    "gap-2",
    "rounded-full",
    "font-medium",
    "transition-all",
    "duration-200",
    "outline-none",
    "focus-visible:outline-none",
    "focus-visible:ring-2",
    "focus-visible:ring-offset-2",
  ];

  const variantClasses: Record<NonNullable<UseTorqChipProps["variant"]>, string[]> = {
    default: props.active
      ? ["bg-gray-200", "text-gray-900", "shadow-sm", "dark:bg-gray-700", "dark:text-gray-100"]
      : [
          "bg-gray-100",
          "text-gray-800",
          "hover:bg-gray-200",
          "dark:bg-gray-800",
          "dark:text-gray-200",
          "dark:hover:bg-gray-700",
        ],
    primary: props.active
      ? ["bg-primary-600", "text-white", "shadow-md", "hover:shadow-lg", "dark:bg-primary-500"]
      : [
          "bg-primary-100",
          "text-primary-800",
          "hover:bg-primary-200",
          "dark:bg-primary-950",
          "dark:text-primary-300",
          "dark:hover:bg-primary-900",
        ],
    success: props.active
      ? ["bg-success-600", "text-white", "shadow-md", "hover:shadow-lg", "dark:bg-success-500"]
      : [
          "bg-success-100",
          "text-success-800",
          "hover:bg-success-200",
          "dark:bg-success-950",
          "dark:text-success-300",
          "dark:hover:bg-success-900",
        ],
    warning: props.active
      ? ["bg-warning-600", "text-white", "shadow-md", "hover:shadow-lg", "dark:bg-warning-500"]
      : [
          "bg-warning-100",
          "text-warning-800",
          "hover:bg-warning-200",
          "dark:bg-warning-950",
          "dark:text-warning-300",
          "dark:hover:bg-warning-900",
        ],
    danger: props.active
      ? ["bg-danger-600", "text-white", "shadow-md", "hover:shadow-lg", "dark:bg-danger-500"]
      : [
          "bg-danger-100",
          "text-danger-800",
          "hover:bg-danger-200",
          "dark:bg-danger-950",
          "dark:text-danger-300",
          "dark:hover:bg-danger-900",
        ],
    info: props.active
      ? ["bg-info-600", "text-white", "shadow-md", "hover:shadow-lg", "dark:bg-info-500"]
      : [
          "bg-info-100",
          "text-info-800",
          "hover:bg-info-200",
          "dark:bg-info-950",
          "dark:text-info-300",
          "dark:hover:bg-info-900",
        ],
  };

  const focusRings: Record<NonNullable<UseTorqChipProps["variant"]>, string[]> = {
    default: ["focus-visible:ring-gray-400"],
    primary: ["focus-visible:ring-primary-300"],
    success: ["focus-visible:ring-success-300"],
    warning: ["focus-visible:ring-warning-300"],
    danger: ["focus-visible:ring-danger-300"],
    info: ["focus-visible:ring-info-300"],
  };

  const sizeClasses: Record<NonNullable<UseTorqChipProps["size"]>, string[]> = {
    sm: ["text-xs", "px-3", "py-1.5", "min-h-[24px]"],
    md: ["text-sm", "px-4", "py-2", "min-h-[32px]"],
    lg: ["text-base", "px-5", "py-2.5", "min-h-[40px]"],
  };

  const interactiveClasses =
    state.isClickable.value && !props.disabled ? ["cursor-pointer"] : ["cursor-default"];

  const disabledClasses = props.disabled ? ["cursor-not-allowed", "opacity-60", "grayscale"] : [];

  // Garantir que a variante seja válida (fallback para 'default')
  const variant = (state.chipState.value.variant as keyof typeof variantClasses) || "default";
  const validVariant = (
    variant in variantClasses ? variant : "default"
  ) as keyof typeof variantClasses;
  const size = (state.chipState.value.size as keyof typeof sizeClasses) || "md";
  const validSize = (size in sizeClasses ? size : "md") as keyof typeof sizeClasses;

  // Garantir que sempre temos arrays válidos para o spread
  const variantClassesArray = variantClasses[validVariant] || variantClasses.default || [];
  const focusRingsArray = focusRings[validVariant] || focusRings.default || [];
  const sizeClassesArray = sizeClasses[validSize] || sizeClasses.md || [];

  return [
    ...baseClasses,
    ...variantClassesArray,
    ...focusRingsArray,
    ...sizeClassesArray,
    ...interactiveClasses,
    ...disabledClasses,
  ].join(" ");
});

const iconSizeClasses = computed(() => {
  const sizes = {
    sm: "w-3 h-3",
    md: "w-4 h-4",
    lg: "w-5 h-5",
  };
  return sizes[state.chipState.value.size as keyof typeof sizes];
});
</script>

<template>
  <button
    :class="[chipClasses, 'select-none']"
    :disabled="disabled || undefined"
    :data-testid="state.testId.value"
    type="button"
    @click="handleClick"
  >
    <!-- Leading icon slot -->
    <slot name="icon">
      <component
        :is="icon"
        v-if="icon"
        :class="iconSizeClasses"
      />
    </slot>

    <!-- Label slot -->
    <slot>
      <span>{{ label }}</span>
    </slot>

    <!-- Badge slot -->
    <slot
      v-if="badge"
      name="badge"
    >
      <span class="bg-opacity-30 rounded-full bg-white px-1.5 py-0.5 text-xs">
        {{ badge }}
      </span>
    </slot>

    <!-- Close button -->
    <slot
      v-if="closable"
      name="close"
    >
      <button
        class="hover:bg-opacity-10 -mr-1 ml-1 rounded-full p-0.5 transition-colors hover:bg-black"
        :data-testid="`torq-chip-close-${safeLabel.toLowerCase().replace(/\s+/g, '-')}`"
        :aria-label="closeButtonLabel"
        type="button"
        @click.stop="handleClose"
      >
        <svg
          class="h-3 w-3"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          aria-hidden="true"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M6 18L18 6M6 6l12 12"
          />
        </svg>
      </button>
    </slot>
  </button>
</template>
