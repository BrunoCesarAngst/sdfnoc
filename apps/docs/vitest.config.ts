import { defineConfig } from "vitest/config";
import vue from "@vitejs/plugin-vue";
import { resolve } from "path";

export default defineConfig({
  plugins: [vue()],
  test: {
    globals: true,
    environment: "happy-dom",
    setupFiles: ["./vitest.setup.ts"],
    include: ["**/*.{test,spec}.{js,mjs,cjs,ts,mts,cts,jsx,tsx}"],
    exclude: ["**/e2e/**", "**/node_modules/**", "**/dist/**", "**/coverage/**"],
    coverage: {
      provider: "v8",
      reporter: ["text", "json", "html", "lcov"],
      reportsDirectory: "./coverage",
      exclude: [
        "node_modules/",
        "dist/",
        "**/*.d.ts",
        "**/*.config.*",
        "**/__snapshots__/",
        "**/*.stories.*",
        "**/*.spec.*",
        "**/*.test.*",
        ".storybook/",
        "storybook-static/",
        "packages/ds/dist/**",
        "packages/ds/node_modules/**",
      ],
      include: [
        "src/**/*.{vue,ts,js}",
        // componentes e composables
        "../../packages/ds/src/components/TorqBtn.vue",
        "../../packages/ds/src/composables/useTorqBtn.ts",
        "../../packages/ds/src/components/TorqInput.vue",
        "../../packages/ds/src/composables/useTorqInput.ts",
        "../../packages/ds/src/components/TorqTextField.vue",
        "../../packages/ds/src/composables/useTorqTextField.ts",
        "../../packages/ds/src/components/TorqDialog.vue",
        "../../packages/ds/src/composables/useTorqDialog.ts",
        "../../packages/ds/src/components/TorqDataTable.vue",
        "../../packages/ds/src/composables/useTorqDataTable.ts",
        "../../packages/ds/src/components/TorqTreeView.vue",
        "../../packages/ds/src/composables/useTorqTreeView.ts",
        "../../packages/ds/src/components/TorqHeader.vue",
        "../../packages/ds/src/composables/useTorqHeader.ts",
      ],
      // Watermarks personalizadas (thresholds visuais)
      // Valores: [baixo, alto] - cores diferentes para diferentes níveis
      // Progressivo: começando com 50% como base, alvo de 90%
      watermarks: {
        statements: [50, 90], // Vermelho < 50%, Amarelo < 90%, Verde >= 90%
        branches: [50, 90],
        functions: [50, 90],
        lines: [50, 90],
      },
      // Thresholds mínimos progressivos (falha se não atingir)
      // Começando com 50% - aumentar gradualmente: 50% → 60% → 70% → 80% → 90%
      thresholds: {
        global: {
          statements: 50,
          branches: 50,
          functions: 50,
          lines: 50,
        },
        // Arquivos específicos - Progressivo: começando com 50%
        "../../packages/ds/src/components/TorqBtn.vue": {
          statements: 50,
          branches: 50,
          functions: 50,
          lines: 50,
        },
        "../../packages/ds/src/composables/useTorqBtn.ts": {
          statements: 50,
          branches: 50,
          functions: 50,
          lines: 50,
        },
        "../../packages/ds/src/components/TorqInput.vue": {
          statements: 50,
          branches: 50,
          functions: 50,
          lines: 50,
        },
        "../../packages/ds/src/composables/useTorqInput.ts": {
          statements: 50,
          branches: 50,
          functions: 50,
          lines: 50,
        },
        "../../packages/ds/src/components/TorqTextField.vue": {
          statements: 50,
          branches: 50,
          functions: 50,
          lines: 50,
        },
        "../../packages/ds/src/composables/useTorqTextField.ts": {
          statements: 50,
          branches: 50,
          functions: 50,
          lines: 50,
        },
        "../../packages/ds/src/components/TorqDialog.vue": {
          statements: 50,
          branches: 50,
          functions: 50,
          lines: 50,
        },
        "../../packages/ds/src/composables/useTorqDialog.ts": {
          statements: 50,
          branches: 50,
          functions: 50,
          lines: 50,
        },
        "../../packages/ds/src/components/TorqDataTable.vue": {
          statements: 50,
          branches: 50,
          functions: 50,
          lines: 50,
        },
        "../../packages/ds/src/composables/useTorqDataTable.ts": {
          statements: 50,
          branches: 50,
          functions: 50,
          lines: 50,
        },
        "../../packages/ds/src/components/TorqTreeView.vue": {
          statements: 50,
          branches: 50,
          functions: 50,
          lines: 50,
        },
        "../../packages/ds/src/composables/useTorqTreeView.ts": {
          statements: 50,
          branches: 50,
          functions: 50,
          lines: 50,
        },
        "../../packages/ds/src/components/TorqHeader.vue": {
          statements: 50,
          branches: 50,
          functions: 50,
          lines: 50,
        },
        "../../packages/ds/src/composables/useTorqHeader.ts": {
          statements: 50,
          branches: 50,
          functions: 50,
          lines: 50,
        },
      },
    },
  },
  resolve: {
    alias: {
      "@": resolve(__dirname, "./src"),
    },
  },
});
