#!/bin/bash
# Script para verificar se SSH está configurado corretamente no Dev Container

set -o pipefail

# Cores
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
RED='\033[0;31m'
NC='\033[0m'

echo ""
echo "🔍 Verificando configuração SSH no Dev Container..."
echo ""

# 1. Verificar SSH_AUTH_SOCK
echo "1. Verificando SSH_AUTH_SOCK:"
if [ -n "${SSH_AUTH_SOCK:-}" ]; then
  echo -e "   ${GREEN}✓${NC} SSH_AUTH_SOCK está definido: ${SSH_AUTH_SOCK}"

  # Verificar se o socket existe
  if [ -S "${SSH_AUTH_SOCK}" ]; then
    echo -e "   ${GREEN}✓${NC} Socket SSH Agent existe: ${SSH_AUTH_SOCK}"
  else
    echo -e "   ${YELLOW}⚠${NC} Socket SSH Agent não existe: ${SSH_AUTH_SOCK}"
    echo -e "   ${BLUE}ℹ${NC} Isso pode ser normal se o SSH Agent não estiver rodando no host"
  fi
else
  echo -e "   ${RED}✗${NC} SSH_AUTH_SOCK não está definido"
  echo -e "   ${BLUE}ℹ${NC} O SSH Agent do host não está disponível no container"
fi
echo ""

# 2. Verificar se há chaves no SSH Agent
echo "2. Verificando chaves SSH disponíveis:"
if command -v ssh-add >/dev/null 2>&1; then
  if ssh-add -l >/dev/null 2>&1; then
    key_count=$(ssh-add -l 2>/dev/null | wc -l)
    echo -e "   ${GREEN}✓${NC} SSH Agent tem $key_count chave(s) disponível(eis):"
    ssh-add -l 2>/dev/null | sed 's/^/      /' || true
  else
    echo -e "   ${YELLOW}⚠${NC} SSH Agent não tem chaves carregadas"
    echo -e "   ${BLUE}ℹ${NC} No host, execute: ${BLUE}ssh-add ~/.ssh/id_ed25519${NC}"
  fi
else
  echo -e "   ${YELLOW}⚠${NC} ssh-add não está disponível"
fi
echo ""

# 3. Verificar remote Git
echo "3. Verificando remote Git:"
if git remote get-url origin >/dev/null 2>&1; then
  remote_url=$(git remote get-url origin)
  echo -e "   ${GREEN}✓${NC} Remote configurado: ${remote_url}"

  if echo "$remote_url" | grep -q "git@"; then
    echo -e "   ${GREEN}✓${NC} Remote usa SSH (correto)"
  else
    echo -e "   ${YELLOW}⚠${NC} Remote usa HTTPS"
    echo -e "   ${BLUE}ℹ${NC} Para usar SSH, execute: ${BLUE}git remote set-url origin git@gitlab.com:unati/torqvueapp.git${NC}"
  fi
else
  echo -e "   ${RED}✗${NC} Remote não configurado"
fi
echo ""

# 4. Verificar Git user
echo "4. Verificando configuração Git user:"
if [ -n "$(git config --global user.name)" ]; then
  echo -e "   ${GREEN}✓${NC} Git user.name: $(git config --global user.name)"
else
  echo -e "   ${YELLOW}⚠${NC} Git user.name não configurado"
  echo -e "   ${BLUE}ℹ${NC} Execute: ${BLUE}git config --global user.name 'Seu Nome'${NC}"
fi

if [ -n "$(git config --global user.email)" ]; then
  echo -e "   ${GREEN}✓${NC} Git user.email: $(git config --global user.email)"
else
  echo -e "   ${YELLOW}⚠${NC} Git user.email não configurado"
  echo -e "   ${BLUE}ℹ${NC} Execute: ${BLUE}git config --global user.email 'seu@email.com'${NC}"
fi
echo ""

# 5. Testar conexão SSH
echo "5. Testando conexão SSH com GitLab:"
if ssh -T git@gitlab.com -o StrictHostKeyChecking=no -o ConnectTimeout=5 2>&1 | grep -q "Welcome to GitLab"; then
  echo -e "   ${GREEN}✓${NC} Conexão SSH com GitLab funcionando!"
elif ssh -T git@gitlab.com -o StrictHostKeyChecking=no -o ConnectTimeout=5 2>&1 | grep -q "Permission denied"; then
  echo -e "   ${RED}✗${NC} Conexão SSH falhou (Permission denied)"
  echo -e "   ${BLUE}ℹ${NC} Verifique se a chave SSH está adicionada no GitLab"
  echo -e "   ${BLUE}ℹ${NC} Verifique se a chave está carregada no SSH Agent: ${BLUE}ssh-add -l${NC}"
else
  echo -e "   ${YELLOW}⚠${NC} Não foi possível testar conexão SSH"
  echo -e "   ${BLUE}ℹ${NC} Isso pode ser normal se o SSH Agent não estiver disponível"
fi
echo ""

# 6. Resumo
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "📋 Resumo:"
echo ""

# Verificar se tudo está OK
all_ok=true

if [ -z "${SSH_AUTH_SOCK:-}" ]; then
  echo -e "   ${RED}✗${NC} SSH_AUTH_SOCK não está definido"
  all_ok=false
fi

if ! ssh-add -l >/dev/null 2>&1; then
  echo -e "   ${YELLOW}⚠${NC} SSH Agent não tem chaves carregadas"
  echo -e "      ${BLUE}→${NC} No host, execute: ${BLUE}ssh-add ~/.ssh/id_ed25519${NC}"
  all_ok=false
fi

if ! git remote get-url origin >/dev/null 2>&1 || ! git remote get-url origin | grep -q "git@"; then
  echo -e "   ${YELLOW}⚠${NC} Remote Git não está configurado para SSH"
  echo -e "      ${BLUE}→${NC} Execute: ${BLUE}git remote set-url origin git@gitlab.com:unati/torqvueapp.git${NC}"
  all_ok=false
fi

if [ "$all_ok" = true ]; then
  echo -e "   ${GREEN}✓${NC} Tudo configurado corretamente!"
  echo ""
  echo -e "   ${GREEN}✅${NC} Você pode fazer push normalmente:"
  echo -e "      ${BLUE}git push origin torqapp${NC}"
else
  echo ""
  echo -e "   ${YELLOW}⚠${NC} Algumas configurações precisam ser ajustadas"
  echo ""
  echo -e "   ${BLUE}ℹ${NC} Veja mais detalhes em: ${BLUE}.devcontainer/SSH_PERSISTENCIA.md${NC}"
fi

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""

