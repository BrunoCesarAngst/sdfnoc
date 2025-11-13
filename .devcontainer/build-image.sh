#!/bin/bash
# Script para construir a imagem Docker manualmente para o IntelliJ IDEA
# Este script resolve o problema "Can't retrieve image ID from build stream"
#
# ⚠️ IMPORTANTE: Execute este script NO SEU COMPUTADOR (host), NÃO dentro do container!
# O Docker precisa estar instalado e rodando no seu computador.

set -e

# Verificar se estamos dentro de um container
if [ -f /.dockerenv ] || [ -n "${container:-}" ]; then
    echo "❌ ERRO: Este script deve ser executado NO SEU COMPUTADOR, não dentro do container!"
    echo ""
    echo "📋 Para executar corretamente:"
    echo "   1. Saia do container (se estiver dentro de um)"
    echo "   2. Abra um terminal no seu computador"
    echo "   3. Navegue até a pasta do projeto: cd /workspace"
    echo "   4. Execute: .devcontainer/build-image.sh"
    echo ""
    exit 1
fi

# Verificar se o Docker está disponível
if ! command -v docker &> /dev/null; then
    echo "❌ ERRO: Docker não está instalado ou não está no PATH!"
    echo ""
    echo "📋 Por favor:"
    echo "   1. Instale o Docker Desktop (https://www.docker.com/products/docker-desktop)"
    echo "   2. Certifique-se de que o Docker está rodando"
    echo "   3. Tente novamente"
    echo ""
    exit 1
fi

# Verificar se o Docker está rodando
if ! docker info &> /dev/null; then
    echo "❌ ERRO: Docker não está rodando!"
    echo ""
    echo "📋 Por favor:"
    echo "   1. Inicie o Docker Desktop"
    echo "   2. Aguarde até que esteja totalmente iniciado"
    echo "   3. Tente novamente"
    echo ""
    exit 1
fi

echo "🔨 Construindo imagem Docker para Dev Container..."
echo ""

# Nome da imagem
IMAGE_NAME="jb-devcontainer-torq_design_system:latest"

# Diretório do projeto (raiz)
PROJECT_ROOT="$(cd "$(dirname "$0")/.." && pwd)"

# Construir a imagem
echo "📦 Construindo imagem: $IMAGE_NAME"
docker build \
  -t "$IMAGE_NAME" \
  -f "$PROJECT_ROOT/.devcontainer/Dockerfile" \
  "$PROJECT_ROOT"

echo ""
echo "✅ Imagem construída com sucesso!"
echo ""
echo "📋 Informações da imagem:"
docker images "$IMAGE_NAME" --format "table {{.Repository}}\t{{.Tag}}\t{{.ID}}\t{{.Size}}"
echo ""
echo "🚀 Agora você pode tentar criar o Dev Container novamente no IntelliJ IDEA"
echo "   A imagem já está construída e o IntelliJ deve conseguir usá-la."

