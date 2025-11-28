<script setup lang="ts">
import { useSlots } from "vue";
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

// Lógica headless - composable gerencia estado E gera classes CSS via recipe
const { isDisabled, handleClick, classes, recipe } = useTorqBtn(
  props,
  (event: string, ...args: unknown[]) => {
    if (event === "click") emit("click", args[0] as MouseEvent);
  },
);

const slots = useSlots();

// Wrapper para aceitar tanto MouseEvent quanto KeyboardEvent
const handleButtonClick = (event: MouseEvent | KeyboardEvent): void => {
  if (isDisabled.value) {
    event.preventDefault();
    return;
  }
  // Converter KeyboardEvent para MouseEvent quando necessário
  if (event instanceof KeyboardEvent) {
    const mouseEvent = new MouseEvent("click", {
      bubbles: true,
      cancelable: true,
      view: event.view,
    });
    handleClick(mouseEvent);
  } else {
    handleClick(event);
  }
};
</script>

<template>
  <button
    :disabled="isDisabled"
    :class="classes"
    :type="type"
    :aria-busy="loading ? 'true' : 'false'"
    :aria-disabled="isDisabled ? 'true' : 'false'"
    role="button"
    tabindex="0"
    data-testid="torq-btn"
    :data-variant="variant"
    :data-loading="loading"
    :data-size="size"
    @click="handleButtonClick"
    @keydown.enter.prevent="handleButtonClick"
    @keydown.space.prevent="handleButtonClick"
  >
    <slot name="prepend" />
    <span
      v-if="!loading || slots.default"
      :class="recipe.slotContent"
    >
      <slot />
    </span>
    <span
      v-if="loading"
      :class="recipe.slotContent"
      aria-live="polite"
    >
      <slot name="loading">
        <svg
          :class="recipe.spinner"
          fill="none"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <circle
            :class="recipe.spinnerCircle"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            stroke-width="4"
          ></circle>
          <path
            class="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          ></path>
        </svg>
        <span class="sr-only">Carregando...</span>
      </slot>
    </span>
    <slot name="append" />
  </button>
</template>

<style scoped>
/* Apenas para leitores de tela - acessibilidade (requisito 2, 3, 7) */
.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border-width: 0;
}

/* Animação de spinner para loading (requisito 4, 11) */
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.animate-spin {
  animation: spin 1s linear infinite;
}

/* Garantir touch target adequado em mobile (requisito 5, 10) */
button {
  -webkit-tap-highlight-color: transparent;
  touch-action: manipulation;
}

/* Melhorar contraste de focus para teclado (requisito 2, 7) */
button:focus-visible {
  outline: 3px solid currentColor;
  outline-offset: 3px;
}
</style>
