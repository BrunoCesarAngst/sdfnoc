#!/usr/bin/env node
/**
 * Script de verificação de saúde do projeto
 * Verifica dependências, builds, e estado geral do projeto
 */

import { execSync } from "child_process";
import { existsSync } from "fs";
import { join } from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = join(__filename, "..");

const ROOT_DIR = join(__dirname, "..");

const checks = [];
let hasErrors = false;

function check(name, condition, errorMessage) {
  const passed = condition();
  checks.push({ name, passed, errorMessage });
  if (!passed) {
    hasErrors = true;
    console.error(`❌ ${name}: ${errorMessage}`);
  } else {
    console.log(`✅ ${name}`);
  }
}

console.log("🔍 Verificando saúde do projeto...\n");

// Verifica se node_modules existe
check(
  "Dependências instaladas",
  () => existsSync(join(ROOT_DIR, "node_modules")),
  "Execute 'pnpm install'",
);

// Verifica se packages essenciais foram buildados
check(
  "Tokens buildados",
  () => existsSync(join(ROOT_DIR, "packages/tokens/dist")),
  "Execute 'pnpm build:tokens'",
);

check(
  "Design System buildado",
  () => existsSync(join(ROOT_DIR, "packages/ds/dist")),
  "Execute 'pnpm build:ds'",
);

// Verifica se safelist existe
check(
  "Safelist gerada",
  () => existsSync(join(ROOT_DIR, "packages/ds/src/safelist.ts")),
  "Execute 'pnpm safelist'",
);

// Verifica se há erros de linting (opcional)
const skipLint = process.argv.includes("--skip-lint");
if (!skipLint) {
  try {
    console.log("\n🔍 Verificando linting...");
    execSync("pnpm lint --output-logs=errors-only", {
      cwd: ROOT_DIR,
      stdio: "pipe",
      timeout: 60000,
    });
    console.log("✅ Linting: OK");
  } catch (error) {
    console.warn("⚠️  Linting: Erros encontrados (execute 'pnpm check:fix' para corrigir)");
  }
} else {
  console.log("\n⏭️  Linting: Pulado");
}

// Verifica formatação (opcional)
const skipFormat = process.argv.includes("--skip-format");
if (!skipFormat) {
  try {
    console.log("\n🔍 Verificando formatação...");
    execSync("pnpm format:check", {
      cwd: ROOT_DIR,
      stdio: "pipe",
      timeout: 30000,
    });
    console.log("✅ Formatação: OK");
  } catch (error) {
    console.warn("⚠️  Formatação: Arquivos não formatados (execute 'pnpm format' para corrigir)");
  }
} else {
  console.log("\n⏭️  Formatação: Pulado");
}

// Verifica type-check nos apps (opcional, pode ser lento)
const skipTypeCheck = process.argv.includes("--skip-type-check");
if (!skipTypeCheck) {
  try {
    console.log("\n🔍 Verificando tipos...");
    execSync("pnpm --filter @torq/docs type-check:ci", {
      cwd: ROOT_DIR,
      stdio: "pipe",
      timeout: 120000,
    });
    execSync("pnpm --filter @torq/playground type-check:ci", {
      cwd: ROOT_DIR,
      stdio: "pipe",
      timeout: 120000,
    });
    console.log("✅ Type-check: OK");
  } catch (error) {
    console.warn("⚠️  Type-check: Erros de tipo encontrados");
  }
} else {
  console.log("\n⏭️  Type-check: Pulado");
}

console.log("\n" + "=".repeat(50));

// Apenas falha se houver erros críticos (dependências, builds)
const criticalErrors = checks.filter((c) => !c.passed);
if (criticalErrors.length > 0) {
  console.error("\n❌ Verificação de saúde falhou. Erros críticos:");
  criticalErrors.forEach((c) => console.error(`  - ${c.name}: ${c.errorMessage}`));
  process.exit(1);
} else {
  console.log("\n✅ Projeto está saudável!");
  console.log("\n💡 Dica: Use 'pnpm check' para verificar qualidade do código");
  console.log("💡 Dica: Use 'pnpm check:fix' para corrigir problemas automaticamente");
  process.exit(0);
}
