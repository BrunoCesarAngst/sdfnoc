/**
 * Utilitários para normalização de texto
 * Remove acentos, normaliza case e prepara texto para busca inteligente
 */

/**
 * Remove acentos e diacríticos de uma string
 * @param str - String a ser normalizada
 * @returns String sem acentos
 * @example
 * removeAccents("São Paulo") // "Sao Paulo"
 * removeAccents("José") // "Jose"
 */
export function removeAccents(str: string): string {
  return str.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

/**
 * Normaliza texto para busca (remove acentos, lowercase, trim)
 * @param str - String a ser normalizada
 * @returns String normalizada
 */
export function normalizeForSearch(str: string): string {
  return removeAccents(str.toLowerCase().trim());
}

/**
 * Verifica se um texto contém a query (com tolerância a acentos)
 * @param text - Texto a ser pesquisado
 * @param query - Query de busca
 * @returns true se o texto contém a query
 */
export function fuzzyMatch(text: string, query: string): boolean {
  const normalizedText = normalizeForSearch(text);
  const normalizedQuery = normalizeForSearch(query);
  return normalizedText.includes(normalizedQuery);
}

/**
 * Calcula score de relevância para ranking
 * Score maior = mais relevante
 * @param text - Texto a ser avaliado
 * @param query - Query de busca
 * @returns Score de relevância (0-100)
 */
export function calculateRelevanceScore(text: string, query: string): number {
  const normalizedText = normalizeForSearch(text);
  const normalizedQuery = normalizeForSearch(query);

  if (!normalizedQuery) return 0;

  // Match exato no início = score máximo
  if (normalizedText.startsWith(normalizedQuery)) return 100;

  // Match exato em qualquer lugar = score alto
  if (normalizedText.includes(normalizedQuery)) {
    const index = normalizedText.indexOf(normalizedQuery);
    // Quanto mais próximo do início, maior o score
    return Math.max(80, 100 - index * 2);
  }

  // Match parcial (palavras separadas)
  const queryWords = normalizedQuery.split(/\s+/).filter((w) => w.length > 0);
  const textWords = normalizedText.split(/\s+/);

  let matchedWords = 0;
  for (const qWord of queryWords) {
    for (const tWord of textWords) {
      if (tWord.includes(qWord)) {
        matchedWords += 1;
        break;
      }
    }
  }

  if (matchedWords > 0) {
    return (matchedWords / queryWords.length) * 60;
  }

  return 0;
}

/**
 * Divide texto em partes para highlight
 * @param text - Texto completo
 * @param query - Query de busca
 * @returns Array de partes do texto (com flag highlight)
 */
export interface TextPart {
  text: string;
  highlight: boolean;
}

export function splitTextForHighlight(text: string, query: string): TextPart[] {
  if (!query || !query.trim()) {
    return [{ text, highlight: false }];
  }

  const normalizedText = normalizeForSearch(text);
  const normalizedQuery = normalizeForSearch(query);

  if (!normalizedText.includes(normalizedQuery)) {
    return [{ text, highlight: false }];
  }

  const parts: TextPart[] = [];
  let lastIndex = 0;
  let searchIndex = 0;

  while (searchIndex < normalizedText.length) {
    const foundIndex = normalizedText.indexOf(normalizedQuery, searchIndex);

    if (foundIndex === -1) {
      if (lastIndex < text.length) {
        parts.push({
          text: text.substring(lastIndex),
          highlight: false,
        });
      }
      break;
    }

    // Texto antes do match
    if (foundIndex > lastIndex) {
      parts.push({
        text: text.substring(lastIndex, foundIndex),
        highlight: false,
      });
    }

    // Match destacado (usa tamanho original da query para preservar acentos)
    const matchLength = query.length;
    parts.push({
      text: text.substring(foundIndex, foundIndex + matchLength),
      highlight: true,
    });

    lastIndex = foundIndex + matchLength;
    searchIndex = foundIndex + 1;
  }

  return parts.length > 0 ? parts : [{ text, highlight: false }];
}
