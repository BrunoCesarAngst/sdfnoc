import type { UseTorqBtnProps } from "@/composables/base/useTorqBtn";
import {
  transitionEaseInOut,
  focusRing,
  surfaceGhost,
  surfaceNeutralSecondary,
  stateHoverSolid,
  stateActiveSolid,
  stateActiveNeutral,
  stateHoverLift,
  stateHoverShadow,
  stateActiveShadow,
  stateDisabled,
  stateCursorPointer,
  stateCursorWait,
  stateActiveScale,
} from "@/recipes/shared";
import {
  useComponentToken as useComponentTokenBase,
  useComponentSizeTokens,
  useComponentBaseTokens,
} from "@/recipes/shared/component-tokens";

// Wrapper para evitar inferência restritiva de tipos do TypeScript
function useComponentToken(component: string, variant: string, property: string): string {
  return useComponentTokenBase(
    component,
    variant,
    property as Parameters<typeof useComponentTokenBase>[2],
  );
}

/**
 * Button Recipe - Ponto único de verdade para estilos do botão
 *
 * Este recipe define TODAS as variantes, tamanhos e estados do botão.
 * Consome tokens semânticos de component-tokens.css e recipes globais compartilhados.
 *
 * Fluxo: Tokens → Semantic Tokens → Shared Recipes → Component Recipe → Composable → Componente
 */
export interface ButtonRecipeReturn {
  button: string[];
  slotContent: string[];
  spinner: string[];
  spinnerCircle: string[];
  iconSize: string;
}

export function buttonRecipe(
  variant: UseTorqBtnProps["variant"] = "primary",
  size: UseTorqBtnProps["size"] = "md",
  disabled: boolean = false,
  loading: boolean = false,
  block: boolean = false,
): ButtonRecipeReturn {
  // Classes base - sempre aplicadas
  // Usa tokens semânticos de componentes quando disponível, fallback para classes Tailwind
  const base = [
    "inline-flex",
    "items-center",
    "justify-center",
    "gap-2",
    useComponentBaseTokens("button", "radius"), // usa --button-base-radius
    useComponentBaseTokens("button", "font-weight"), // usa --button-base-font-weight
    "rounded-lg", // fallback
    "font-semibold", // fallback
    "tracking-normal",
    ...transitionEaseInOut(),
    ...focusRing("primary", 4),
    ...stateActiveScale(0.97),
    "leading-tight",
    "whitespace-nowrap",
    "select-none",
  ];

  // Variantes - usando recipes globais compartilhados + tokens semânticos de componentes
  const variants: Record<NonNullable<UseTorqBtnProps["variant"]>, string[]> = {
    // primário: ação principal, alta visibilidade (azul adaptativo)
    // WCAG AAA: usando primary-700 como base para contraste 7:1 com texto branco
    // Usa classes CSS customizadas que consomem tokens semânticos de componentes
    primary: [
      // Classes CSS customizadas (definidas em style.css) - mais elegante que style inline
      "bg-button-primary", // usa --button-primary-bg (WCAG AAA: primary-700)
      "text-button-primary", // usa --button-primary-text (branco)
      useComponentToken("button", "primary", "shadow"), // usa --button-primary-shadow
      // Fallback com classes Tailwind (caso classes customizadas não estejam disponíveis)
      "bg-primary-700", // fallback
      "text-white", // fallback
      "dark:bg-primary-500", // dark mode fallback
      "shadow-md", // shadow fallback
      "border-0",
      // Estados hover e active usando classes Tailwind padrão
      ...stateHoverSolid("primary"), // hover:bg-primary-800
      ...stateHoverShadow("lg"),
      ...stateHoverLift(),
      ...stateActiveSolid("primary"), // active:bg-primary-900
      ...stateActiveShadow(),
    ],
    // secundário: borda/fundo neutro (cinza adaptativo)
    // Usa tokens semânticos de componentes: --button-secondary-bg, --button-secondary-border, etc
    secondary: [
      useComponentToken("button", "secondary", "bg"), // usa --button-secondary-bg
      useComponentToken("button", "secondary", "text"), // usa --button-secondary-text
      useComponentToken("button", "secondary", "ring"), // usa --button-secondary-focus-ring
      "border-2",
      useComponentToken("button", "secondary", "border"), // usa --button-secondary-border
      "shadow-sm",
      // Estados hover e active
      "hover:bg-bg-tertiary",
      ...stateHoverShadow("md"),
      ...stateHoverLift(),
      ...stateActiveNeutral(),
      // Fallback
      ...surfaceNeutralSecondary(),
      ...focusRing("primary", 4),
      "border-border",
    ],
    // fantasma: somente texto/borda, neutro
    // Usa tokens semânticos de componentes: --button-ghost-bg, --button-ghost-text, etc
    ghost: [
      useComponentToken("button", "ghost", "bg"), // usa --button-ghost-bg
      useComponentToken("button", "ghost", "text"), // usa --button-ghost-text
      useComponentToken("button", "ghost", "ring"), // usa --button-ghost-focus-ring
      "border-0",
      "shadow-none",
      // Estados hover e active
      "hover:bg-bg-secondary",
      ...stateHoverShadow("sm"),
      ...stateActiveNeutral(),
      // Fallback
      ...surfaceGhost(true),
      ...focusRing("primary", 4),
    ],
    // perigo: ações destrutivas (vermelho adaptativo)
    // WCAG AAA: usando error-700 como base para contraste 7:1 com texto branco
    danger: [
      // Classes CSS customizadas (definidas em style.css) - mais elegante que style inline
      "bg-button-danger", // usa --button-danger-bg (WCAG AAA: error-700)
      "text-button-danger", // usa --button-danger-text (branco puro)
      useComponentToken("button", "danger", "ring"), // usa --button-danger-focus-ring
      // Fallback com classes Tailwind (caso classes customizadas não estejam disponíveis)
      "bg-error-700", // fallback
      "text-white", // fallback
      "dark:bg-error-500", // dark mode fallback
      "shadow-md", // shadow fallback
      "border-0",
      // Estados hover e active usando classes Tailwind padrão
      ...stateHoverSolid("danger"), // hover:bg-error-800
      "dark:hover:bg-error-500",
      ...stateHoverShadow("lg"),
      ...stateHoverLift(),
      ...stateActiveSolid("danger"), // active:bg-error-900
      "dark:active:bg-error-600",
      ...stateActiveShadow(),
      ...focusRing("error", 4),
    ],
    // sucesso: confirmação (verde adaptativo)
    // WCAG AAA: usando success-700 como base para contraste 7:1 com texto branco
    success: [
      // Classes CSS customizadas (definidas em style.css) - mais elegante que style inline
      "bg-button-success", // usa --button-success-bg (WCAG AAA: success-700)
      "text-button-success", // usa --button-success-text (branco puro)
      useComponentToken("button", "success", "shadow"), // usa --button-success-shadow
      // Fallback com classes Tailwind (caso classes customizadas não estejam disponíveis)
      "bg-success-700", // fallback
      "text-white", // fallback
      "dark:bg-success-500", // dark mode fallback
      "shadow-md", // shadow fallback
      "border-0",
      // Estados hover e active usando classes Tailwind padrão
      ...stateHoverSolid("success"), // hover:bg-success-800
      ...stateHoverShadow("lg"),
      ...stateHoverLift(),
      ...stateActiveSolid("success"), // active:bg-success-900
      ...stateActiveShadow(),
      ...focusRing("success", 4),
    ],
    // aviso: risco mas não destrutivo (amarelo adaptativo)
    warning: [
      "bg-warning-500", // usa --button-warning-bg (texto escuro, não usa surfaceSolid)
      "dark:bg-warning-600",
      "text-gray-900", // usa --button-warning-text (modo claro)
      "dark:text-gray-50", // modo escuro
      "shadow-md",
      ...stateHoverSolid("warning"),
      ...stateHoverShadow("lg"),
      ...stateHoverLift(),
      ...stateActiveSolid("warning"),
      ...stateActiveShadow(),
      ...focusRing("warning", 4),
      "border-0",
    ],
    // info: informativo (azul info adaptativo)
    // WCAG AAA: usando info-700 como base para contraste 7:1 com texto branco
    info: [
      // Classes CSS customizadas (definidas em style.css) - mais elegante que style inline
      "bg-button-info", // usa --button-info-bg (WCAG AAA: info-700)
      "text-button-info", // usa --button-info-text (branco puro)
      useComponentToken("button", "info", "shadow"), // usa --button-info-shadow
      // Fallback com classes Tailwind (caso classes customizadas não estejam disponíveis)
      "bg-info-700", // fallback
      "text-white", // fallback
      "dark:bg-info-500", // dark mode fallback
      "shadow-md", // shadow fallback
      "border-0",
      // Estados hover e active usando classes Tailwind padrão
      ...stateHoverSolid("info"), // hover:bg-info-800
      ...stateHoverShadow("lg"),
      ...stateHoverLift(),
      ...stateActiveSolid("info"), // active:bg-info-900
      ...stateActiveShadow(),
      ...focusRing("info", 4),
    ],
  };

  // Tamanhos - mínimo de 44x44px (WCAG - requisito 5)
  // Usa tokens semânticos de componentes: --button-size-*-padding-x, --button-size-*-text, etc
  const sizes: Record<NonNullable<UseTorqBtnProps["size"]>, string[]> = {
    sm: [
      useComponentSizeTokens("button", "sm", "padding-x"), // usa --button-size-sm-padding-x
      useComponentSizeTokens("button", "sm", "padding-y"), // usa --button-size-sm-padding-y
      useComponentSizeTokens("button", "sm", "text"), // usa --button-size-sm-text
      useComponentSizeTokens("button", "sm", "min-height"), // usa --button-size-sm-min-height
      // Fallback
      "px-4",
      "py-2.5",
      "text-sm",
      "min-h-[44px]",
    ],
    md: [
      useComponentSizeTokens("button", "md", "padding-x"), // usa --button-size-md-padding-x
      useComponentSizeTokens("button", "md", "padding-y"), // usa --button-size-md-padding-y
      useComponentSizeTokens("button", "md", "text"), // usa --button-size-md-text
      useComponentSizeTokens("button", "md", "min-height"), // usa --button-size-md-min-height
      // Fallback
      "px-6",
      "py-3",
      "text-base",
      "min-h-[48px]",
    ],
    lg: [
      useComponentSizeTokens("button", "lg", "padding-x"), // usa --button-size-lg-padding-x
      useComponentSizeTokens("button", "lg", "padding-y"), // usa --button-size-lg-padding-y
      useComponentSizeTokens("button", "lg", "text"), // usa --button-size-lg-text
      useComponentSizeTokens("button", "lg", "min-height"), // usa --button-size-lg-min-height
      // Fallback
      "px-6",
      "py-4",
      "text-lg",
      "min-h-[56px]",
    ],
  };

  // Estados - usando recipes globais
  const states = {
    disabled:
      disabled || loading
        ? [
            ...stateDisabled(50),
            "shadow-none",
            "transform-none", // remove transformações no disabled
          ]
        : stateCursorPointer(),
    loading: loading ? ["relative", ...stateCursorWait()] : [],
    block: block ? ["w-full"] : [],
  };

  // Garantir valores válidos com fallback
  const validVariant = variant || "primary";
  const validSize = size || "md";

  const slotContent = ["inline-flex", "items-center", "gap-2", "text-inherit"];

  const spinner = ["h-4", "w-4", "animate-spin"];

  const spinnerCircle = ["opacity-25"];

  // Tamanho do ícone baseado no size do botão
  const iconSizes: Record<NonNullable<UseTorqBtnProps["size"]>, string> = {
    sm: "16",
    md: "20",
    lg: "24",
  };
  const iconSize = iconSizes[validSize];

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
    iconSize,
  };
}
