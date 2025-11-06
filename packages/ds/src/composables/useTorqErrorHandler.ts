/**
 * Composable para tratamento de erros em componentes Vue
 *
 * Facilita o uso do sistema centralizado de erros em componentes
 */

import { errorHandler, type HandledError, type ErrorContext } from '../utils/error-handler';
import { ref, type Ref } from 'vue';
import { getGlobalNotifications } from '../utils/notifications-global';

export interface UseTorqErrorHandlerOptions {
  /** Nome do componente (para contexto) */
  componentName?: string;
  /** Se deve mostrar notificações visuais */
  showNotifications?: boolean;
}

export interface UseTorqErrorHandlerReturn {
  /** Erro atual (se houver) */
  currentError: Ref<HandledError | null>;
  /** Histórico de erros */
  errors: Ref<readonly HandledError[]>;
  /** Trata erro de formatação */
  handleFormatError: (
    error: Error | unknown,
    formatType: string,
    value: unknown
  ) => HandledError;
  /** Trata erro de validação */
  handleValidationError: (
    error: Error | unknown,
    field: string,
    value: unknown
  ) => HandledError;
  /** Trata erro de componente */
  handleComponentError: (
    error: Error | unknown,
    action: string
  ) => HandledError;
  /** Trata erro de rede */
  handleNetworkError: (
    error: Error | unknown,
    url?: string
  ) => HandledError;
  /** Trata erro genérico */
  handleUnknownError: (error: Error | unknown) => HandledError;
  /** Limpa o erro atual */
  clearError: () => void;
  /** Limpa todos os erros */
  clearAllErrors: () => void;
}

export function useTorqErrorHandler(
  options: UseTorqErrorHandlerOptions = {}
): UseTorqErrorHandlerReturn {
  const { componentName, showNotifications = true } = options;

  const currentError = ref<HandledError | null>(null);
  const errors = ref<readonly HandledError[]>([]);

  // Sistema de notificações global (opcional)
  const notifications = showNotifications ? getGlobalNotifications({
    defaultDuration: 5000,
    position: 'top-right',
    maxNotifications: 3,
  }) : null;

  const createContext = (action?: string, metadata?: Record<string, unknown>): ErrorContext => ({
    source: componentName,
    action,
    metadata,
  });

  const handleFormatError = (
    error: Error | unknown,
    formatType: string,
    value: unknown
  ): HandledError => {
    const handled = errorHandler.handleFormatError(
      error,
      formatType,
      value,
      createContext(`format_${formatType}`)
    );
    currentError.value = handled;
    errors.value = errorHandler.getErrors();

    // Mostrar notificação se habilitado
    if (notifications) {
      notifications.warning(
        handled.userMessage,
        'Erro de Formatação',
        5000
      );
    }

    return handled;
  };

  const handleValidationError = (
    error: Error | unknown,
    field: string,
    value: unknown
  ): HandledError => {
    const handled = errorHandler.handleValidationError(
      error,
      field,
      value,
      createContext('validation', { field })
    );
    currentError.value = handled;
    errors.value = errorHandler.getErrors();

    // Mostrar notificação se habilitado
    if (notifications) {
      notifications.warning(
        handled.userMessage,
        'Erro de Validação',
        5000
      );
    }

    return handled;
  };

  const handleComponentError = (
    error: Error | unknown,
    action: string
  ): HandledError => {
    const handled = errorHandler.handleComponentError(
      error,
      componentName || 'Unknown',
      action,
      createContext(action)
    );
    currentError.value = handled;
    errors.value = errorHandler.getErrors();

    // Mostrar notificação se habilitado
    if (notifications) {
      notifications.error(
        handled.userMessage,
        'Erro no Componente',
        6000
      );
    }

    return handled;
  };

  const handleNetworkError = (
    error: Error | unknown,
    url?: string
  ): HandledError => {
    const handled = errorHandler.handleNetworkError(
      error,
      url,
      createContext('network_request', { url })
    );
    currentError.value = handled;
    errors.value = errorHandler.getErrors();

    // Mostrar notificação se habilitado
    if (notifications) {
      notifications.error(
        handled.userMessage,
        'Erro de Conexão',
        6000
      );
    }

    return handled;
  };

  const handleUnknownError = (error: Error | unknown): HandledError => {
    const handled = errorHandler.handleUnknownError(
      error,
      createContext()
    );
    currentError.value = handled;
    errors.value = errorHandler.getErrors();

    // Mostrar notificação se habilitado
    if (notifications) {
      notifications.error(
        handled.userMessage,
        'Erro Inesperado',
        6000
      );
    }

    return handled;
  };

  const clearError = (): void => {
    currentError.value = null;
  };

  const clearAllErrors = (): void => {
    errorHandler.clearErrors();
    currentError.value = null;
    errors.value = [];
  };

  return {
    currentError,
    errors,
    handleFormatError,
    handleValidationError,
    handleComponentError,
    handleNetworkError,
    handleUnknownError,
    clearError,
    clearAllErrors,
  };
}

