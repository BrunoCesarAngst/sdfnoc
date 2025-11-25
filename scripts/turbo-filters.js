#!/usr/bin/env node
/**
 * Script helper para centralizar os filtros do Turbo
 *
 * Este script retorna a string de filtros que deve ser usada para buildar
 * os packages essenciais: @torq/tokens, @torq/ds e @torq/preset-vite
 *
 * Uso:
 *   - No package.json: node scripts/turbo-filters.js
 *   - Em scripts shell: FILTERS=$(node scripts/turbo-filters.js)
 */

// Define os filtros dos packages essenciais
const ESSENTIAL_PACKAGES = ["@torq/tokens", "@torq/ds", "@torq/preset-vite"];

// Constrói a string de filtros no formato do Turbo
const filters = ESSENTIAL_PACKAGES.map((pkg) => `--filter=${pkg}`).join(" ");

// Retorna a string de filtros
console.log(filters);
