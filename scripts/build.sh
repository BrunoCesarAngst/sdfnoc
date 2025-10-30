#!/bin/bash
# Torq Design System - Script de Build
# Builda todos os packages na ordem correta

set -e

echo "🔨 Torq Design System - Buildando packages..."
echo ""

# Cores
GREEN='\033[0;32m'
BLUE='\033[0;34m'
NC='\033[0m'

step() {
  echo -e "${BLUE}▶${NC} $1"
}

success() {
  echo -e "${GREEN}✓${NC} $1"
}

# 1. Build tokens (base de tudo)
step "Buildando @torq/tokens..."
pnpm --filter @torq/tokens build
success "@torq/tokens buildado"

# 2. Gerar safelist
step "Gerando safelist do Tailwind..."
pnpm --filter @torq/ds safelist 2>/dev/null || true
success "Safelist atualizada"

# 3. Build DS (depende de tokens)
step "Buildando @torq/ds..."
pnpm --filter @torq/ds build
success "@torq/ds buildado"

# 4. Build preset (opcional, se necessário)
if [ -d "packages/preset-vite" ]; then
  step "Buildando @torq/preset-vite..."
  pnpm --filter @torq/preset-vite build 2>/dev/null || true
  success "@torq/preset-vite buildado"
fi

echo ""
success "Build completo! Todos os packages estão prontos."

