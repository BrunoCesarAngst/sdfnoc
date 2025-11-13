# Script para verificar se a imagem Docker foi criada corretamente

Write-Host "🔍 Verificando se a imagem foi criada..." -ForegroundColor Cyan
Write-Host ""

$IMAGE_NAME = "jb-devcontainer-torq_design_system:latest"

# Verificar se a imagem existe
$images = docker images $IMAGE_NAME --format "{{.Repository}}:{{.Tag}}"

if ($images -match $IMAGE_NAME) {
    Write-Host "✅ Imagem encontrada!" -ForegroundColor Green
    Write-Host ""
    Write-Host "📋 Detalhes da imagem:" -ForegroundColor Cyan
    docker images $IMAGE_NAME --format "table {{.Repository}}\t{{.Tag}}\t{{.ID}}\t{{.Size}}\t{{.CreatedAt}}"
    Write-Host ""

    # Obter o ID completo da imagem
    $imageId = docker images $IMAGE_NAME --format "{{.ID}}"
    Write-Host "🆔 ID da imagem: $imageId" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "✅ A imagem está pronta para uso!" -ForegroundColor Green
    Write-Host ""
    Write-Host "📝 Próximos passos:" -ForegroundColor Cyan
    Write-Host "   1. Feche completamente o IntelliJ IDEA" -ForegroundColor White
    Write-Host "   2. Abra o IntelliJ IDEA novamente" -ForegroundColor White
    Write-Host "   3. Tente criar o Dev Container novamente" -ForegroundColor White
    Write-Host ""
} else {
    Write-Host "❌ Imagem NÃO encontrada!" -ForegroundColor Red
    Write-Host ""
    Write-Host "📋 Construindo a imagem agora..." -ForegroundColor Yellow
    Write-Host ""

    $PROJECT_ROOT = Split-Path -Parent $PSScriptRoot
    docker build -t $IMAGE_NAME -f "$PROJECT_ROOT\.devcontainer\Dockerfile" $PROJECT_ROOT

    if ($LASTEXITCODE -eq 0) {
        Write-Host ""
        Write-Host "✅ Imagem construída com sucesso!" -ForegroundColor Green
        Write-Host ""
        docker images $IMAGE_NAME --format "table {{.Repository}}\t{{.Tag}}\t{{.ID}}\t{{.Size}}"
    } else {
        Write-Host ""
        Write-Host "❌ Erro ao construir a imagem." -ForegroundColor Red
    }
}

