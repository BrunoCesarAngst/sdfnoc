#!/bin/bash
# Torq Design System - Limpeza completa
# Remove todos os artifacts de build e caches

set -e

echo "🧹 Torq Design System - Limpando ambiente..."
echo ""

GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
BLUE='\033[0;34m'
NC='\033[0m'

step() {
  echo -e "${BLUE}▶${NC} $1"
}

success() {
  echo -e "${GREEN}✓${NC} $1"
}

warning() {
  echo -e "${YELLOW}⚠${NC} $1"
}

# 1. Limpar dist de todos os packages
step "Limpando diretórios dist..."
find packages -name "dist" -type d -exec rm -rf {} + 2>/dev/null || true
find apps -name "dist" -type d -exec rm -rf {} + 2>/dev/null || true
success "Diretórios dist removidos"

# 2. Limpar node_modules (opcional, requer confirmação)
if [ "$1" = "--full" ]; then
  warning "Removendo node_modules (isso vai demorar)..."
  rm -rf node_modules packages/*/node_modules apps/*/node_modules 2>/dev/null || true
  success "node_modules removidos"
  echo ""
  echo "Execute 'pnpm install' para reinstalar."
else
  step "Para remover node_modules também, execute: ./scripts/clean.sh --full"
fi

# 3. Limpar Docker (se estiver rodando)
step "Parando containers Docker..."
docker-compose down -v 2>/dev/null || true
success "Containers removidos"

# 4. Limpar safelist temporária
rm -f packages/ds/safelist.temp.js 2>/dev/null || true

echo ""
success "Limpeza completa!"

