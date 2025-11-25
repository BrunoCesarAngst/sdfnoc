#!/usr/bin/env node
/**
 * Torq Design System - Script de Limpeza (Cross-Platform)
 *
 * Este script remove todos os artifacts de build e caches do projeto.
 * Funciona em Windows, Linux e macOS usando apenas Node.js nativo.
 *
 * Uso:
 *   node scripts/clean.js          # Limpeza padrão (mantém node_modules)
 *   node scripts/clean.js --full   # Limpeza completa (remove node_modules também)
 *   ou
 *   pnpm clean
 *   pnpm clean:full
 */

import { execSync } from "child_process";
import { existsSync, rmSync, statSync, readdirSync } from "fs";
import { join } from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = join(__filename, "..");
const ROOT_DIR = join(__dirname, "..");

// Cores ANSI para output (funcionam em todos os terminais modernos)
const colors = {
  reset: "\x1b[0m",
  green: "\x1b[32m",
  yellow: "\x1b[33m",
  blue: "\x1b[34m",
  red: "\x1b[31m",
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

/**
 * Remove um diretório recursivamente de forma segura
 */
const removeDir = (dirPath) => {
  if (existsSync(dirPath)) {
    try {
      rmSync(dirPath, { recursive: true, force: true });
      return true;
    } catch (error) {
      // Ignora erros silenciosamente (arquivo pode estar em uso)
      return false;
    }
  }
  return false;
};

/**
 * Remove um arquivo de forma segura
 */
const removeFile = (filePath) => {
  if (existsSync(filePath)) {
    try {
      rmSync(filePath, { force: true });
      return true;
    } catch (error) {
      return false;
    }
  }
  return false;
};

/**
 * Encontra e remove todos os diretórios com um nome específico recursivamente
 */
const removeAllDirsByName = (basePath, dirName) => {
  let removed = 0;

  const walk = (currentPath) => {
    if (!existsSync(currentPath)) return;

    try {
      const stats = statSync(currentPath);
      if (!stats.isDirectory()) return;

      // Verifica se o diretório atual é o que procuramos
      const pathParts = currentPath.split(/[/\\]/);
      if (pathParts[pathParts.length - 1] === dirName) {
        if (removeDir(currentPath)) {
          removed++;
        }
        return; // Não precisa continuar dentro de um diretório que será removido
      }

      // Continua procurando recursivamente
      try {
        const items = readdirSync(currentPath);
        items.forEach((item) => {
          walk(join(currentPath, item));
        });
      } catch (err) {
        // Ignora erros de permissão
      }
    } catch (err) {
      // Ignora erros
    }
  };

  walk(basePath);
  return removed;
};

/**
 * Para containers Docker
 */
const stopDocker = () => {
  try {
    execSync("docker-compose down -v", {
      cwd: ROOT_DIR,
      stdio: "ignore",
    });
    return true;
  } catch (error) {
    return false;
  }
};

/**
 * Remove node_modules de um diretório base
 */
const removeNodeModules = (basePath) => {
  let removed = 0;

  if (!existsSync(basePath)) return removed;

  try {
    const items = readdirSync(basePath);
    items.forEach((item) => {
      const itemPath = join(basePath, item);
      try {
        const stats = statSync(itemPath);
        if (stats.isDirectory()) {
          const nodeModulesPath = join(itemPath, "node_modules");
          if (removeDir(nodeModulesPath)) {
            removed++;
          }
        }
      } catch (err) {
        // Ignora erros
      }
    });
  } catch (err) {
    // Ignora erros de permissão
  }

  return removed;
};

// Verifica se é limpeza completa
const isFullClean = process.argv.includes("--full");

console.log("🧹 Torq Design System - Limpando ambiente...");
console.log("");

// 1. Limpar diretórios dist
step("Limpando diretórios dist...");
let removedDirs = 0;

// Remove dist de packages
const packagesDir = join(ROOT_DIR, "packages");
removedDirs += removeAllDirsByName(packagesDir, "dist");

// Remove dist de apps
const appsDir = join(ROOT_DIR, "apps");
removedDirs += removeAllDirsByName(appsDir, "dist");

if (removedDirs > 0) {
  success(`${removedDirs} diretório(s) dist removido(s)`);
} else {
  success("Nenhum diretório dist encontrado");
}

// 2. Limpar node_modules (se --full)
if (isFullClean) {
  warning("Removendo node_modules (isso vai demorar)...");

  let removedNodeModules = 0;

  // Remove node_modules da raiz
  if (removeDir(join(ROOT_DIR, "node_modules"))) {
    removedNodeModules++;
  }

  // Remove node_modules dos packages
  removedNodeModules += removeNodeModules(packagesDir);

  // Remove node_modules dos apps
  removedNodeModules += removeNodeModules(appsDir);

  if (removedNodeModules > 0) {
    success(`${removedNodeModules} diretório(s) node_modules removido(s)`);
  }
  console.log("");
  console.log("Execute 'pnpm install' para reinstalar.");
  console.log("");
  warning("💡 Se estiver usando Docker com volumes, pode ser necessário:");
  console.log("   1. Parar containers: docker-compose down");
  console.log("   2. Remover volumes: docker volume rm <volume-name>");
  console.log("   3. Reinstalar: pnpm install");
} else {
  step("Para remover node_modules também, execute: pnpm clean:full");
}

// 3. Limpar Docker
step("Parando containers Docker...");
if (stopDocker()) {
  success("Containers Docker removidos");
} else {
  // Não é um erro se Docker não estiver rodando
  success("Nenhum container Docker em execução");
}

// 4. Limpar safelist temporária
const safelistTemp = join(ROOT_DIR, "packages", "ds", "safelist.temp.js");
if (removeFile(safelistTemp)) {
  success("Arquivo safelist.temp.js removido");
}

console.log("");
success("Limpeza completa!");
