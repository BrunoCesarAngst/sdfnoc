#!/bin/bash
# Torq Design System - Script de Desenvolvimento Inteligente
# Este script executa todas as etapas necessárias para iniciar o ambiente de desenvolvimento

set -e  # Para na primeira erro

echo "🚀 Torq Design System - Iniciando ambiente de desenvolvimento..."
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

# 1. Verificar se pnpm está instalado
step "Verificando pnpm..."
if ! command -v pnpm &> /dev/null; then
  error "pnpm não encontrado. Instale com: npm install -g pnpm"
fi
success "pnpm encontrado ($(pnpm --version))"

# 2. Instalar dependências
step "Instalando dependências..."
pnpm install
success "Dependências instaladas"

# 3. Buildar packages obrigatórios
step "Buildando packages (@torq/tokens e @torq/ds) com Turborepo..."
pnpm turbo build --filter=@torq/tokens --filter=@torq/ds --filter=@torq/preset-vite --output-logs=new-only && pnpm turbo safelist --output-logs=new-only
success "Packages buildados"

# Safelist já foi gerada no passo anterior pelo Turborepo

# 5. Verificar Docker
step "Verificando Docker..."
if ! command -v docker &> /dev/null; then
  warning "Docker não encontrado. Você pode executar sem Docker."
  USE_DOCKER=false
else
  success "Docker encontrado"
  USE_DOCKER=true
fi

# 6. Iniciar ambiente (Docker ou local)
if [ "$USE_DOCKER" = true ]; then
  step "Reiniciando containers Docker..."
  docker-compose down 2>/dev/null || true
  docker-compose up --build -d
  success "Containers iniciados"

  echo ""
  echo -e "${GREEN}✅ Ambiente pronto!${NC}"
  echo ""
  echo "Acesse:"
  echo "  • Playground: ${BLUE}http://localhost:5173${NC}"
  echo "  • Storybook:  ${BLUE}http://localhost:6006${NC}"
  echo ""
  echo "Para ver logs:"
  echo "  docker-compose logs -f dev"
  echo ""
else
  step "Iniciando em modo local..."
  echo ""
  warning "Docker não disponível. Executando localmente:"
  echo ""
  echo "Para iniciar o Playground:"
  echo "  pnpm --filter @torq/playground dev"
  echo ""
  echo "Para iniciar o Storybook:"
  echo "  pnpm --filter @torq/docs storybook"
  echo ""
fi

