#!/usr/bin/env node
/**
 * Torq Design System - Script de Desenvolvimento Inteligente (Cross-Platform)
 *
 * Este script executa todas as etapas necessárias para iniciar o ambiente de desenvolvimento.
 * Funciona em Windows, Linux e macOS usando apenas Node.js nativo.
 *
 * Uso:
 *   node scripts/dev.js
 *   ou
 *   pnpm dev
 */

import { execSync } from "child_process";
import { existsSync } from "fs";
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
  cyan: "\x1b[36m",
};

// Funções de output formatado
function step(message) {
  console.log(`${colors.blue}▶${colors.reset} ${message}`);
}

function success(message) {
  console.log(`${colors.green}✓${colors.reset} ${message}`);
}

function warning(message) {
  console.log(`${colors.yellow}⚠${colors.reset} ${message}`);
}

function error(message) {
  console.error(`${colors.red}✗${colors.reset} ${message}`);
  process.exit(1);
}

// Função auxiliar para executar comandos
function exec(command, options = {}) {
  try {
    execSync(command, {
      cwd: ROOT_DIR,
      stdio: "inherit",
      ...options,
    });
    return true;
  } catch (err) {
    return false;
  }
}

// Função para verificar se um comando existe
function commandExists(command) {
  try {
    if (process.platform === "win32") {
      // No Windows, usar 'where' ou 'Get-Command'
      execSync(`where ${command}`, { stdio: "pipe" });
    } else {
      // No Unix/Linux/macOS, usar 'which' ou 'command -v'
      execSync(`command -v ${command}`, { stdio: "pipe" });
    }
    return true;
  } catch {
    return false;
  }
}

// Função para obter versão de um comando
function getVersion(command) {
  try {
    const version = execSync(`${command} --version`, {
      cwd: ROOT_DIR,
      stdio: "pipe",
      encoding: "utf-8",
    }).trim();
    return version;
  } catch {
    return "desconhecida";
  }
}

// Função principal
async function main() {
  console.log(
    `${colors.cyan}🚀 Torq Design System - Iniciando ambiente de desenvolvimento...${colors.reset}`,
  );
  console.log("");

  // 1. Verificar se pnpm está instalado
  step("Verificando pnpm...");
  if (!commandExists("pnpm")) {
    error("pnpm não encontrado. Instale com: npm install -g pnpm");
  }
  const pnpmVersion = getVersion("pnpm");
  success(`pnpm encontrado (${pnpmVersion})`);

  // 2. Instalar dependências
  step("Instalando dependências...");
  if (!exec("pnpm install")) {
    error("Falha ao instalar dependências");
  }
  success("Dependências instaladas");

  // 3. Gerar safelist (build será feito automaticamente pelo Turbo quando necessário)
  step("Gerando safelist...");
  if (!exec("pnpm turbo safelist")) {
    warning("Falha ao gerar safelist (pode já existir)");
  } else {
    success("Safelist gerada");
  }

  info(
    "Nota: O Turbo buildará automaticamente as dependências quando necessário (dev, storybook, etc.)",
  );

  // 4. Verificar Docker
  step("Verificando Docker...");
  const useDocker = commandExists("docker");

  if (!useDocker) {
    warning("Docker não encontrado. Você pode executar sem Docker.");
  } else {
    const dockerVersion = getVersion("docker");
    success(`Docker encontrado (${dockerVersion})`);
  }

  // 5. Iniciar ambiente (Docker ou local)
  if (useDocker) {
    step("Reiniciando containers Docker...");

    // Parar containers existentes (ignorar erro se não existirem)
    exec("docker-compose down", { stdio: "pipe" });

    // Iniciar containers
    if (!exec("docker-compose up --build -d")) {
      error("Falha ao iniciar containers Docker");
    }

    success("Containers iniciados");

    console.log("");
    console.log(`${colors.green}✅ Ambiente pronto!${colors.reset}`);
    console.log("");
    console.log("Acesse:");
    console.log(`  • Playground: ${colors.blue}http://localhost:5173${colors.reset}`);
    console.log(`  • Storybook:  ${colors.blue}http://localhost:6006${colors.reset}`);
    console.log("");
    console.log("Para ver logs:");
    console.log("  docker-compose logs -f dev");
    console.log("");
  } else {
    step("Iniciando em modo local...");
    console.log("");
    warning("Docker não disponível. Executando localmente:");
    console.log("");
    console.log("Para iniciar o Playground:");
    console.log("  pnpm --filter @torq/playground dev");
    console.log("");
    console.log("Para iniciar o Storybook:");
    console.log("  pnpm --filter @torq/docs storybook");
    console.log("");
  }
}

// Executar função principal
main().catch((err) => {
  error(`Erro inesperado: ${err.message}`);
});
