<script setup lang="ts">
import { computed } from "vue";
import { useTorqChip, type UseTorqChipProps } from "@/composables/utility/useTorqChip";
import { useI18n } from "@/i18n";
import { createEventMapper, type EmitFn } from "@/utils/event-mapper";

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

// Classes CSS geradas pelo composable via recipe (ponto único de verdade)
const recipe = computed(() => state.recipe.value);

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
    :class="[state.classes.value, 'select-none']"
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
      <span :class="recipe.badge">
        {{ badge }}
      </span>
    </slot>

    <!-- Close button -->
    <slot
      v-if="closable"
      name="close"
    >
      <button
        :class="recipe.closeButton"
        :data-testid="`torq-chip-close-${safeLabel.toLowerCase().replace(/\s+/g, '-')}`"
        :aria-label="closeButtonLabel"
        type="button"
        @click.stop="handleClose"
      >
        <svg
          :class="recipe.closeIcon"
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
