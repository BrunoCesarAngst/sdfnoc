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
};
