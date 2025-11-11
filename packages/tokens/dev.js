#!/usr/bin/env node
/**
 * Script de desenvolvimento (watch mode) para @torq/tokens
 *
 * Monitora mudanças nos arquivos CSS e executa o build automaticamente
 */

const fs = require("fs");
const path = require("path");
const chokidar = require("chokidar");

// Lista de arquivos CSS que devem ser copiados
const FILES_TO_COPY = ["primitives.css", "semantic-tokens.css", "tailwind-theme.css", "tokens.css"];

// Diretórios
const SRC_DIR = path.join(__dirname, "src");
const DIST_DIR = path.join(__dirname, "dist");

/**
 * Executa o build
 */
function runBuild() {
  try {
    // Criar diretório dist se não existir
    if (!fs.existsSync(DIST_DIR)) {
      fs.mkdirSync(DIST_DIR, { recursive: true });
    }

    // Copiar cada arquivo
    FILES_TO_COPY.forEach((file) => {
      const srcPath = path.join(SRC_DIR, file);
      const destPath = path.join(DIST_DIR, file);

      // Verificar se o arquivo fonte existe
      if (!fs.existsSync(srcPath)) {
        console.warn(`⚠️  Arquivo não encontrado: ${srcPath}`);
        return;
      }

      // Copiar arquivo
      fs.copyFileSync(srcPath, destPath);
      console.log(`[${new Date().toLocaleTimeString()}] ✓ Copiado: ${file}`);
    });

    console.log("✅ Build concluído!");
  } catch (error) {
    console.error("❌ Erro durante o build:", error.message);
  }
}

/**
 * Inicia o modo watch
 */
function startWatch() {
  console.log("👀 Modo watch ativado para @torq/tokens");
  console.log("📁 Monitorando:", SRC_DIR);
  console.log("📦 Build inicial...\n");

  // Build inicial
  runBuild();

  console.log("\n🔄 Aguardando mudanças nos arquivos...\n");

  const usePolling = process.env.CHOKIDAR_USEPOLLING === "1";
  const interval = process.env.CHOKIDAR_INTERVAL
    ? parseInt(process.env.CHOKIDAR_INTERVAL, 10)
    : undefined;

  const watcherOptions = {
    persistent: true,
    ignoreInitial: true,
    depth: 0,
    awaitWriteFinish: {
      stabilityThreshold: interval ? interval * 2 : 200,
      pollInterval: interval || 100,
    },
    usePolling,
    interval,
  };

  const filesToWatch = FILES_TO_COPY.map((file) => path.join(SRC_DIR, file));

  const watcher = chokidar.watch(filesToWatch, watcherOptions);

  let buildTimeout = null;

  function scheduleBuild(filePath) {
    const fileName = path.basename(filePath);
    if (!FILES_TO_COPY.includes(fileName)) {
      return;
    }

    if (buildTimeout) {
      clearTimeout(buildTimeout);
    }

    buildTimeout = setTimeout(() => {
      console.log(`\n📝 Arquivo alterado: ${fileName}`);
      runBuild();
      console.log("🔄 Aguardando próximas mudanças...\n");
    }, 50);
  }

  watcher.on("add", scheduleBuild);
  watcher.on("change", scheduleBuild);

  // Observa o diretório para futuros arquivos (caso sejam recriados)
  const dirWatcher = chokidar.watch(SRC_DIR, {
    ...watcherOptions,
    depth: 0,
  });

  dirWatcher.on("add", scheduleBuild);
}

// Inicia o watch
startWatch();

// Mantém o processo rodando
process.on("SIGINT", () => {
  console.log("\n👋 Parando modo watch...");
  process.exit(0);
});
