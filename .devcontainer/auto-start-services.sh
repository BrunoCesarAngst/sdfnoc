#!/bin/bash
# Torq Design System - Script para iniciar serviços automaticamente em background
# Este script inicia o Playground e Storybook em background após o setup

set -o pipefail

# Cores para output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
CYAN='\033[0;36m'
RED='\033[0;31m'
BOLD='\033[1m'
NC='\033[0m' # No Color

# Funções de output formatado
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

separator() {
  echo -e "${CYAN}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
}

header() {
  echo ""
  separator
  echo -e "${BOLD}${CYAN}$1${NC}"
  separator
  echo ""
}

section() {
  echo -e "${BOLD}${BLUE}$1${NC}"
}

echo ""
header "🚀 Iniciando Serviços Automáticamente"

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

  # Verificar se já está rodando (apenas se tiver porta)
  if [ -n "$port" ]; then
    if netstat -tlnp 2>/dev/null | grep -q ":$port " || ss -tlnp 2>/dev/null | grep -q ":$port "; then
      success "$service_name já está rodando"
      echo -e "   ${CYAN}└─${NC} Porta: ${GREEN}$port${NC}"
      return 0
    fi
  fi

  # Iniciar em background usando nohup e redirecionar logs
  # Passar variáveis de ambiente necessárias para hot reload
  cd /workspace
  nohup env \
    CHOKIDAR_USEPOLLING="${CHOKIDAR_USEPOLLING:-1}" \
    CHOKIDAR_INTERVAL="${CHOKIDAR_INTERVAL:-100}" \
    REMOTE_CONTAINERS="${REMOTE_CONTAINERS:-true}" \
    VITE_HMR_CLIENT_HOST="${VITE_HMR_CLIENT_HOST:-localhost}" \
    VITE_HOST="${VITE_HOST:-0.0.0.0}" \
    VITE_FORCE_OPTIMIZE="${VITE_FORCE_OPTIMIZE:-1}" \
    NODE_ENV="${NODE_ENV:-development}" \
    bash -c "$command" >> "/workspace/.devcontainer/logs/${service_name}.log" 2>&1 &
  local pid=$!

  # Salvar PID para referência futura
  echo $pid > "/workspace/.devcontainer/logs/${service_name}.pid"

  # Aguardar um pouco para verificar se iniciou
  sleep 5

  # Se não tem porta (como ds-watch), apenas confirma que iniciou
  if [ -z "$port" ]; then
    success "$service_name iniciado em background"
    echo -e "   ${CYAN}├─${NC} PID: ${GREEN}$pid${NC}"
    echo -e "   ${CYAN}└─${NC} Logs: ${BLUE}/workspace/.devcontainer/logs/${service_name}.log${NC}"
    return 0
  fi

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
    success "$service_name iniciado"
    echo -e "   ${CYAN}├─${NC} PID: ${GREEN}$pid${NC} | Porta: ${GREEN}$port${NC}"
    echo -e "   ${CYAN}└─${NC} Logs: ${BLUE}/workspace/.devcontainer/logs/${service_name}.log${NC}"
    return 0
  else
    warning "$service_name ainda está iniciando"
    echo -e "   ${CYAN}├─${NC} PID: ${GREEN}$pid${NC}"
    echo -e "   ${CYAN}└─${NC} Verifique os logs: ${BLUE}/workspace/.devcontainer/logs/${service_name}.log${NC}"
    # Não retornar erro, pode estar ainda iniciando
    return 0
  fi
}

# IMPORTANTE: Iniciar DS em watch mode ANTES do playground
# Isso garante que mudanças nos componentes do DS sejam detectadas e rebuildadas
# para que o hot reload funcione corretamente
start_service "ds-watch" "pnpm turbo dev --filter=@torq/ds" ""

# Aguardar um pouco para o DS iniciar o watch mode
sleep 3

# Iniciar Playground usando Turborepo
# O turbo dev já vai buildar as dependências, mas o DS já estará em watch mode
start_service "playground" "pnpm turbo dev --filter=@torq/playground" "5173"

# Aguardar um pouco antes de iniciar o Storybook
sleep 2

# Iniciar Storybook usando Turborepo
start_service "storybook" "pnpm turbo storybook --filter=@torq/docs" "6006"

echo ""
separator
success "✅ Todos os serviços iniciados em background!"
separator
echo ""

section "📍 URLs para Acessar:"
echo -e "   ${GREEN}►${NC} Playground: ${CYAN}http://localhost:5173${NC}"
echo -e "   ${GREEN}►${NC} Storybook:  ${CYAN}http://localhost:6006${NC}"
echo ""

section "📊 Comandos para Ver Logs:"
echo -e "   ${BLUE}►${NC} DS Watch:   ${CYAN}tail -f /workspace/.devcontainer/logs/ds-watch.log${NC}"
echo -e "   ${BLUE}►${NC} Playground: ${CYAN}tail -f /workspace/.devcontainer/logs/playground.log${NC}"
echo -e "   ${BLUE}►${NC} Storybook:  ${CYAN}tail -f /workspace/.devcontainer/logs/storybook.log${NC}"
echo ""

section "🛑 Comandos para Parar os Serviços:"
echo -e "   ${GREEN}►${NC} ${BOLD}pnpm stop${NC} ${YELLOW}(recomendado)${NC}"
echo -e "   ${BLUE}►${NC} ${CYAN}.devcontainer/stop-services.sh${NC}"
echo -e "   ${BLUE}►${NC} ${CYAN}pkill -f 'pnpm.*playground'${NC}"
echo -e "   ${BLUE}►${NC} ${CYAN}pkill -f 'storybook'${NC}"
echo ""
separator
echo ""

