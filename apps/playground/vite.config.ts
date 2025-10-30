import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import { torqPreset } from "@torq/preset-vite";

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
  ],
  server: {
    port: 5173,
    host: "0.0.0.0",
    watch: {
      ignored: ["!**/node_modules/@torq/**"],
    },
  },
  optimizeDeps: {
    include: ["@torq/ds"],
  },
});
