#!/usr/bin/env node
/**
 * Script para sincronizar mockServiceWorker.js em todos os apps
 * Garante que todos os apps tenham a versão correta do Service Worker
 */

import { execSync } from "child_process";
import { existsSync, mkdirSync } from "fs";
import { join } from "path";
import { fileURLToPath } from "url";
import { dirname } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const rootDir = join(__dirname, "..");

const apps = [
  { name: "docs", path: join(rootDir, "apps", "docs", "public") },
  { name: "playground", path: join(rootDir, "apps", "playground", "public") },
];

console.log("🔄 Sincronizando mockServiceWorker.js...\n");

let successCount = 0;
let errorCount = 0;

for (const app of apps) {
  try {
    // Verificar se o diretório existe
    if (!existsSync(app.path)) {
      console.log(`⚠️  Diretório não encontrado: ${app.path}`);
      console.log(`   Criando diretório...`);
      mkdirSync(app.path, { recursive: true });
    }

    // Gerar mockServiceWorker.js usando MSW CLI
    // Usar pnpm para executar o MSW do workspace
    console.log(`📦 Gerando mockServiceWorker.js para ${app.name}...`);
    const appPackageName = app.name === "docs" ? "@torq/docs" : "@torq/playground";
    execSync(`pnpm --filter ${appPackageName} exec msw init "${app.path}" --save`, {
      cwd: rootDir,
      stdio: "inherit",
    });

    console.log(`✅ ${app.name} sincronizado com sucesso!\n`);
    successCount++;
  } catch (error) {
    console.error(`❌ Erro ao sincronizar ${app.name}:`, error.message);
    errorCount++;
  }
}

console.log("\n📊 Resumo:");
console.log(`   ✅ Sucesso: ${successCount}`);
console.log(`   ❌ Erros: ${errorCount}`);

if (errorCount > 0) {
  process.exit(1);
}
