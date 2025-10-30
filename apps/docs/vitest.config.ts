import { defineConfig } from 'vitest/config';
import vue from '@vitejs/plugin-vue';
import { resolve } from 'path';

export default defineConfig({
  plugins: [vue()],
  test: {
    globals: true,
    environment: 'happy-dom',
    setupFiles: ['./vitest.setup.ts'],
    include: ['**/*.{test,spec}.{js,mjs,cjs,ts,mts,cts,jsx,tsx}'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html', 'lcov'],
      reportsDirectory: './coverage',
      exclude: [
        'node_modules/',
        'dist/',
        '**/*.d.ts',
        '**/*.config.*',
        '**/__snapshots__/',
        '**/*.stories.*',
        '**/*.spec.*',
        '**/*.test.*',
        '.storybook/',
        'storybook-static/',
        'packages/ds/dist/**',
        'packages/ds/node_modules/**',
      ],
      include: [
        'src/**/*.{vue,ts,js}',
        '../../packages/ds/src/components/TorqBtn.vue',
        '../../packages/ds/src/composables/useTorqBtn.ts',
      ],
      // Rastrear todos os arquivos importados, incluindo workspace packages
      all: true,
      // Watermarks personalizadas (thresholds visuais)
      // Valores: [baixo, alto] - cores diferentes para diferentes níveis
      watermarks: {
        statements: [70, 90],  // Vermelho < 70%, Amarelo < 90%, Verde >= 90%
        branches: [70, 90],
        functions: [70, 90],
        lines: [70, 90],
      },
      // Thresholds mínimos (falha se não atingir)
      // Configurar para TorqBtn especificamente
      thresholds: {
        global: {
          statements: 70,
          branches: 70,
          functions: 70,
          lines: 70,
        },
        // Arquivos específicos do TorqBtn
        '../../packages/ds/src/components/TorqBtn.vue': {
          statements: 70,
          branches: 70,
          functions: 70,
          lines: 70,
        },
        '../../packages/ds/src/composables/useTorqBtn.ts': {
          statements: 70,
          branches: 70,
          functions: 70,
          lines: 70,
        },
      },
    },
  },
  resolve: {
    alias: {
      '@': resolve(__dirname, './src'),
    },
  },
});

