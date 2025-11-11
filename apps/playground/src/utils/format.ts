/**
 * Formata número com separador de milhares e decimais
 */
export function formatNumber(value: number, decimals: number = 2): string {
  return value.toLocaleString("pt-BR", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

/**
 * Formata valor monetário em reais brasileiros
 */
export function formatCurrencyBRL(value: number): string {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

/**
 * Formata peso em quilogramas
 */
export function formatPesoKg(value: number): string {
  return `${formatNumber(value, 2)} kg`;
}

/**
 * Formata data ISO para formato brasileiro
 */
export function formatDateBR(isoDate: string): string {
  const date = new Date(isoDate);
  return date.toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}
