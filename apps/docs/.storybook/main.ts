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
    "msw-storybook-addon",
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
  // 📁 Configurar diretório estático para servir arquivos públicos (ex: mockServiceWorker.js)
  staticDirs: ["../public"],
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

    // Configurar watch para hot reload em containers remotos
    if (!config.server) {
      config.server = {};
    }
    if (!config.server.watch) {
      config.server.watch = {};
    }
    // Usar polling em containers remotos (detecta mudanças em volumes montados)
    config.server.watch = {
      usePolling: process.env.CHOKIDAR_USEPOLLING === "1",
      interval: process.env.CHOKIDAR_INTERVAL
        ? parseInt(process.env.CHOKIDAR_INTERVAL, 10)
        : undefined,
    };

    // Configurar resolução do pacote @torq/ds para funcionar corretamente no monorepo
    if (!config.resolve) {
      config.resolve = {};
    }
    if (!config.resolve.alias) {
      config.resolve.alias = {};
    }

    // Alias para resolver @torq/ds diretamente do diretório dist
    // process.cwd() retorna /workspace/apps/docs quando executado no contexto do Storybook
    // Precisamos subir 2 níveis para chegar ao workspace root (/workspace)
    const workspaceRoot = resolve(process.cwd(), "../..");
    const dsPath = resolve(workspaceRoot, "packages/ds/dist/index.js");
    const playgroundSrcPath = resolve(workspaceRoot, "apps/playground/src");
    const tokensSrcPath = resolve(workspaceRoot, "packages/tokens/src");

    config.resolve.alias = {
      ...config.resolve.alias,
      "@torq/ds": dsPath,
      "@": playgroundSrcPath,
      // Resolver tokens diretamente do source para hot reload automático
      // Isso permite que mudanças nos arquivos fonte sejam detectadas imediatamente
      "@torq/tokens/tokens.css": resolve(tokensSrcPath, "tokens.css"),
      "@torq/tokens/theme.css": resolve(tokensSrcPath, "tokens.css"),
      "@torq/tokens/semantic-tokens.css": resolve(tokensSrcPath, "semantic-tokens.css"),
      "@torq/tokens/primitives.css": resolve(tokensSrcPath, "primitives.css"),
      "@torq/tokens/tailwind-theme.css": resolve(tokensSrcPath, "tailwind-theme.css"),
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
