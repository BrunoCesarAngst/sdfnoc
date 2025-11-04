import type { StorybookConfig } from "@storybook/vue3-vite";
import tailwindcss from "@tailwindcss/vite";
import { resolve } from "path";
import { existsSync } from "fs";

// Função helper para obter o diretório base do monorepo
function getMonorepoRoot(): string {
  // No Storybook, podemos usar process.cwd() que aponta para apps/docs
  // Subir 2 níveis para chegar na raiz do monorepo
  return resolve(process.cwd(), "../..");
}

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
        tailwindcss(),
        ...(config.plugins || []),
      ];
    }

    // Configurar resolução do pacote @torq/ds para funcionar corretamente no monorepo
    // Resolver caminho relativo: apps/docs/.storybook -> packages/ds/dist/index.js
    if (!config.resolve) {
      config.resolve = {};
    }
    if (!config.resolve.alias) {
      config.resolve.alias = {};
    }

    // Tentar múltiplos caminhos possíveis para @torq/ds
    const monorepoRoot = getMonorepoRoot();
    const possiblePaths = [
      resolve(monorepoRoot, "packages/ds/dist/index.js"), // Caminho do monorepo
      resolve(process.cwd(), "../node_modules/@torq/ds/dist/index.js"), // Caminho do node_modules relativo
      resolve(process.cwd(), "node_modules/@torq/ds/dist/index.js"), // Caminho do node_modules local
    ];

    // Encontrar o primeiro caminho que existe
    const dsDistPath = possiblePaths.find((path) => existsSync(path));

    // Caminhos possíveis para o arquivo CSS
    const possibleCssPaths = [
      resolve(monorepoRoot, "packages/ds/dist/index.css"), // Caminho do monorepo
      resolve(process.cwd(), "../node_modules/@torq/ds/dist/index.css"), // Caminho do node_modules relativo
      resolve(process.cwd(), "node_modules/@torq/ds/dist/index.css"), // Caminho do node_modules local
    ];

    // Encontrar o primeiro caminho CSS que existe
    const dsCssPath = possibleCssPaths.find((path) => existsSync(path));

    // Só configurar aliases se os arquivos existirem
    // Se não existirem, deixar o Vite/pnpm resolver naturalmente
    const aliases: Record<string, string> = {};

    if (dsDistPath) {
      aliases["@torq/ds"] = dsDistPath;
    }

    if (dsCssPath) {
      aliases["@torq/ds/style.css"] = dsCssPath;
    }

    // Mesclar aliases existentes com os novos
    if (Object.keys(aliases).length > 0) {
      config.resolve.alias = {
        ...config.resolve.alias,
        ...aliases,
      };
    }

    // Sempre excluir @torq/ds da pré-otimização automática
    // Isso evita erros quando o arquivo ainda não existe ou está sendo construído
    if (!config.optimizeDeps) {
      config.optimizeDeps = {};
    }
    if (!config.optimizeDeps.exclude) {
      config.optimizeDeps.exclude = [];
    }
    // Garantir que @torq/ds não seja otimizado automaticamente
    if (!Array.isArray(config.optimizeDeps.exclude)) {
      config.optimizeDeps.exclude = [];
    }
    if (!config.optimizeDeps.exclude.includes("@torq/ds")) {
      config.optimizeDeps.exclude.push("@torq/ds");
    }



    return config;
  },
};

export default config;
