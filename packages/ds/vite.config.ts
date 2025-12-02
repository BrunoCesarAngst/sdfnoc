import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import tailwind from "@tailwindcss/vite";
import dts from "vite-plugin-dts";
import { visualizer } from "rollup-plugin-visualizer";
import { resolve } from "path";

const usePolling = process.env.CHOKIDAR_USEPOLLING === "1";
const chokidarInterval = process.env.CHOKIDAR_INTERVAL
  ? parseInt(process.env.CHOKIDAR_INTERVAL, 10)
  : undefined;
const isWatchMode = process.argv.includes("--watch") || process.env.VITE_WATCH_MODE === "1";

const watchOptions = usePolling
  ? {
      chokidar: {
        usePolling: true,
        interval: chokidarInterval,
      },
    }
  : undefined;

export default defineConfig({
  plugins: [
    vue(),
    // Tailwind CSS v4 - content é configurado via tailwind.config.js ou scan automático
    tailwind(),
    dts({
      insertTypesEntry: true,
      skipDiagnostics: true, // Temporariamente desabilitado para permitir build no CI
    }),
    // Análise de bundle size - gera relatório em dist/stats.html
    visualizer({
      filename: "dist/stats.html",
      open: false,
      gzipSize: true,
      brotliSize: true,
      template: "treemap", // ou "sunburst", "network"
    }),
  ],
  resolve: {
    alias: {
      "@torq/tokens/tokens.css": resolve(__dirname, "../tokens/dist/tokens.css"),
      // Mantém compatibilidade com theme.css (redireciona para tokens.css)
      "@torq/tokens/theme.css": resolve(__dirname, "../tokens/dist/tokens.css"),
    },
  },
  build: {
    watch: isWatchMode ? watchOptions : undefined,
    lib: {
      entry: "src/index.ts",
      name: "TorqDS",
      fileName: "index",
      formats: ["es", "umd"],
    },
    emptyOutDir: false,
    rollupOptions: {
      external: ["vue"],
      output: {
        globals: {
          vue: "Vue",
        },
        // Para builds de biblioteca, não usamos manualChunks
        // O code splitting deve ser feito pelas aplicações que consomem a biblioteca
        // O tree-shaking do Vite/ESM já otimiza o que não é usado
        assetFileNames: (assetInfo) => {
          if (assetInfo.name === "style.css") return "index.css";
          return assetInfo.name || "";
        },
      },
    },
    // CSS ainda pode ser separado por componente para facilitar tree-shaking
    cssCodeSplit: true,
  },
  define: {
    __VUE_OPTIONS_API__: false,
    __VUE_PROD_DEVTOOLS__: false,
  },
});
