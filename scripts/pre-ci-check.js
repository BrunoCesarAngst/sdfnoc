#!/usr/bin/env node

/**
 * Script de verificação pré-CI
 * Executa todas as verificações que serão feitas no GitLab CI
 * Use: pnpm pre-ci ou node scripts/pre-ci-check.js
 */

import { execSync } from "child_process";
import { exit } from "process";

const checks = [
  {
    name: "Formatação (Prettier)",
    command: "pnpm format:check",
    errorMessage: "Arquivos não formatados encontrados. Execute: pnpm format",
  },
  {
    name: "Verificação de Tipos (TypeScript)",
    command: "pnpm type-check:ci",
    errorMessage: "Erros de tipo encontrados. Revise os erros acima.",
  },
  {
    name: "Linting (ESLint)",
    command: "pnpm lint",
    errorMessage: "Erros de lint encontrados. Execute: pnpm check:fix",
  },
];

console.log("🚀 Executando verificações pré-CI...\n");

let allPassed = true;
const results = [];

for (const check of checks) {
  console.log(`📋 ${check.name}...`);
  try {
    execSync(check.command, {
      stdio: "inherit",
      encoding: "utf-8",
    });
    console.log(`✅ ${check.name} - PASSOU\n`);
    results.push({ name: check.name, passed: true });
  } catch (error) {
    console.error(`❌ ${check.name} - FALHOU`);
    console.error(`💡 ${check.errorMessage}\n`);
    results.push({ name: check.name, passed: false });
    allPassed = false;
  }
}

console.log("\n" + "=".repeat(60));
console.log("📊 RESUMO DAS VERIFICAÇÕES");
console.log("=".repeat(60));

results.forEach((result) => {
  const icon = result.passed ? "✅" : "❌";
  console.log(`${icon} ${result.name}`);
});

console.log("=".repeat(60) + "\n");

if (allPassed) {
  console.log("🎉 Todas as verificações passaram!");
  console.log("✅ Seu código está pronto para o CI/CD\n");
  exit(0);
} else {
  console.log("❌ Algumas verificações falharam");
  console.log("💡 Corrija os problemas antes de fazer push\n");
  exit(1);
}
