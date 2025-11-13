#!/bin/bash
# Torq Design System - Script de Setup do Dev Container
# Este script configura o ambiente (instala dependências, builda packages, etc.)

# Não usar set -e para permitir tratamento de erros
set -o pipefail

echo "🚀 Torq Design System - Configurando Dev Container..."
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
  error "pnpm não encontrado. Verifique a instalação do Dockerfile."
fi
success "pnpm encontrado ($(pnpm --version))"

# 2. Garantir permissões de execução para scripts
step "Configurando permissões de execução..."
chmod +x .devcontainer/setup-dev.sh .devcontainer/start-services.sh .devcontainer/prepare-volumes.sh .devcontainer/auto-start-services.sh .devcontainer/stop-services.sh .devcontainer/setup-git.sh 2>/dev/null || true
success "Permissões configuradas"

# 2.1. Configurar Git (credenciais do host)
step "Configurando Git..."
if [ -f ".devcontainer/setup-git.sh" ]; then
  bash .devcontainer/setup-git.sh || warning "Aviso ao configurar Git (não crítico)"
fi

# 3. Preparar volumes Docker
step "Preparando volumes Docker para node_modules..."
if [ -f ".devcontainer/prepare-volumes.sh" ]; then
  bash .devcontainer/prepare-volumes.sh || warning "Aviso ao preparar volumes (não crítico)"
fi

# 4. Instalar dependências
step "Instalando dependências..."
if ! pnpm install --frozen-lockfile --prefer-frozen-lockfile 2>&1; then
  warning "Falha ao instalar com --frozen-lockfile, tentando sem..."
  pnpm install --no-frozen-lockfile
fi
success "Dependências instaladas"

# 5. Limpar cache do Vite (se existir)
# Nota: node_modules estão em volumes Docker, então o cache do Vite também está no volume
step "Limpando cache do Vite (se existir)..."
rm -rf apps/playground/node_modules/.vite 2>/dev/null || true
rm -rf apps/docs/node_modules/.vite 2>/dev/null || true
success "Cache do Vite limpo"

# 6. Buildar packages obrigatórios
step "Buildando packages (@torq/tokens e @torq/ds)..."
if ! pnpm build:packages 2>&1; then
  error "Falha ao buildar packages. Verifique os logs acima."
fi
success "Packages buildados"

# 7. Gerar safelist do Tailwind
step "Gerando safelist do Tailwind..."
pnpm --filter @torq/ds safelist 2>/dev/null || warning "Não foi possível gerar safelist (pode não ser crítico)"
success "Safelist atualizada"

echo ""
success "✅ Ambiente Dev Container configurado com sucesso!"
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""

# 8. Preparar para iniciar serviços (será feito pelo postStartCommand)
step "Ambiente preparado para iniciar serviços..."
echo ""
echo "💡 Os serviços serão iniciados automaticamente após o setup completar."
echo ""

echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "💡 Dicas:"
echo "  • As portas são forwardadas automaticamente"
echo "  • Mudanças nos arquivos são detectadas automaticamente (hot reload)"
echo "  • Para rebuildar packages: ${BLUE}pnpm build:packages${NC}"
echo "  • Para gerar safelist: ${BLUE}pnpm safelist${NC}"
echo "  • Para ver logs: ${BLUE}tail -f .devcontainer/logs/*.log${NC}"
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
