import type { UseTorqBtnProps } from "../composables/useTorqBtn";

/**
 * Button Recipe - Ponto único de verdade para estilos do botão
 *
 * Este recipe define TODAS as variantes, tamanhos e estados do botão.
 * Consome tokens semânticos de component-tokens.css.
 *
 * Fluxo: Tokens → Semantic Tokens → Recipe → Composable → Componente
 */
export interface ButtonRecipeReturn {
  button: string[];
  slotContent: string[];
  spinner: string[];
  spinnerCircle: string[];
}

export function buttonRecipe(
  variant: UseTorqBtnProps["variant"] = "primary",
  size: UseTorqBtnProps["size"] = "md",
  disabled: boolean = false,
  loading: boolean = false,
  block: boolean = false,
): ButtonRecipeReturn {
  // Classes base - sempre aplicadas
  const base = [
    "inline-flex",
    "items-center",
    "justify-center",
    "gap-2",
    "rounded-lg", // usa --button-base-radius
    "font-semibold", // usa --button-base-font-weight
    "tracking-normal",
    "transition-all",
    "duration-200", // usa --button-base-transition
    "ease-in-out",
    "outline-none",
    "focus-visible:outline-none",
    "focus-visible:ring-4",
    "focus-visible:ring-offset-2",
    "active:scale-[0.97]",
    "leading-tight",
    "whitespace-nowrap",
    "select-none",
  ];

  // Variantes - cores seguindo WCAG AA (≥ 4.5:1 contraste)
  const variants: Record<NonNullable<UseTorqBtnProps["variant"]>, string[]> = {
    // primário: ação principal, alta visibilidade (azul adaptativo)
    primary: [
      "bg-primary-600", // usa --button-primary-bg
      "dark:bg-primary-500", // dark mode override
      "text-white", // usa --button-primary-text
      "shadow-md", // usa --button-primary-shadow
      "hover:bg-primary-700", // usa --button-primary-bg-hover
      "dark:hover:bg-primary-600",
      "hover:shadow-lg", // usa --button-primary-shadow-hover
      "hover:-translate-y-0.5",
      "active:translate-y-0",
      "active:bg-primary-800", // usa --button-primary-bg-active
      "dark:active:bg-primary-700",
      "active:shadow-md",
      "focus-visible:ring-primary-300", // usa --button-primary-focus-ring
      "dark:focus-visible:ring-primary-400",
      "border-0",
    ],
    // secundário: borda/fundo neutro (cinza adaptativo)
    secondary: [
      "bg-bg-secondary", // usa --button-secondary-bg
      "text-fg", // usa --button-secondary-text
      "shadow-sm",
      "hover:bg-bg-tertiary", // usa --button-secondary-bg-hover
      "hover:shadow-md",
      "hover:-translate-y-0.5",
      "active:translate-y-0",
      "active:bg-bg-tertiary",
      "focus-visible:ring-primary-300", // usa --button-secondary-focus-ring
      "dark:focus-visible:ring-primary-400",
      "border-2",
      "border-border", // usa --button-secondary-border
    ],
    // fantasma: somente texto/borda, neutro
    ghost: [
      "bg-transparent", // usa --button-ghost-bg
      "text-fg", // usa --button-ghost-text
      "shadow-none",
      "hover:bg-bg-secondary", // usa --button-ghost-bg-hover
      "hover:shadow-sm",
      "active:bg-bg-tertiary",
      "focus-visible:ring-primary-300", // usa --button-ghost-focus-ring
      "dark:focus-visible:ring-primary-400",
      "border-0",
    ],
    // perigo: ações destrutivas (vermelho adaptativo)
    danger: [
      "bg-error-500", // usa --button-danger-bg
      "dark:bg-error-400",
      "text-white", // usa --button-danger-text
      "shadow-md",
      "hover:bg-error-600", // usa --button-danger-bg-hover
      "dark:hover:bg-error-500",
      "hover:shadow-lg",
      "hover:-translate-y-0.5",
      "active:translate-y-0",
      "active:bg-error-700", // usa --button-danger-bg-active
      "dark:active:bg-error-600",
      "active:shadow-md",
      "focus-visible:ring-error-300", // usa --button-danger-focus-ring
      "dark:focus-visible:ring-error-400",
      "border-0",
    ],
    // sucesso: confirmação (verde adaptativo)
    success: [
      "bg-success-600", // usa --button-success-bg
      "dark:bg-success-500",
      "text-white", // usa --button-success-text
      "shadow-md",
      "hover:bg-success-700", // usa --button-success-bg-hover
      "dark:hover:bg-success-600",
      "hover:shadow-lg",
      "hover:-translate-y-0.5",
      "active:translate-y-0",
      "active:bg-success-800", // usa --button-success-bg-active
      "dark:active:bg-success-700",
      "active:shadow-md",
      "focus-visible:ring-success-300", // usa --button-success-focus-ring
      "dark:focus-visible:ring-success-400",
      "border-0",
    ],
    // aviso: risco mas não destrutivo (amarelo adaptativo)
    warning: [
      "bg-warning-500", // usa --button-warning-bg
      "dark:bg-warning-600",
      "text-gray-900", // usa --button-warning-text (modo claro)
      "dark:text-gray-50", // modo escuro
      "shadow-md",
      "hover:bg-warning-600", // usa --button-warning-bg-hover
      "dark:hover:bg-warning-700",
      "hover:shadow-lg",
      "hover:-translate-y-0.5",
      "active:translate-y-0",
      "active:bg-warning-700", // usa --button-warning-bg-active
      "dark:active:bg-warning-800",
      "active:shadow-md",
      "focus-visible:ring-warning-300", // usa --button-warning-focus-ring
      "dark:focus-visible:ring-warning-400",
      "border-0",
    ],
    // info: informativo (azul info adaptativo)
    info: [
      "bg-info-600", // usa --button-info-bg
      "dark:bg-info-500",
      "text-white", // usa --button-info-text
      "shadow-md",
      "hover:bg-info-700", // usa --button-info-bg-hover
      "dark:hover:bg-info-600",
      "hover:shadow-lg",
      "hover:-translate-y-0.5",
      "active:translate-y-0",
      "active:bg-info-800", // usa --button-info-bg-active
      "dark:active:bg-info-700",
      "active:shadow-md",
      "focus-visible:ring-info-300", // usa --button-info-focus-ring
      "dark:focus-visible:ring-info-400",
      "border-0",
    ],
  };

  // Tamanhos - mínimo de 44x44px (WCAG - requisito 5)
  const sizes: Record<NonNullable<UseTorqBtnProps["size"]>, string[]> = {
    sm: [
      "px-4", // usa --button-size-sm-padding-x
      "py-2.5", // usa --button-size-sm-padding-y
      "text-sm", // usa --button-size-sm-text
      "min-h-[44px]", // usa --button-size-sm-min-height
    ],
    md: [
      "px-6", // usa --button-size-md-padding-x
      "py-3", // usa --button-size-md-padding-y
      "text-base", // usa --button-size-md-text
      "min-h-[48px]", // usa --button-size-md-min-height
    ],
    lg: [
      "px-10", // usa --button-size-lg-padding-x
      "py-4", // usa --button-size-lg-padding-y
      "text-lg", // usa --button-size-lg-text
      "min-h-[56px]", // usa --button-size-lg-min-height
    ],
  };

  // Estados
  const states = {
    disabled:
      disabled || loading
        ? [
            "opacity-50",
            "cursor-not-allowed",
            "pointer-events-none",
            "shadow-none",
            "transform-none", // remove transformações no disabled
          ]
        : ["cursor-pointer", "hover:cursor-pointer"],
    loading: loading ? ["relative", "cursor-wait"] : [],
    block: block ? ["w-full"] : [],
  };

  // Garantir valores válidos com fallback
  const validVariant = variant || "primary";
  const validSize = size || "md";

  const slotContent = ["inline-flex", "items-center", "gap-2", "text-inherit"];

  const spinner = ["h-4", "w-4", "animate-spin"];

  const spinnerCircle = ["opacity-25"];

  return {
    button: [
      ...base,
      ...variants[validVariant],
      ...sizes[validSize],
      ...states.disabled,
      ...states.loading,
      ...states.block,
    ],
    slotContent,
    spinner,
    spinnerCircle,
  };
}
