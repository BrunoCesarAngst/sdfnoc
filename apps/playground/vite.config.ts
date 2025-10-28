import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import { torqPreset } from "@torq/preset-vite";

export default defineConfig({
  plugins: [
    vue(),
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
