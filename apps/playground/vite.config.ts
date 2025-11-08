import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import { torqPreset } from "@torq/preset-vite";
import { visualizer } from "rollup-plugin-visualizer";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";
import type { Plugin } from "vite";

// resolve __dirname para es modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// plugin para assistir mudanças em arquivos css dos packages
function watchPackagesCSS(): Plugin {
  return {
    name: "watch-packages-css",
    configureServer(server) {
      // adiciona arquivos css dos packages como dependências a serem assistidas
      const tokensCssPath = resolve(__dirname, "../../packages/tokens/src/tokens.css");
      const primitivesCssPath = resolve(__dirname, "../../packages/tokens/src/primitives.css");
      const semanticCssPath = resolve(__dirname, "../../packages/tokens/src/semantic-tokens.css");
      const dsStylePath = resolve(__dirname, "../../packages/ds/src/style.css");

      // garante que o servidor assiste esses arquivos
      server.watcher.add(tokensCssPath);
      server.watcher.add(primitivesCssPath);
      server.watcher.add(semanticCssPath);
      server.watcher.add(dsStylePath);

      // log para debug (pode remover depois)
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
        // ignorar erros de tipo no template (falsos positivos conhecidos)
        propsDestructure: false,
      },
      template: {
        compilerOptions: {
          // suprimir avisos de tipo no template
          isCustomElement: () => false,
        },
      },
    }),
    torqPreset(),
    watchPackagesCSS(),
    // análise de bundle size - gera relatório em dist/stats.html (apenas em build)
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
      // polling para docker (resolve problemas de watch em volumes montados)
      usePolling: process.env.CHOKIDAR_USEPOLLING === "1",
      interval: process.env.CHOKIDAR_INTERVAL ? parseInt(process.env.CHOKIDAR_INTERVAL) : undefined,
    },
    // hmr (hot module replacement) para docker
    hmr: {
      protocol: "ws",
      host: "localhost",
      clientPort: 5173,
    },
  },
  // resolve aliases para usar arquivos fonte diretamente em desenvolvimento
  resolve: {
    alias: {
      "@": resolve(__dirname, "./src"),
      // usa o arquivo fonte do tokens.css para desenvolvimento (hot reload)
      "@torq/tokens/tokens.css": resolve(__dirname, "../../packages/tokens/src/tokens.css"),
      // mantém compatibilidade com theme.css (redireciona para tokens.css)
      "@torq/tokens/theme.css": resolve(__dirname, "../../packages/tokens/src/tokens.css"),
      // usa o arquivo fonte do style.css do ds para desenvolvimento
      "@torq/ds/style.css": resolve(__dirname, "../../packages/ds/src/style.css"),
    },
  },
  optimizeDeps: {
    include: ["@torq/ds"],
    // força re-otimização ao detectar mudanças
    force: process.env.VITE_FORCE_OPTIMIZE === "1",
  },
  // cache do vite - ajustado para docker
  cacheDir: "node_modules/.vite",
  // limpa cache antigo ao iniciar em modo dev
  clearScreen: false,
  // code splitting e otimizações de build
  build: {
    // code splitting automático baseado em imports dinâmicos
    rollupOptions: {
      output: {
        // separa vendor (node_modules) em chunk separado
        manualChunks: (id) => {
          // separa vue e suas dependências
          if (id.includes("node_modules/vue")) {
            return "vendor-vue";
          }
          // separa outras dependências de node_modules
          if (id.includes("node_modules")) {
            return "vendor";
          }
          // separa componentes do design system em chunks separados
          if (id.includes("@torq/ds") && id.includes("/components/")) {
            const componentName = id.split("/components/")[1]?.split(".")[0];
            if (componentName && componentName.startsWith("Torq")) {
              return `ds-${componentName}`;
            }
          }
        },
        // nomes de arquivos para chunks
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
    // aumenta limite de aviso para chunks maiores
    chunkSizeWarningLimit: 1000,
    // minificação otimizada
    minify: "esbuild",
    // gera source maps para produção (útil para debug)
    sourcemap: false,
  },
});
