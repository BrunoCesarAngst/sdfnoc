#!/usr/bin/env node
/**
 * Torq Design System - Script de Recuperação de Dependências
 *
 * Este script corrige problemas com dependências corrompidas ou incompletas.
 * Especializado para detectar e corrigir problemas com Vite e suas dependências.
 * Útil quando node_modules está em volumes Docker ou após limpezas.
 *
 * Uso:
 *   node scripts/fix-dependencies.js
 *   ou
 *   pnpm fix:deps
 */

import { execSync } from "child_process";
import { existsSync, rmSync, readdirSync, statSync } from "fs";
import { join } from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = join(__filename, "..");
const ROOT_DIR = join(__dirname, "..");

// Cores ANSI
const colors = {
  reset: "\x1b[0m",
  green: "\x1b[32m",
  yellow: "\x1b[33m",
  blue: "\x1b[34m",
  red: "\x1b[31m",
  cyan: "\x1b[36m",
};

const step = (message) => {
  console.log(`${colors.blue}▶${colors.reset} ${message}`);
};

const success = (message) => {
  console.log(`${colors.green}✓${colors.reset} ${message}`);
};

const warning = (message) => {
  console.log(`${colors.yellow}⚠${colors.reset} ${message}`);
};

const error = (message) => {
  console.log(`${colors.red}✗${colors.reset} ${message}`);
};

const info = (message) => {
  console.log(`${colors.cyan}ℹ${colors.reset} ${message}`);
};

/**
 * Verifica se um módulo está instalado corretamente
 */
const checkModule = (moduleName, checkPath = null) => {
  try {
    if (checkPath) {
      return existsSync(checkPath);
    }

    // Tenta importar o módulo
    execSync(`node -e "import('${moduleName}')"`, {
      cwd: ROOT_DIR,
      stdio: "ignore",
    });
    return true;
  } catch (error) {
    return false;
  }
};

/**
 * Encontra o diretório do Vite instalado
 */
const findViteInstallation = () => {
  const vitePatterns = [
    join(ROOT_DIR, "node_modules", ".pnpm", "vite@*"),
    join(ROOT_DIR, "node_modules", "vite"),
  ];

  for (const pattern of vitePatterns) {
    if (pattern.includes("*")) {
      // Busca por padrão
      const baseDir = pattern.substring(0, pattern.lastIndexOf("/"));
      if (existsSync(baseDir)) {
        try {
          const items = readdirSync(baseDir);
          const viteDir = items.find((item) => item.startsWith("vite@"));
          if (viteDir) {
            const fullPath = join(baseDir, viteDir, "node_modules", "vite");
            if (existsSync(fullPath)) {
              return fullPath;
            }
          }
        } catch (err) {
          // Ignora
        }
      }
    } else if (existsSync(pattern)) {
      return pattern;
    }
  }
  return null;
};

/**
 * Verifica dependências críticas do Vite
 */
const checkViteDependencies = () => {
  const viteDir = findViteInstallation();
  if (!viteDir) {
    return { installed: false, missing: [], viteDir: null };
  }

  // Dependências críticas do Vite que costumam faltar
  const criticalDeps = ["fdir", "postcss", "esbuild", "rollup", "picomatch"];

  const missing = [];
  const nodeModulesPath = join(viteDir, "..", "..");

  for (const dep of criticalDeps) {
    // Verifica se existe no node_modules do Vite
    const depPath = join(viteDir, "node_modules", dep);
    const depPathAlt = join(nodeModulesPath, `${dep}@*`);

    let found = existsSync(depPath);

    if (!found && depPathAlt.includes("*")) {
      // Busca por padrão
      const baseDir = depPathAlt.substring(0, depPathAlt.lastIndexOf("/"));
      if (existsSync(baseDir)) {
        try {
          const items = readdirSync(baseDir);
          found = items.some((item) => item.startsWith(`${dep}@`));
        } catch (err) {
          // Ignora
        }
      }
    }

    if (!found) {
      missing.push(dep);
    }
  }

  return {
    installed: true,
    missing,
    viteDir,
  };
};

/**
 * Tenta reinstalar apenas o Vite e suas dependências
 */
const reinstallVite = () => {
  step("Tentando reinstalar apenas o Vite...");
  try {
    // Remove o Vite primeiro
    execSync("pnpm remove vite", {
      cwd: ROOT_DIR,
      stdio: "ignore",
    });
  } catch (err) {
    // Ignora se não conseguir remover
  }

  try {
    // Reinstala o Vite
    execSync("pnpm add -D vite@^7.1.12 --force", {
      cwd: ROOT_DIR,
      stdio: "inherit",
    });
    return true;
  } catch (err) {
    return false;
  }
};

console.log("🔧 Torq Design System - Corrigindo dependências...");
console.log("");

// 1. Verificar instalação do Vite
step("Verificando instalação do Vite...");
const viteCheck = checkViteDependencies();

if (!viteCheck.installed) {
  warning("Vite não encontrado. Será necessário reinstalar todas as dependências.");
} else {
  success("Vite encontrado");

  if (viteCheck.missing.length > 0) {
    warning(`Dependências faltando do Vite: ${viteCheck.missing.join(", ")}`);
    info("Isso explica o erro 'Cannot find package'. Corrigindo...");
  } else {
    success("Todas as dependências críticas do Vite estão presentes");
  }
}

// 2. Limpar cache do pnpm
step("Limpando cache do pnpm...");
try {
  execSync("pnpm store prune", { cwd: ROOT_DIR, stdio: "inherit" });
  success("Cache do pnpm limpo");
} catch (error) {
  warning("Erro ao limpar cache (não crítico)");
}

// 3. Limpar cache do Vite
step("Limpando cache do Vite...");
const viteCacheDirs = [
  join(ROOT_DIR, "node_modules", ".vite"),
  join(ROOT_DIR, "apps", "playground", "node_modules", ".vite"),
  join(ROOT_DIR, "apps", "docs", "node_modules", ".vite"),
  join(ROOT_DIR, "packages", "ds", "node_modules", ".vite"),
];

let removedCaches = 0;
viteCacheDirs.forEach((cacheDir) => {
  if (existsSync(cacheDir)) {
    try {
      rmSync(cacheDir, { recursive: true, force: true });
      removedCaches++;
    } catch (error) {
      // Ignora erros
    }
  }
});

if (removedCaches > 0) {
  success(`${removedCaches} cache(s) do Vite removido(s)`);
} else {
  success("Nenhum cache do Vite encontrado");
}

// 4. Estratégia de correção baseada no problema detectado
if (viteCheck.missing.length > 0 && viteCheck.installed) {
  // Problema específico: Vite instalado mas dependências faltando
  step("Problema detectado: Vite instalado mas dependências faltando");
  info("Tentando corrigir reinstalando apenas o Vite primeiro...");

  if (reinstallVite()) {
    success("Vite reinstalado");

    // Verifica novamente
    const recheck = checkViteDependencies();
    if (recheck.missing.length === 0) {
      success("✅ Problema resolvido! Todas as dependências do Vite estão presentes.");
      console.log("");
      success("Tente executar 'pnpm dev' novamente.");
      process.exit(0);
    } else {
      warning(`Ainda faltam: ${recheck.missing.join(", ")}`);
      info("Fazendo reinstalação completa...");
    }
  } else {
    warning("Não foi possível reinstalar apenas o Vite. Fazendo reinstalação completa...");
  }
}

// 5. Reinstalação completa (se necessário)
step("Reinstalando todas as dependências (isso pode demorar)...");
try {
  execSync("pnpm install --force --no-frozen-lockfile", {
    cwd: ROOT_DIR,
    stdio: "inherit",
  });
  success("Dependências reinstaladas");
} catch (error) {
  error("Erro durante reinstalação. Tente executar manualmente: pnpm install --force");
  process.exit(1);
}

// 6. Verificação final
step("Verificando se o problema foi resolvido...");
const finalCheck = checkViteDependencies();

if (!finalCheck.installed) {
  error("Vite ainda não está instalado corretamente.");
  console.log("");
  info("Tente executar manualmente:");
  console.log("  1. pnpm install --force");
  console.log("  2. pnpm dev");
  process.exit(1);
} else if (finalCheck.missing.length > 0) {
  warning(`Ainda faltam dependências: ${finalCheck.missing.join(", ")}`);
  console.log("");
  info("Isso pode indicar um problema com volumes Docker.");
  info("Se estiver usando Docker:");
  console.log("  1. docker-compose down");
  console.log("  2. docker volume rm <volume-name>");
  console.log("  3. pnpm install --force");
} else {
  success("✅ Todas as dependências estão corretas!");
}

console.log("");
success("Recuperação completa! Tente executar 'pnpm dev' novamente.");
