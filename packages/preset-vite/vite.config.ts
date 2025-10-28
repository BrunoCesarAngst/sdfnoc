import { defineConfig } from "vite";
import dts from "vite-plugin-dts";

export default defineConfig({
  plugins: [
    dts({
      outDir: "dist",
      insertTypesEntry: true,
    }),
  ],
  build: {
    lib: {
      entry: "src/index.ts",
      name: "TorqPresetVite",
      fileName: "index",
      formats: ["es"],
    },
    rollupOptions: {
      external: ["vite", "@tailwindcss/vite"],
    },
  },
});

