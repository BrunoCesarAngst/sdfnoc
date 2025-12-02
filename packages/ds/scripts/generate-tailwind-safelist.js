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

import { readdir, readFile, writeFile, access, copyFile, mkdir, stat } from "fs/promises";
import { join, dirname, relative } from "path";
import { fileURLToPath } from "url";
import { existsSync } from "fs";
import { exec } from "child_process";
import { promisify } from "util";

const execAsync = promisify(exec);

const __dirname = fileURLToPath(new URL(".", import.meta.url));
const COMPONENTS_DIR = join(__dirname, "../src/components");

/**
 * Normaliza line endings para LF (Unix) para garantir consistência
 * @param {string} content - Conteúdo a ser normalizado
 * @returns {string} - Conteúdo com line endings LF
 */
function normalizeLineEndings(content) {
  return content.replace(/\r\n/g, "\n").replace(/\r/g, "\n");
}

/**
 * Escreve arquivo com line endings normalizados (LF)
 * @param {string} path - Caminho do arquivo
 * @param {string} content - Conteúdo a ser escrito
 * @param {string} encoding - Encoding (padrão: utf-8)
 */
async function writeFileWithLF(path, content, encoding = "utf-8") {
  const normalized = normalizeLineEndings(content);
  await writeFile(path, normalized, { encoding, flag: "w" });
}

// Limites de segurança
const MAX_STRING_LENGTH = 10 * 1024 * 1024; // 10MB
const MAX_FILE_SIZE = 50 * 1024 * 1024; // 50MB para leitura

// Gera classes dinâmicas para o story de Tokens (cores e tons)
function generateTokenStoryClasses() {
  const colors = ["gray", "brand", "success", "warning", "danger", "primary", "error", "info"];
  const allTones = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];
  const infoTones = [50, 100, 200, 300, 500, 600, 700, 800, 900, 950]; // info não tem 400

  const classes = [];

  for (const color of colors) {
    const tones = color === "info" ? infoTones : allTones;
    for (const tone of tones) {
      classes.push(`bg-${color}-${tone}`);
      classes.push(`text-${color}-${tone}`);
    }
  }

  return classes;
}

// classes conhecidas que devem estar na safelist (porque usam variáveis css)
const SAFELIST_REQUIRED = [
  // classes dinâmicas do story de Tokens (geradas em runtime)
  ...generateTokenStoryClasses(),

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
  "border-l-4",
  "border-l-error-600",
  "border-l-info-600",
  "border-l-success-600",
  "border-l-warning-600",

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
  "...variantClasses",
  "activeColorClass",
  "Aplica",
  "anel",
  "asc",
  "as",
];

/**
 * Valida tamanho de string
 */
function validateStringSize(str, context = "string") {
  const size = Buffer.byteLength(str, "utf8");
  if (size > MAX_STRING_LENGTH) {
    throw new Error(
      `❌ ${context} excede o tamanho máximo permitido (${(size / 1024 / 1024).toFixed(2)}MB > ${(MAX_STRING_LENGTH / 1024 / 1024).toFixed(2)}MB)`,
    );
  }
  return size;
}

/**
 * Valida se arquivo existe e é acessível
 */
async function validateFileAccess(filePath) {
  try {
    await access(filePath);
    return true;
  } catch {
    return false;
  }
}

/**
 * Cria backup de arquivo antes de modificar
 */
async function createBackup(filePath) {
  if (!(await validateFileAccess(filePath))) {
    return null;
  }

  const backupPath = `${filePath}.backup`;
  try {
    await copyFile(filePath, backupPath);
    return backupPath;
  } catch (error) {
    console.warn(`⚠️  Não foi possível criar backup de ${filePath}:`, error.message);
    return null;
  }
}

/**
 * Valida sintaxe JavaScript básica
 * Nota: Para módulos ES6 com export, apenas valida estrutura básica
 */
function validateJavaScriptSyntax(code) {
  try {
    // Para código com export (módulos ES6), aceita sem validação profunda
    // pois new Function() não suporta módulos ES6
    if (code.includes("export")) {
      // Validação básica: verifica se tem estrutura mínima válida
      // Se tem export, assume que é válido (será validado pelo runtime)
      return true;
    } else {
      // Para código sem export, usa validação tradicional
      new Function(code);
    }
    return true;
  } catch (error) {
    throw new Error(`❌ Sintaxe JavaScript inválida: ${error.message}`);
  }
}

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

  // ignora classes muito curtas (menos de 2 caracteres) ou que são apenas caracteres especiais
  if (cleaned.length < 2) {
    return null;
  }

  // ignora classes que são apenas números ou caracteres especiais
  if (/^[0-9\-:]+$/.test(cleaned)) {
    return null;
  }

  // ignora classes que começam com caracteres inválidos
  if (!/^[@a-zA-Z0-9\-_\.]/.test(cleaned)) {
    return null;
  }

  // ignora classes que contêm apenas letras soltas muito curtas (menos de 3 caracteres)
  // exceto se for uma classe Tailwind comum muito curta válida
  const validShortClasses = [
    "bg",
    "fg",
    "px",
    "py",
    "mx",
    "my",
    "pt",
    "pb",
    "pl",
    "pr",
    "mt",
    "mb",
    "ml",
    "mr",
  ];
  if (/^[a-zA-Z]+$/.test(cleaned) && cleaned.length < 3 && !validShortClasses.includes(cleaned)) {
    return null;
  }

  // ignora classes que contêm "..." (variáveis JavaScript)
  if (cleaned.includes("...")) {
    return null;
  }

  // ignora classes que são nomes de variáveis JavaScript (camelCase sem hífens)
  // mas mantém classes Tailwind válidas que podem ter camelCase em alguns casos
  if (
    /^[a-z][a-zA-Z]*$/.test(cleaned) &&
    cleaned.length > 3 &&
    !cleaned.includes("-") &&
    !cleaned.includes(":")
  ) {
    // Verifica se não é uma classe Tailwind comum
    const commonTailwindPatterns =
      /^(bg|text|border|ring|shadow|rounded|flex|grid|items|justify|gap|p|m|w|h|min|max|top|bottom|left|right|z|opacity|transition|transform|animate)/;
    if (!commonTailwindPatterns.test(cleaned)) {
      return null;
    }
  }

  // ignora classes que contêm parênteses ou caracteres inválidos para CSS
  if (/[(){}]/.test(cleaned)) {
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

      // Verifica tamanho do arquivo antes de ler
      try {
        const stats = await stat(filePath);
        if (stats.size > MAX_FILE_SIZE) {
          console.warn(
            `⚠️  Arquivo ${file} muito grande (${(stats.size / 1024 / 1024).toFixed(2)}MB), pulando...`,
          );
          continue;
        }
      } catch (error) {
        console.warn(`⚠️  Não foi possível verificar tamanho de ${file}:`, error.message);
      }

      try {
        const content = await readFile(filePath, "utf-8");
        const classes = extractClassesFromTemplate(content);

        classes.forEach((cls) => allClasses.add(cls));
        console.log(`✓ ${file}: ${classes.size} classes extracted`);
      } catch (error) {
        console.warn(`⚠️  Erro ao processar ${file}:`, error.message);
      }
    }

    // converte para array, filtra duplicatas e ordena
    const safelist = Array.from(allClasses)
      .filter((cls) => cls && cls.length > 0)
      .sort();

    console.log(`\n✅ Generated ${safelist.length} classes total`);
    console.log(
      `   (${SAFELIST_REQUIRED.length} required + ${safelist.length - SAFELIST_REQUIRED.length} from components)\n`,
    );

    // Valida tamanho da safelist
    const safelistString = JSON.stringify(safelist);
    validateStringSize(safelistString, "safelist");

    return safelist;
  } catch (error) {
    console.error("❌ Error:", error.message);
    throw error;
  }
}

/**
 * Gera arquivo safelist.temp.js para uso interno
 */
async function generateTempSafelistFile(safelist, outputPath) {
  const content = `// AUTO-GENERATED: Do not edit manually
// Run 'pnpm --filter @torq/ds safelist' to regenerate
export const safelist = ${JSON.stringify(safelist, null, 2)};
`;

  validateStringSize(content, "safelist.temp.js");
  validateJavaScriptSyntax(content);

  try {
    // Cria backup se arquivo existe
    await createBackup(outputPath);

    await writeFileWithLF(outputPath, content);
    console.log(`✅ Generated ${outputPath}`);
    return true;
  } catch (error) {
    console.error(`❌ Error generating ${outputPath}:`, error.message);
    return false;
  }
}

/**
 * Gera arquivo safelist.ts para exportação no package
 */
async function generateTypeScriptSafelistFile(safelist, outputPath) {
  const content = `/**
 * AUTO-GENERATED: Do not edit manually
 * Run 'pnpm --filter @torq/ds safelist' to regenerate
 *
 * Safelist de classes Tailwind usadas pelos componentes do Design System
 * que devem ser preservadas mesmo que não sejam detectadas no scan.
 */
export const safelist: string[] = ${JSON.stringify(safelist, null, 2)};
`;

  validateStringSize(content, "safelist.ts");
  validateJavaScriptSyntax(content);

  try {
    // Garante que o diretório existe
    const dir = dirname(outputPath);
    if (!existsSync(dir)) {
      await mkdir(dir, { recursive: true });
    }

    // Cria backup se arquivo existe
    await createBackup(outputPath);

    await writeFileWithLF(outputPath, content);
    console.log(`✅ Generated ${outputPath}`);

    // Formata o arquivo com Prettier se disponível (silenciosamente)
    // Usa caminho relativo do workspace root para encontrar prettier
    try {
      const workspaceRoot = join(__dirname, "../../../");
      const relativePath = relative(workspaceRoot, outputPath).replace(/\\/g, "/");
      await execAsync(`pnpm prettier --write "${relativePath}"`, {
        cwd: workspaceRoot,
        stdio: "ignore",
      });
    } catch (prettierError) {
      // Ignora erro se prettier não estiver disponível (normal em CI)
    }

    return true;
  } catch (error) {
    console.error(`❌ Error generating ${outputPath}:`, error.message);
    return false;
  }
}

/**
 * Atualiza arquivo tailwind.config.js usando import de safelist
 */
async function updateTailwindConfig(configPath, safelistPath) {
  try {
    // Verifica se arquivo existe
    if (!(await validateFileAccess(configPath))) {
      console.warn(`⚠️  Arquivo não encontrado: ${configPath}`);
      return false;
    }

    // Verifica tamanho do arquivo antes de ler
    try {
      const stats = await stat(configPath);
      if (stats.size > MAX_FILE_SIZE) {
        console.warn(
          `⚠️  Arquivo ${configPath} muito grande (${(stats.size / 1024 / 1024).toFixed(2)}MB), recriando...`,
        );
        return await recreateTailwindConfig(configPath, safelistPath);
      }
    } catch (error) {
      console.warn(`⚠️  Não foi possível verificar tamanho de ${configPath}:`, error.message);
      return await recreateTailwindConfig(configPath, safelistPath);
    }

    let content = await readFile(configPath, "utf-8");

    // Verifica se já usa import de safelist
    if (content.includes("import") && content.includes("safelist")) {
      // Atualiza caminho do import se necessário
      const relativePath = getRelativePath(configPath, safelistPath);
      const importRegex = /import\s+.*\s+from\s+['"](.*safelist.*)['"]/;
      if (importRegex.test(content)) {
        content = content.replace(importRegex, `import { safelist } from "${relativePath}"`);
        const updated = content.replace(/safelist:\s*\[.*?\]/s, "safelist: safelist,");

        validateStringSize(updated, "tailwind.config.js");
        await createBackup(configPath);
        await writeFileWithLF(configPath, updated);
        console.log(`✅ Updated ${configPath}`);
        return true;
      }
    }

    // Se não encontrar estrutura esperada, recria
    return await recreateTailwindConfig(configPath, safelistPath);
  } catch (error) {
    console.error(`❌ Error updating ${configPath}:`, error.message);
    // Tenta recriar em caso de erro
    return await recreateTailwindConfig(configPath, safelistPath);
  }
}

/**
 * Calcula caminho relativo entre dois arquivos
 */
function getRelativePath(from, to) {
  const fromDir = dirname(from);
  const toDir = dirname(to);
  const toFile = to.split("/").pop().split("\\").pop();

  // Calcula caminho relativo
  const relativePath = relative(fromDir, toDir);
  const normalized = relativePath.replace(/\\/g, "/");

  if (!normalized || normalized === ".") {
    return `./${toFile}`;
  }

  return `${normalized}/${toFile}`.replace(/\/+/g, "/");
}

/**
 * Recria tailwind.config.js com estrutura limpa
 */
async function recreateTailwindConfig(configPath, safelistPath) {
  const relativePath = getRelativePath(configPath, safelistPath);

  const content = `import preset from "@torq/tokens/preset";
import { safelist } from "${relativePath}";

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
`;

  validateStringSize(content, "tailwind.config.js");
  validateJavaScriptSyntax(content);

  try {
    await createBackup(configPath);
    await writeFileWithLF(configPath, content);
    console.log(`✅ Created/Updated ${configPath}`);
    return true;
  } catch (error) {
    console.error(`❌ Error creating ${configPath}:`, error.message);
    return false;
  }
}

// execução
async function main() {
  try {
    const safelist = await generateSafelist();

    // Caminhos dos arquivos
    const tempSafelistPath = join(__dirname, "../safelist.temp.js");
    const tsSafelistPath = join(__dirname, "../src/safelist.ts");
    const distSafelistPath = join(__dirname, "../dist/safelist.js");

    // Gera arquivos de safelist
    let generatedCount = 0;

    if (await generateTempSafelistFile(safelist, tempSafelistPath)) {
      generatedCount++;
    }

    if (await generateTypeScriptSafelistFile(safelist, tsSafelistPath)) {
      generatedCount++;
    }

    // Gera também no dist (será copiado durante build)
    const distDir = dirname(distSafelistPath);
    if (!existsSync(distDir)) {
      await mkdir(distDir, { recursive: true });
    }
    if (await generateTempSafelistFile(safelist, distSafelistPath)) {
      generatedCount++;
    }

    // Atualiza arquivos tailwind.config.js dos apps
    const configPaths = [
      {
        path: join(__dirname, "../../../apps/playground/tailwind.config.js"),
        safelist: tempSafelistPath,
      },
      {
        path: join(__dirname, "../../../apps/docs/tailwind.config.js"),
        safelist: tempSafelistPath,
      },
    ];

    let updatedCount = 0;
    for (const { path: configPath, safelist: safelistPath } of configPaths) {
      if (await updateTailwindConfig(configPath, safelistPath)) {
        updatedCount++;
      }
    }

    if (generatedCount > 0 || updatedCount > 0) {
      console.log(`\n✅ Safelist processada com sucesso!`);
      console.log(`   - Arquivos gerados: ${generatedCount}`);
      console.log(`   - Configs atualizados: ${updatedCount}`);
      console.log(`   - Total de classes: ${safelist.length}`);
    } else {
      console.log("\n⚠️  Nenhum arquivo foi atualizado");
    }
  } catch (error) {
    console.error("❌ Error:", error);
    process.exit(1);
  }
}

main();
