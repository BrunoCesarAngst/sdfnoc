#!/bin/bash
# Script de diagnóstico para Hot Reload

echo "🔍 Diagnóstico de Hot Reload - Torq Design System"
echo "=================================================="
echo ""

# Cores
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
BLUE='\033[0;34m'
NC='\033[0m'

# 1. Verificar se o servidor está rodando
echo -e "${BLUE}1. Verificando se o servidor está rodando...${NC}"
if netstat -tlnp 2>/dev/null | grep -q ":5173 " || ss -tlnp 2>/dev/null | grep -q ":5173 "; then
  echo -e "${GREEN}✓${NC} Servidor rodando na porta 5173"
  PID=$(netstat -tlnp 2>/dev/null | grep ":5173 " | awk '{print $7}' | cut -d'/' -f1 | head -1)
  if [ -z "$PID" ]; then
    PID=$(ss -tlnp 2>/dev/null | grep ":5173 " | grep -oP 'pid=\K[0-9]+' | head -1)
  fi
  if [ ! -z "$PID" ]; then
    echo -e "   PID: ${GREEN}$PID${NC}"
    echo -e "   Comando: ${BLUE}$(ps -p $PID -o cmd= 2>/dev/null || echo 'N/A')${NC}"
  fi
else
  echo -e "${RED}✗${NC} Servidor NÃO está rodando na porta 5173"
  echo -e "   Execute: ${YELLOW}pnpm dev${NC} ou ${YELLOW}pnpm dev:playground${NC}"
fi
echo ""

# 2. Verificar variáveis de ambiente
echo -e "${BLUE}2. Verificando variáveis de ambiente...${NC}"
if [ "$CHOKIDAR_USEPOLLING" = "1" ]; then
  echo -e "${GREEN}✓${NC} CHOKIDAR_USEPOLLING=1 (polling ativado)"
else
  echo -e "${YELLOW}⚠${NC} CHOKIDAR_USEPOLLING não está definido como '1'"
  echo -e "   Em Docker/devcontainer, isso pode causar problemas de watch"
fi

if [ ! -z "$CHOKIDAR_INTERVAL" ]; then
  echo -e "${GREEN}✓${NC} CHOKIDAR_INTERVAL=$CHOKIDAR_INTERVAL"
else
  echo -e "${YELLOW}⚠${NC} CHOKIDAR_INTERVAL não está definido (usando padrão)"
fi

if [ "$REMOTE_CONTAINERS" = "true" ]; then
  echo -e "${GREEN}✓${NC} REMOTE_CONTAINERS=true (devcontainer detectado)"
else
  echo -e "${YELLOW}⚠${NC} REMOTE_CONTAINERS não está definido"
fi

if [ ! -z "$VITE_HMR_CLIENT_HOST" ]; then
  echo -e "${GREEN}✓${NC} VITE_HMR_CLIENT_HOST=$VITE_HMR_CLIENT_HOST"
else
  echo -e "${YELLOW}⚠${NC} VITE_HMR_CLIENT_HOST não está definido (usando auto-detect)"
fi
echo ""

# 3. Verificar se os arquivos estão sendo assistidos
echo -e "${BLUE}3. Verificando estrutura de arquivos...${NC}"
if [ -d "apps/playground/src" ]; then
  echo -e "${GREEN}✓${NC} Pasta apps/playground/src existe"
  FILE_COUNT=$(find apps/playground/src -type f \( -name "*.vue" -o -name "*.ts" -o -name "*.js" \) 2>/dev/null | wc -l)
  echo -e "   Arquivos encontrados: ${GREEN}$FILE_COUNT${NC}"
else
  echo -e "${RED}✗${NC} Pasta apps/playground/src não encontrada"
fi

if [ -d "packages/ds/src" ]; then
  echo -e "${GREEN}✓${NC} Pasta packages/ds/src existe"
else
  echo -e "${YELLOW}⚠${NC} Pasta packages/ds/src não encontrada"
fi
echo ""

# 4. Verificar cache do Vite
echo -e "${BLUE}4. Verificando cache do Vite...${NC}"
CACHE_DIRS=(
  "apps/playground/node_modules/.vite"
  "node_modules/.vite"
)

for cache_dir in "${CACHE_DIRS[@]}"; do
  if [ -d "$cache_dir" ]; then
    SIZE=$(du -sh "$cache_dir" 2>/dev/null | cut -f1)
    echo -e "   ${BLUE}$cache_dir${NC}: ${GREEN}$SIZE${NC}"
  fi
done
echo ""

# 5. Verificar logs do servidor
echo -e "${BLUE}5. Últimas linhas dos logs (se existirem)...${NC}"
if [ -f ".devcontainer/logs/playground.log" ]; then
  echo -e "${GREEN}✓${NC} Log encontrado: .devcontainer/logs/playground.log"
  echo -e "   ${BLUE}Últimas 5 linhas:${NC}"
  tail -5 .devcontainer/logs/playground.log 2>/dev/null | sed 's/^/   /'
else
  echo -e "${YELLOW}⚠${NC} Log não encontrado (servidor pode não estar rodando em background)"
fi
echo ""

# 6. Teste de watch manual
echo -e "${BLUE}6. Teste de watch (verificando se arquivos são detectados)...${NC}"
echo -e "   ${YELLOW}Dica:${NC} Edite um arquivo .vue no playground e veja se aparece no console do servidor"
echo ""

# 7. Recomendações
echo -e "${BLUE}7. Recomendações:${NC}"
echo ""

if ! netstat -tlnp 2>/dev/null | grep -q ":5173 " && ! ss -tlnp 2>/dev/null | grep -q ":5173 "; then
  echo -e "   ${YELLOW}→${NC} Inicie o servidor: ${GREEN}pnpm dev:playground${NC}"
fi

if [ "$CHOKIDAR_USEPOLLING" != "1" ]; then
  echo -e "   ${YELLOW}→${NC} Configure polling: ${GREEN}export CHOKIDAR_USEPOLLING=1${NC}"
fi

echo -e "   ${YELLOW}→${NC} Limpe o cache se necessário: ${GREEN}pnpm dev:clean${NC}"
echo -e "   ${YELLOW}→${NC} Verifique o console do navegador (F12) para erros de HMR"
echo -e "   ${YELLOW}→${NC} Verifique o console do servidor para mensagens de watch"
echo ""

echo "=================================================="
echo -e "${GREEN}Diagnóstico completo!${NC}"

