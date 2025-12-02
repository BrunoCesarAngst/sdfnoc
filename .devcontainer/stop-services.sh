#!/bin/bash
# Torq Design System - Script para parar serviços
# Este script para os serviços (Playground e Storybook) que estão rodando

set -o pipefail

# Cores para output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
CYAN='\033[0;36m'
RED='\033[0;31m'
BOLD='\033[1m'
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

header "🛑 Parando Serviços"

# Função para parar serviço
stop_service() {
  local service_name=$1
  local port=$2
  local pid_file="/workspace/.devcontainer/logs/${service_name}.pid"

  step "Parando $service_name..."

  # Verificar se a porta está aberta
  if ! netstat -tlnp 2>/dev/null | grep -q ":$port " && ! ss -tlnp 2>/dev/null | grep -q ":$port "; then
    warning "$service_name não está rodando na porta $port"
    return 0
  fi

  # Tentar parar usando PID salvo
  if [ -f "$pid_file" ]; then
    local pid=$(cat "$pid_file" 2>/dev/null)
    if [ -n "$pid" ] && ps -p "$pid" > /dev/null 2>&1; then
      kill "$pid" 2>/dev/null && success "$service_name parado (PID: $pid)" || warning "Não foi possível parar $service_name usando PID"
      rm -f "$pid_file"
      return 0
    fi
  fi

  # Parar usando lsof (mais confiável)
  if command -v lsof >/dev/null 2>&1; then
    lsof_pids=$(lsof -ti:$port 2>/dev/null | tr '\n' ' ')
    if [ -n "$lsof_pids" ]; then
      # Formatar PIDs para exibição
      pid_list=$(echo "$lsof_pids" | tr ' ' '\n' | grep -v '^$' | tr '\n' ' ')
      kill $lsof_pids 2>/dev/null && success "$service_name parado (PID: ${pid_list})"
      sleep 1
      # Verificar se parou
      if ! netstat -tlnp 2>/dev/null | grep -q ":$port " && ! ss -tlnp 2>/dev/null | grep -q ":$port "; then
        rm -f "$pid_file"
        return 0
      fi
      # Se não parou, forçar
      kill -9 $lsof_pids 2>/dev/null && success "$service_name parado forçadamente (PID: ${pid_list})"
      sleep 1
    fi
  fi

  # Parar usando pkill (fallback) - padrões específicos para evitar matar processos não relacionados
  case "$service_name" in
    playground)
      # Padrões específicos: comando completo com filtro exato
      if pkill -f "turbo dev --filter=@torq/playground" 2>/dev/null || \
         pkill -f "turbo.*--filter=@torq/playground" 2>/dev/null; then
        success "$service_name parado usando pkill (turbo)"
      elif pkill -f "pnpm dev .*playground" 2>/dev/null || \
           pkill -f "pnpm.*--filter.*@torq/playground" 2>/dev/null; then
        success "$service_name parado usando pkill (pnpm)"
      elif pkill -f "vite.*5173" 2>/dev/null; then
        success "$service_name parado usando pkill (vite)"
      else
        warning "$service_name não estava rodando"
      fi
      ;;
    storybook)
      # Padrões específicos: comando completo com filtro exato
      if pkill -f "turbo storybook.*--filter=@torq/docs" 2>/dev/null || \
         pkill -f "turbo.*storybook.*@torq/docs" 2>/dev/null; then
        success "$service_name parado usando pkill (turbo)"
      elif pkill -f "storybook dev.*6006" 2>/dev/null || \
           pkill -f "storybook.*-p 6006" 2>/dev/null; then
        success "$service_name parado usando pkill (storybook)"
      else
        warning "$service_name não estava rodando"
      fi
      ;;
    *)
      warning "Serviço desconhecido: $service_name"
      ;;
  esac

  # Remover arquivo PID se existir
  rm -f "$pid_file"

  # Aguardar um pouco para garantir que parou
  sleep 2

  # Verificar se realmente parou
  if netstat -tlnp 2>/dev/null | grep -q ":$port " || ss -tlnp 2>/dev/null | grep -q ":$port "; then
    warning "$service_name ainda está rodando na porta $port. Tentando forçar parada..."
    case "$service_name" in
      playground)
        # Padrões específicos para forçar parada
        pkill -9 -f "turbo dev --filter=@torq/playground" 2>/dev/null || true
        pkill -9 -f "turbo.*--filter=@torq/playground" 2>/dev/null || true
        pkill -9 -f "pnpm dev .*playground" 2>/dev/null || true
        pkill -9 -f "vite.*5173" 2>/dev/null || true
        ;;
      storybook)
        # Padrões específicos para forçar parada
        pkill -9 -f "turbo storybook.*--filter=@torq/docs" 2>/dev/null || true
        pkill -9 -f "turbo.*storybook.*@torq/docs" 2>/dev/null || true
        pkill -9 -f "storybook dev.*6006" 2>/dev/null || true
        pkill -9 -f "storybook.*-p 6006" 2>/dev/null || true
        ;;
    esac
    sleep 1
  fi

  # Verificar novamente após forçar parada
  sleep 2
  if ! netstat -tlnp 2>/dev/null | grep -q ":$port " && ! ss -tlnp 2>/dev/null | grep -q ":$port "; then
    success "$service_name parado com sucesso"
  else
    # Última tentativa: matar processo diretamente pela porta
    if command -v lsof >/dev/null 2>&1; then
      lsof_pids=$(lsof -ti:$port 2>/dev/null | tr '\n' ' ')
      if [ -n "$lsof_pids" ]; then
        pid_list=$(echo "$lsof_pids" | tr ' ' '\n' | grep -v '^$' | tr '\n' ' ')
        kill -9 $lsof_pids 2>/dev/null && success "$service_name parado (PID: ${pid_list})"
        sleep 1
      fi
    fi
    # Verificar uma última vez
    if ! netstat -tlnp 2>/dev/null | grep -q ":$port " && ! ss -tlnp 2>/dev/null | grep -q ":$port "; then
      success "$service_name parado com sucesso"
    else
      warning "$service_name ainda está rodando na porta $port. Você pode precisar parar manualmente:"
      echo "   • ${BLUE}lsof -ti:$port | xargs kill -9${NC}"
      echo "   • ${BLUE}pkill -9 -f 'vite.*$port'${NC}"
    fi
  fi
}

# Parar DS Watch (não tem porta, usar PID)
step "Parando ds-watch..."
ds_pid_file="/workspace/.devcontainer/logs/ds-watch.pid"
if [ -f "$ds_pid_file" ]; then
  ds_pid=$(cat "$ds_pid_file" 2>/dev/null)
  if [ -n "$ds_pid" ] && ps -p "$ds_pid" > /dev/null 2>&1; then
    kill "$ds_pid" 2>/dev/null && success "ds-watch parado (PID: $ds_pid)" || warning "Não foi possível parar ds-watch usando PID"
    rm -f "$ds_pid_file"
  fi
fi
# Também tentar parar usando pkill com padrões específicos
# Usar padrões exatos para evitar matar processos não relacionados (ex: pnpm install @torq/dashboard)
# Nota: Usa -E para regex estendida e (@torq/ds[^a-z]|@torq/ds$) para capturar tanto quando há caractere depois quanto quando termina
if pkill -f "turbo dev --filter=@torq/ds" 2>/dev/null || \
   pkill -E -f "turbo.*--filter=(@torq/ds[^a-z]|@torq/ds$)" 2>/dev/null || \
   pkill -E -f "pnpm dev .*(@torq/ds[^a-z]|@torq/ds$)" 2>/dev/null; then
  success "ds-watch parado usando pkill"
fi

# Aguardar um pouco antes de parar outros serviços
sleep 1

# Parar Playground
stop_service "playground" "5173"

# Aguardar um pouco antes de parar o Storybook
sleep 1

# Parar Storybook
stop_service "storybook" "6006"

echo ""
separator
success "✅ Serviços parados!"
separator
echo ""

section "💡 Para reiniciar os serviços:"
echo -e "   ${GREEN}►${NC} ${BOLD}pnpm start${NC} ${YELLOW}(recomendado)${NC} - Inicia Playground + Storybook"
echo -e "   ${GREEN}►${NC} ${BOLD}pnpm restart${NC} - Para e reinicia serviços"
echo -e "   ${BLUE}►${NC} ${CYAN}.devcontainer/auto-start-services.sh${NC}"
echo -e "   ${BLUE}►${NC} ${CYAN}pnpm dev:playground${NC} - Inicia apenas o Playground"
echo -e "   ${BLUE}►${NC} ${CYAN}pnpm dev:docs${NC} - Inicia apenas o Storybook"
echo -e "   ${BLUE}►${NC} ${CYAN}pnpm dev:all${NC} - Inicia tudo em modo watch"
echo ""

