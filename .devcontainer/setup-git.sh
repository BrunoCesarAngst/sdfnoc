#!/bin/bash
# Torq Design System - Script para configurar Git no Dev Container
# Este script configura Git para usar credenciais do host automaticamente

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

info() {
  echo -e "${BLUE}ℹ${NC} $1"
}

echo ""
echo "🔐 Configurando Git no Dev Container..."
echo ""

# 1. Copiar configuração Git do host (se montada)
step "Verificando credenciais Git do host..."

# Verificar se .gitconfig do host está montado
if [ -f "/root/.gitconfig" ]; then
  success "Configuração Git encontrada do host"
else
  info "Configuração Git do host não encontrada (normal se primeira vez)"
fi

# 2. Configurar Git para usar SSH (via SSH Agent do host)
step "Verificando SSH Agent..."

# Verificar se SSH Agent está disponível (montado do host)
if [ -S "${SSH_AUTH_SOCK:-}" ] || [ -n "${SSH_AUTH_SOCK:-}" ]; then
  # Verificar se há chaves disponíveis no SSH Agent
  if command -v ssh-add >/dev/null 2>&1; then
    if ssh-add -l >/dev/null 2>&1; then
      key_count=$(ssh-add -l 2>/dev/null | wc -l)
      success "SSH Agent disponível com $key_count chave(s)"
      info "Chaves disponíveis:"
      ssh-add -l 2>/dev/null | sed 's/^/   /' || true
      echo ""
      info "Para usar SSH, configure: ${GREEN}git remote set-url origin git@gitlab.com:unati/torqvueapp.git${NC}"
    else
      warning "SSH Agent disponível mas sem chaves carregadas"
      info "No seu computador (host), execute: ${BLUE}ssh-add ~/.ssh/id_ed25519${NC}"
      info "Ou veja: ${BLUE}.devcontainer/SSH_SETUP.md${NC}"
    fi
  else
    info "SSH Agent detectado mas ssh-add não disponível"
  fi
elif [ -f "$HOME/.ssh/id_rsa" ] || [ -f "$HOME/.ssh/id_ed25519" ]; then
  # Fallback: verificar se há chaves locais
  success "Chaves SSH locais encontradas"
  info "Para usar SSH, configure: ${GREEN}git remote set-url origin git@gitlab.com:unati/torqvueapp.git${NC}"
else
  warning "SSH não configurado"
  info "Veja como configurar: ${BLUE}.devcontainer/SSH_SETUP.md${NC}"
  info "Ou use token GitLab ou push manual (veja ${BLUE}.devcontainer/CONFIGURAR_GIT.md${NC})"
fi

# 3. Configurar Git Credential Helper
step "Configurando Git Credential Helper..."

# Configurar para salvar credenciais (facilita para desenvolvedores)
git config --global credential.helper store || true

success "Git Credential Helper configurado"

# 4. Configurar Git user (se não estiver configurado)
step "Verificando configuração de usuário Git..."

if [ -z "$(git config --global user.name)" ]; then
  warning "Git user.name não configurado"
  info "Execute: git config --global user.name 'Seu Nome'"
fi

if [ -z "$(git config --global user.email)" ]; then
  warning "Git user.email não configurado"
  info "Execute: git config --global user.email 'seu@email.com'"
fi

# 5. Verificar remote
step "Verificando remote Git..."

if git remote get-url origin >/dev/null 2>&1; then
  remote_url=$(git remote get-url origin)
  success "Remote configurado: $remote_url"

  # Se usar HTTPS, sugerir usar SSH (mais fácil)
  if echo "$remote_url" | grep -q "https://"; then
    info "Remote usa HTTPS. Para usar SSH (mais fácil), execute:"
    echo "   ${BLUE}git remote set-url origin git@gitlab.com:unati/torqvueapp.git${NC}"
  fi
else
  warning "Remote não configurado"
fi

# 6. Mostrar instruções
step "Instruções de autenticação Git..."

echo ""
info "Para fazer push, você precisa configurar autenticação:"
echo ""
echo "  ${GREEN}Opção 1: SSH (recomendado)${NC}"
echo "    git remote set-url origin git@gitlab.com:unati/torqvueapp.git"
echo ""
echo "  ${GREEN}Opção 2: Token GitLab${NC}"
echo "    git remote set-url origin https://oauth2:<TOKEN>@gitlab.com/unati/torqvueapp.git"
echo ""
echo "  ${GREEN}Opção 3: Push manual${NC}"
echo "    Faça push fora do container (mais simples)"
echo ""
info "Veja mais detalhes em: ${BLUE}.devcontainer/CONFIGURAR_GIT.md${NC}"
echo ""

echo ""
success "✅ Configuração Git conclurada!"
echo ""

# 7. Verificar SSH (opcional)
step "Verificando configuração SSH..."

if [ -f ".devcontainer/verificar-ssh.sh" ]; then
  bash .devcontainer/verificar-ssh.sh || warning "Não foi possível verificar SSH (não crítico)"
fi
echo ""

