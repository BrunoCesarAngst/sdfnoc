#!/usr/bin/env node
/**
 * Script de build para @torq/tokens
 *
 * Copia os arquivos CSS do diretório src/ para dist/
 * Garante que o diretório dist existe antes de copiar
 */

const fs = require("fs");
const path = require("path");

// Lista de arquivos CSS que devem ser copiados
const FILES_TO_COPY = [
  "primitives.css",
  "semantic-tokens.css",
  "component-tokens.css",
  "tailwind-theme.css",
  "tokens.css",
];

// Diretórios
const SRC_DIR = path.join(__dirname, "src");
const DIST_DIR = path.join(__dirname, "dist");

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
    console.log(`✓ Copiado: ${file}`);
  });

  console.log("✅ Build concluído com sucesso!");
} catch (error) {
  console.error("❌ Erro durante o build:", error.message);
  process.exit(1);
}
