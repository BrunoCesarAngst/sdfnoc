<script setup lang="ts">
import { computed, useSlots } from "vue";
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

// lógica headless (gerenciamento de estado)
const {
  isDisabled,
  handleClick,
  buttonClasses: btnState,
} = useTorqBtn(props, (event: string, ...args: unknown[]) => {
  if (event === "click") emit("click", args[0] as MouseEvent);
});

const slots = useSlots();

// wrapper para aceitar tanto MouseEvent quanto KeyboardEvent
const handleButtonClick = (event: MouseEvent | KeyboardEvent): void => {
  if (isDisabled.value) {
    event.preventDefault();
    return;
  }
  // converter KeyboardEvent para MouseEvent quando necessário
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

// apresentação visual - 100% tailwind css com wcag aa compliance
const buttonClasses = computed(() => {
  const baseClasses = [
    "inline-flex",
    "items-center",
    "justify-center",
    "gap-2",
    "rounded-lg",
    "font-semibold", // melhor legibilidade
    "tracking-normal",
    "transition-all",
    "duration-200", // animação discreta e rápida (requisito 11)
    "ease-in-out",
    "outline-none",
    "focus-visible:outline-none", // remove outline padrão
    "focus-visible:ring-4", // ring maior e mais visível (requisito 2)
    "focus-visible:ring-offset-2",
    "active:scale-[0.97]", // feedback tátil suave (requisito 1)
    "leading-tight",
    "whitespace-nowrap",
    "select-none", // evita seleção de texto
  ];

  // cores seguindo wcag aa (≥ 4.5:1 contraste)
  const variantClasses: Record<NonNullable<UseTorqBtnProps["variant"]>, string[]> = {
    // primário: ação principal, alta visibilidade (azul adaptativo)
    primary: [
      "bg-primary-600",
      "dark:bg-primary-500",
      "text-white",
      "shadow-md",
      "hover:bg-primary-700", // escurece no modo claro
      "dark:hover:bg-primary-600", // escurece no modo escuro
      "hover:shadow-lg",
      "hover:-translate-y-0.5",
      "active:translate-y-0",
      "active:bg-primary-800", // mais escuro no modo claro
      "dark:active:bg-primary-700", // mais escuro no modo escuro
      "active:shadow-md",
      "focus-visible:ring-primary-300",
      "dark:focus-visible:ring-primary-400",
      "border-0",
    ],
    // secundário: borda/fundo neutro (cinza adaptativo)
    secondary: [
      "bg-bg-secondary",
      "text-fg",
      "shadow-sm",
      "hover:bg-bg-tertiary", // escurece ~10%
      "hover:shadow-md",
      "hover:-translate-y-0.5",
      "active:translate-y-0",
      "active:bg-bg-tertiary",
      "focus-visible:ring-primary-300",
      "dark:focus-visible:ring-primary-400",
      "border-2",
      "border-border",
    ],
    // fantasma: somente texto/borda, neutro
    ghost: [
      "bg-transparent",
      "text-fg",
      "shadow-none",
      "hover:bg-bg-secondary",
      "hover:shadow-sm",
      "active:bg-bg-tertiary",
      "focus-visible:ring-primary-300",
      "dark:focus-visible:ring-primary-400",
      "border-0",
    ],
    // perigo: ações destrutivas (vermelho adaptativo para tema claro/escuro)
    // Usando error-500 (oklch 0.55) no claro e error-400 (oklch 0.52) no escuro para melhor visibilidade
    danger: [
      "bg-error-500",
      "dark:bg-error-400",
      "text-white",
      "shadow-md",
      "hover:bg-error-600", // escurece no modo claro
      "dark:hover:bg-error-500", // escurece no modo escuro
      "hover:shadow-lg",
      "hover:-translate-y-0.5",
      "active:translate-y-0",
      "active:bg-error-700", // mais escuro no modo claro
      "dark:active:bg-error-600", // mais escuro no modo escuro
      "active:shadow-md",
      "focus-visible:ring-error-300",
      "dark:focus-visible:ring-error-400",
      "border-0",
    ],
    // sucesso: confirmação (verde adaptativo)
    success: [
      "bg-success-600",
      "dark:bg-success-500",
      "text-white",
      "shadow-md",
      "hover:bg-success-700", // escurece no modo claro
      "dark:hover:bg-success-600", // escurece no modo escuro
      "hover:shadow-lg",
      "hover:-translate-y-0.5",
      "active:translate-y-0",
      "active:bg-success-800", // mais escuro no modo claro
      "dark:active:bg-success-700", // mais escuro no modo escuro
      "active:shadow-md",
      "focus-visible:ring-success-300",
      "dark:focus-visible:ring-success-400",
      "border-0",
    ],
    // aviso: risco mas não destrutivo (amarelo adaptativo)
    warning: [
      "bg-warning-500",
      "dark:bg-warning-600",
      "text-gray-900", // texto escuro para contraste no modo claro
      "dark:text-gray-50", // texto claro no modo escuro
      "shadow-md",
      "hover:bg-warning-600", // escurece no modo claro
      "dark:hover:bg-warning-700", // escurece no modo escuro
      "hover:shadow-lg",
      "hover:-translate-y-0.5",
      "active:translate-y-0",
      "active:bg-warning-700", // mais escuro no modo claro
      "dark:active:bg-warning-800", // mais escuro no modo escuro
      "active:shadow-md",
      "focus-visible:ring-warning-300",
      "dark:focus-visible:ring-warning-400",
      "border-0",
    ],
    // info: informativo (azul info adaptativo)
    info: [
      "bg-info-600",
      "dark:bg-info-500",
      "text-white",
      "shadow-md",
      "hover:bg-info-700", // escurece no modo claro
      "dark:hover:bg-info-600", // escurece no modo escuro
      "hover:shadow-lg",
      "hover:-translate-y-0.5",
      "active:translate-y-0",
      "active:bg-info-800", // mais escuro no modo claro
      "dark:active:bg-info-700", // mais escuro no modo escuro
      "active:shadow-md",
      "focus-visible:ring-info-300",
      "dark:focus-visible:ring-info-400",
      "border-0",
    ],
  };

  // Espaçamento lateral do botão (da borda até o conteúdo) - aplicado APENAS no <button>
  // O padding horizontal é definido SOMENTE aqui para evitar padding duplo
  // tamanhos com mínimo de 44x44px (wcag - requisito 5)
  const sizeClasses: Record<NonNullable<UseTorqBtnProps["size"]>, string[]> = {
    sm: ["px-4", "py-2.5", "text-sm", "min-h-[44px]"], // pequeno: 16px de espaço lateral esquerdo e direito
    md: ["px-6", "py-3", "text-base", "min-h-[48px]"], // médio: 24px de espaço lateral esquerdo e direito
    lg: ["px-10", "py-4", "text-lg", "min-h-[56px]"], // grande: 40px de espaço lateral esquerdo e direito (aumentado para melhor visibilidade)
  };

  const disabledClasses = isDisabled.value
    ? [
        "opacity-50",
        "cursor-not-allowed",
        "pointer-events-none",
        "shadow-none",
        "transform-none", // remove transformações no disabled
      ]
    : ["cursor-pointer", "hover:cursor-pointer"];

  const blockClasses = btnState.value.isBlock ? ["w-full"] : [];

  const loadingClasses = props.loading
    ? ["relative", "cursor-wait"] // cursor de espera no loading
    : [];

  // Garantir que as classes de tamanho sejam sempre aplicadas com fallback seguro
  // Usar props.size diretamente para garantir que o valor correto seja usado
  const currentSize = (props.size || "md") as NonNullable<UseTorqBtnProps["size"]>;
  const sizeClassArray = sizeClasses[currentSize] || sizeClasses.md;

  return [
    ...baseClasses,
    ...variantClasses[btnState.value.variant as NonNullable<UseTorqBtnProps["variant"]>],
    ...sizeClassArray,
    ...disabledClasses,
    ...blockClasses,
    ...loadingClasses,
  ].join(" ");
});
</script>

<template>
  <button
    :disabled="isDisabled"
    :class="buttonClasses"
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
      class="inline-flex items-center gap-2 text-inherit"
    >
      <slot />
    </span>
    <span
      v-if="loading"
      class="inline-flex items-center gap-2 text-inherit"
      aria-live="polite"
    >
      <slot name="loading">
        <svg
          class="h-4 w-4 animate-spin"
          fill="none"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <circle
            class="opacity-25"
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
