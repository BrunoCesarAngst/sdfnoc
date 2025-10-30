import type { Meta, StoryObj } from "@storybook/vue3";

const meta: Meta = {
  title: "Foundations/Tokens",
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
# Tokens do Design System

Os tokens são os valores primitivos que definem a identidade visual do Design System Torq.

## Categorias de Tokens

- **Cores de Fundo (bg-*)**: Paleta completa de cores de fundo
- **Cores de Texto (text-*)**: Paleta completa de cores de texto
- **Espaçamento (p-*, m-*, gap-*)**: Sistema de espaçamento consistente
- **Border Radius (rounded-*)**: Valores de bordas arredondadas
        `,
      },
    },
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof meta>;

// Cores de fundo
const backgroundColors = [
  { name: "gray", tones: [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950] },
  { name: "brand", tones: [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950] },
  { name: "primary", tones: [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950] },
  { name: "success", tones: [50, 100, 200, 300, 500, 600, 700, 800, 900, 950] },
  { name: "warning", tones: [50, 100, 200, 300, 500, 600, 700, 800, 900, 950] },
  { name: "danger", tones: [50, 100, 200, 300, 500, 600, 700, 800, 900, 950] },
  { name: "error", tones: [50, 100, 200, 300, 500, 600, 700, 800, 900, 950] },
  { name: "info", tones: [50, 100, 200, 300, 500, 600, 700, 800, 900, 950] },
];

// Cores de texto
const textColors = [
  { name: "gray", tones: [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950] },
  { name: "brand", tones: [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950] },
  { name: "primary", tones: [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950] },
  { name: "success", tones: [50, 100, 200, 300, 500, 600, 700, 800, 900, 950] },
  { name: "warning", tones: [50, 100, 200, 300, 500, 600, 700, 800, 900, 950] },
  { name: "danger", tones: [50, 100, 200, 300, 500, 600, 700, 800, 900, 950] },
  { name: "error", tones: [50, 100, 200, 300, 500, 600, 700, 800, 900, 950] },
  { name: "info", tones: [50, 100, 200, 300, 500, 600, 700, 800, 900, 950] },
];

// Espaçamentos
const spacing = [
  0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 16, 20, 24, 28, 32, 36, 40, 44,
  48, 52, 56, 60, 64, 72, 80, 96,
];

// Border radius
const borderRadius = ["none", "sm", "md", "lg", "xl", "2xl", "3xl", "full"];

export const BackgroundColors: Story = {
  render: () => ({
    template: `
      <div class="p-8 space-y-8">
        <div>
          <h2 class="text-2xl font-bold mb-4">Cores de Fundo (bg-*)</h2>
          <p class="text-gray-600 mb-6">Todos os tokens de cor de fundo disponíveis no Design System</p>
        </div>
        ${backgroundColors
          .map(
            (color) => `
          <div class="mb-8">
            <h3 class="text-lg font-semibold mb-4 capitalize">${color.name}</h3>
            <div class="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-11 gap-4">
              ${color.tones
                .map(
                  (tone) => `
                <div class="flex flex-col">
                  <div class="bg-${color.name}-${tone} h-20 rounded-lg border border-gray-200 mb-2"></div>
                  <div class="text-xs text-center">
                    <div class="font-mono font-semibold">bg-${color.name}-${tone}</div>
                  </div>
                </div>
              `
                )
                .join("")}
            </div>
          </div>
        `
          )
          .join("")}
      </div>
    `,
  }),
};

export const TextColors: Story = {
  render: () => ({
    template: `
      <div class="p-8 space-y-8 bg-white">
        <div>
          <h2 class="text-2xl font-bold mb-4">Cores de Texto (text-*)</h2>
          <p class="text-gray-600 mb-6">Todos os tokens de cor de texto disponíveis no Design System</p>
        </div>
        ${textColors
          .map(
            (color) => `
          <div class="mb-8">
            <h3 class="text-lg font-semibold mb-4 capitalize">${color.name}</h3>
            <div class="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-11 gap-4">
              ${color.tones
                .map(
                  (tone) => `
                <div class="flex flex-col p-4 bg-gray-50 rounded-lg">
                  <div class="text-${color.name}-${tone} font-semibold mb-2">Texto exemplo</div>
                  <div class="text-xs text-gray-600 text-center">
                    <div class="font-mono">text-${color.name}-${tone}</div>
                  </div>
                </div>
              `
                )
                .join("")}
            </div>
          </div>
        `
          )
          .join("")}
      </div>
    `,
  }),
};

export const Spacing: Story = {
  render: () => ({
    template: `
      <div class="p-8 space-y-8">
        <div>
          <h2 class="text-2xl font-bold mb-4">Espaçamento (p-*, m-*, gap-*)</h2>
          <p class="text-gray-600 mb-6">Sistema de espaçamento baseado em múltiplos de 0.25rem (4px)</p>
        </div>
        <div class="space-y-6">
          <div>
            <h3 class="text-lg font-semibold mb-4">Padding (p-*)</h3>
            <div class="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-12 gap-4">
              ${spacing
                .map(
                  (space) => `
                <div class="flex flex-col">
                  <div class="bg-primary-100 p-${space} rounded-lg border border-gray-200 mb-2">
                    <div class="bg-primary-600 w-full h-4 rounded"></div>
                  </div>
                  <div class="text-xs text-center">
                    <div class="font-mono font-semibold">p-${space}</div>
                  </div>
                </div>
              `
                )
                .join("")}
            </div>
          </div>
          <div>
            <h3 class="text-lg font-semibold mb-4">Margin (m-*)</h3>
            <div class="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-12 gap-4">
              ${spacing
                .slice(0, 12)
                .map(
                  (space) => `
                <div class="flex flex-col">
                  <div class="bg-gray-100 rounded-lg mb-2 relative">
                    <div class="bg-primary-600 m-${space} rounded">
                      <div class="h-4"></div>
                    </div>
                  </div>
                  <div class="text-xs text-center">
                    <div class="font-mono font-semibold">m-${space}</div>
                  </div>
                </div>
              `
                )
                .join("")}
            </div>
          </div>
          <div>
            <h3 class="text-lg font-semibold mb-4">Gap (gap-*)</h3>
            <div class="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-12 gap-4">
              ${spacing
                .slice(0, 12)
                .map(
                  (space) => `
                <div class="flex flex-col">
                  <div class="bg-gray-100 rounded-lg mb-2 p-2">
                    <div class="flex gap-${space}">
                      <div class="bg-primary-600 w-4 h-4 rounded"></div>
                      <div class="bg-primary-600 w-4 h-4 rounded"></div>
                    </div>
                  </div>
                  <div class="text-xs text-center">
                    <div class="font-mono font-semibold">gap-${space}</div>
                  </div>
                </div>
              `
                )
                .join("")}
            </div>
          </div>
        </div>
      </div>
    `,
  }),
};

export const BorderRadius: Story = {
  render: () => ({
    template: `
      <div class="p-8 space-y-8">
        <div>
          <h2 class="text-2xl font-bold mb-4">Border Radius (rounded-*)</h2>
          <p class="text-gray-600 mb-6">Valores de bordas arredondadas disponíveis</p>
        </div>
        <div class="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-8 gap-6">
          ${borderRadius
            .map(
              (radius) => `
            <div class="flex flex-col items-center">
              <div class="bg-primary-600 w-24 h-24 rounded-${radius} mb-3 border-2 border-gray-200"></div>
              <div class="text-xs text-center">
                <div class="font-mono font-semibold">rounded-${radius}</div>
              </div>
            </div>
          `
            )
            .join("")}
        </div>
      </div>
    `,
  }),
};

export const AllTokens: Story = {
  render: () => ({
    template: `
      <div class="p-8 space-y-12">
        <div>
          <h1 class="text-3xl font-bold mb-2">Design Tokens</h1>
          <p class="text-gray-600">Referência completa de todos os tokens disponíveis no Design System Torq</p>
        </div>

        <div class="space-y-8">
          <div>
            <h2 class="text-xl font-semibold mb-4">📦 Cores de Fundo</h2>
            <div class="bg-gray-50 p-6 rounded-lg">
              <p class="text-sm text-gray-600 mb-4">Use as classes <code class="bg-white text-gray-900 px-2 py-1 rounded border border-gray-200">bg-{color}-{tone}</code> para aplicar cores de fundo</p>
              <div class="grid grid-cols-3 gap-4">
                <div class="bg-primary-600 p-4 rounded text-white text-center font-semibold">bg-primary-600</div>
                <div class="bg-success-600 p-4 rounded text-white text-center font-semibold">bg-success-600</div>
                <div class="bg-danger-600 p-4 rounded text-white text-center font-semibold">bg-danger-600</div>
              </div>
            </div>
          </div>

          <div>
            <h2 class="text-xl font-semibold mb-4">✍️ Cores de Texto</h2>
            <div class="bg-gray-50 p-6 rounded-lg">
              <p class="text-sm text-gray-600 mb-4">Use as classes <code class="bg-white text-gray-900 px-2 py-1 rounded border border-gray-200">text-{color}-{tone}</code> para aplicar cores de texto</p>
              <div class="space-y-2 bg-white p-4 rounded">
                <div class="text-primary-600 font-semibold">text-primary-600</div>
                <div class="text-success-600 font-semibold">text-success-600</div>
                <div class="text-danger-600 font-semibold">text-danger-600</div>
              </div>
            </div>
          </div>

          <div>
            <h2 class="text-xl font-semibold mb-4">📏 Espaçamento</h2>
            <div class="bg-gray-50 p-6 rounded-lg">
              <p class="text-sm text-gray-600 mb-4">Use as classes <code class="bg-white text-gray-900 px-2 py-1 rounded border border-gray-200">p-{size}</code>, <code class="bg-white text-gray-900 px-2 py-1 rounded border border-gray-200">m-{size}</code>, ou <code class="bg-white text-gray-900 px-2 py-1 rounded border border-gray-200">gap-{size}</code></p>
              <div class="flex gap-4">
                <div class="bg-primary-600 p-2 rounded text-white text-center font-semibold text-sm">p-2</div>
                <div class="bg-primary-600 p-4 rounded text-white text-center font-semibold text-sm">p-4</div>
                <div class="bg-primary-600 p-6 rounded text-white text-center font-semibold text-sm">p-6</div>
                <div class="bg-primary-600 p-8 rounded text-white text-center font-semibold text-sm">p-8</div>
              </div>
            </div>
          </div>

          <div>
            <h2 class="text-xl font-semibold mb-4">🔄 Border Radius</h2>
            <div class="bg-gray-50 p-6 rounded-lg">
              <p class="text-sm text-gray-600 mb-4">Use as classes <code class="bg-white text-gray-900 px-2 py-1 rounded border border-gray-200">rounded-{size}</code> para aplicar bordas arredondadas</p>
              <div class="flex gap-4 items-center">
                <div class="bg-primary-600 w-16 h-16 rounded-none flex items-center justify-center text-white text-xs font-semibold">none</div>
                <div class="bg-primary-600 w-16 h-16 rounded-sm flex items-center justify-center text-white text-xs font-semibold">sm</div>
                <div class="bg-primary-600 w-16 h-16 rounded-md flex items-center justify-center text-white text-xs font-semibold">md</div>
                <div class="bg-primary-600 w-16 h-16 rounded-lg flex items-center justify-center text-white text-xs font-semibold">lg</div>
                <div class="bg-primary-600 w-16 h-16 rounded-xl flex items-center justify-center text-white text-xs font-semibold">xl</div>
                <div class="bg-primary-600 w-16 h-16 rounded-full flex items-center justify-center text-white text-xs font-semibold">full</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    `,
  }),
};
