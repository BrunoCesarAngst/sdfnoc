#!/usr/bin/env node
/**
 * Script de automação para gerar stories do Storybook
 *
 * Gera stories completas para componentes Vue que ainda não possuem stories.
 *
 * Uso:
 *   tsx scripts/generate-stories.ts              # Gera stories
 *   tsx scripts/generate-stories.ts --dry-run    # Preview sem gerar arquivos
 */

import { resolve, dirname } from "path";
import { existsSync, writeFileSync, readdirSync, readFileSync } from "fs";
import { fileURLToPath } from "url";
import { scanComponents, ComponentInfo } from "./lib/component-analyzer";
import { generateStoryFile } from "./lib/story-generator";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const ROOT_DIR = resolve(__dirname, "..");
const COMPONENTS_DIR = resolve(ROOT_DIR, "packages/ds/src/components");
const STORIES_DIR = resolve(ROOT_DIR, "apps/docs/src/stories/components");

// Componentes que já têm stories (não gerar novamente)
const EXISTING_STORIES = [
  "TorqBtn",
  "TorqInput",
  "TorqTextField",
  "TorqDialog",
  "TorqDataTable",
  "TorqTreeView",
];

// Componentes a ignorar (componentes internos/auxiliares)
const IGNORED_COMPONENTS = ["TorqTreeNode"]; // Componente interno usado pelo TorqTreeView

interface GenerationResult {
  component: string;
  success: boolean;
  error?: string;
  filePath?: string;
}

/**
 * Verifica se um componente já possui story
 */
function hasStory(componentName: string): boolean {
  const storyPath = resolve(STORIES_DIR, `${componentName}.stories.ts`);
  return existsSync(storyPath);
}

/**
 * Lista componentes que precisam de stories
 */
function getComponentsNeedingStories(): ComponentInfo[] {
  const allComponents = scanComponents(COMPONENTS_DIR);

  return allComponents.filter((component) => {
    // Ignora componentes que já têm stories
    if (EXISTING_STORIES.includes(component.name)) {
      return false;
    }

    // Ignora componentes na lista de ignorados
    if (IGNORED_COMPONENTS.includes(component.name)) {
      return false;
    }

    // Ignora componentes que já têm story file
    if (hasStory(component.name)) {
      return false;
    }

    return true;
  });
}

/**
 * Formata código usando Prettier
 */
async function formatCode(code: string): Promise<string> {
  try {
    // Tentar importar prettier dinamicamente
    const prettier = await import("prettier");
    const configPath = resolve(ROOT_DIR, ".prettierrc");
    let prettierConfig: any = {};

    if (existsSync(configPath)) {
      const configContent = readFileSync(configPath, "utf-8");
      prettierConfig = JSON.parse(configContent);
    }

    return await prettier.default.format(code, {
      ...prettierConfig,
      parser: "typescript",
      singleQuote: false,
      semi: true,
      trailingComma: "es5",
    });
  } catch (error) {
    // Se prettier não estiver disponível, retorna código sem formatação
    console.warn("Erro ao formatar com Prettier, usando código original:", error);
    return code;
  }
}

/**
 * Gera story para um componente
 */
async function generateStoryForComponent(
  component: ComponentInfo,
  dryRun: boolean
): Promise<GenerationResult> {
  try {
    console.log(`📝 Gerando story para ${component.name}...`);

    // Gerar código da story
    const storyCode = generateStoryFile(component);

    // Formatar código
    const formattedCode = await formatCode(storyCode);

    // Caminho do arquivo de destino
    const filePath = resolve(STORIES_DIR, `${component.name}.stories.ts`);

    if (dryRun) {
      console.log(`   [DRY RUN] Seria criado: ${filePath}`);
      console.log(`   [DRY RUN] Tamanho do arquivo: ${formattedCode.length} bytes`);
      return {
        component: component.name,
        success: true,
        filePath,
      };
    }

    // Escrever arquivo
    writeFileSync(filePath, formattedCode, "utf-8");

    console.log(`   ✅ Story gerada: ${filePath}`);
    return {
      component: component.name,
      success: true,
      filePath,
    };
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    console.error(`   ❌ Erro ao gerar story para ${component.name}:`, errorMessage);
    return {
      component: component.name,
      success: false,
      error: errorMessage,
    };
  }
}

/**
 * Função principal
 */
async function main() {
  const args = process.argv.slice(2);
  const dryRun = args.includes("--dry-run");

  console.log("🚀 Gerador de Stories do Storybook");
  console.log("=====================================\n");

  if (dryRun) {
    console.log("🔍 Modo PREVIEW (--dry-run) - nenhum arquivo será criado\n");
  }

  // Verificar diretórios
  if (!existsSync(COMPONENTS_DIR)) {
    console.error(`❌ Diretório de componentes não encontrado: ${COMPONENTS_DIR}`);
    process.exit(1);
  }

  if (!existsSync(STORIES_DIR)) {
    console.error(`❌ Diretório de stories não encontrado: ${STORIES_DIR}`);
    process.exit(1);
  }

  // Obter componentes que precisam de stories
  const componentsToGenerate = getComponentsNeedingStories();

  if (componentsToGenerate.length === 0) {
    console.log("✅ Todos os componentes já possuem stories!");
    console.log("\nComponentes com stories existentes:");
    EXISTING_STORIES.forEach((name) => console.log(`  - ${name}`));
    process.exit(0);
  }

  console.log(`📦 Encontrados ${componentsToGenerate.length} componentes sem stories:\n`);
  componentsToGenerate.forEach((comp) => {
    console.log(`  - ${comp.name} (${comp.props.length} props, ${comp.emits.length} emits)`);
  });
  console.log("");

  // Gerar stories
  const results: GenerationResult[] = [];

  for (const component of componentsToGenerate) {
    const result = await generateStoryForComponent(component, dryRun);
    results.push(result);
  }

  // Resumo
  console.log("\n=====================================");
  console.log("📊 Resumo da Geração");
  console.log("=====================================\n");

  const successCount = results.filter((r) => r.success).length;
  const errorCount = results.filter((r) => !r.success).length;

  console.log(`✅ Sucesso: ${successCount}`);
  console.log(`❌ Erros: ${errorCount}`);
  console.log(`📝 Total: ${results.length}\n`);

  if (errorCount > 0) {
    console.log("Componentes com erro:");
    results
      .filter((r) => !r.success)
      .forEach((r) => {
        console.log(`  - ${r.component}: ${r.error}`);
      });
    console.log("");
  }

  if (!dryRun && successCount > 0) {
    console.log("🎉 Stories geradas com sucesso!");
    console.log("\nPróximos passos:");
    console.log("  1. Revisar as stories geradas");
    console.log("  2. Ajustar templates e testes conforme necessário");
    console.log("  3. Executar: pnpm --filter @torq/docs storybook");
    console.log("");
  } else if (dryRun) {
    console.log("💡 Execute sem --dry-run para gerar os arquivos");
    console.log("");
  }

  process.exit(errorCount > 0 ? 1 : 0);
}

// Executar
main().catch((error) => {
  console.error("❌ Erro fatal:", error);
  process.exit(1);
});
