import type { Meta, StoryObj } from "@storybook/vue3";
import { expect, within } from "@storybook/test";

const meta: Meta = {
  title: "Foundations/Tokens",
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
# Design Tokens

Os tokens são os valores fundamentais que definem a identidade visual do Design System Torq.
Eles garantem consistência visual e facilitam manutenção e evolução do sistema.

## Estrutura

- **🎨 Cores**: Paleta completa com 11 tons cada (50-950), cores primárias e semânticas
- **📝 Tipografia**: Escalas de tamanho, pesos e line-heights
- **📏 Espaçamento**: Sistema baseado em múltiplos de 0.25rem (4px)
- **🔄 Border Radius**: Valores padronizados de bordas arredondadas
- **🌑 Sombras**: Sistema de elevação e profundidade
- **🎯 Tokens Semânticos**: Valores nomeados para uso contextual

## Uso

Todos os tokens podem ser usados através das classes utilitárias do Tailwind CSS ou via variáveis CSS.
        `,
      },
    },
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof meta>;

// ==================== definições de tokens ====================

interface ColorToken {
  name: string;
  description?: string;
  tones: number[];
  alias?: string;
}

const primaryColors: ColorToken[] = [
  {
    name: "gray",
    description: "Cores neutras - base para textos e fundos",
    tones: [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950],
  },
  {
    name: "brand",
    description: "Cor da marca - Azul Real (#2563EB)",
    tones: [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950],
  },
  {
    name: "success",
    description: "Cor de sucesso - Verde Esmeralda",
    tones: [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950],
  },
  {
    name: "warning",
    description: "Cor de aviso - Âmbar Quente",
    tones: [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950],
  },
  {
    name: "danger",
    description: "Cor de perigo - Vermelho moderno",
    tones: [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950],
  },
];

const colorAliases: ColorToken[] = [
  {
    name: "primary",
    description: "Cor primária - alias de brand",
    tones: [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950],
    alias: "brand",
  },
  {
    name: "error",
    description: "Cor de erro - alias de danger",
    tones: [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950],
    alias: "danger",
  },
  {
    name: "info",
    description: "Cor informativa - alias de brand",
    tones: [50, 100, 200, 300, 500, 600, 700, 800, 900, 950],
    alias: "brand",
  },
];

const colorPalette: ColorToken[] = [...primaryColors, ...colorAliases];

// Helper functions para gerar classes Tailwind de forma segura (evita interpolação de strings)
function getBgClass(colorName: string, tone: number): string {
  const classMap: Record<string, Record<number, string>> = {
    gray: {
      50: "bg-gray-50",
      100: "bg-gray-100",
      200: "bg-gray-200",
      300: "bg-gray-300",
      400: "bg-gray-400",
      500: "bg-gray-500",
      600: "bg-gray-600",
      700: "bg-gray-700",
      800: "bg-gray-800",
      900: "bg-gray-900",
      950: "bg-gray-950",
    },
    brand: {
      50: "bg-brand-50",
      100: "bg-brand-100",
      200: "bg-brand-200",
      300: "bg-brand-300",
      400: "bg-brand-400",
      500: "bg-brand-500",
      600: "bg-brand-600",
      700: "bg-brand-700",
      800: "bg-brand-800",
      900: "bg-brand-900",
      950: "bg-brand-950",
    },
    success: {
      50: "bg-success-50",
      100: "bg-success-100",
      200: "bg-success-200",
      300: "bg-success-300",
      400: "bg-success-400",
      500: "bg-success-500",
      600: "bg-success-600",
      700: "bg-success-700",
      800: "bg-success-800",
      900: "bg-success-900",
      950: "bg-success-950",
    },
    warning: {
      50: "bg-warning-50",
      100: "bg-warning-100",
      200: "bg-warning-200",
      300: "bg-warning-300",
      400: "bg-warning-400",
      500: "bg-warning-500",
      600: "bg-warning-600",
      700: "bg-warning-700",
      800: "bg-warning-800",
      900: "bg-warning-900",
      950: "bg-warning-950",
    },
    danger: {
      50: "bg-danger-50",
      100: "bg-danger-100",
      200: "bg-danger-200",
      300: "bg-danger-300",
      400: "bg-danger-400",
      500: "bg-danger-500",
      600: "bg-danger-600",
      700: "bg-danger-700",
      800: "bg-danger-800",
      900: "bg-danger-900",
      950: "bg-danger-950",
    },
    primary: {
      50: "bg-primary-50",
      100: "bg-primary-100",
      200: "bg-primary-200",
      300: "bg-primary-300",
      400: "bg-primary-400",
      500: "bg-primary-500",
      600: "bg-primary-600",
      700: "bg-primary-700",
      800: "bg-primary-800",
      900: "bg-primary-900",
      950: "bg-primary-950",
    },
    error: {
      50: "bg-error-50",
      100: "bg-error-100",
      200: "bg-error-200",
      300: "bg-error-300",
      400: "bg-error-400",
      500: "bg-error-500",
      600: "bg-error-600",
      700: "bg-error-700",
      800: "bg-error-800",
      900: "bg-error-900",
      950: "bg-error-950",
    },
    info: {
      50: "bg-info-50",
      100: "bg-info-100",
      200: "bg-info-200",
      300: "bg-info-300",
      500: "bg-info-500",
      600: "bg-info-600",
      700: "bg-info-700",
      800: "bg-info-800",
      900: "bg-info-900",
      950: "bg-info-950",
    },
  };
  return classMap[colorName]?.[tone] || "";
}

function getTextClass(colorName: string, tone: number): string {
  const classMap: Record<string, Record<number, string>> = {
    gray: {
      50: "text-gray-50",
      100: "text-gray-100",
      200: "text-gray-200",
      300: "text-gray-300",
      400: "text-gray-400",
      500: "text-gray-500",
      600: "text-gray-600",
      700: "text-gray-700",
      800: "text-gray-800",
      900: "text-gray-900",
      950: "text-gray-950",
    },
    brand: {
      50: "text-brand-50",
      100: "text-brand-100",
      200: "text-brand-200",
      300: "text-brand-300",
      400: "text-brand-400",
      500: "text-brand-500",
      600: "text-brand-600",
      700: "text-brand-700",
      800: "text-brand-800",
      900: "text-brand-900",
      950: "text-brand-950",
    },
    success: {
      50: "text-success-50",
      100: "text-success-100",
      200: "text-success-200",
      300: "text-success-300",
      400: "text-success-400",
      500: "text-success-500",
      600: "text-success-600",
      700: "text-success-700",
      800: "text-success-800",
      900: "text-success-900",
      950: "text-success-950",
    },
    warning: {
      50: "text-warning-50",
      100: "text-warning-100",
      200: "text-warning-200",
      300: "text-warning-300",
      400: "text-warning-400",
      500: "text-warning-500",
      600: "text-warning-600",
      700: "text-warning-700",
      800: "text-warning-800",
      900: "text-warning-900",
      950: "text-warning-950",
    },
    danger: {
      50: "text-danger-50",
      100: "text-danger-100",
      200: "text-danger-200",
      300: "text-danger-300",
      400: "text-danger-400",
      500: "text-danger-500",
      600: "text-danger-600",
      700: "text-danger-700",
      800: "text-danger-800",
      900: "text-danger-900",
      950: "text-danger-950",
    },
    primary: {
      50: "text-primary-50",
      100: "text-primary-100",
      200: "text-primary-200",
      300: "text-primary-300",
      400: "text-primary-400",
      500: "text-primary-500",
      600: "text-primary-600",
      700: "text-primary-700",
      800: "text-primary-800",
      900: "text-primary-900",
      950: "text-primary-950",
    },
    error: {
      50: "text-error-50",
      100: "text-error-100",
      200: "text-error-200",
      300: "text-error-300",
      400: "text-error-400",
      500: "text-error-500",
      600: "text-error-600",
      700: "text-error-700",
      800: "text-error-800",
      900: "text-error-900",
      950: "text-error-950",
    },
    info: {
      50: "text-info-50",
      100: "text-info-100",
      200: "text-info-200",
      300: "text-info-300",
      500: "text-info-500",
      600: "text-info-600",
      700: "text-info-700",
      800: "text-info-800",
      900: "text-info-900",
      950: "text-info-950",
    },
  };
  return classMap[colorName]?.[tone] || "";
}

interface SpacingToken {
  value: number | string;
  rem: string;
  px: string;
}

const spacingValues: SpacingToken[] = [
  { value: 0, rem: "0", px: "0px" },
  { value: "px", rem: "0.0625rem", px: "1px" },
  { value: "0.5", rem: "0.125rem", px: "2px" },
  { value: 1, rem: "0.25rem", px: "4px" },
  { value: "1.5", rem: "0.375rem", px: "6px" },
  { value: 2, rem: "0.5rem", px: "8px" },
  { value: "2.5", rem: "0.625rem", px: "10px" },
  { value: 3, rem: "0.75rem", px: "12px" },
  { value: "3.5", rem: "0.875rem", px: "14px" },
  { value: 4, rem: "1rem", px: "16px" },
  { value: 5, rem: "1.25rem", px: "20px" },
  { value: 6, rem: "1.5rem", px: "24px" },
  { value: 7, rem: "1.75rem", px: "28px" },
  { value: 8, rem: "2rem", px: "32px" },
  { value: 9, rem: "2.25rem", px: "36px" },
  { value: 10, rem: "2.5rem", px: "40px" },
  { value: 11, rem: "2.75rem", px: "44px" },
  { value: 12, rem: "3rem", px: "48px" },
  { value: 14, rem: "3.5rem", px: "56px" },
  { value: 16, rem: "4rem", px: "64px" },
  { value: 20, rem: "5rem", px: "80px" },
  { value: 24, rem: "6rem", px: "96px" },
  { value: 28, rem: "7rem", px: "112px" },
  { value: 32, rem: "8rem", px: "128px" },
  { value: 36, rem: "9rem", px: "144px" },
  { value: 40, rem: "10rem", px: "160px" },
  { value: 44, rem: "11rem", px: "176px" },
  { value: 48, rem: "12rem", px: "192px" },
  { value: 52, rem: "13rem", px: "208px" },
  { value: 56, rem: "14rem", px: "224px" },
  { value: 60, rem: "15rem", px: "240px" },
  { value: 64, rem: "16rem", px: "256px" },
  { value: 72, rem: "18rem", px: "288px" },
  { value: 80, rem: "20rem", px: "320px" },
  { value: 96, rem: "24rem", px: "384px" },
];

interface RadiusToken {
  name: string;
  rem: string;
  px: string;
}

const radiusValues: RadiusToken[] = [
  { name: "none", rem: "0", px: "0px" },
  { name: "sm", rem: "0.25rem", px: "4px" },
  { name: "md", rem: "0.5rem", px: "8px" },
  { name: "lg", rem: "0.75rem", px: "12px" },
  { name: "xl", rem: "1rem", px: "16px" },
  { name: "2xl", rem: "1.5rem", px: "24px" },
  { name: "3xl", rem: "2rem", px: "32px" },
  { name: "full", rem: "9999px", px: "9999px" },
];

interface ShadowToken {
  name: string;
  description: string;
}

const shadowValues: ShadowToken[] = [
  { name: "sm", description: "Sombra pequena - elementos sutis" },
  { name: "md", description: "Sombra média - cards e modais" },
  { name: "lg", description: "Sombra grande - dropdowns e popovers" },
  { name: "xl", description: "Sombra extra grande - dialogs e overlays" },
  { name: "2xl", description: "Sombra 2x - elementos flutuantes" },
  { name: "inner", description: "Sombra interna - inputs e botões" },
];

interface TypographyToken {
  name: string;
  size: string;
  rem: string;
  px: string;
  description: string;
}

const typographySizes: TypographyToken[] = [
  { name: "xs", size: "0.75rem", rem: "0.75rem", px: "12px", description: "Texto extra pequeno" },
  { name: "sm", size: "0.875rem", rem: "0.875rem", px: "14px", description: "Texto pequeno" },
  { name: "base", size: "1rem", rem: "1rem", px: "16px", description: "Texto base (padrão)" },
  { name: "lg", size: "1.125rem", rem: "1.125rem", px: "18px", description: "Texto grande" },
  { name: "xl", size: "1.25rem", rem: "1.25rem", px: "20px", description: "Texto extra grande" },
  { name: "2xl", size: "1.5rem", rem: "1.5rem", px: "24px", description: "Título nível 4" },
  { name: "3xl", size: "1.875rem", rem: "1.875rem", px: "30px", description: "Título nível 3" },
  { name: "4xl", size: "2.25rem", rem: "2.25rem", px: "36px", description: "Título nível 2" },
  { name: "5xl", size: "3rem", rem: "3rem", px: "48px", description: "Título nível 1 / Display" },
  { name: "6xl", size: "3.75rem", rem: "3.75rem", px: "60px", description: "Hero text" },
];

const fontWeights = [
  { name: "thin", value: "100", description: "Muito fino" },
  { name: "light", value: "300", description: "Leve" },
  { name: "normal", value: "400", description: "Normal (padrão)" },
  { name: "medium", value: "500", description: "Médio" },
  { name: "semibold", value: "600", description: "Semi-negrito" },
  { name: "bold", value: "700", description: "Negrito" },
  { name: "extrabold", value: "800", description: "Extra-negrito" },
  { name: "black", value: "900", description: "Preto" },
];

const lineHeights = [
  { name: "none", value: "1", description: "Sem espaçamento" },
  { name: "tight", value: "1.25", description: "Compacto" },
  { name: "snug", value: "1.375", description: "Ajustado" },
  { name: "normal", value: "1.5", description: "Normal (padrão)" },
  { name: "relaxed", value: "1.625", description: "Relaxado" },
  { name: "loose", value: "2", description: "Espaçado" },
];

const semanticTokens = {
  colors: [
    { name: "bg", description: "Cor de fundo principal", value: "gray-50" },
    { name: "bg-secondary", description: "Cor de fundo secundária", value: "gray-100" },
    { name: "bg-tertiary", description: "Cor de fundo terciária", value: "gray-200" },
    { name: "fg", description: "Cor de texto principal", value: "gray-900" },
    { name: "fg-secondary", description: "Cor de texto secundária", value: "gray-600" },
    { name: "fg-tertiary", description: "Cor de texto terciária", value: "gray-500" },
    { name: "border", description: "Cor de borda principal", value: "gray-200" },
    { name: "primary", description: "Cor primária da marca", value: "brand-600" },
    { name: "success", description: "Cor de sucesso", value: "success-600" },
    { name: "warning", description: "Cor de aviso", value: "warning-600" },
    { name: "error", description: "Cor de erro", value: "danger-600" },
  ],
  typography: [
    { name: "display", description: "Texto display (hero)", value: "text-5xl" },
    { name: "h1", description: "Título nível 1", value: "text-4xl" },
    { name: "h2", description: "Título nível 2", value: "text-3xl" },
    { name: "h3", description: "Título nível 3", value: "text-2xl" },
    { name: "h4", description: "Título nível 4", value: "text-xl" },
    { name: "body", description: "Corpo de texto", value: "text-base" },
    { name: "caption", description: "Texto de legenda", value: "text-xs" },
  ],
};

// ==================== stories ====================

export const Overview: Story = {
  parameters: {
    docs: {
      description: {
        story: "Visão geral completa de todos os tokens disponíveis no Design System Torq.",
      },
    },
  },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);
    const heading = canvas.getByRole("heading", { level: 1, name: /Design Tokens/i });
    await expect(heading).toBeInTheDocument();
  },
  render: () => ({
    setup() {
      return {
        primaryColors: primaryColors.length,
        totalColors: colorPalette.length,
        spacingCount: spacingValues.length,
        typographyCount: typographySizes.length,
        shadowCount: shadowValues.length,
      };
    },
    template: `
      <div class="min-h-screen bg-gray-50 dark:bg-gray-900 p-8 lg:p-12">
        <div class="max-w-7xl mx-auto space-y-12">
          <!-- Hero Section -->
          <header class="text-center space-y-6 py-12" role="banner">
            <h1 class="text-5xl font-bold text-gray-900 dark:text-white" role="heading" aria-level="1">Design Tokens</h1>
            <p class="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Sistema completo de tokens que define a identidade visual do Torq Design System.
              Garante consistência, escalabilidade e facilita manutenção.
            </p>
          </header>

          <!-- Stats Cards -->
          <div class="grid grid-cols-2 md:grid-cols-5 gap-4">
            <div class="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 text-center">
              <div class="text-3xl font-bold text-primary-600 dark:text-primary-400 mb-2">{{ totalColors }}</div>
              <div class="text-sm text-gray-600 dark:text-gray-400">Cores</div>
            </div>
            <div class="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 text-center">
              <div class="text-3xl font-bold text-success-600 dark:text-success-400 mb-2">{{ typographyCount }}</div>
              <div class="text-sm text-gray-600 dark:text-gray-400">Tipografia</div>
            </div>
            <div class="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 text-center">
              <div class="text-3xl font-bold text-warning-600 dark:text-warning-400 mb-2">{{ spacingCount }}</div>
              <div class="text-sm text-gray-600 dark:text-gray-400">Espaçamentos</div>
            </div>
            <div class="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 text-center">
              <div class="text-3xl font-bold text-info-600 dark:text-info-400 mb-2">{{ shadowCount }}</div>
              <div class="text-sm text-gray-600 dark:text-gray-400">Sombras</div>
            </div>
            <div class="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 text-center">
              <div class="text-3xl font-bold text-danger-600 dark:text-danger-400 mb-2">8</div>
              <div class="text-sm text-gray-600 dark:text-gray-400">Border Radius</div>
            </div>
          </div>

          <!-- Quick Reference Cards -->
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <!-- Colors Card -->
            <div class="bg-gradient-to-br from-primary-50 to-primary-100 dark:from-primary-900 dark:to-primary-800 rounded-xl p-6 border border-primary-200 dark:border-primary-700">
              <div class="text-3xl mb-3">🎨</div>
              <h3 class="text-lg font-semibold mb-2 text-gray-900 dark:text-white">Cores</h3>
              <p class="text-sm text-gray-900 dark:text-gray-300 mb-4">
                {{ primaryColors }} cores principais + 3 aliases<br/>
                11 tons cada (50-950)
              </p>
              <div class="space-y-2">
                <div class="flex gap-2">
                  <div class="bg-primary-600 w-8 h-8 rounded"></div>
                  <div class="bg-success-600 w-8 h-8 rounded"></div>
                  <div class="bg-warning-600 w-8 h-8 rounded"></div>
                  <div class="bg-danger-600 w-8 h-8 rounded"></div>
                </div>
                <code class="block text-xs font-mono text-gray-900 dark:text-gray-300 mt-2">
                  bg-{color}-{tone}
                </code>
              </div>
            </div>

            <!-- Typography Card -->
            <div class="bg-gradient-to-br from-success-50 to-success-100 dark:from-success-900 dark:to-success-800 rounded-xl p-6 border border-success-200 dark:border-success-700">
              <div class="text-3xl mb-3">📝</div>
              <h3 class="text-lg font-semibold mb-2 text-gray-900 dark:text-white">Tipografia</h3>
              <p class="text-sm text-gray-900 dark:text-gray-300 mb-4">
                {{ typographyCount }} tamanhos, 8 pesos<br/>
                6 line-heights
              </p>
              <div class="space-y-2">
                <div class="space-y-1">
                  <div class="bg-success-600 h-1 w-full rounded"></div>
                  <div class="bg-success-600 h-2 w-3/4 rounded"></div>
                  <div class="bg-success-600 h-3 w-1/2 rounded"></div>
                </div>
                <code class="block text-xs font-mono text-gray-900 dark:text-gray-300 mt-2">
                  text-{size}, font-{weight}
                </code>
              </div>
            </div>

            <!-- Spacing Card -->
            <div class="bg-gradient-to-br from-warning-50 to-warning-100 dark:from-warning-900 dark:to-warning-800 rounded-xl p-6 border border-warning-200 dark:border-warning-700">
              <div class="text-3xl mb-3">📏</div>
              <h3 class="text-lg font-semibold mb-2 text-gray-900 dark:text-white">Espaçamento</h3>
              <p class="text-sm text-gray-900 dark:text-gray-300 mb-4">
                {{ spacingCount }} valores baseados em<br/>
                0.25rem (4px)
              </p>
              <div class="space-y-2">
                <div class="flex gap-1">
                  <div class="bg-warning-600 h-2 w-2 rounded-full"></div>
                  <div class="bg-warning-600 h-2 w-4 rounded-full"></div>
                  <div class="bg-warning-600 h-2 w-8 rounded-full"></div>
                  <div class="bg-warning-600 h-2 w-12 rounded-full"></div>
                </div>
                <code class="block text-xs font-mono text-gray-900 dark:text-gray-300 mt-2">
                  p-{size}, m-{size}, gap-{size}
                </code>
              </div>
            </div>

            <!-- Shadows Card -->
            <div class="bg-gradient-to-br from-info-50 to-info-100 dark:from-info-900 dark:to-info-800 rounded-xl p-6 border border-info-200 dark:border-info-700">
              <div class="text-3xl mb-3">🌑</div>
              <h3 class="text-lg font-semibold mb-2 text-gray-900 dark:text-white">Sombras</h3>
              <p class="text-sm text-gray-900 dark:text-gray-300 mb-4">
                {{ shadowCount }} níveis de elevação<br/>
                Sistema de profundidade
              </p>
              <div class="space-y-2">
                <div class="flex gap-2 items-center">
                  <div class="bg-info-600 w-8 h-8 rounded shadow-sm"></div>
                  <div class="bg-info-600 w-8 h-8 rounded shadow-md"></div>
                  <div class="bg-info-600 w-8 h-8 rounded shadow-lg"></div>
                </div>
                <code class="block text-xs font-mono text-gray-900 dark:text-gray-300 mt-2">
                  shadow-{size}
                </code>
              </div>
            </div>
          </div>

          <!-- Token Semânticos Preview -->
          <div class="bg-white dark:bg-gray-800 rounded-xl p-8 border border-gray-200 dark:border-gray-700">
            <h2 class="text-2xl font-semibold mb-6 text-gray-900 dark:text-white">🎯 Tokens Semânticos</h2>
            <p class="text-gray-600 dark:text-gray-400 mb-6">
              Tokens nomeados que facilitam o uso contextual e garantem consistência semântica.
            </p>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 class="text-lg font-semibold mb-4 text-gray-900 dark:text-white">Cores Semânticas</h3>
                <div class="space-y-2">
                  <div class="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div class="w-4 h-4 bg-primary-600 rounded"></div>
                    <code class="text-xs font-mono text-gray-900 dark:text-white">primary</code>
                    <span class="text-xs text-gray-600 dark:text-gray-400 ml-auto">brand-600</span>
                  </div>
                  <div class="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div class="w-4 h-4 bg-success-600 rounded"></div>
                    <code class="text-xs font-mono text-gray-900 dark:text-white">success</code>
                    <span class="text-xs text-gray-600 dark:text-gray-400 ml-auto">success-600</span>
                  </div>
                  <div class="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div class="w-4 h-4 bg-warning-600 rounded"></div>
                    <code class="text-xs font-mono text-gray-900 dark:text-white">warning</code>
                    <span class="text-xs text-gray-600 dark:text-gray-400 ml-auto">warning-600</span>
                  </div>
                  <div class="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <div class="w-4 h-4 bg-danger-600 rounded"></div>
                    <code class="text-xs font-mono text-gray-900 dark:text-white">error</code>
                    <span class="text-xs text-gray-600 dark:text-gray-400 ml-auto">danger-600</span>
                  </div>
                </div>
              </div>
              <div>
                <h3 class="text-lg font-semibold mb-4 text-gray-900 dark:text-white">Tipografia Semântica</h3>
                <div class="space-y-2">
                  <div class="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <code class="text-xs font-mono text-gray-900 dark:text-white">display</code>
                    <span class="text-xs text-gray-600 dark:text-gray-400 ml-2">→ text-5xl</span>
                    <div class="text-5xl font-bold text-gray-900 dark:text-white mt-2">Display</div>
                  </div>
                  <div class="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <code class="text-xs font-mono text-gray-900 dark:text-white">h1</code>
                    <span class="text-xs text-gray-600 dark:text-gray-400 ml-2">→ text-4xl</span>
                    <div class="text-4xl font-bold text-gray-900 dark:text-white mt-2">Heading 1</div>
                  </div>
                  <div class="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <code class="text-xs font-mono text-gray-900 dark:text-white">body</code>
                    <span class="text-xs text-gray-600 dark:text-gray-400 ml-2">→ text-base</span>
                    <div class="text-base text-gray-900 dark:text-white mt-2">Body text</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `,
  }),
};

export const Colors: Story = {
  parameters: {
    docs: {
      description: {
        story: `
Paleta completa de cores do Design System com visão de cores de fundo e texto.
Algumas cores são aliases (primary=brand, error=danger, info=brand) mas estão disponíveis para uso semântico.
        `,
      },
    },
  },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);
    const heading = canvas.getByRole("heading", { level: 1, name: /Paleta de Cores/i });
    await expect(heading).toBeInTheDocument();
  },
  render: () => ({
    setup() {
      return { primaryColors, colorAliases, colorPalette, getBgClass, getTextClass };
    },
    template: `
      <div class="min-h-screen bg-gray-50 dark:bg-gray-900 p-6 lg:p-12">
        <div class="max-w-7xl mx-auto space-y-12">
          <!-- Header -->
          <header class="space-y-4" role="banner">
            <h1 class="text-4xl font-bold text-gray-900 dark:text-white" role="heading" aria-level="1">Paleta de Cores</h1>
            <p class="text-lg text-gray-600 dark:text-gray-400 max-w-3xl">
              Sistema de cores completo com 11 tons cada (50-950). As cores são agrupadas em:
              <strong class="text-gray-900 dark:text-white">cores principais</strong> (únicas) e
              <strong class="text-gray-900 dark:text-white">aliases</strong> (semânticos que referenciam cores base).
            </p>
          </header>

          <!-- Aliases Info -->
          <div class="bg-brand-50 dark:bg-brand-900/20 border border-brand-200 dark:border-brand-800 rounded-xl p-6">
            <h3 class="text-lg font-semibold mb-3 text-brand-900 dark:text-brand-200">ℹ️ Sobre Aliases</h3>
            <ul class="space-y-2 text-sm text-brand-800 dark:text-brand-300">
              <li>• <code class="bg-brand-100 dark:bg-brand-800 px-2 py-1 rounded font-mono text-xs">primary</code> = <code class="bg-brand-100 dark:bg-brand-800 px-2 py-1 rounded font-mono text-xs">brand</code> (mesma cor, uso semântico)</li>
              <li>• <code class="bg-brand-100 dark:bg-brand-800 px-2 py-1 rounded font-mono text-xs">error</code> = <code class="bg-brand-100 dark:bg-brand-800 px-2 py-1 rounded font-mono text-xs">danger</code> (mesma cor, uso semântico)</li>
              <li>• <code class="bg-brand-100 dark:bg-brand-800 px-2 py-1 rounded font-mono text-xs">info</code> = <code class="bg-brand-100 dark:bg-brand-800 px-2 py-1 rounded font-mono text-xs">brand</code> (mesma cor, não possui tom 400)</li>
            </ul>
          </div>

          <!-- Cores Principais -->
          <div class="space-y-8">
            <div>
              <h2 class="text-2xl font-semibold mb-4 text-gray-900 dark:text-white" role="heading" aria-level="2">Cores Principais</h2>
              <div class="space-y-12">
                <div v-for="color in primaryColors" :key="color.name" class="space-y-4">
                  <div class="flex items-center gap-3">
                    <h3 class="text-xl font-semibold capitalize text-gray-900 dark:text-white" role="heading" aria-level="3">
                      {{ color.name }}
                    </h3>
                    <span class="text-sm text-gray-500 dark:text-gray-400">
                      {{ color.description }}
                    </span>
                  </div>

                  <div class="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-11 gap-3">
                    <div
                      v-for="tone in color.tones"
                      :key="tone"
                      class="flex flex-col group"
                    >
                      <!-- Background View -->
                      <div
                        :class="[getBgClass(color.name, tone), 'h-20 rounded-lg border-2 transition-all cursor-pointer mb-2']"
                        :style="tone <= 400 ? 'border-gray-300 dark:border-gray-600' : 'border-gray-700 dark:border-gray-400'"
                        @mouseenter="$event.target.classList.add('scale-105', 'shadow-lg')"
                        @mouseleave="$event.target.classList.remove('scale-105', 'shadow-lg')"
                      >
                        <div class="h-full flex items-center justify-center">
                          <span
                            :class="tone <= 400 ? 'text-gray-900 font-bold' : 'text-white font-bold'"
                            class="text-xs opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            {{ tone }}
                          </span>
                        </div>
                      </div>
                      <!-- Text View -->
                      <div class="bg-gray-50 dark:bg-gray-800 p-2 rounded mb-2">
                        <div
                          :class="[getTextClass(color.name, tone), 'font-semibold text-xs text-center']"
                        >
                          Aa
                        </div>
                      </div>
                      <!-- Labels -->
                      <div class="text-center space-y-1">
                        <div class="text-xs font-mono font-semibold text-gray-700 dark:text-gray-300">
                          bg-{{ color.name }}-{{ tone }}
                        </div>
                        <div class="text-[10px] text-gray-500 dark:text-gray-500">
                          text-{{ color.name }}-{{ tone }}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Aliases -->
            <div>
              <h2 class="text-2xl font-semibold mb-4 text-gray-900 dark:text-white" role="heading" aria-level="2">Aliases Semânticos</h2>
              <div class="space-y-12">
                <div v-for="color in colorAliases" :key="color.name" class="space-y-4">
                  <div class="flex items-center gap-3">
                    <h3 class="text-xl font-semibold capitalize text-gray-900 dark:text-white" role="heading" aria-level="3">
                      {{ color.name }}
                    </h3>
                    <span class="text-sm text-gray-500 dark:text-gray-400">
                      {{ color.description }}
                    </span>
                    <span class="px-2 py-1 bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200 text-xs rounded font-semibold">
                      = {{ color.alias }}
                    </span>
                  </div>

                  <div class="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-11 gap-3">
                    <div
                      v-for="tone in color.tones"
                      :key="tone"
                      class="flex flex-col group"
                    >
                      <!-- Background View -->
                      <div
                        :class="[getBgClass(color.name, tone), 'h-20 rounded-lg border-2 transition-all cursor-pointer mb-2']"
                        :style="tone <= 400 ? 'border-gray-300 dark:border-gray-600' : 'border-gray-700 dark:border-gray-400'"
                        @mouseenter="$event.target.classList.add('scale-105', 'shadow-lg')"
                        @mouseleave="$event.target.classList.remove('scale-105', 'shadow-lg')"
                      >
                        <div class="h-full flex items-center justify-center">
                          <span
                            :class="tone <= 400 ? 'text-gray-900 font-bold' : 'text-white font-bold'"
                            class="text-xs opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            {{ tone }}
                          </span>
                        </div>
                      </div>
                      <!-- Text View -->
                      <div class="bg-gray-50 dark:bg-gray-800 p-2 rounded mb-2">
                        <div
                          :class="[getTextClass(color.name, tone), 'font-semibold text-xs text-center']"
                        >
                          Aa
                        </div>
                      </div>
                      <!-- Labels -->
                      <div class="text-center space-y-1">
                        <div class="text-xs font-mono font-semibold text-gray-700 dark:text-gray-300">
                          bg-{{ color.name }}-{{ tone }}
                        </div>
                        <div class="text-[10px] text-gray-500 dark:text-gray-500">
                          text-{{ color.name }}-{{ tone }}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Usage Examples -->
          <div class="mt-16 bg-white dark:bg-gray-800 rounded-xl p-8 border border-gray-200 dark:border-gray-700">
            <h3 class="text-xl font-semibold mb-4 text-gray-900 dark:text-white">💡 Como Usar</h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-gray-900 dark:text-gray-300">
              <div class="space-y-3">
                <h4 class="font-semibold text-gray-900 dark:text-white">Cores de Fundo</h4>
                <div class="space-y-2">
                  <div>
                    <code class="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded font-mono text-xs">bg-primary-600</code>
                    <span class="ml-2">→ Fundo primário (mesmo que bg-brand-600)</span>
                  </div>
                  <div>
                    <code class="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded font-mono text-xs">bg-success-500</code>
                    <span class="ml-2">→ Fundo de sucesso</span>
                  </div>
                  <div>
                    <code class="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded font-mono text-xs">bg-error-600</code>
                    <span class="ml-2">→ Fundo de erro (mesmo que bg-danger-600)</span>
                  </div>
                </div>
              </div>
              <div class="space-y-3">
                <h4 class="font-semibold text-gray-900 dark:text-white">Cores de Texto</h4>
                <div class="space-y-2">
                  <div>
                    <code class="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded font-mono text-xs">text-primary-600</code>
                    <span class="ml-2">→ Texto primário</span>
                  </div>
                  <div>
                    <code class="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded font-mono text-xs">text-success-500</code>
                    <span class="ml-2">→ Texto de sucesso</span>
                  </div>
                  <div>
                    <code class="bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded font-mono text-xs">border-warning-300</code>
                    <span class="ml-2">→ Borda de aviso</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `,
  }),
};

export const Typography: Story = {
  parameters: {
    docs: {
      description: {
        story: "Sistema completo de tipografia com tamanhos, pesos e line-heights.",
      },
    },
  },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);
    const heading = canvas.getByRole("heading", { level: 1, name: /Tipografia/i });
    await expect(heading).toBeInTheDocument();
  },
  render: () => ({
    setup() {
      return { typographySizes, fontWeights, lineHeights };
    },
    template: `
      <div class="min-h-screen bg-gray-50 dark:bg-gray-900 p-8 lg:p-12">
        <div class="max-w-7xl mx-auto space-y-12">
          <div class="space-y-4">
            <h1 class="text-4xl font-bold text-gray-900 dark:text-white">Tipografia</h1>
            <p class="text-lg text-gray-600 dark:text-gray-400">
              Sistema completo de tipografia com escalas de tamanho, pesos de fonte e line-heights.
            </p>
          </div>

          <!-- Font Sizes -->
          <div class="bg-white dark:bg-gray-800 rounded-xl p-8 border border-gray-200 dark:border-gray-700">
            <h2 class="text-2xl font-semibold mb-6 text-gray-900 dark:text-white">Tamanhos de Fonte</h2>
            <div class="space-y-6">
              <div
                v-for="size in typographySizes"
                :key="size.name"
                class="border-b border-gray-200 dark:border-gray-700 pb-6 last:border-0"
              >
                <div class="flex items-baseline gap-4 mb-2">
                  <code class="text-sm font-mono bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded text-gray-900 dark:text-white">
                    text-{{ size.name }}
                  </code>
                  <span class="text-sm text-gray-600 dark:text-gray-400">{{ size.rem }} / {{ size.px }}</span>
                  <span class="text-xs text-gray-500 dark:text-gray-500">{{ size.description }}</span>
                </div>
                <div :class="['text-' + size.name, 'font-normal text-gray-900 dark:text-white']">
                  The quick brown fox jumps over the lazy dog
                </div>
              </div>
            </div>
          </div>

          <!-- Font Weights -->
          <div class="bg-white dark:bg-gray-800 rounded-xl p-8 border border-gray-200 dark:border-gray-700">
            <h2 class="text-2xl font-semibold mb-6 text-gray-900 dark:text-white">Pesos de Fonte</h2>
            <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div
                v-for="weight in fontWeights"
                :key="weight.name"
                class="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg"
              >
                <code class="text-xs font-mono text-gray-600 dark:text-gray-400 block mb-2">
                  font-{{ weight.name }}
                </code>
                <div :class="['font-' + weight.name, 'text-lg text-gray-900 dark:text-white']">
                  {{ weight.description }}
                </div>
                <div class="text-xs text-gray-500 dark:text-gray-500 mt-1">Weight: {{ weight.value }}</div>
              </div>
            </div>
          </div>

          <!-- Line Heights -->
          <div class="bg-white dark:bg-gray-800 rounded-xl p-8 border border-gray-200 dark:border-gray-700">
            <h2 class="text-2xl font-semibold mb-6 text-gray-900 dark:text-white">Line Heights</h2>
            <div class="space-y-6">
              <div
                v-for="lh in lineHeights"
                :key="lh.name"
                class="border-b border-gray-200 dark:border-gray-700 pb-6 last:border-0"
              >
                <div class="flex items-center gap-4 mb-2">
                  <code class="text-sm font-mono bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded text-gray-900 dark:text-white">
                    leading-{{ lh.name }}
                  </code>
                  <span class="text-sm text-gray-600 dark:text-gray-400">{{ lh.value }}</span>
                  <span class="text-xs text-gray-500 dark:text-gray-500">{{ lh.description }}</span>
                </div>
                <div :class="['leading-' + lh.name, 'text-base text-gray-900 dark:text-white max-w-md']">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.
                </div>
              </div>
            </div>
          </div>

          <!-- Usage Examples -->
          <div class="bg-white dark:bg-gray-800 rounded-xl p-8 border border-gray-200 dark:border-gray-700">
            <h2 class="text-2xl font-semibold mb-6 text-gray-900 dark:text-white">💡 Exemplos de Uso</h2>
            <div class="space-y-4">
              <div class="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <code class="text-xs font-mono text-gray-600 dark:text-gray-400 block mb-2">text-4xl font-bold</code>
                <div class="text-4xl font-bold text-gray-900 dark:text-white">Título Principal</div>
              </div>
              <div class="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <code class="text-xs font-mono text-gray-600 dark:text-gray-400 block mb-2">text-xl font-semibold</code>
                <div class="text-xl font-semibold text-gray-900 dark:text-white">Subtítulo</div>
              </div>
              <div class="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <code class="text-xs font-mono text-gray-600 dark:text-gray-400 block mb-2">text-base font-normal leading-relaxed</code>
                <div class="text-base font-normal leading-relaxed text-gray-900 dark:text-white">
                  Corpo de texto com espaçamento relaxado. Ideal para parágrafos longos que precisam de melhor legibilidade.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `,
  }),
};

export const Spacing: Story = {
  parameters: {
    docs: {
      description: {
        story: `
Sistema de espaçamento baseado em múltiplos de 0.25rem (4px).
Use com classes como \`p-{size}\`, \`m-{size}\`, \`gap-{size}\`, etc.
        `,
      },
    },
  },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);
    const heading = canvas.getByRole("heading", { level: 2, name: /Sistema de Espaçamento/i });
    await expect(heading).toBeInTheDocument();
  },
  render: () => ({
    setup() {
      const commonSpacing = spacingValues.slice(0, 20);
      return { spacingValues, commonSpacing };
    },
    template: `
      <div class="min-h-screen bg-gray-50 dark:bg-gray-900 p-8">
        <div class="max-w-7xl mx-auto space-y-12">
          <div class="space-y-2">
            <h2 class="text-3xl font-bold text-gray-900 dark:text-white">Sistema de Espaçamento</h2>
            <p class="text-gray-600 dark:text-gray-400">
              Baseado em múltiplos de 0.25rem (4px). Use com classes utilitárias do Tailwind.
            </p>
          </div>

          <!-- Padding -->
          <div class="space-y-6">
            <div>
              <h3 class="text-xl font-semibold mb-4 text-gray-900 dark:text-white">Padding (p-*)</h3>
              <div class="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
                <div class="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-10 gap-4">
                  <div
                    v-for="space in commonSpacing"
                    :key="space.value"
                    class="flex flex-col"
                  >
                    <div
                      :class="['bg-primary-100 dark:bg-primary-900 p-' + space.value, 'rounded-lg border border-gray-200 dark:border-gray-700 mb-2 min-h-[60px] flex items-center justify-center']"
                    >
                      <div class="bg-primary-600 w-full h-3 rounded"></div>
                    </div>
                    <div class="text-center">
                      <div class="text-xs font-mono font-semibold text-gray-700 dark:text-gray-300">
                        p-{{ space.value }}
                      </div>
                      <div class="text-[10px] text-gray-500 dark:text-gray-500 mt-0.5">
                        {{ space.rem }} / {{ space.px }}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Margin -->
            <div>
              <h3 class="text-xl font-semibold mb-4 text-gray-900 dark:text-white">Margin (m-*)</h3>
              <div class="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
                <div class="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-10 gap-4">
                  <div
                    v-for="space in commonSpacing"
                    :key="space.value"
                    class="flex flex-col"
                  >
                    <div class="bg-gray-100 dark:bg-gray-700 rounded-lg mb-2 relative min-h-[80px]">
                      <div
                        :class="['bg-primary-600 m-' + space.value, 'rounded min-h-[20px]']"
                      ></div>
                    </div>
                    <div class="text-center">
                      <div class="text-xs font-mono font-semibold text-gray-700 dark:text-gray-300">
                        m-{{ space.value }}
                      </div>
                      <div class="text-[10px] text-gray-500 dark:text-gray-500 mt-0.5">
                        {{ space.rem }} / {{ space.px }}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Gap -->
            <div>
              <h3 class="text-xl font-semibold mb-4 text-gray-900 dark:text-white">Gap (gap-*)</h3>
              <div class="bg-white dark:bg-gray-800 rounded-lg p-6 border border-gray-200 dark:border-gray-700">
                <div class="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-10 gap-4">
                  <div
                    v-for="space in commonSpacing"
                    :key="space.value"
                    class="flex flex-col"
                  >
                    <div class="bg-gray-100 dark:bg-gray-700 rounded-lg mb-2 p-2">
                      <div :class="['flex gap-' + space.value]">
                        <div class="bg-primary-600 w-4 h-4 rounded shrink-0"></div>
                        <div class="bg-primary-600 w-4 h-4 rounded shrink-0"></div>
                      </div>
                    </div>
                    <div class="text-center">
                      <div class="text-xs font-mono font-semibold text-gray-700 dark:text-gray-300">
                        gap-{{ space.value }}
                      </div>
                      <div class="text-[10px] text-gray-500 dark:text-gray-500 mt-0.5">
                        {{ space.rem }} / {{ space.px }}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Full Spacing Table -->
          <div class="bg-white dark:bg-gray-800 rounded-xl p-8 border border-gray-200 dark:border-gray-700">
            <h3 class="text-xl font-semibold mb-6 text-gray-900 dark:text-white">📊 Tabela Completa de Espaçamentos</h3>
            <div class="overflow-x-auto">
              <table class="w-full text-sm">
                <thead>
                  <tr class="border-b border-gray-200 dark:border-gray-700">
                    <th class="text-left py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">Classe</th>
                    <th class="text-left py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">Rem</th>
                    <th class="text-left py-3 px-4 font-semibold text-gray-700 dark:text-gray-300">Pixels</th>
                  </tr>
                </thead>
                <tbody>
                  <tr
                    v-for="space in spacingValues"
                    :key="space.value"
                    class="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700"
                  >
                    <td class="py-3 px-4 font-mono font-semibold text-gray-900 dark:text-white">
                      p-{{ space.value }}, m-{{ space.value }}, gap-{{ space.value }}
                    </td>
                    <td class="py-3 px-4 text-gray-600 dark:text-gray-400">{{ space.rem }}</td>
                    <td class="py-3 px-4 text-gray-600 dark:text-gray-400">{{ space.px }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    `,
  }),
};

export const BorderRadius: Story = {
  parameters: {
    docs: {
      description: {
        story: "Valores de bordas arredondadas disponíveis. Use com a classe `rounded-{size}`.",
      },
    },
  },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);
    const heading = canvas.getByRole("heading", { level: 2, name: /Border Radius/i });
    await expect(heading).toBeInTheDocument();
  },
  render: () => ({
    setup() {
      return { radiusValues };
    },
    template: `
      <div class="min-h-screen bg-white dark:bg-gray-900 p-8">
        <div class="max-w-7xl mx-auto space-y-8">
          <div class="space-y-2">
            <h2 class="text-3xl font-bold text-gray-900 dark:text-white" role="heading" aria-level="2">Border Radius</h2>
            <p class="text-gray-600 dark:text-gray-400">
              Use as classes <code class="bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded font-mono text-sm">rounded-{size}</code>
              para aplicar bordas arredondadas nos elementos.
            </p>
          </div>

          <div class="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-8">
            <div
              v-for="radius in radiusValues"
              :key="radius.name"
              class="flex flex-col items-center"
            >
              <div
                :class="['bg-primary-600 w-32 h-32 rounded-' + radius.name, 'mb-4 border-4 border-gray-200 dark:border-gray-700 flex items-center justify-center shadow-lg']"
              >
                <span class="text-white text-sm font-bold">{{ radius.name === 'none' ? '0' : radius.name }}</span>
              </div>
              <div class="text-center space-y-1">
                <div class="text-sm font-mono font-semibold text-gray-700 dark:text-gray-300">
                  rounded-{{ radius.name }}
                </div>
                <div class="text-xs text-gray-500 dark:text-gray-500">
                  {{ radius.rem }} / {{ radius.px }}
                </div>
              </div>
            </div>
          </div>

          <!-- Usage Examples -->
          <div class="mt-12 bg-gray-50 dark:bg-gray-800 rounded-xl p-8 border border-gray-200 dark:border-gray-700">
            <h3 class="text-xl font-semibold mb-6 text-gray-900 dark:text-white">💡 Exemplos de Uso</h3>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div class="space-y-3">
                <div class="bg-primary-600 rounded-none p-4 text-white text-center font-semibold">
                  rounded-none
                </div>
                <code class="block text-xs font-mono text-gray-600 dark:text-gray-400 text-center">
                  rounded-none
                </code>
              </div>
              <div class="space-y-3">
                <div class="bg-success-600 rounded-lg p-4 text-white text-center font-semibold">
                  rounded-lg
                </div>
                <code class="block text-xs font-mono text-gray-600 dark:text-gray-400 text-center">
                  rounded-lg
                </code>
              </div>
              <div class="space-y-3">
                <div class="bg-danger-600 rounded-full p-4 text-white text-center font-semibold">
                  rounded-full
                </div>
                <code class="block text-xs font-mono text-gray-600 dark:text-gray-400 text-center">
                  rounded-full
                </code>
              </div>
            </div>
          </div>
        </div>
      </div>
    `,
  }),
};

export const Shadows: Story = {
  parameters: {
    docs: {
      description: {
        story: "Sistema de sombras para criar hierarquia visual e profundidade.",
      },
    },
  },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);
    const heading = canvas.getByRole("heading", { level: 1, name: /Sistema de Sombras/i });
    await expect(heading).toBeInTheDocument();
  },
  render: () => ({
    setup() {
      return { shadowValues };
    },
    template: `
      <div class="min-h-screen bg-gray-50 dark:bg-gray-900 p-8 lg:p-12">
        <div class="max-w-7xl mx-auto space-y-12">
          <div class="space-y-4">
            <h1 class="text-4xl font-bold text-gray-900 dark:text-white">Sistema de Sombras</h1>
            <p class="text-lg text-gray-600 dark:text-gray-400">
              Sistema de elevação que cria hierarquia visual e profundidade na interface.
            </p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div
              v-for="shadow in shadowValues"
              :key="shadow.name"
              class="bg-white dark:bg-gray-800 rounded-xl p-8 border border-gray-200 dark:border-gray-700"
              :class="'shadow-' + shadow.name"
            >
              <div class="space-y-4">
                <div class="flex items-center justify-between">
                  <code class="text-sm font-mono bg-gray-100 dark:bg-gray-700 px-3 py-1 rounded text-gray-900 dark:text-white">
                    shadow-{{ shadow.name }}
                  </code>
                </div>
                <p class="text-sm text-gray-600 dark:text-gray-400">
                  {{ shadow.description }}
                </p>
                <div class="h-32 bg-gradient-to-br from-primary-50 to-primary-100 dark:from-primary-900 dark:to-primary-800 rounded-lg flex items-center justify-center">
                  <span class="text-primary-600 dark:text-primary-400 font-semibold">Preview</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Usage Examples -->
          <div class="bg-white dark:bg-gray-800 rounded-xl p-8 border border-gray-200 dark:border-gray-700">
            <h2 class="text-2xl font-semibold mb-6 text-gray-900 dark:text-white">💡 Casos de Uso</h2>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div class="space-y-4">
                <h3 class="text-lg font-semibold text-gray-900 dark:text-white">Elementos Elevados</h3>
                <div class="space-y-3">
                  <div class="p-4 bg-white dark:bg-gray-700 rounded-lg shadow-sm">
                    <code class="text-xs font-mono text-gray-600 dark:text-gray-400">shadow-sm</code>
                    <p class="text-sm text-gray-600 dark:text-gray-400 mt-2">Cards, inputs, elementos sutis</p>
                  </div>
                  <div class="p-4 bg-white dark:bg-gray-700 rounded-lg shadow-md">
                    <code class="text-xs font-mono text-gray-600 dark:text-gray-400">shadow-md</code>
                    <p class="text-sm text-gray-600 dark:text-gray-400 mt-2">Modais, dialogs, overlays</p>
                  </div>
                  <div class="p-4 bg-white dark:bg-gray-700 rounded-lg shadow-lg">
                    <code class="text-xs font-mono text-gray-600 dark:text-gray-400">shadow-lg</code>
                    <p class="text-sm text-gray-600 dark:text-gray-400 mt-2">Dropdowns, popovers</p>
                  </div>
                </div>
              </div>
              <div class="space-y-4">
                <h3 class="text-lg font-semibold text-gray-900 dark:text-white">Elementos Flutuantes</h3>
                <div class="space-y-3">
                  <div class="p-4 bg-white dark:bg-gray-700 rounded-lg shadow-xl">
                    <code class="text-xs font-mono text-gray-600 dark:text-gray-400">shadow-xl</code>
                    <p class="text-sm text-gray-600 dark:text-gray-400 mt-2">Tooltips, menus flutuantes</p>
                  </div>
                  <div class="p-4 bg-white dark:bg-gray-700 rounded-lg shadow-2xl">
                    <code class="text-xs font-mono text-gray-600 dark:text-gray-400">shadow-2xl</code>
                    <p class="text-sm text-gray-600 dark:text-gray-400 mt-2">Elementos de destaque máximo</p>
                  </div>
                  <div class="p-4 bg-gray-100 dark:bg-gray-600 rounded-lg shadow-inner">
                    <code class="text-xs font-mono text-gray-600 dark:text-gray-400">shadow-inner</code>
                    <p class="text-sm text-gray-600 dark:text-gray-400 mt-2">Inputs, botões pressionados</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `,
  }),
};

export const SemanticTokens: Story = {
  parameters: {
    docs: {
      description: {
        story: "Tokens semânticos que facilitam o uso contextual e garantem consistência.",
      },
    },
  },
  play: async ({ canvasElement }: { canvasElement: HTMLElement }) => {
    const canvas = within(canvasElement);
    const heading = canvas.getByRole("heading", { level: 1, name: /Tokens Semânticos/i });
    await expect(heading).toBeInTheDocument();
  },
  render: () => ({
    setup() {
      return { semanticTokens };
    },
    template: `
      <div class="min-h-screen bg-gray-50 dark:bg-gray-900 p-8 lg:p-12">
        <div class="max-w-7xl mx-auto space-y-12">
          <div class="space-y-4">
            <h1 class="text-4xl font-bold text-gray-900 dark:text-white">Tokens Semânticos</h1>
            <p class="text-lg text-gray-600 dark:text-gray-400 max-w-3xl">
              Tokens nomeados que facilitam o uso contextual e garantem consistência semântica.
              Use esses tokens quando quiser que o sistema se adapte automaticamente ao tema.
            </p>
          </div>

          <!-- Cores Semânticas -->
          <div class="bg-white dark:bg-gray-800 rounded-xl p-8 border border-gray-200 dark:border-gray-700">
            <h2 class="text-2xl font-semibold mb-6 text-gray-900 dark:text-white">🎨 Cores Semânticas</h2>
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div
                v-for="token in semanticTokens.colors"
                :key="token.name"
                class="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600"
              >
                <div class="flex items-center justify-between mb-2">
                  <code class="text-sm font-mono text-gray-900 dark:text-white">--color-{{ token.name }}</code>
                  <span class="text-xs text-gray-500 dark:text-gray-400">{{ token.value }}</span>
                </div>
                <p class="text-sm text-gray-600 dark:text-gray-400">{{ token.description }}</p>
                <div class="mt-3 h-8 rounded" :class="'bg-' + token.value"></div>
              </div>
            </div>
          </div>

          <!-- Tipografia Semântica -->
          <div class="bg-white dark:bg-gray-800 rounded-xl p-8 border border-gray-200 dark:border-gray-700">
            <h2 class="text-2xl font-semibold mb-6 text-gray-900 dark:text-white">📝 Tipografia Semântica</h2>
            <div class="space-y-6">
              <div
                v-for="token in semanticTokens.typography"
                :key="token.name"
                class="border-b border-gray-200 dark:border-gray-700 pb-6 last:border-0"
              >
                <div class="flex items-center justify-between mb-3">
                  <code class="text-sm font-mono bg-gray-100 dark:bg-gray-700 px-3 py-1 rounded text-gray-900 dark:text-white">
                    --text-{{ token.name }}
                  </code>
                  <span class="text-xs text-gray-500 dark:text-gray-400">{{ token.value }}</span>
                </div>
                <p class="text-sm text-gray-600 dark:text-gray-400 mb-3">{{ token.description }}</p>
                <div :class="[token.value, 'font-normal text-gray-900 dark:text-white']">
                  {{ token.name === 'display' ? 'Display Text' : token.name === 'h1' ? 'Heading 1' : token.name === 'h2' ? 'Heading 2' : token.name === 'h3' ? 'Heading 3' : token.name === 'h4' ? 'Heading 4' : token.name === 'body' ? 'Body text - Lorem ipsum dolor sit amet' : 'Caption text' }}
                </div>
              </div>
            </div>
          </div>

          <!-- Usage Guide -->
          <div class="bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-700 rounded-xl p-8 border border-gray-200 dark:border-gray-600">
            <h2 class="text-2xl font-semibold mb-6 text-gray-900 dark:text-white">📖 Como Usar Tokens Semânticos</h2>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div class="space-y-4">
                <h3 class="text-lg font-semibold text-gray-900 dark:text-white">Via CSS Variables</h3>
                <pre class="bg-gray-900 dark:bg-gray-950 text-gray-100 p-4 rounded-lg text-xs overflow-x-auto"><code>/* Cores */
background: var(--color-bg);
color: var(--color-fg);
border-color: var(--color-border);

/* Tipografia */
font-size: var(--text-h1);
font-size: var(--text-body);</code></pre>
              </div>
              <div class="space-y-4">
                <h3 class="text-lg font-semibold text-gray-900 dark:text-white">Via Tailwind Classes</h3>
                <pre class="bg-gray-900 dark:bg-gray-950 text-gray-100 p-4 rounded-lg text-xs overflow-x-auto"><code>&lt;div class="bg-bg text-fg"&gt;
  &lt;h1 class="text-h1"&gt;Título&lt;/h1&gt;
  &lt;p class="text-body"&gt;Corpo&lt;/p&gt;
&lt;/div&gt;</code></pre>
              </div>
            </div>
          </div>
        </div>
      </div>
    `,
  }),
};
