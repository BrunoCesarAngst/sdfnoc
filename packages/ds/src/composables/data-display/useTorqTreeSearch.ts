import { ref, computed, watch, type ComputedRef } from "vue";

export interface UseTorqTreeSearchOptions {
  searchQuery: ReturnType<typeof ref<string>>;
  highlightFadeDuration?: number;
  /** Props controladas para tornar o componente stateless */
  isFading?: boolean;
  onUpdateIsFading?: (value: boolean) => void;
}

export interface TextPart {
  text: string;
  highlight: boolean;
}

export interface UseTorqTreeSearchReturn {
  splitText: (text: string) => TextPart[];
  isFading: ComputedRef<boolean>;
  highlightClass: ComputedRef<string>;
}

/**
 * Composable para highlight de busca em TreeView
 * Divide texto em partes destacadas e gerencia fade-out visual
 */
export function useTorqTreeSearch(options: UseTorqTreeSearchOptions): UseTorqTreeSearchReturn {
  const { searchQuery, highlightFadeDuration = 10, onUpdateIsFading } = options;

  // ===== estado controlado (stateless pattern) =====
  const isFading = computed({
    get: () => options.isFading ?? false,
    set: (v) => onUpdateIsFading?.(v),
  });

  let fadeTimeout: number | null = null;

  /**
   * Divide texto em partes destacadas baseado na query de busca
   */
  function splitText(text: string): TextPart[] {
    const query = searchQuery.value?.trim();

    // Se não há query, retorna texto sem highlight
    if (!query || query.length === 0) {
      return [{ text, highlight: false }];
    }

    // Resetar fade quando há nova busca
    if (fadeTimeout !== null) {
      clearTimeout(fadeTimeout);
      fadeTimeout = null;
    }
    onUpdateIsFading?.(false);

    // Busca case-insensitive
    const queryLower = query.toLowerCase();
    const textLower = text.toLowerCase();

    // Encontrar todas as ocorrências
    const parts: TextPart[] = [];
    let lastIndex = 0;
    let searchIndex = 0;

    while (searchIndex < textLower.length) {
      const foundIndex = textLower.indexOf(queryLower, searchIndex);

      if (foundIndex === -1) {
        // Não encontrou mais ocorrências, adiciona o resto do texto
        if (lastIndex < text.length) {
          parts.push({
            text: text.substring(lastIndex),
            highlight: false,
          });
        }
        break;
      }

      // Adiciona texto antes do match
      if (foundIndex > lastIndex) {
        parts.push({
          text: text.substring(lastIndex, foundIndex),
          highlight: false,
        });
      }

      // Adiciona o match destacado
      parts.push({
        text: text.substring(foundIndex, foundIndex + query.length),
        highlight: true,
      });

      lastIndex = foundIndex + query.length;
      searchIndex = foundIndex + 1;
    }

    // Se não encontrou nenhum match, retorna texto completo sem highlight
    if (parts.length === 0) {
      return [{ text, highlight: false }];
    }

    return parts;
  }

  // Iniciar fade-out após a busca
  watch(
    () => searchQuery.value,
    (newQuery, oldQuery) => {
      // Se a query mudou de não-vazia para vazia, iniciar fade-out
      if (oldQuery && oldQuery.trim().length > 0 && (!newQuery || newQuery.trim().length === 0)) {
        if (fadeTimeout !== null) {
          clearTimeout(fadeTimeout);
        }

        // Aguardar duração configurada antes de iniciar fade
        fadeTimeout = window.setTimeout(() => {
          onUpdateIsFading?.(true);
          fadeTimeout = null;
        }, highlightFadeDuration * 1000);
      } else if (newQuery && newQuery.trim().length > 0) {
        // Nova busca ativa, cancelar fade
        if (fadeTimeout !== null) {
          clearTimeout(fadeTimeout);
          fadeTimeout = null;
        }
        onUpdateIsFading?.(false);
      }
    },
  );

  // Classe CSS para highlight
  const highlightClass = computed(() => {
    return isFading.value ? "highlight-fade-out" : "highlight";
  });

  return {
    splitText,
    isFading,
    highlightClass,
  };
}
