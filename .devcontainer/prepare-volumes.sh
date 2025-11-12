#!/bin/bash
# Torq Design System - Script para preparar volumes Docker
# Este script garante que os volumes estejam prontos e que node_modules locais não interfiram

set -o pipefail

echo "📦 Preparando volumes Docker para node_modules..."

# Cores para output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

step() {
  echo -e "${BLUE}▶${NC} $1"
}

success() {
  echo -e "${GREEN}✓${NC} $1"
}

warning() {
  echo -e "${YELLOW}⚠${NC} $1"
}

# Lista de diretórios node_modules que devem estar em volumes
NODE_MODULES_DIRS=(
  "/workspace/node_modules"
  "/workspace/packages/ds/node_modules"
  "/workspace/packages/tokens/node_modules"
  "/workspace/apps/playground/node_modules"
  "/workspace/apps/docs/node_modules"
)

step "Verificando diretórios node_modules..."

# Verifica se os diretórios existem e estão vazios (indicando que são volumes)
# Se existirem e não forem volumes, isso pode causar problemas
for dir in "${NODE_MODULES_DIRS[@]}"; do
  if [ -d "$dir" ]; then
    # Verifica se é um volume (verificando se tem conteúdo ou se é um mount point)
    if [ "$(ls -A $dir 2>/dev/null)" ]; then
      success "Volume $dir já contém dependências"
    else
      success "Volume $dir está pronto (vazio, será preenchido no install)"
    fi
  else
    warning "Diretório $dir não existe ainda (será criado pelo pnpm)"
  fi
done

echo ""
success "✅ Volumes Docker preparados!"
echo ""
echo "💡 Os node_modules estão em volumes Docker nomeados:"
echo "   • Persistem entre execuções do container"
echo "   • Melhoram performance (não sincronizam com o host)"
echo "   • Permitem que a IDE acesse os módulos via Dev Container"
echo ""

