#!/bin/bash

# Script de verificação rápida antes de commit/push
# Uso: bash scripts/quick-check.sh

set -e

# Cores
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo -e "${BLUE}🚀 VERIFICAÇÃO RÁPIDA DE CÓDIGO${NC}"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""

# Contador de erros
ERRORS=0

# Função para exibir resultado
show_result() {
  if [ $1 -eq 0 ]; then
    echo -e "${GREEN}✓${NC} $2"
  else
    echo -e "${RED}✗${NC} $2"
    ERRORS=$((ERRORS + 1))
  fi
}

# 1. Verificar se há arquivos não commitados
echo -e "${YELLOW}→${NC} Verificando arquivos não commitados..."
if [[ -n $(git status -s) ]]; then
  echo -e "  ${YELLOW}⚠${NC}  Há arquivos modificados não commitados"
  git status -s | head -5
  if [[ $(git status -s | wc -l) -gt 5 ]]; then
    echo "  ... e mais $(($(git status -s | wc -l) - 5)) arquivo(s)"
  fi
else
  show_result 0 "Nenhum arquivo não commitado"
fi
echo ""

# 2. Verificar formatação
echo -e "${YELLOW}→${NC} Verificando formatação (Prettier)..."
if pnpm format:check > /dev/null 2>&1; then
  show_result 0 "Formatação OK"
else
  show_result 1 "Formatação com problemas - Execute: pnpm format"
fi
echo ""

# 3. Verificar tipos TypeScript
echo -e "${YELLOW}→${NC} Verificando tipos (TypeScript)..."
if pnpm type-check:ci > /dev/null 2>&1; then
  show_result 0 "Tipos OK"
else
  show_result 1 "Erros de tipo encontrados - Execute: pnpm type-check:ci"
fi
echo ""

# 4. Verificar tamanho do repositório
echo -e "${YELLOW}→${NC} Verificando tamanho do repositório..."
REPO_SIZE=$(du -sh .git 2>/dev/null | cut -f1)
echo -e "  📦 Tamanho do .git: ${REPO_SIZE}"
echo ""

# 5. Verificar branch atual
echo -e "${YELLOW}→${NC} Verificando branch..."
CURRENT_BRANCH=$(git branch --show-current)
echo -e "  🌿 Branch atual: ${BLUE}${CURRENT_BRANCH}${NC}"
if [[ "$CURRENT_BRANCH" == "main" || "$CURRENT_BRANCH" == "master" ]]; then
  echo -e "  ${YELLOW}⚠${NC}  Você está na branch principal!"
fi
echo ""

# Resumo final
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
if [ $ERRORS -eq 0 ]; then
  echo -e "${GREEN}✓ Tudo certo!${NC} Você pode commitar/pushar com segurança."
else
  echo -e "${RED}✗ ${ERRORS} problema(s) encontrado(s)${NC}"
  echo -e "  Execute ${BLUE}pnpm check:fix${NC} para tentar corrigir automaticamente"
  exit 1
fi
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""

