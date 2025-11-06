import preset from "@torq/tokens/preset";
import { safelist } from "../../packages/ds/safelist.temp.js";

/**
 * Configuração do Tailwind CSS
 *
 * IMPORTANTE:
 * - O content (caminhos para o Tailwind escanear) é configurado automaticamente
 *   pelo @torq/preset-vite no vite.config.ts, NÃO é necessário repetir aqui
 * - A safelist é gerada automaticamente pelo script: pnpm --filter @torq/ds safelist
 *
 * @type {import('tailwindcss').Config}
 */
export default {
  presets: [preset],
  // content é configurado automaticamente pelo @torq/preset-vite
  safelist: safelist,
  theme: {
    extend: {
      colors: {
        // Cores genéricas apenas para compatibilidade em docs (deprecated)
        // Não usar em produção - preferir tokens do Design System
        blue: {
          50: "oklch(0.97 0.01 240)", // alias brand
          100: "oklch(0.94 0.03 240)",
          200: "oklch(0.88 0.06 240)",
          300: "oklch(0.78 0.09 240)",
          400: "oklch(0.68 0.12 240)",
          500: "oklch(0.58 0.15 240)",
          600: "oklch(0.48 0.17 240)",
          700: "oklch(0.38 0.15 240)",
          800: "oklch(0.28 0.12 240)",
          900: "oklch(0.18 0.09 240)",
          950: "oklch(0.12 0.06 240)",
        },
        green: {
          50: "oklch(0.95 0.02 140)", // alias success
          100: "oklch(0.90 0.04 140)",
          200: "oklch(0.85 0.06 140)",
          300: "oklch(0.75 0.08 140)",
          // 400 não existe em success/info
          500: "oklch(0.52 0.12 140)",
          600: "oklch(0.48 0.12 140)",
          700: "oklch(0.40 0.1 140)",
          800: "oklch(0.35 0.08 140)",
          900: "oklch(0.25 0.06 140)",
          950: "oklch(0.15 0.04 140)",
        },
        red: {
          50: "oklch(0.95 0.02 20)", // alias danger
          100: "oklch(0.90 0.04 20)",
          200: "oklch(0.85 0.04 20)",
          300: "oklch(0.75 0.06 20)",
          400: "oklch(0.52 0.12 20)",
          500: "oklch(0.55 0.12 20)",
          600: "oklch(0.48 0.12 20)",
          700: "oklch(0.45 0.1 20)",
          800: "oklch(0.35 0.08 20)",
          900: "oklch(0.25 0.06 20)",
          950: "oklch(0.15 0.04 20)",
        },
        yellow: {
          50: "oklch(0.95 0.02 60)", // alias warning
          100: "oklch(0.90 0.04 60)",
          200: "oklch(0.85 0.06 60)",
          300: "oklch(0.75 0.08 60)",
          // 400 não existe em warning
          500: "oklch(0.7 0.12 60)",
          600: "oklch(0.65 0.12 60)",
          700: "oklch(0.52 0.1 60)",
          800: "oklch(0.45 0.08 60)",
          900: "oklch(0.35 0.06 60)",
          950: "oklch(0.25 0.04 60)",
        },
        purple: {
          50: "oklch(0.97 0.01 240)", // alias brand
          100: "oklch(0.94 0.03 240)",
          200: "oklch(0.88 0.06 240)",
          300: "oklch(0.78 0.09 240)",
          400: "oklch(0.68 0.12 240)",
          500: "oklch(0.58 0.15 240)",
          600: "oklch(0.48 0.17 240)",
          700: "oklch(0.38 0.15 240)",
          800: "oklch(0.28 0.12 240)",
          900: "oklch(0.18 0.09 240)",
          950: "oklch(0.12 0.06 240)",
        },
        orange: {
          50: "oklch(0.95 0.02 60)", // alias warning
          100: "oklch(0.90 0.04 60)",
          200: "oklch(0.85 0.06 60)",
          300: "oklch(0.75 0.08 60)",
          // 400 não existe em warning
          500: "oklch(0.7 0.12 60)",
          600: "oklch(0.65 0.12 60)",
          700: "oklch(0.52 0.1 60)",
          800: "oklch(0.45 0.08 60)",
          900: "oklch(0.35 0.06 60)",
          950: "oklch(0.25 0.04 60)",
        },
      },
    },
  },
};
