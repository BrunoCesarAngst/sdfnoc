#!/bin/bash
# Torq Design System - Script para iniciar serviços automaticamente em background
# Este script inicia o Playground e Storybook em background após o setup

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
}

echo ""
echo "🚀 Iniciando serviços automaticamente..."
echo ""

# Verificar se pnpm está instalado
if ! command -v pnpm &> /dev/null; then
  error "pnpm não encontrado. Serviços não serão iniciados."
  exit 1
fi

# Verificar se os packages foram buildados
if [ ! -d "packages/tokens/dist" ] || [ ! -d "packages/ds/dist" ]; then
  warning "Packages não encontrados. Aguardando setup completar..."
  # Aguardar até que os packages sejam buildados (máximo 5 minutos)
  max_wait=300
  waited=0
  while [ $waited -lt $max_wait ]; do
    if [ -d "packages/tokens/dist" ] && [ -d "packages/ds/dist" ]; then
      success "Packages encontrados! Iniciando serviços..."
      break
    fi
    sleep 5
    waited=$((waited + 5))
  done

  if [ ! -d "packages/tokens/dist" ] || [ ! -d "packages/ds/dist" ]; then
    error "Packages não foram buildados após aguardar. Execute: pnpm build:packages"
    exit 1
  fi
fi

# Criar diretório para logs
mkdir -p /workspace/.devcontainer/logs

# Função para iniciar serviço em background
start_service() {
  local service_name=$1
  local command=$2
  local port=$3

  step "Iniciando $service_name..."

  # Verificar se já está rodando
  if netstat -tlnp 2>/dev/null | grep -q ":$port " || ss -tlnp 2>/dev/null | grep -q ":$port "; then
    success "$service_name já está rodando na porta $port"
    return 0
  fi

  # Iniciar em background usando nohup e redirecionar logs
  cd /workspace
  nohup bash -c "$command" >> "/workspace/.devcontainer/logs/${service_name}.log" 2>&1 &
  local pid=$!

  # Salvar PID para referência futura
  echo $pid > "/workspace/.devcontainer/logs/${service_name}.pid"

  # Aguardar um pouco para verificar se iniciou
  sleep 5

  # Verificar se a porta está aberta (melhor indicador de que iniciou)
  local max_attempts=12
  local attempt=0
  local started=false

  while [ $attempt -lt $max_attempts ]; do
    if netstat -tlnp 2>/dev/null | grep -q ":$port " || ss -tlnp 2>/dev/null | grep -q ":$port "; then
      started=true
      break
    fi
    sleep 2
    attempt=$((attempt + 1))
  done

  if [ "$started" = true ]; then
    success "$service_name iniciado (PID: $pid, Porta: $port)"
    echo "   Logs: /workspace/.devcontainer/logs/${service_name}.log"
    return 0
  else
    warning "$service_name ainda está iniciando (PID: $pid). Verifique os logs: /workspace/.devcontainer/logs/${service_name}.log"
    # Não retornar erro, pode estar ainda iniciando
    return 0
  fi
}

# Iniciar Playground
start_service "playground" "pnpm --filter @torq/playground dev" "5173"

# Aguardar um pouco antes de iniciar o Storybook
sleep 2

# Iniciar Storybook
start_service "storybook" "pnpm --filter @torq/docs storybook" "6006"

echo ""
success "✅ Serviços iniciados em background!"
echo ""
echo "📍 Acesse:"
echo "   • Playground: ${GREEN}http://localhost:5173${NC}"
echo "   • Storybook:  ${GREEN}http://localhost:6006${NC}"
echo ""
echo "📊 Para ver os logs:"
echo "   • Playground: ${BLUE}tail -f /workspace/.devcontainer/logs/playground.log${NC}"
echo "   • Storybook:  ${BLUE}tail -f /workspace/.devcontainer/logs/storybook.log${NC}"
echo ""
echo "🛑 Para parar os serviços:"
echo "   • ${GREEN}pnpm stop${NC} (recomendado)"
echo "   • ${BLUE}.devcontainer/stop-services.sh${NC}"
echo "   • ${BLUE}pkill -f 'pnpm.*playground'${NC}"
echo "   • ${BLUE}pkill -f 'storybook'${NC}"
echo ""

