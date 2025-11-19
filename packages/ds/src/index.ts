/**
 * Entry point principal do Design System
 * Re-exporta todos os componentes, composables, utilitários e tipos
 */

// CSS auto-injetado - side effect intencional
import "./style.css";

// Exports organizados por categoria
export * from "./exports/components";
export * from "./exports/composables";
export * from "./exports/utils";
export * from "./exports/i18n";

// Exportar safelist Tailwind
export { safelist } from "./safelist";
