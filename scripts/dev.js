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

import { execSync, spawn } from "child_process";
import { existsSync, mkdirSync, writeFileSync, createWriteStream } from "fs";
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

function info(message) {
  console.log(`${colors.cyan}ℹ${colors.reset} ${message}`);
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

// Função para detectar se está rodando em container remoto (devcontainer)
function isRemoteContainer() {
  // Verificar variável de ambiente REMOTE_CONTAINERS
  if (process.env.REMOTE_CONTAINERS === "true") {
    return true;
  }
  // Verificar se existe arquivo /.dockerenv (indicador de container Docker)
  if (existsSync("/.dockerenv")) {
    return true;
  }
  // Verificar se está em ambiente de desenvolvimento remoto (VS Code Remote)
  if (process.env.VSCODE_INJECTION) {
    return true;
  }
  return false;
}

// Função para verificar se uma porta está em uso
function isPortInUse(port) {
  try {
    if (process.platform === "win32") {
      const result = execSync(`netstat -ano | findstr :${port}`, {
        stdio: "pipe",
        encoding: "utf-8",
      });
      return result.trim().length > 0;
    } else {
      // Linux/macOS
      try {
        execSync(`lsof -i :${port}`, { stdio: "pipe" });
        return true;
      } catch {
        // Tentar com netstat ou ss
        try {
          execSync(`netstat -tlnp 2>/dev/null | grep :${port}`, {
            stdio: "pipe",
          });
          return true;
        } catch {
          try {
            execSync(`ss -tlnp 2>/dev/null | grep :${port}`, {
              stdio: "pipe",
            });
            return true;
          } catch {
            return false;
          }
        }
      }
    }
  } catch {
    return false;
  }
}

// Função para iniciar serviço em background
function startServiceInBackground(serviceName, command, port) {
  return new Promise((resolve) => {
    step(`Iniciando ${serviceName}...`);

    // Verificar se já está rodando (apenas se tiver porta)
    if (port && isPortInUse(port)) {
      success(`${serviceName} já está rodando na porta ${port}`);
      resolve(true);
      return;
    }

    // Criar diretório de logs se não existir
    const logsDir = join(ROOT_DIR, ".devcontainer", "logs");
    try {
      mkdirSync(logsDir, { recursive: true });
    } catch {
      // Ignorar erro se já existir
    }

    const logFile = join(logsDir, `${serviceName}.log`);
    const pidFile = join(logsDir, `${serviceName}.pid`);

    // Executar comando em background usando shell
    // Usar bash -c para garantir que comandos complexos funcionem
    const shell = process.platform === "win32" ? "cmd.exe" : "/bin/bash";
    const shellArgs = process.platform === "win32" ? ["/c", command] : ["-c", command];

    // Passar todas as variáveis de ambiente necessárias para hot reload
    const env = {
      ...process.env,
      // Garantir que variáveis de hot reload estejam definidas
      CHOKIDAR_USEPOLLING: process.env.CHOKIDAR_USEPOLLING || "1",
      CHOKIDAR_INTERVAL: process.env.CHOKIDAR_INTERVAL || "100",
      REMOTE_CONTAINERS: process.env.REMOTE_CONTAINERS || "true",
      VITE_HMR_CLIENT_HOST: process.env.VITE_HMR_CLIENT_HOST || "localhost",
      VITE_HOST: process.env.VITE_HOST || "0.0.0.0",
      VITE_FORCE_OPTIMIZE: process.env.VITE_FORCE_OPTIMIZE || "1",
      NODE_ENV: process.env.NODE_ENV || "development",
    };

    const child = spawn(shell, shellArgs, {
      cwd: ROOT_DIR,
      detached: true,
      stdio: ["ignore", "pipe", "pipe"],
      env: env,
    });

    // Redirecionar output para arquivo de log
    const logStream = createWriteStream(logFile, { flags: "a" });
    child.stdout.pipe(logStream);
    child.stderr.pipe(logStream);

    // Salvar PID
    try {
      writeFileSync(pidFile, String(child.pid));
    } catch {
      // Ignorar erro
    }

    // Aguardar um pouco e verificar se iniciou
    setTimeout(() => {
      // Se não tem porta (como ds-watch), apenas confirma que iniciou
      if (!port) {
        success(`${serviceName} iniciado em background`);
        console.log(
          `   ${colors.cyan}├─${colors.reset} PID: ${colors.green}${child.pid}${colors.reset}`,
        );
        console.log(
          `   ${colors.cyan}└─${colors.reset} Logs: ${colors.blue}${logFile}${colors.reset}`,
        );
        resolve(true);
        return;
      }

      // Se tem porta, verifica se está em uso
      if (isPortInUse(port)) {
        success(`${serviceName} iniciado`);
        console.log(
          `   ${colors.cyan}├─${colors.reset} PID: ${colors.green}${child.pid}${colors.reset} | Porta: ${colors.green}${port}${colors.reset}`,
        );
        console.log(
          `   ${colors.cyan}└─${colors.reset} Logs: ${colors.blue}${logFile}${colors.reset}`,
        );
        resolve(true);
      } else {
        warning(`${serviceName} ainda está iniciando...`);
        console.log(
          `   ${colors.cyan}├─${colors.reset} PID: ${colors.green}${child.pid}${colors.reset}`,
        );
        console.log(
          `   ${colors.cyan}└─${colors.reset} Verifique os logs: ${colors.blue}${logFile}${colors.reset}`,
        );
        resolve(true); // Não falhar, pode estar ainda iniciando
      }
    }, 5000);

    // Desconectar do processo pai
    child.unref();
  });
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

  // 5. Iniciar ambiente (Docker, container remoto ou local)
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
  } else if (isRemoteContainer()) {
    // Container remoto detectado - iniciar serviços automaticamente
    step("Container remoto detectado - Iniciando serviços automaticamente...");
    console.log("");

    info("Iniciando DS em watch mode para hot reload funcionar...");

    // IMPORTANTE: Iniciar DS em watch mode ANTES do playground
    // Isso garante que mudanças nos componentes do DS sejam detectadas e rebuildadas
    await startServiceInBackground("ds-watch", "pnpm turbo dev --filter=@torq/ds", null);

    // Aguardar um pouco para o DS iniciar o watch mode
    await new Promise((resolve) => setTimeout(resolve, 3000));

    // Iniciar Playground em background
    // O turbo dev já vai buildar as dependências, mas o DS já estará em watch mode
    await startServiceInBackground(
      "playground",
      "pnpm turbo dev --filter=@torq/playground",
      "5173",
    );

    // Aguardar um pouco antes de iniciar o Storybook
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Iniciar Storybook em background
    await startServiceInBackground("storybook", "pnpm turbo storybook --filter=@torq/docs", "6006");

    console.log("");
    console.log(`${colors.green}✅ Todos os serviços iniciados em background!${colors.reset}`);
    console.log("");
    console.log("📍 URLs para Acessar:");
    console.log(
      `  ${colors.green}►${colors.reset} Playground: ${colors.cyan}http://localhost:5173${colors.reset}`,
    );
    console.log(
      `  ${colors.green}►${colors.reset} Storybook:  ${colors.cyan}http://localhost:6006${colors.reset}`,
    );
    console.log("");
    console.log("📊 Comandos para Ver Logs:");
    console.log(
      `  ${colors.blue}►${colors.reset} DS Watch:   ${colors.cyan}tail -f .devcontainer/logs/ds-watch.log${colors.reset}`,
    );
    console.log(
      `  ${colors.blue}►${colors.reset} Playground: ${colors.cyan}tail -f .devcontainer/logs/playground.log${colors.reset}`,
    );
    console.log(
      `  ${colors.blue}►${colors.reset} Storybook:  ${colors.cyan}tail -f .devcontainer/logs/storybook.log${colors.reset}`,
    );
    console.log("");
    console.log("🛑 Para parar os serviços:");
    console.log(`  ${colors.green}►${colors.reset} ${colors.cyan}pnpm stop${colors.reset}`);
    console.log("");
  } else {
    // Modo local (não é container remoto)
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
