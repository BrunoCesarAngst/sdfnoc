import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import { torqPreset } from "@torq/preset-vite";
import { visualizer } from "rollup-plugin-visualizer";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";
import type { Plugin } from "vite";

// Resolve __dirname para ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Plugin para assistir mudanças em arquivos CSS dos packages
function watchPackagesCSS(): Plugin {
  return {
    name: "watch-packages-css",
    configureServer(server) {
      // Adiciona arquivos CSS dos packages como dependências a serem assistidas
      const tokensCssPath = resolve(__dirname, "../../packages/tokens/src/tokens.css");
      const primitivesCssPath = resolve(__dirname, "../../packages/tokens/src/primitives.css");
      const semanticCssPath = resolve(__dirname, "../../packages/tokens/src/semantic-tokens.css");
      const dsStylePath = resolve(__dirname, "../../packages/ds/src/style.css");

      // Garante que o servidor assiste esses arquivos
      server.watcher.add(tokensCssPath);
      server.watcher.add(primitivesCssPath);
      server.watcher.add(semanticCssPath);
      server.watcher.add(dsStylePath);

      // Log para debug (pode remover depois)
      console.log("🔍 Assistindo mudanças em:");
      console.log("  -", tokensCssPath);
      console.log("  -", primitivesCssPath);
      console.log("  -", semanticCssPath);
      console.log("  -", dsStylePath);
    },
  };
}

export default defineConfig({
  plugins: [
    vue({
      script: {
        // Ignorar erros de tipo no template (falsos positivos conhecidos)
        propsDestructure: false,
      },
      template: {
        compilerOptions: {
          // Suprimir avisos de tipo no template
          isCustomElement: () => false,
        },
      },
    }),
    torqPreset(),
    watchPackagesCSS(),
    // Análise de bundle size - gera relatório em dist/stats.html (apenas em build)
    visualizer({
      filename: "dist/stats.html",
      open: false,
      gzipSize: true,
      brotliSize: true,
      template: "treemap",
    }),
  ],
  server: {
    port: 5173,
    host: "0.0.0.0",
    watch: {
      // Polling para Docker (resolve problemas de watch em volumes montados)
      usePolling: process.env.CHOKIDAR_USEPOLLING === "1",
      interval: process.env.CHOKIDAR_INTERVAL ? parseInt(process.env.CHOKIDAR_INTERVAL) : undefined,
    },
    // HMR (Hot Module Replacement) para Docker
    hmr: {
      protocol: "ws",
      host: "localhost",
      clientPort: 5173,
    },
  },
  // Resolve aliases para usar arquivos fonte diretamente em desenvolvimento
  resolve: {
    alias: {
      // Usa o arquivo fonte do tokens.css para desenvolvimento (hot reload)
      "@torq/tokens/tokens.css": resolve(__dirname, "../../packages/tokens/src/tokens.css"),
      // Mantém compatibilidade com theme.css (redireciona para tokens.css)
      "@torq/tokens/theme.css": resolve(__dirname, "../../packages/tokens/src/tokens.css"),
      // Usa o arquivo fonte do style.css do DS para desenvolvimento
      "@torq/ds/style.css": resolve(__dirname, "../../packages/ds/src/style.css"),
    },
  },
  optimizeDeps: {
    include: ["@torq/ds"],
    // Força re-otimização ao detectar mudanças
    force: process.env.VITE_FORCE_OPTIMIZE === "1",
  },
  // Cache do Vite - ajustado para Docker
  cacheDir: "node_modules/.vite",
  // Limpa cache antigo ao iniciar em modo dev
  clearScreen: false,
  // Code splitting e otimizações de build
  build: {
    // Code splitting automático baseado em imports dinâmicos
    rollupOptions: {
      output: {
        // Separa vendor (node_modules) em chunk separado
        manualChunks: (id) => {
          // Separa Vue e suas dependências
          if (id.includes("node_modules/vue")) {
            return "vendor-vue";
          }
          // Separa outras dependências de node_modules
          if (id.includes("node_modules")) {
            return "vendor";
          }
          // Separa componentes do Design System em chunks separados
          if (id.includes("@torq/ds") && id.includes("/components/")) {
            const componentName = id.split("/components/")[1]?.split(".")[0];
            if (componentName && componentName.startsWith("Torq")) {
              return `ds-${componentName}`;
            }
          }
        },
        // Nomes de arquivos para chunks
        chunkFileNames: "assets/js/[name]-[hash].js",
        entryFileNames: "assets/js/[name]-[hash].js",
        assetFileNames: (assetInfo) => {
          if (assetInfo.name?.endsWith(".css")) {
            return "assets/css/[name]-[hash][extname]";
          }
          return "assets/[name]-[hash][extname]";
        },
      },
    },
    // Aumenta limite de aviso para chunks maiores
    chunkSizeWarningLimit: 1000,
    // Minificação otimizada
    minify: "esbuild",
    // Gera source maps para produção (útil para debug)
    sourcemap: false,
  },
});
