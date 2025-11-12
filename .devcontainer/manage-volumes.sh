#!/bin/bash
# Torq Design System - Script para gerenciar volumes Docker
# Este script permite listar, limpar e gerenciar os volumes Docker do Dev Container

set -o pipefail

# Cores para output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
RED='\033[0;31m'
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

error() {
  echo -e "${RED}✗${NC} $1"
  exit 1
}

# Volumes nomeados usados pelo Dev Container
VOLUMES=(
  "torq-dev-node_modules"
  "torq-dev-ds-node_modules"
  "torq-dev-tokens-node_modules"
  "torq-dev-playground-node_modules"
  "torq-dev-docs-node_modules"
)

function list_volumes() {
  echo "📦 Volumes Docker do Dev Container:"
  echo ""

  for volume in "${VOLUMES[@]}"; do
    if docker volume inspect "$volume" &>/dev/null; then
      SIZE=$(docker volume inspect "$volume" --format '{{ .Mountpoint }}' | xargs du -sh 2>/dev/null | cut -f1 || echo "N/A")
      success "$volume (Tamanho: $SIZE)"
    else
      warning "$volume (não existe ainda)"
    fi
  done
}

function clean_volumes() {
  echo "🧹 Limpando volumes Docker..."
  echo ""

  # Verifica se está em modo interativo
  if [ -t 0 ]; then
    read -p "⚠️  Isso irá REMOVER todos os node_modules. Continuar? (s/N): " -n 1 -r
    echo ""

    if [[ ! $REPLY =~ ^[Ss]$ ]]; then
      warning "Operação cancelada."
      exit 0
    fi
  else
    warning "⚠️  Removendo todos os node_modules (modo não-interativo)"
  fi

  step "Removendo volumes..."

  for volume in "${VOLUMES[@]}"; do
    if docker volume inspect "$volume" &>/dev/null; then
      if docker volume rm "$volume" &>/dev/null; then
        success "Volume $volume removido"
      else
        warning "Não foi possível remover $volume (pode estar em uso)"
      fi
    else
      warning "$volume não existe"
    fi
  done

  echo ""
  success "✅ Volumes removidos!"
  echo ""
  echo "💡 Os volumes serão recriados automaticamente na próxima vez que você abrir o Dev Container."
  echo "   Execute 'pnpm install' após reabrir o container para reinstalar as dependências."
}

function show_help() {
  echo "🔧 Gerenciador de Volumes Docker - Dev Container"
  echo ""
  echo "Uso: $0 [comando]"
  echo ""
  echo "Comandos:"
  echo "  list    - Lista todos os volumes Docker"
  echo "  clean   - Remove todos os volumes (limpa node_modules)"
  echo "  help    - Mostra esta ajuda"
  echo ""
  echo "Exemplos:"
  echo "  $0 list      # Lista volumes e seus tamanhos"
  echo "  $0 clean     # Remove todos os volumes"
  echo ""
}

# Verifica se o Docker está disponível
if ! command -v docker &> /dev/null; then
  error "Docker não encontrado. Este script precisa ser executado em um ambiente com Docker."
fi

# Processa comando
case "${1:-help}" in
  list)
    list_volumes
    ;;
  clean)
    clean_volumes
    ;;
  help|--help|-h)
    show_help
    ;;
  *)
    error "Comando desconhecido: $1"
    show_help
    exit 1
    ;;
esac

