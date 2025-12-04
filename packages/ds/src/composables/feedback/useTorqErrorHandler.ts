/**
 * Composable para tratamento de erros em componentes Vue
 *
 * Facilita o uso do sistema centralizado de erros em componentes
 */

import { errorHandler, type HandledError, type ErrorContext } from "@/utils/error";
import { computed, type ComputedRef } from "vue";
import { getGlobalNotifications } from "@/utils/notifications";

export interface UseTorqErrorHandlerOptions {
  componentName?: string;
  showNotifications?: boolean;
  /** Props controladas para tornar o componente stateless */
  currentError?: HandledError | null;
  errors?: readonly HandledError[];
  onUpdateCurrentError?: (value: HandledError | null) => void;
  onUpdateErrors?: (value: readonly HandledError[]) => void;
}

export interface UseTorqErrorHandlerReturn {
  currentError: ComputedRef<HandledError | null>;
  errors: ComputedRef<readonly HandledError[]>;
  handleFormatError: (error: Error | unknown, formatType: string, value: unknown) => HandledError;
  handleValidationError: (error: Error | unknown, field: string, value: unknown) => HandledError;
  handleComponentError: (error: Error | unknown, action: string) => HandledError;
  handleNetworkError: (error: Error | unknown, url?: string) => HandledError;
  handleUnknownError: (error: Error | unknown) => HandledError;
  clearError: () => void;
  clearAllErrors: () => void;
}

export function useTorqErrorHandler(
  options: UseTorqErrorHandlerOptions = {},
): UseTorqErrorHandlerReturn {
  const { componentName, showNotifications = true, onUpdateCurrentError, onUpdateErrors } = options;

  // ===== estado controlado (stateless pattern) =====
  const currentError = computed({
    get: () => options.currentError ?? null,
    set: (v) => onUpdateCurrentError?.(v),
  });

  const errors = computed({
    get: () => options.errors ?? [],
    set: (v) => onUpdateErrors?.(v),
  });

  // Sistema de notificações global (opcional)
  const notifications = showNotifications
    ? getGlobalNotifications({
        defaultDuration: 5000,
        position: "top-right",
        maxNotifications: 3,
      })
    : null;

  const createContext = (action?: string, metadata?: Record<string, unknown>): ErrorContext => ({
    source: componentName,
    action,
    metadata,
  });

  const handleFormatError = (
    error: Error | unknown,
    formatType: string,
    value: unknown,
  ): HandledError => {
    const handled = errorHandler.handleFormatError(
      error,
      formatType,
      value,
      createContext(`format_${formatType}`),
    );
    onUpdateCurrentError?.(handled);
    onUpdateErrors?.(errorHandler.getErrors());

    // Mostrar notificação se habilitado
    if (notifications) {
      notifications.warning(handled.userMessage, "Erro de Formatação", 5000);
    }

    return handled;
  };

  const handleValidationError = (
    error: Error | unknown,
    field: string,
    value: unknown,
  ): HandledError => {
    const handled = errorHandler.handleValidationError(
      error,
      field,
      value,
      createContext("validation", { field }),
    );
    onUpdateCurrentError?.(handled);
    onUpdateErrors?.(errorHandler.getErrors());

    // Mostrar notificação se habilitado
    if (notifications) {
      notifications.warning(handled.userMessage, "Erro de Validação", 5000);
    }

    return handled;
  };

  const handleComponentError = (error: Error | unknown, action: string): HandledError => {
    const handled = errorHandler.handleComponentError(
      error,
      componentName || "Unknown",
      action,
      createContext(action),
    );
    onUpdateCurrentError?.(handled);
    onUpdateErrors?.(errorHandler.getErrors());

    // Mostrar notificação se habilitado
    if (notifications) {
      notifications.error(handled.userMessage, "Erro no Componente", 6000);
    }

    return handled;
  };

  const handleNetworkError = (error: Error | unknown, url?: string): HandledError => {
    const handled = errorHandler.handleNetworkError(
      error,
      url,
      createContext("network_request", { url }),
    );
    onUpdateCurrentError?.(handled);
    onUpdateErrors?.(errorHandler.getErrors());

    // Mostrar notificação se habilitado
    if (notifications) {
      notifications.error(handled.userMessage, "Erro de Conexão", 6000);
    }

    return handled;
  };

  const handleUnknownError = (error: Error | unknown): HandledError => {
    const handled = errorHandler.handleUnknownError(error, createContext());
    onUpdateCurrentError?.(handled);
    onUpdateErrors?.(errorHandler.getErrors());

    // Mostrar notificação se habilitado
    if (notifications) {
      notifications.error(handled.userMessage, "Erro Inesperado", 6000);
    }

    return handled;
  };

  const clearError = (): void => {
    onUpdateCurrentError?.(null);
  };

  const clearAllErrors = (): void => {
    errorHandler.clearErrors();
    onUpdateCurrentError?.(null);
    onUpdateErrors?.([]);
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
