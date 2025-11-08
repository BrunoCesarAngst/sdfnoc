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

// lógica headless (gerenciamento de estado)
const {
  isDisabled,
  handleClick,
  buttonClasses: btnState,
} = useTorqBtn(props, (event: string, ...args: unknown[]) => {
  if (event === "click") emit("click", args[0] as MouseEvent);
});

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
const contentPaddingClasses = computed(() => {
  const paddingBySize: Record<NonNullable<UseTorqBtnProps["size"]>, string> = {
    sm: "px-3",
    md: "px-4",
    lg: "px-5",
  };

  const size = btnState.value.size as NonNullable<UseTorqBtnProps["size"]>;

  return paddingBySize[size] ?? paddingBySize.md;
});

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
    // primário: ação principal, alta visibilidade (azul 600)
    primary: [
      "bg-primary-600",
      "text-white",
      "shadow-md",
      "hover:bg-primary-700", // escurece ~10%
      "hover:shadow-lg",
      "hover:-translate-y-0.5",
      "active:translate-y-0",
      "active:bg-primary-800",
      "active:shadow-md",
      "focus-visible:ring-primary-300",
      "border-0",
    ],
    // secundário: borda/fundo neutro (cinza)
    secondary: [
      "bg-gray-200",
      "text-gray-800",
      "shadow-sm",
      "hover:bg-gray-300", // escurece ~10%
      "hover:shadow-md",
      "hover:-translate-y-0.5",
      "active:translate-y-0",
      "active:bg-gray-400",
      "focus-visible:ring-gray-400",
      "border-2",
      "border-gray-300",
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
      "border-0",
    ],
    // perigo: ações destrutivas (vermelho 700 para contraste wcag aa)
    danger: [
      "bg-danger-700",
      "text-white",
      "shadow-md",
      "hover:bg-danger-800", // escurece ~10%
      "hover:shadow-lg",
      "hover:-translate-y-0.5",
      "active:translate-y-0",
      "active:bg-danger-900",
      "active:shadow-md",
      "focus-visible:ring-danger-300",
      "border-0",
    ],
    // sucesso: confirmação (verde 600)
    success: [
      "bg-success-600",
      "text-white",
      "shadow-md",
      "hover:bg-success-700", // escurece ~10%
      "hover:shadow-lg",
      "hover:-translate-y-0.5",
      "active:translate-y-0",
      "active:bg-success-800",
      "active:shadow-md",
      "focus-visible:ring-success-300",
      "border-0",
    ],
    // aviso: risco mas não destrutivo (amarelo 500 com texto escuro)
    warning: [
      "bg-warning-500",
      "text-gray-900", // texto escuro para contraste
      "shadow-md",
      "hover:bg-warning-600", // escurece ~10%
      "hover:shadow-lg",
      "hover:-translate-y-0.5",
      "active:translate-y-0",
      "active:bg-warning-700",
      "active:shadow-md",
      "focus-visible:ring-warning-300",
      "border-0",
    ],
    // info: informativo (azul info)
    info: [
      "bg-info-600",
      "text-white",
      "shadow-md",
      "hover:bg-info-700", // escurece ~10%
      "hover:shadow-lg",
      "hover:-translate-y-0.5",
      "active:translate-y-0",
      "active:bg-info-800",
      "active:shadow-md",
      "focus-visible:ring-info-300",
      "border-0",
    ],
  };

  // tamanhos com mínimo de 44x44px (wcag - requisito 5)
  const sizeClasses: Record<NonNullable<UseTorqBtnProps["size"]>, string[]> = {
    sm: ["px-4", "py-2.5", "text-sm", "min-h-[44px]"], // 44px mínimo
    md: ["px-6", "py-3", "text-base", "min-h-[48px]"], // 48px confortável
    lg: ["px-8", "py-4", "text-lg", "min-h-[56px]"], // 56px para CTAs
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

  return [
    ...baseClasses,
    ...variantClasses[btnState.value.variant as NonNullable<UseTorqBtnProps["variant"]>],
    ...sizeClasses[btnState.value.size as NonNullable<UseTorqBtnProps["size"]>],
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
      v-if="!loading || $slots.default"
      :class="['inline-flex items-center gap-2 text-inherit', contentPaddingClasses]"
    >
      <slot />
    </span>
    <span
      v-if="loading"
      :class="['inline-flex items-center gap-2 text-inherit', contentPaddingClasses]"
      aria-live="polite"
    >
      <slot name="loading">
        <svg class="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24" aria-hidden="true">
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
