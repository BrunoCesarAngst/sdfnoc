import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import tailwind from "@tailwindcss/vite";
import dts from "vite-plugin-dts";
import { resolve } from "path";

export default defineConfig({
  plugins: [
    vue(),
    tailwind({
      content: ["./src/**/*.{vue,ts}"],
    }),
    dts(),
  ],
  resolve: {
    alias: {
      "@torq/tokens/tokens.css": resolve(__dirname, "../tokens/dist/tokens.css"),
      // Mantém compatibilidade com theme.css (redireciona para tokens.css)
      "@torq/tokens/theme.css": resolve(__dirname, "../tokens/dist/tokens.css"),
    },
  },
  build: {
    lib: {
      entry: "src/index.ts",
      name: "TorqDS",
      fileName: "index",
      formats: ["es", "umd"],
    },
    rollupOptions: {
      external: ["vue"],
      output: {
        globals: {
          vue: "Vue",
        },
        assetFileNames: (assetInfo) => {
          if (assetInfo.name === "style.css") return "index.css";
          return assetInfo.name || "";
        },
      },
    },
    cssCodeSplit: false,
  },
  define: {
    __VUE_OPTIONS_API__: false,
    __VUE_PROD_DEVTOOLS__: false,
  },
});
