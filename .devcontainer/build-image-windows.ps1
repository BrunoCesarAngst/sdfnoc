# Script PowerShell para construir a imagem Docker no Windows
# Este script resolve o problema "Can't retrieve image ID from build stream"

Write-Host "🔨 Construindo imagem Docker para Dev Container..." -ForegroundColor Cyan
Write-Host ""

# Verificar se o Docker está disponível
if (-not (Get-Command docker -ErrorAction SilentlyContinue)) {
    Write-Host "❌ ERRO: Docker não está instalado ou não está no PATH!" -ForegroundColor Red
    Write-Host ""
    Write-Host "📋 Por favor:" -ForegroundColor Yellow
    Write-Host "   1. Instale o Docker Desktop (https://www.docker.com/products/docker-desktop)" -ForegroundColor Yellow
    Write-Host "   2. Certifique-se de que o Docker está rodando" -ForegroundColor Yellow
    Write-Host "   3. Tente novamente" -ForegroundColor Yellow
    Write-Host ""
    exit 1
}

# Verificar se o Docker está rodando
try {
    docker info | Out-Null
} catch {
    Write-Host "❌ ERRO: Docker não está rodando!" -ForegroundColor Red
    Write-Host ""
    Write-Host "📋 Por favor:" -ForegroundColor Yellow
    Write-Host "   1. Inicie o Docker Desktop" -ForegroundColor Yellow
    Write-Host "   2. Aguarde até que esteja totalmente iniciado" -ForegroundColor Yellow
    Write-Host "   3. Tente novamente" -ForegroundColor Yellow
    Write-Host ""
    exit 1
}

# Nome da imagem
$IMAGE_NAME = "jb-devcontainer-torq_design_system:latest"

# Diretório do projeto (raiz)
$PROJECT_ROOT = Split-Path -Parent $PSScriptRoot

Write-Host "📦 Construindo imagem: $IMAGE_NAME" -ForegroundColor Green
Write-Host "📁 Diretório do projeto: $PROJECT_ROOT" -ForegroundColor Gray
Write-Host ""

# Construir a imagem
docker build `
  -t $IMAGE_NAME `
  -f "$PROJECT_ROOT\.devcontainer\Dockerfile" `
  $PROJECT_ROOT

if ($LASTEXITCODE -eq 0) {
    Write-Host ""
    Write-Host "✅ Imagem construída com sucesso!" -ForegroundColor Green
    Write-Host ""
    Write-Host "📋 Informações da imagem:" -ForegroundColor Cyan
    docker images $IMAGE_NAME --format "table {{.Repository}}\t{{.Tag}}\t{{.ID}}\t{{.Size}}"
    Write-Host ""
    Write-Host "🚀 Agora você pode tentar criar o Dev Container novamente no IntelliJ IDEA" -ForegroundColor Green
    Write-Host "   A imagem já está construída e o IntelliJ deve conseguir usá-la." -ForegroundColor Gray
} else {
    Write-Host ""
    Write-Host "❌ Erro ao construir a imagem. Verifique os logs acima." -ForegroundColor Red
    exit 1
}

