#!/bin/bash
# Torq Design System - Script para iniciar serviços em modo watch
# Este script inicia os serviços (tokens, ds, playground) em modo watch

# Não usar set -e para permitir tratamento de erros
set -o pipefail

echo "🚀 Torq Design System - Iniciando serviços..."
echo ""

# Cores para output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Função para printar etapas
step() {
  echo -e "${BLUE}▶${NC} $1"
}

success() {
  echo -e "${GREEN}✓${NC} $1"
}

warning() {
  echo -e "${YELLOW}⚠${NC} $1"
}

error() {
  echo -e "${RED}✗${NC} $1"
  exit 1
}

# Verificar se pnpm está instalado
step "Verificando pnpm..."
if ! command -v pnpm &> /dev/null; then
  error "pnpm não encontrado. Verifique a instalação do Dockerfile."
fi
success "pnpm encontrado ($(pnpm --version))"

# Verificar se os packages foram buildados
step "Verificando packages..."
if [ ! -d "packages/tokens/dist" ] || [ ! -d "packages/ds/dist" ]; then
  warning "Packages não encontrados. Executando build..."
  if ! pnpm build:packages 2>&1; then
    error "Falha ao buildar packages. Execute: pnpm build:packages"
  fi
fi
success "Packages verificados"

# Verificar se concurrently está disponível
step "Verificando npx..."
if ! command -v npx &> /dev/null; then
  error "npx não encontrado. Verifique a instalação do Node.js."
fi
success "npx encontrado"

# Iniciar serviços em modo watch
step "Iniciando serviços em modo watch..."
echo ""
echo -e "${GREEN}Serviços que serão iniciados:${NC}"
echo "  • @torq/tokens (modo watch)"
echo "  • @torq/ds (modo watch)"
echo "  • @torq/playground (servidor de desenvolvimento)"
echo ""
echo -e "${YELLOW}Aguardando serviços iniciarem...${NC}"
echo -e "${BLUE}As portas serão forwardadas automaticamente:${NC}"
echo "  • Playground: http://localhost:5173"
echo "  • Storybook: http://localhost:6006 (se iniciar)"
echo ""

# Iniciar serviços usando concurrently (incluindo Storybook)
step "Iniciando todos os serviços em modo watch..."
echo ""
echo -e "${GREEN}Serviços que serão iniciados:${NC}"
echo "  • @torq/tokens (modo watch)"
echo "  • @torq/ds (modo watch)"
echo "  • @torq/playground (servidor de desenvolvimento)"
echo "  • @torq/docs (Storybook)"
echo ""

# Iniciar serviços usando concurrently
npx concurrently \
  --kill-others-on-fail=false \
  -c "blue,green,yellow,magenta" \
  --names "tokens,ds,playground,storybook" \
  "pnpm --filter @torq/tokens dev" \
  "pnpm --filter @torq/ds dev" \
  "pnpm --filter @torq/playground dev" \
  "pnpm --filter @torq/docs storybook"

