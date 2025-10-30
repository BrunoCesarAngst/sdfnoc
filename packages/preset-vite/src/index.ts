import type { Plugin } from "vite";
import tailwindcss from "@tailwindcss/vite";

export interface TorqPresetOptions {
  /**
   * Caminhos adicionais para o Tailwind escanear
   * @default []
   */
  content?: string[];
  /**
   * Desabilitar a inclusão automática dos arquivos do DS
   * @default false
   */
  skipDsContent?: boolean;
}

/**
 * Plugin Vite preset do Torq Design System
 *
 * Automaticamente configura o Tailwind CSS v4 com os caminhos
 * corretos para o Design System.
 *
 * @example
 * ```ts
 * import { defineConfig } from 'vite';
 * import vue from '@vitejs/plugin-vue';
 * import { torqPreset } from '@torq/preset-vite';
 *
 * export default defineConfig({
 *   plugins: [
 *     vue(),
 *     torqPreset(),
 *   ],
 * });
 * ```
 */
export function torqPreset(options: TorqPresetOptions = {}): Plugin {
  const { content = [], skipDsContent = false } = options;

  // Caminhos padrão que sempre incluímos
  const defaultContent = ["./src/**/*.{vue,ts,tsx,jsx,js}"];

  // Caminhos do Design System (se não for skipado)
  const dsContent = skipDsContent
    ? []
    : [
        "./node_modules/@torq/ds/src/**/*.{vue,ts}",
        "../../packages/ds/src/**/*.{vue,ts}", // Para desenvolvimento local
        "../packages/ds/src/**/*.{vue,ts}", // Para apps dentro de apps/
        "node_modules/@torq/ds/**/*.{vue,ts}", // Fallback alternativo
      ];

  // Combina todos os caminhos
  const allContent = [...defaultContent, ...dsContent, ...content];

  // @ts-expect-error - O plugin tailwindcss do Vite aceita content diretamente
  return tailwindcss({
    content: allContent,
  });
}

// Export default para conveniência
export default torqPreset;

