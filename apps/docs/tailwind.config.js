import preset from "@torq/tokens/preset";

/** @type {import('tailwindcss').Config} */
export default {
  presets: [preset],
  content: [
    "./src/**/*.{vue,js,ts,jsx,tsx,stories.*}",
    "./.storybook/**/*.{js,ts}",
    // Incluir componentes do Design System
    "../../packages/ds/src/**/*.{vue,js,ts}",
    "../../packages/ds/dist/**/*.{js,css}",
  ],
  safelist: [
    // Variantes de botão que DEVEM ser geradas
    "bg-primary-600",
    "text-white",
    "bg-primary-700",
    "bg-primary-800",
    "bg-secondary",
    "text-gray-800",
    "bg-gray-200",
    "bg-gray-300",
    "bg-gray-400",
    "bg-transparent",
    "text-fg",
    "bg-danger-600",
    "bg-danger-700",
    "bg-danger-800",
    "bg-success-600",
    "bg-success-700",
    "bg-success-800",
    "bg-warning-500",
    "text-gray-900",
    "bg-warning-600",
    "bg-warning-700",
    "bg-info-600",
    "bg-info-700",
    "bg-info-800",
    // Focus rings
    "ring-primary-300",
    "ring-gray-400",
    "ring-danger-300",
    "ring-success-300",
    "ring-warning-300",
    "ring-info-300",
    // Alert colors
    "bg-success-50",
    "text-success-700",
    "bg-warning-50",
    "text-warning-700",
    "bg-error-50",
    "text-error-700",
    "bg-error-600",
    // Badge colors
    "bg-brand-100",
    "text-brand-700",
    // Card styles
    "bg-gray-800",
    "border-gray-700",
  ],
};
