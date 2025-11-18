#!/bin/bash
# Torq Design System - Script de Build
# Usa Turborepo para gerenciar build com dependências e cache automático

set -e

echo "🔨 Torq Design System - Buildando packages com Turborepo..."
echo ""

# Turborepo gerencia automaticamente:
# - Ordem de build baseada em dependências
# - Paralelização quando possível
# - Cache de builds anteriores
pnpm build

echo ""
echo "✅ Build completo! Turborepo otimizou a execução."

