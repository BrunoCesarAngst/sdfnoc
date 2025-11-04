import type { StorybookConfig } from "@storybook/vue3-vite";
import tailwindcss from "@tailwindcss/vite";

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

    return config;
  },
};

export default config;
