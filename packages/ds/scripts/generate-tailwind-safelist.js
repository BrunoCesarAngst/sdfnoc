#!/usr/bin/env node
/**
 * Gera safelist automática do Tailwind baseada nos componentes do DS
 *
 * Este script analisa todos os componentes Vue no diretório src/components
 * e gera uma lista de classes que devem ser mantidas pelo Tailwind mesmo
 * que não sejam encontradas no scan de content.
 *
 * Uso: node scripts/generate-tailwind-safelist.js
 */

import { readdir, readFile, writeFile } from "fs/promises";
import { join } from "path";
import { fileURLToPath } from "url";

const __dirname = fileURLToPath(new URL(".", import.meta.url));
const COMPONENTS_DIR = join(__dirname, "../src/components");

// Classes conhecidas que DEVEM estar na safelist (porque usam variáveis CSS)
const SAFELIST_REQUIRED = [
  // Colors - Tailwind não detecta classes que usam variáveis CSS
  "bg-primary-600",
  "bg-primary-700",
  "bg-primary-800",
  "bg-secondary",
  "bg-gray-200",
  "bg-gray-300",
  "bg-gray-400",
  "text-gray-800",
  "text-gray-900",
  "bg-transparent",
  "text-fg",
  "bg-danger-600",
  "bg-danger-700",
  "bg-danger-800",
  "bg-success-600",
  "bg-success-700",
  "bg-success-800",
  "bg-warning-500",
  "bg-warning-600",
  "bg-warning-700",
  "bg-info-600",
  "bg-info-700",
  "bg-info-800",
  "text-white",
  "text-fg-secondary",
  "text-fg-tertiary",
  "bg-bg-secondary",
  "bg-bg-tertiary",
  "border-border",

  // Focus rings
  "ring-primary-300",
  "ring-gray-400",
  "ring-danger-300",
  "ring-success-300",
  "ring-warning-300",
  "ring-info-300",

  // Sizes específicos
  "min-h-[44px]",
  "min-h-[48px]",
  "min-h-[56px]",

  // DS Typography
  "ds-text-h1",
  "ds-text-h2",
  "ds-text-h3",
  "ds-text-h4",
  "ds-text-h5",
  "ds-text-body",
  "ds-text-body-sm",
  "ds-text-caption",
];

// Classes que devem ser IGNORADAS (não são classes CSS válidas)
const IGNORE_CLASSES = [
  "buttonClasses",
  "variantClasses[variant]]",
  "sizeClasses[size],",
  "paddingClasses[padding]]",
  "spacingClasses[spacing]",
  "[",
  "]",
  "",
];

/**
 * Limpa e valida uma classe
 */
function cleanClass(className) {
  const cleaned = className
    .trim()
    .replace(/'/g, "")
    .replace(/"/g, "")
    .replace(/,/g, "")
    .replace(/\[/g, "")
    .replace(/\]/g, "");

  // Ignora classes vazias ou inválidas
  if (!cleaned || IGNORE_CLASSES.includes(cleaned)) {
    return null;
  }

  // Validação básica: deve começar com letra, número ou caracteres especiais válidos
  if (!/^[@a-zA-Z0-9-_:.\[\]]/.test(cleaned)) {
    return null;
  }

  return cleaned;
}

/**
 * Extrai classes do template Vue
 */
function extractClassesFromTemplate(content) {
  const classes = new Set();

  // Busca por class="..." no template
  const templateMatches = content.matchAll(/class="([^"]+)"/g);
  for (const match of templateMatches) {
    match[1].split(/\s+/).forEach((cls) => {
      const cleaned = cleanClass(cls);
      if (cleaned) classes.add(cleaned);
    });
  }

  // Busca por :class="[...]"
  const dynamicMatches = content.matchAll(/:class="\[(.*?)\]"/gs);
  for (const match of dynamicMatches) {
    const items = match[1].split(",");
    for (const item of items) {
      item.split(/\s+/).forEach((cls) => {
        const cleaned = cleanClass(cls);
        if (cleaned) classes.add(cleaned);
      });
    }
  }

  return classes;
}

/**
 * Gera safelist completa
 */
async function generateSafelist() {
  console.log("🔍 Scanning components for classes...\n");

  try {
    const files = await readdir(COMPONENTS_DIR);
    const vueFiles = files.filter((f) => f.endsWith(".vue"));

    console.log(`Found ${vueFiles.length} components\n`);

    const allClasses = new Set(SAFELIST_REQUIRED);

    // Escaneia cada componente
    for (const file of vueFiles) {
      const filePath = join(COMPONENTS_DIR, file);
      const content = await readFile(filePath, "utf-8");
      const classes = extractClassesFromTemplate(content);

      classes.forEach((cls) => allClasses.add(cls));
      console.log(`✓ ${file}: ${classes.size} classes extracted`);
    }

    // Converte para array, filtra duplicatas e ordena
    const safelist = Array.from(allClasses)
      .filter((cls) => cls && cls.length > 0)
      .sort();

    console.log(`\n✅ Generated ${safelist.length} classes total`);
    console.log(
      `   (${SAFELIST_REQUIRED.length} required + ${safelist.length - SAFELIST_REQUIRED.length} from components)\n`
    );

    return safelist;
  } catch (error) {
    console.error("❌ Error:", error.message);
    throw error;
  }
}

/**
 * Formata a safelist para arquivo JS
 */
function formatAsJS(safelist) {
  const lines = safelist.map((cls) => `    '${cls}'`).join(",\n");
  return `  safelist: [\n${lines},\n  ],`;
}

/**
 * Salva em arquivo
 */
async function saveToFile(safelist, outputPath) {
  const content = formatAsJS(safelist);
  await writeFile(outputPath, content, "utf-8");
  console.log(`💾 Saved to ${outputPath}\n`);
}

// Execução
async function main() {
  try {
    const safelist = await generateSafelist();

    // Salva em arquivo temporário
    const outputPath = join(__dirname, "../safelist.temp.js");
    await saveToFile(safelist, outputPath);

    // Mostra preview
    console.log("📋 Preview (first 20 classes):\n");
    safelist.slice(0, 20).forEach((cls) => console.log(`  - ${cls}`));
    console.log("  ...\n");

    console.log("✅ Done! Use the safelist.temp.js content in your tailwind.config.js\n");
  } catch (error) {
    console.error("Error:", error);
    process.exit(1);
  }
}

main();
