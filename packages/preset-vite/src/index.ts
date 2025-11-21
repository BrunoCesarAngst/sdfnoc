import type { Plugin } from "vite";
import tailwindcss from "@tailwindcss/vite";

/**
 * Opções de configuração para o preset Vite do Torq Design System
 */
export interface TorqPresetOptions {
  /**
   * Caminhos adicionais para o Tailwind CSS escanear em busca de classes utilitárias.
   * Estes caminhos são adicionados aos caminhos padrão do preset.
   *
   * @default []
   */
  content?: string[];
  /**
   * Quando `true`, desabilita a inclusão automática dos arquivos do Design System.
   * Útil quando você quer controlar manualmente quais arquivos do DS devem ser escaneados.
   *
   * @default false
   */
  skipDsContent?: boolean;
}

/**
 * Plugin Vite preset do Torq Design System
 *
 * Automaticamente configura o Tailwind CSS v4 com os caminhos
 * corretos para o Design System. Este preset simplifica a configuração
 * do Vite nas aplicações que usam o Design System, garantindo que o
 * plugin `@tailwindcss/vite` seja automaticamente incluído com os
 * caminhos corretos configurados.
 *
 * Por padrão, o preset inclui:
 * - Arquivos fonte da aplicação em ./src
 * - Componentes do Design System em node_modules/@torq/ds
 *
 * @param {TorqPresetOptions} [options={}] - Opções de configuração do preset
 * @param {string[]} [options.content=[]] - Caminhos adicionais para o Tailwind escanear
 * @param {boolean} [options.skipDsContent=false] - Desabilita a inclusão automática dos arquivos do DS
 * @returns {Plugin | Plugin[]} Plugin ou array de plugins do Vite configurado com Tailwind CSS
 *
 * @example
 * Uso básico:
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
 *
 * @example
 * Com caminhos adicionais:
 * ```ts
 * torqPreset({
 *   content: ["./custom", "./lib"]
 * })
 * ```
 *
 * @example
 * Pulando a inclusão automática do DS:
 * ```ts
 * export default defineConfig({
 *   plugins: [
 *     vue(),
 *     torqPreset({
 *       skipDsContent: true,
 *     }),
 *   ],
 * });
 * ```
 */
export function torqPreset(options: TorqPresetOptions = {}): Plugin | Plugin[] {
  const { content = [], skipDsContent = false } = options;

  // caminhos padrão que sempre incluímos
  const defaultContent = ["./src/**/*.{vue,ts,tsx,jsx,js}"];

  // caminhos do design system (se não for skipado)
  const dsContent = skipDsContent
    ? []
    : [
        "./node_modules/@torq/ds/src/**/*.{vue,ts}",
        "../../packages/ds/src/**/*.{vue,ts}", // para desenvolvimento local
        "../packages/ds/src/**/*.{vue,ts}", // para apps dentro de apps/
        "node_modules/@torq/ds/**/*.{vue,ts}", // fallback alternativo
      ];

  // combina todos os caminhos
  const allContent = [...defaultContent, ...dsContent, ...content];

  // O plugin tailwindcss do Vite aceita content diretamente
  return tailwindcss({
    content: allContent,
  } as Parameters<typeof tailwindcss>[0] & { content: string[] });
}

// export default para conveniência
export default torqPreset;
