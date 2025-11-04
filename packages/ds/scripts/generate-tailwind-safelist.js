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

// classes conhecidas que devem estar na safelist (porque usam variáveis css)
const SAFELIST_REQUIRED = [
  // cores - tailwind não detecta classes que usam variáveis css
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

  // torqchip classes (arrays em computed properties)
  "bg-gray-100",
  "text-gray-900",
  "shadow-sm",
  "bg-primary-100",
  "text-primary-800",
  "hover:bg-primary-200",
  "dark:bg-primary-950",
  "dark:text-primary-300",
  "dark:hover:bg-primary-900",
  "bg-success-100",
  "text-success-800",
  "hover:bg-success-200",
  "dark:bg-success-950",
  "dark:text-success-300",
  "dark:hover:bg-success-900",
  "bg-warning-100",
  "text-warning-800",
  "hover:bg-warning-200",
  "dark:bg-warning-950",
  "dark:text-warning-300",
  "dark:hover:bg-warning-900",
  "bg-danger-100",
  "text-danger-800",
  "hover:bg-danger-200",
  "dark:bg-danger-950",
  "dark:text-danger-300",
  "dark:hover:bg-danger-900",
  "bg-info-100",
  "text-info-800",
  "hover:bg-info-200",
  "dark:bg-info-950",
  "dark:text-info-300",
  "dark:hover:bg-info-900",
  "dark:bg-gray-700",
  "dark:text-gray-100",
  "dark:bg-gray-800",
  "dark:text-gray-200",
  "dark:hover:bg-gray-700",
  "hover:bg-gray-200",

  // anéis de foco
  "focus-visible:ring-gray-400",
  "focus-visible:ring-primary-300",
  "focus-visible:ring-success-300",
  "focus-visible:ring-warning-300",
  "focus-visible:ring-danger-300",
  "focus-visible:ring-info-300",
  "ring-primary-300",
  "ring-gray-400",
  "ring-danger-300",
  "ring-success-300",
  "ring-warning-300",
  "ring-info-300",

  // tamanhos específicos
  "min-h-[24px]",
  "min-h-[32px]",
  "min-h-[44px]",
  "min-h-[48px]",
  "min-h-[56px]",
  "min-h-[40px]",

  // tipografia do ds
  "ds-text-h1",
  "ds-text-h2",
  "ds-text-h3",
  "ds-text-h4",
  "ds-text-h5",
  "ds-text-body",
  "ds-text-body-sm",
  "ds-text-caption",

  // torqcontextmenu classes (arrays em computed properties)
  "text-[13px]",
  "px-3",
  "py-1.5",
  "py-2.5",
  "bg-primary-50",
  "text-primary-600",
  "hover:bg-danger-50",
  "text-danger-600",
  "dark:hover:bg-danger-950",
  "text-danger-400",
  "dark:text-primary-400",
  "hover:bg-gray-50",
  "dark:hover:bg-gray-800",
  "active:scale-[0.98]",

  // torqswitch classes (sizeclasses em computed properties)
  "w-9",
  "h-5",
  "w-11",
  "h-6",
  "w-14",
  "h-7",
  "w-4",
  "h-4",
  "w-5",
  "h-5",
  "w-6",
  "h-6",
  "translate-x-4",
  "translate-x-5",
  "translate-x-7",
  "translate-x-1",
  "bg-primary-600/50",
  "bg-gray-100",

  // torqtoolbar classes
  "shadow-[0_2px_4px_rgba(0,0,0,0.1)]",
  "min-h-[48px]",
  "min-h-[64px]",
  "gap-1.5",
];

// classes que devem ser ignoradas (não são classes css válidas)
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

    // ignora classes vazias ou inválidas
    if (!cleaned || IGNORE_CLASSES.includes(cleaned)) {
      return null;
    }

    // validação básica: deve começar com letra, número ou caracteres especiais válidos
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

  // busca por class="..." no template
  const templateMatches = content.matchAll(/class="([^"]+)"/g);
  for (const match of templateMatches) {
    match[1].split(/\s+/).forEach((cls) => {
      const cleaned = cleanClass(cls);
      if (cleaned) classes.add(cleaned);
    });
  }

  // busca por :class="[...]"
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

    // escaneia cada componente
    for (const file of vueFiles) {
      const filePath = join(COMPONENTS_DIR, file);
      const content = await readFile(filePath, "utf-8");
      const classes = extractClassesFromTemplate(content);

      classes.forEach((cls) => allClasses.add(cls));
      console.log(`✓ ${file}: ${classes.size} classes extracted`);
    }

    // converte para array, filtra duplicatas e ordena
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
 * Atualiza o arquivo tailwind.config.js substituindo a seção safelist
 */
async function updateTailwindConfig(configPath, safelist) {
  try {
    let content = await readFile(configPath, "utf-8");

    // encontra a posição do início de "safelist:"
    const safelistIndex = content.indexOf("safelist:");
    if (safelistIndex === -1) {
      console.warn(`⚠️  Could not find safelist section in ${configPath}`);
      return false;
    }

    // encontra a indentação antes de "safelist:"
    const beforeSafelist = content.substring(0, safelistIndex);
    const lastNewlineIndex = beforeSafelist.lastIndexOf("\n");
    const indent = beforeSafelist.substring(lastNewlineIndex + 1);

    // encontra o início do array "["
    const arrayStartIndex = content.indexOf("[", safelistIndex);
    if (arrayStartIndex === -1) {
      console.warn(`⚠️  Could not find safelist array start in ${configPath}`);
      return false;
    }

    // encontra o fechamento do array "]"
    let bracketCount = 0;
    let arrayEndIndex = arrayStartIndex;
    let inString = false;
    let stringChar = null;

    for (let i = arrayStartIndex; i < content.length; i++) {
      const char = content[i];
      const prevChar = i > 0 ? content[i - 1] : null;

      // detecta strings (single ou double quotes)
      if ((char === '"' || char === "'") && prevChar !== "\\") {
        if (!inString) {
          inString = true;
          stringChar = char;
        } else if (char === stringChar) {
          inString = false;
          stringChar = null;
        }
      }

      // só conta brackets fora de strings
      if (!inString) {
        if (char === "[") bracketCount++;
        if (char === "]") {
          bracketCount--;
          if (bracketCount === 0) {
            arrayEndIndex = i;
            break;
          }
        }
      }
    }

    if (bracketCount !== 0) {
      console.warn(`⚠️  Could not find matching closing bracket for safelist in ${configPath}`);
      return false;
    }

    // verifica se há vírgula após o fechamento
    let afterBracket = arrayEndIndex + 1;
    while (afterBracket < content.length && /[\s\n]/.test(content[afterBracket])) {
      afterBracket++;
    }
    const needsComma = content[afterBracket] !== "," && content[afterBracket] !== "}";

    // gera a nova seção safelist
    const safelistLines = safelist.map((cls) => `${indent}    '${cls}'`).join(",\n");
    const newSafelist = `${indent}safelist: [\n${safelistLines},\n${indent}]${needsComma ? "," : ""}`;

    // substitui a seção antiga pela nova
    const before = content.substring(0, safelistIndex);
    const after = content.substring(arrayEndIndex + 1 + (content[arrayEndIndex + 1] === "," ? 1 : 0));
    const updated = before + newSafelist + after;

    await writeFile(configPath, updated, "utf-8");
    console.log(`✅ Updated ${configPath}`);
    return true;
  } catch (error) {
    console.error(`❌ Error updating ${configPath}:`, error.message);
    return false;
  }
}

// execução
async function main() {
  try {
    const safelist = await generateSafelist();

    // caminhos dos arquivos de configuração do tailwind
    const configPaths = [
      join(__dirname, "../../../apps/playground/tailwind.config.js"),
      join(__dirname, "../../../apps/docs/tailwind.config.js"),
    ];

    // atualiza cada arquivo de configuração
    let updatedCount = 0;
    for (const configPath of configPaths) {
      const updated = await updateTailwindConfig(configPath, safelist);
      if (updated) updatedCount++;
    }

    if (updatedCount > 0) {
      console.log(`\n✅ Safelist atualizada em ${updatedCount} arquivo(s)`);
      console.log(`   Total de classes: ${safelist.length}`);
    } else {
      console.log("\n⚠️  Nenhum arquivo foi atualizado");
    }
  } catch (error) {
    console.error("❌ Error:", error);
    process.exit(1);
  }
}

main();
