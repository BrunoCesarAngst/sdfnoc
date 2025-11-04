#!/usr/bin/env node
/**
 * Gera safelist automática do Tailwind baseada nos componentes do DS
 *
 * Este script analisa todos os componentes Vue no diretório src/components
 * e gera uma lista de classes que devem ser mantidas pelo Tailwind mesmo
 * que não sejam encontradas no scan de content.
 */

import { readdir, readFile } from "fs/promises";
import { join } from "path";
import { fileURLToPath } from "url";

const __dirname = fileURLToPath(new URL(".", import.meta.url));
const COMPONENTS_DIR = join(__dirname, "../src/components");

// classes de cor dinâmicas que usam variáveis css
const DYNAMIC_COLOR_CLASSES = [
  // primary/brand
  "bg-primary-600",
  "bg-primary-700",
  "bg-primary-800",
  "text-white",
  // secondary/gray
  "bg-secondary",
  "bg-gray-200",
  "bg-gray-300",
  "bg-gray-400",
  "text-gray-800",
  "text-gray-900",
  "border-gray-300",
  // ghost
  "bg-transparent",
  "text-fg",
  // danger
  "bg-danger-600",
  "bg-danger-700",
  "bg-danger-800",
  // success
  "bg-success-600",
  "bg-success-700",
  "bg-success-800",
  // warning
  "bg-warning-500",
  "bg-warning-600",
  "bg-warning-700",
  // info
  "bg-info-600",
  "bg-info-700",
  "bg-info-800",
  // anéis de foco
  "ring-primary-300",
  "ring-gray-400",
  "ring-danger-300",
  "ring-success-300",
  "ring-warning-300",
  "ring-info-300",
  // cores semânticas
  "text-fg",
  "text-fg-secondary",
  "text-fg-tertiary",
  "bg-bg-secondary",
  "bg-bg-tertiary",
  "border-border",
];

// classes utilitárias base do design system
const BASE_UTILITY_CLASSES = [
  // layout
  "inline-flex",
  "flex",
  "items-center",
  "items-start",
  "justify-center",
  "justify-between",
  "gap-2",
  "gap-3",
  "gap-4",
  "w-full",
  // tipografia
  "font-semibold",
  "font-medium",
  "font-bold",
  "font-mono",
  "text-sm",
  "text-base",
  "text-lg",
  "text-xs",
  "text-2xl",
  "text-3xl",
  "text-5xl",
  "text-xl",
  "text-center",
  "uppercase",
  "tracking-normal",
  // espaçamento
  "px-2",
  "px-3",
  "px-4",
  "px-6",
  "px-8",
  "py-0.5",
  "py-1",
  "py-1.5",
  "py-2",
  "py-2.5",
  "py-3",
  "py-4",
  "mb-2",
  "mb-4",
  "mb-6",
  "mb-8",
  "mt-1",
  "mt-2",
  "mt-4",
  "mt-6",
  "pt-3",
  // bordas e raio
  "border",
  "border-2",
  "border-l-4",
  "border-t",
  "rounded-lg",
  "rounded-md",
  "rounded-full",
  "border-0",
  // sombras
  "shadow-md",
  "shadow-lg",
  "shadow-sm",
  "shadow-none",
  // estados
  "opacity-25",
  "opacity-50",
  "opacity-60",
  "opacity-75",
  "cursor-pointer",
  "cursor-not-allowed",
  "cursor-wait",
  "cursor-pointer",
  "hover:cursor-pointer",
  "pointer-events-none",
  // transições
  "transition-all",
  "transition-colors",
  "transition-opacity",
  "transition-shadow",
  "duration-200",
  "ease-in-out",
  // estados interativos
  "hover:shadow-lg",
  "hover:shadow-md",
  "hover:bg-primary-700",
  "hover:bg-gray-300",
  "hover:bg-warning-600",
  "hover:bg-success-700",
  "hover:bg-danger-700",
  "hover:bg-info-700",
  "hover:opacity-100",
  "hover:opacity-80",
  "hover:-translate-y-0.5",
  "active:translate-y-0",
  "active:shadow-md",
  "active:bg-primary-800",
  "active:bg-gray-400",
  "active:bg-warning-700",
  "active:bg-success-800",
  "active:bg-danger-800",
  "active:bg-info-800",
  "active:scale-[0.97]",
  "focus:outline-none",
  "focus-visible:outline-none",
  "focus-visible:ring-2",
  "focus-visible:ring-4",
  "focus-visible:ring-offset-2",
  // diversos
  "outline-none",
  "select-none",
  "whitespace-nowrap",
  "leading-tight",
  "min-h-[44px]",
  "min-h-[48px]",
  "min-h-[56px]",
  "relative",
  "transform-none",
  "h-4",
  "w-4",
  // grid e layout
  "grid",
  "grid-cols-2",
  "md:grid-cols-3",
  "md:grid-cols-4",
  "space-y-3",
  "space-y-4",
  "flex-wrap",
  // classes de tipografia do ds
  "ds-text-h1",
  "ds-text-h2",
  "ds-text-h3",
  "ds-text-h4",
  "ds-text-h5",
  "ds-text-body",
  "ds-text-body-sm",
  "ds-text-caption",
  // animações
  "animate-spin",
  "sr-only",
];

/**
 * Extrai classes do arquivo Vue
 */
function extractClasses(content) {
  const classes = new Set();

  // busca por template class bindings (vue)
  const templateClassMatches = content.matchAll(/class="([^"]+)"/g);
  for (const match of templateClassMatches) {
    match[1].split(/\s+/).forEach((cls) => classes.add(cls));
  }

  // busca por :class bindings dinâmicos
  const dynamicClassMatches = content.matchAll(/:class="\[([^\]]+)\]"/g);
  for (const match of dynamicClassMatches) {
    match[1].split(/,/).forEach((item) => {
      const clean = item.trim().replace(/['"]/g, "");
      if (clean && !clean.startsWith("{")) {
        clean.split(/\s+/).forEach((cls) => classes.add(cls));
      }
    });
  }

  return classes;
}

/**
 * Gera a safelist completa
 */
async function generateSafelist() {
  console.log("🔍 Scanning components for classes...\n");

  try {
    const files = await readdir(COMPONENTS_DIR);
    const vueFiles = files.filter((f) => f.endsWith(".vue"));

    console.log(`Found ${vueFiles.length} components\n`);

    const allClasses = new Set();

    // adiciona classes dinâmicas de cor
    DYNAMIC_COLOR_CLASSES.forEach((cls) => allClasses.add(cls));

    // adiciona classes utilitárias base
    BASE_UTILITY_CLASSES.forEach((cls) => allClasses.add(cls));

    // escaneia cada componente
    for (const file of vueFiles) {
      const filePath = join(COMPONENTS_DIR, file);
      const content = await readFile(filePath, "utf-8");
      const classes = extractClasses(content);

      classes.forEach((cls) => allClasses.add(cls));
      console.log(`✓ ${file}: ${classes.size} classes`);
    }

    // converte para array e ordena
    const safelist = Array.from(allClasses).sort();

    console.log(`\n✅ Generated ${safelist.length} classes total\n`);

    // formata como json para copy-paste
    const formatted = safelist.map((cls) => `    '${cls}'`).join(",\n");

    const output = `safelist: [
${formatted},
  ],`;

    console.log("📋 Safelist output:\n");
    console.log(output);
    console.log("\n💡 Copy this to your tailwind.config.js\n");
  } catch (error) {
    console.error("❌ Error:", error.message);
    process.exit(1);
  }
}

generateSafelist();
