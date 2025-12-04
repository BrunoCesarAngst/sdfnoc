import type { TorqTreeItem } from "@/composables/data-display/useTorqTreeView";

export interface UseTorqTreeValidationOptions {
  /** Callback antes de ativar nó (retorna false para cancelar) */
  onBeforeActivate?: (item: TorqTreeItem) => boolean | Promise<boolean>;
  /** Tipos permitidos para ativação */
  allowedTypes?: string[];
  /** Validador de estado do nó */
  validateNodeState?: (item: TorqTreeItem) => { valid: boolean; message?: string };
}

export interface UseTorqTreeValidationReturn {
  /** Verifica se pode ativar o nó */
  canActivate: (item: TorqTreeItem) => Promise<boolean>;
  /** Valida se o tipo é permitido */
  validateType: (item: TorqTreeItem) => boolean;
  /** Valida estado do nó */
  validateState: (item: TorqTreeItem) => { valid: boolean; message?: string };
}

/**
 * Composable para validação de nós em TreeView
 * Gerencia validações antes de ativar nós, tipos permitidos e estados
 */
export function useTorqTreeValidation(
  options: UseTorqTreeValidationOptions,
): UseTorqTreeValidationReturn {
  const { onBeforeActivate, allowedTypes, validateNodeState } = options;

  /**
   * Verifica se pode ativar o nó
   * Suporta validação assíncrona
   */
  async function canActivate(item: TorqTreeItem): Promise<boolean> {
    if (!onBeforeActivate) {
      return true;
    }

    try {
      const result = onBeforeActivate(item);
      return result instanceof Promise ? await result : result;
    } catch (error) {
      console.error("Erro na validação onBeforeActivate:", error);
      return false;
    }
  }

  /**
   * Valida se o tipo do item é permitido
   */
  function validateType(item: TorqTreeItem): boolean {
    if (!allowedTypes || allowedTypes.length === 0) {
      return true;
    }

    // Assumir que o item tem uma propriedade 'tipo' ou 'type'
    const itemType = (item.tipo || item.type || "") as string;

    return allowedTypes.includes(itemType);
  }

  /**
   * Valida estado do nó
   */
  function validateState(item: TorqTreeItem): { valid: boolean; message?: string } {
    if (!validateNodeState) {
      return { valid: true };
    }

    try {
      return validateNodeState(item);
    } catch (error) {
      console.error("Erro na validação de estado:", error);
      return {
        valid: false,
        message: error instanceof Error ? error.message : "Erro na validação",
      };
    }
  }

  return {
    canActivate,
    validateType,
    validateState,
  };
}
