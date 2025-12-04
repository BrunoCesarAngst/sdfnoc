<script setup lang="ts">
import { computed, useSlots, ref, watchEffect } from "vue";
import { useTorqBtn, type UseTorqBtnProps } from "@/composables/base/useTorqBtn";
import TorqIcon from "@/components/base/TorqIcon.vue";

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
  iconPosition: "left",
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

// Verificar se há texto no slot padrão
const hasText = computed(() => {
  if (!slots.default) return false;
  const defaultSlot = slots.default();
  if (!defaultSlot || !Array.isArray(defaultSlot)) return false;
  return defaultSlot.some((vnode: unknown) => {
    if (vnode && typeof vnode === "object" && "children" in vnode) {
      if (typeof vnode.children === "string") {
        return vnode.children.trim().length > 0;
      }
      return true;
    }
    return false;
  });
});

// Verificar se é botão só com ícone (sem texto)
const isIconOnly = computed(() => {
  return !!props.icon && !hasText.value;
});

// Flag para evitar múltiplos warnings do mesmo componente
const hasWarnedAboutAriaLabel = ref(false);

// Computed para aria-label: usa prop se fornecida, senão usa fallback baseado no ícone
const computedAriaLabel = computed(() => {
  if (props.ariaLabel) {
    return props.ariaLabel;
  }

  // Se é botão só com ícone sem ariaLabel, usar fallback baseado no ícone
  if (isIconOnly.value) {
    // Fallback: tentar inferir do nome do ícone (última parte após :)
    const iconName = props.icon?.split(":")[1] || props.icon || "ação";
    return `Botão ${iconName}`;
  }

  return undefined;
});

// WatchEffect para validar e gerar warning quando necessário (separado do computed para evitar side effects)
watchEffect(() => {
  // Gerar warning apenas quando é botão só com ícone sem ariaLabel
  if (isIconOnly.value && !props.ariaLabel && !hasWarnedAboutAriaLabel.value) {
    // eslint-disable-next-line no-console
    console.warn(
      `[TorqBtn] ⚠️ Acessibilidade: Botão só com ícone requer prop 'ariaLabel'. ` +
        `Ícone atual: "${props.icon}". ` +
        `Exemplo: <TorqBtn icon="${props.icon}" aria-label="Descrição da ação" />`,
      {
        component: "TorqBtn",
        icon: props.icon,
        missingProp: "ariaLabel",
      },
    );
    hasWarnedAboutAriaLabel.value = true;
  }

  // Resetar flag quando ariaLabel é adicionado ou quando não é mais botão só com ícone
  if (props.ariaLabel || !isIconOnly.value) {
    hasWarnedAboutAriaLabel.value = false;
  }
});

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
    :type="props.type"
    :aria-busy="props.loading ? 'true' : 'false'"
    :aria-disabled="isDisabled ? 'true' : 'false'"
    :aria-label="computedAriaLabel"
    data-testid="torq-btn"
    :data-variant="props.variant"
    :data-loading="props.loading"
    :data-size="props.size"
    @click="handleButtonClick"
    @keydown.enter.prevent="handleButtonClick"
    @keydown.space.prevent="handleButtonClick"
  >
    <!-- Botão só com ícone - renderização especial para centralização perfeita -->
    <template v-if="isIconOnly && !props.loading">
      <TorqIcon
        :icon="props.icon"
        :size="recipe.iconSize"
        aria-hidden="false"
        class="shrink-0"
      />
    </template>

    <!-- Botão com texto e/ou ícone -->
    <template v-else>
      <!-- Ícone à esquerda (via prop ou slot prepend) -->
      <template v-if="props.iconPosition === 'left'">
        <TorqIcon
          v-if="props.icon && !props.loading"
          :icon="props.icon"
          :size="recipe.iconSize"
          :aria-hidden="hasText ? 'true' : 'false'"
          class="shrink-0"
        />
        <slot name="prepend" />
      </template>

      <!-- Conteúdo do botão -->
      <span
        v-if="!props.loading || slots.default"
        :class="recipe.slotContent"
      >
        <slot />
      </span>

      <!-- Estado de loading -->
      <span
        v-if="props.loading"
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

      <!-- Ícone à direita (via prop ou slot append) -->
      <template v-if="props.iconPosition === 'right'">
        <slot name="append" />
        <TorqIcon
          v-if="props.icon && !props.loading"
          :icon="props.icon"
          :size="recipe.iconSize"
          :aria-hidden="hasText ? 'true' : 'false'"
          class="shrink-0"
        />
      </template>
    </template>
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

/* Respeitar preferência de movimento reduzido (acessibilidade) */
@media (prefers-reduced-motion: reduce) {
  .animate-spin {
    animation: none;
  }

  button {
    transition: none;
  }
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
