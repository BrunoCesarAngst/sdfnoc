#!/usr/bin/env node
/**
 * Script de desenvolvimento (watch mode) para @torq/tokens
 *
 * Monitora mudanças nos arquivos CSS e executa o build automaticamente
 */

const fs = require('fs');
const path = require('path');

// Lista de arquivos CSS que devem ser copiados
const FILES_TO_COPY = [
  'primitives.css',
  'semantic-tokens.css',
  'tailwind-theme.css',
  'tokens.css'
];

// Diretórios
const SRC_DIR = path.join(__dirname, 'src');
const DIST_DIR = path.join(__dirname, 'dist');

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

    console.log('✅ Build concluído!');
  } catch (error) {
    console.error('❌ Erro durante o build:', error.message);
  }
}

/**
 * Inicia o modo watch
 */
function startWatch() {
  console.log('👀 Modo watch ativado para @torq/tokens');
  console.log('📁 Monitorando:', SRC_DIR);
  console.log('📦 Build inicial...\n');

  // Build inicial
  runBuild();

  console.log('\n🔄 Aguardando mudanças nos arquivos...\n');

  // Monitora cada arquivo individualmente
  FILES_TO_COPY.forEach((file) => {
    const filePath = path.join(SRC_DIR, file);

    if (!fs.existsSync(filePath)) {
      console.warn(`⚠️  Arquivo não encontrado: ${filePath}`);
      return;
    }

    // Usa fs.watch para monitorar mudanças
    fs.watch(filePath, { persistent: true }, (eventType) => {
      if (eventType === 'change') {
        console.log(`\n📝 Arquivo alterado: ${file}`);
        runBuild();
        console.log('🔄 Aguardando próximas mudanças...\n');
      }
    });
  });

  // Monitora o diretório src também para novos arquivos
  fs.watch(SRC_DIR, { persistent: true }, (eventType, filename) => {
    if (filename && FILES_TO_COPY.includes(filename)) {
      console.log(`\n📝 Arquivo alterado: ${filename}`);
      runBuild();
      console.log('🔄 Aguardando próximas mudanças...\n');
    }
  });
}

// Inicia o watch
startWatch();

// Mantém o processo rodando
process.on('SIGINT', () => {
  console.log('\n👋 Parando modo watch...');
  process.exit(0);
});

