#!/usr/bin/env node
/**
 * Script para gerar template de novo componente no Design System
 *
 * Uso: node scripts/generate-component.js <NomeDoComponente>
 * Exemplo: node scripts/generate-component.js TorqCard
 */

import { writeFile, mkdir, readFile } from "fs/promises";
import { join, dirname } from "path";
import { fileURLToPath } from "url";
import { existsSync } from "fs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const ROOT_DIR = join(__dirname, "..");
const COMPONENTS_DIR = join(ROOT_DIR, "packages/ds/src/components");
const COMPOSABLES_DIR = join(ROOT_DIR, "packages/ds/src/composables");
const EXPORTS_FILE = join(ROOT_DIR, "packages/ds/src/exports/components.ts");

// Pega o nome do componente dos argumentos
const componentName = process.argv[2];

if (!componentName) {
  console.error("❌ Erro: Nome do componente é obrigatório");
  console.log("\nUso: node scripts/generate-component.js <NomeDoComponente>");
  console.log("Exemplo: node scripts/generate-component.js TorqCard");
  process.exit(1);
}

// Valida nome do componente
if (!componentName.startsWith("Torq")) {
  console.error("❌ Erro: Nome do componente deve começar com 'Torq'");
  console.log(`Exemplo: Torq${componentName}`);
  process.exit(1);
}

const componentFile = `${componentName}.vue`;
const componentPath = join(COMPONENTS_DIR, componentFile);
const composableName = `use${componentName}`;
const composableFile = `${composableName}.ts`;
const composablePath = join(COMPOSABLES_DIR, composableFile);

// Verifica se já existe
if (existsSync(componentPath)) {
  console.error(`❌ Erro: Componente ${componentName} já existe em ${componentPath}`);
  process.exit(1);
}

// Template do componente Vue
const componentTemplate = `<script setup lang="ts">
import { computed } from "vue";
import { ${composableName}, type Use${componentName}Props } from "../composables/${composableName}";

defineOptions({
  name: "${componentName}",
});

interface Props extends Use${componentName}Props {}

const props = withDefaults(defineProps<Props>(), {
  // Adicione valores padrão aqui
});

const emit = defineEmits<{
  // Adicione eventos aqui
  // (e: "change", value: unknown): void;
}>();

// Lógica headless (gerenciamento de estado)
const {
  // Adicione propriedades retornadas do composable
} = ${composableName}(props, (event: string, ...args: unknown[]) => {
  // Adicione handlers de eventos aqui
  // if (event === "change") emit("change", args[0]);
});

// Apresentação visual
const classes = computed(() => {
  return [
    // Adicione classes Tailwind aqui
  ];
});
</script>

<template>
  <div :class="classes">
    <!-- Adicione o template do componente aqui -->
    <slot />
  </div>
</template>
`;

// Template do composable
const composableTemplate = `/**
 * Composable para ${componentName}
 * Gerencia a lógica e estado do componente
 */

export interface Use${componentName}Props {
  // Adicione props aqui
  // disabled?: boolean;
}

export interface Use${componentName}Return {
  // Adicione propriedades retornadas aqui
  // isDisabled: Ref<boolean>;
}

type EventHandler = (event: string, ...args: unknown[]) => void;

export function use${componentName}(
  props: Use${componentName}Props,
  emit: EventHandler
): Use${componentName}Return {
  // Adicione a lógica do composable aqui

  return {
    // Retorne as propriedades aqui
  };
}
`;

async function addExportToComponents() {
  try {
    const content = await readFile(EXPORTS_FILE, "utf-8");

    // Adiciona o export antes do último export ou no final
    const exportLine = `export { default as ${componentName} } from "../components/${componentName}.vue";`;

    // Se já existe o export, não adiciona
    if (content.includes(exportLine)) {
      console.log("⚠️  Export já existe em components.ts");
      return;
    }

    // Adiciona o export no final do arquivo
    const newContent = content.trim() + "\n" + exportLine + "\n";
    await writeFile(EXPORTS_FILE, newContent, "utf-8");
    console.log(`✅ Export adicionado em ${EXPORTS_FILE}`);
  } catch (error) {
    console.error(`⚠️  Erro ao adicionar export: ${error.message}`);
  }
}

async function generateComponent() {
  try {
    console.log(`🚀 Gerando componente ${componentName}...\n`);

    // Cria o arquivo do componente
    await writeFile(componentPath, componentTemplate, "utf-8");
    console.log(`✅ Componente criado: ${componentPath}`);

    // Cria o arquivo do composable
    await writeFile(composablePath, composableTemplate, "utf-8");
    console.log(`✅ Composable criado: ${composablePath}`);

    // Adiciona export
    await addExportToComponents();

    console.log("\n" + "=".repeat(50));
    console.log(`✅ Componente ${componentName} gerado com sucesso!`);
    console.log("\nPróximos passos:");
    console.log(`1. Edite ${componentPath} para implementar o componente`);
    console.log(`2. Edite ${composablePath} para implementar a lógica`);
    console.log("3. Execute 'pnpm safelist' para atualizar a safelist do Tailwind");
    console.log("4. Execute 'pnpm build:ds' para buildar o componente");
  } catch (error) {
    console.error(`❌ Erro ao gerar componente: ${error.message}`);
    process.exit(1);
  }
}

generateComponent();
