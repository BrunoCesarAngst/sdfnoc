#!/usr/bin/env node
/**
 * Script helper para centralizar os filtros do Turbo para desenvolvimento
 *
 * Este script retorna a string de filtros que deve ser usada para executar
 * os packages essenciais em modo dev: @torq/tokens e @torq/ds
 * (sem @torq/preset-vite, que não precisa rodar em modo dev)
 *
 * Uso:
 *   - No docker-compose.yml: TURBO_DEV_FILTERS=$(node scripts/turbo-filters-dev.js)
 *   - Em scripts shell: FILTERS=$(node scripts/turbo-filters-dev.js)
 */

// Define os filtros dos packages essenciais para desenvolvimento
const ESSENTIAL_DEV_PACKAGES = ["@torq/tokens", "@torq/ds"];

// Constrói a string de filtros no formato do Turbo
const filters = ESSENTIAL_DEV_PACKAGES.map((pkg) => `--filter=${pkg}`).join(" ");

// Retorna a string de filtros
console.log(filters);
