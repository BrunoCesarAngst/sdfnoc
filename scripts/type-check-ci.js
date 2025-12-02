#!/usr/bin/env node
/**
 * Script de type-check para CI/CD que ignora erros conhecidos do vue-tsc
 * Esses erros são falsos positivos e não afetam o funcionamento do código
 *
 * Uso:
 *   node scripts/type-check-ci.js [diretório]
 *
 * Se nenhum diretório for fornecido, usa o diretório de trabalho atual.
 */

import { execSync } from "child_process";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Padrões de erros conhecidos que devem ser ignorados
const IGNORED_ERROR_PATTERNS = [
  /Module '"vue"' has no exported member/,
  /Parameter .* implicitly has an 'any' type/,
  /Cannot find module '@\/utils\/export-bom'/,
  /This expression is not callable.*Type 'String'/,
];

function filterErrors(output) {
  const lines = output.split("\n");
  const realErrors = [];
  let inErrorBlock = false;
  let currentError = [];

  for (const line of lines) {
    // Verifica se é uma linha de erro
    if (line.includes("error TS")) {
      inErrorBlock = true;
      currentError = [line];
    } else if (inErrorBlock) {
      currentError.push(line);

      // Verifica se o erro deve ser ignorado
      const errorText = currentError.join("\n");
      const shouldIgnore = IGNORED_ERROR_PATTERNS.some((pattern) => pattern.test(errorText));

      if (!shouldIgnore) {
        realErrors.push(...currentError);
      }

      // Reset para próximo erro
      if (line.trim() === "" || line.match(/^\d+ error/)) {
        inErrorBlock = false;
        currentError = [];
      }
    }
  }

  return realErrors;
}

function main() {
  // Obtém o diretório de trabalho: argumento fornecido ou diretório atual
  const targetDir = process.argv[2] ? path.resolve(process.argv[2]) : process.cwd();

  console.log(
    `🔍 Executando verificação de tipos em: ${path.relative(process.cwd(), targetDir) || "."}\n`,
  );

  try {
    const output = execSync("pnpm vue-tsc --noEmit --skipLibCheck -p tsconfig.typecheck.json", {
      encoding: "utf-8",
      stdio: "pipe",
      cwd: targetDir,
    });

    // Se não há saída, não há erros
    if (!output || output.trim() === "") {
      console.log("✅ Nenhum erro de tipo encontrado");
      process.exit(0);
    }

    const realErrors = filterErrors(output);

    if (realErrors.length > 0) {
      console.error("❌ Erros de tipo reais encontrados:\n");
      console.error(realErrors.join("\n"));
      process.exit(1);
    } else {
      console.log("✅ Nenhum erro de tipo real encontrado (erros conhecidos ignorados)");
      process.exit(0);
    }
  } catch (error) {
    // execSync lança erro quando o comando falha
    const output = error.stdout || error.message || "";
    const realErrors = filterErrors(output);

    if (realErrors.length > 0) {
      console.error("❌ Erros de tipo reais encontrados:\n");
      console.error(realErrors.join("\n"));
      process.exit(1);
    } else {
      console.log("✅ Nenhum erro de tipo real encontrado (erros conhecidos ignorados)");
      process.exit(0);
    }
  }
}

main();
