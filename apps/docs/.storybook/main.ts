import type { StorybookConfig } from "@storybook/vue3-vite";
import tailwindcss from "@tailwindcss/vite";
import { resolve } from "path";

const config: StorybookConfig = {
  stories: ["../src/**/*.stories.@(js|jsx|mjs|ts|tsx|vue)"],
  addons: [
    "@storybook/addon-essentials",
    "@storybook/addon-a11y",
    "@storybook/addon-interactions",
    "@storybook/addon-coverage",
    // @chromatic-com/storybook requer Storybook 9+
    // Usando apenas CLI do Chromatic por enquanto
  ],
  framework: {
    name: "@storybook/vue3-vite",
    options: {},
  },
  core: {
    disableTelemetry: true, // Desabilita telemetria anônima do Storybook
  },
  // 📚 Docs configuration
  docs: {
    defaultName: "Documentação",
  },
  async viteFinal(config) {
    // Incluir o Tailwind CSS diretamente
    if (!config.plugins) {
      config.plugins = [];
    }

    // Adicionar o plugin Tailwind se ainda não estiver presente
    const hasTailwindPlugin = config.plugins?.some((plugin) => {
      if (!plugin || typeof plugin !== "object") return false;
      // Verificar por nome ou função
      if ("name" in plugin) {
        return plugin.name === "vite:tailwindcss" || plugin.name === "tailwindcss";
      }
      return false;
    });

    if (!hasTailwindPlugin) {
      config.plugins = [
        tailwindcss({
          config: "./tailwind.config.js",
        }),
        ...(config.plugins || []),
      ];
    }

    // Configurar resolução do pacote @torq/ds para funcionar corretamente no monorepo
    if (!config.resolve) {
      config.resolve = {};
    }
    if (!config.resolve.alias) {
      config.resolve.alias = {};
    }

    // Alias para resolver @torq/ds diretamente do diretório dist
    config.resolve.alias = {
      ...config.resolve.alias,
      "@torq/ds": resolve(__dirname, "../../packages/ds/dist/index.js"),
    };

    // Incluir @torq/ds na pré-otimização de dependências
    if (!config.optimizeDeps) {
      config.optimizeDeps = {};
    }
    if (!config.optimizeDeps.include) {
      config.optimizeDeps.include = [];
    }
    config.optimizeDeps.include = [
      ...(Array.isArray(config.optimizeDeps.include) ? config.optimizeDeps.include : []),
      "@torq/ds",
    ];

    return config;
  },
};

export default config;
