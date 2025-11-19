/**
 * Gerador de IDs únicos
 * Substitui o uso de Math.random() para garantir IDs únicos e rastreáveis
 */

let counter = 0;

/**
 * Gera um ID único com prefixo opcional
 * @param prefix - Prefixo para o ID (padrão: 'torq')
 * @returns ID único no formato: {prefix}-{counter}-{timestamp}
 * @example
 * generateId() // 'torq-1-1234567890'
 * generateId('dialog') // 'dialog-2-1234567891'
 */
export function generateId(prefix = "torq"): string {
  counter += 1;
  return `${prefix}-${counter}-${Date.now()}`;
}

/**
 * Reseta o contador (útil para testes)
 */
export function resetIdCounter(): void {
  counter = 0;
}

/**
 * Obtém o contador atual (útil para testes)
 */
export function getIdCounter(): number {
  return counter;
}
