# Torq Design System - Script de Desenvolvimento Inteligente (PowerShell)
# Este script executa todas as etapas necessárias para iniciar o ambiente de desenvolvimento

$ErrorActionPreference = "Stop"

Write-Host "🚀 Torq Design System - Iniciando ambiente de desenvolvimento..." -ForegroundColor Cyan
Write-Host ""

function Write-Step {
    param($message)
    Write-Host "▶ " -ForegroundColor Blue -NoNewline
    Write-Host $message
}

function Write-Success {
    param($message)
    Write-Host "✓ " -ForegroundColor Green -NoNewline
    Write-Host $message
}

function Write-Warning {
    param($message)
    Write-Host "⚠ " -ForegroundColor Yellow -NoNewline
    Write-Host $message
}

function Write-Error {
    param($message)
    Write-Host "✗ " -ForegroundColor Red -NoNewline
    Write-Host $message
    exit 1
}

# 1. Verificar se pnpm está instalado
Write-Step "Verificando pnpm..."
try {
    $pnpmVersion = pnpm --version
    Write-Success "pnpm encontrado ($pnpmVersion)"
} catch {
    Write-Error "pnpm não encontrado. Instale com: npm install -g pnpm"
}

# 2. Instalar dependências
Write-Step "Instalando dependências..."
pnpm install
Write-Success "Dependências instaladas"

# 3. Buildar packages obrigatórios
Write-Step "Buildando packages (@torq/tokens e @torq/ds)..."
pnpm build:packages
Write-Success "Packages buildados"

# 4. Gerar safelist do Tailwind
Write-Step "Gerando safelist do Tailwind..."
try {
    pnpm --filter @torq/ds safelist 2>$null
    Write-Success "Safelist atualizada"
} catch {
    Write-Warning "Safelist já existe ou erro ao gerar"
}

# 5. Verificar Docker
Write-Step "Verificando Docker..."
$UseDocker = $false
try {
    docker --version 2>$null | Out-Null
    Write-Success "Docker encontrado"
    $UseDocker = $true
} catch {
    Write-Warning "Docker não encontrado. Você pode executar sem Docker."
}

# 6. Iniciar ambiente (Docker ou local)
if ($UseDocker) {
    Write-Step "Reiniciando containers Docker..."
    docker-compose down 2>$null
    docker-compose up --build -d
    Write-Success "Containers iniciados"

    Write-Host ""
    Write-Host "✅ Ambiente pronto!" -ForegroundColor Green
    Write-Host ""
    Write-Host "Acesse:"
    Write-Host "  • Playground: http://localhost:5173" -ForegroundColor Blue
    Write-Host "  • Storybook:  http://localhost:6006" -ForegroundColor Blue
    Write-Host ""
    Write-Host "Para ver logs:"
    Write-Host "  docker-compose logs -f dev"
    Write-Host ""
} else {
    Write-Step "Iniciando em modo local..."
    Write-Host ""
    Write-Warning "Docker não disponível. Executando localmente:"
    Write-Host ""
    Write-Host "Para iniciar o Playground:"
    Write-Host "  pnpm --filter @torq/playground dev"
    Write-Host ""
    Write-Host "Para iniciar o Storybook:"
    Write-Host "  pnpm --filter @torq/docs storybook"
    Write-Host ""
}

