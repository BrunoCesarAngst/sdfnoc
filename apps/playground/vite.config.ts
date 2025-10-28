import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import tailwind from "@tailwindcss/vite";

export default defineConfig({
  plugins: [
    vue(),
    tailwind({
      content: [
        "./src/**/*.{vue,ts}",
        "./node_modules/@torq/ds/src/**/*.{vue,ts}",
      ],
    }),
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
