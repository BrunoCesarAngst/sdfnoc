/**
 * Sistema centralizado de tratamento de erros
 *
 * Este sistema:
 * - Captura e categoriza erros
 * - Fornece mensagens amigáveis ao usuário
 * - Pode integrar com serviços de monitoramento (Sentry, LogRocket, etc.)
 * - Mantém contexto sobre onde o erro ocorreu
 */

import { logger } from "./logger";

export type ErrorCategory = "validation" | "network" | "format" | "component" | "unknown";

export interface ErrorContext {
  /** Componente ou função onde o erro ocorreu */
  source?: string;
  /** Ação que estava sendo executada */
  action?: string;
  /** Dados adicionais sobre o contexto */
  metadata?: Record<string, unknown>;
}

export interface HandledError {
  /** Categoria do erro */
  category: ErrorCategory;
  /** Mensagem amigável para o usuário */
  userMessage: string;
  /** Mensagem técnica para desenvolvedores */
  technicalMessage: string;
  /** Erro original */
  originalError: Error | unknown;
  /** Contexto do erro */
  context: ErrorContext;
  /** Timestamp do erro */
  timestamp: Date;
}

class ErrorHandler {
  private errorQueue: HandledError[] = [];
  private maxQueueSize = 50;

  /** Callback customizado para produção (ex: enviar para Sentry) */
  private productionHandler?: (error: HandledError) => void;

  /**
   * Configura o handler de produção para envio de erros a serviços externos.
   * Útil para integração com Sentry, LogRocket ou outros serviços de monitoramento.
   *
   * @param handler - Função que será chamada para cada erro processado em produção
   *
   * @example
   * ```ts
   * errorHandler.configure((error) => {
   *   Sentry.captureException(error.originalError, {
   *     extra: error.context
   *   });
   * });
   * ```
   */
  configure(handler: (error: HandledError) => void): void {
    this.productionHandler = handler;
  }

  /**
   * Trata um erro de formatação (i18n, números, datas, etc.).
   *
   * @param error - Erro original que ocorreu
   * @param formatType - Tipo de formatação que estava sendo aplicada (ex: "date", "number", "currency")
   * @param value - Valor que estava sendo formatado
   * @param context - Contexto adicional sobre onde o erro ocorreu
   * @returns Objeto HandledError com informações sobre o erro tratado
   *
   * @example
   * ```ts
   * try {
   *   formatDate(invalidDate);
   * } catch (error) {
   *   errorHandler.handleFormatError(error, "date", invalidDate, {
   *     source: "DateField",
   *     action: "format_date"
   *   });
   * }
   * ```
   */
  handleFormatError(
    error: Error | unknown,
    formatType: string,
    value: unknown,
    context?: ErrorContext,
  ): HandledError {
    const handledError: HandledError = {
      category: "format",
      userMessage: "Erro ao formatar dados. Tente novamente.",
      technicalMessage: `Erro ao formatar ${formatType}: ${this.getErrorMessage(error)}`,
      originalError: error,
      context: {
        ...context,
        action: `format_${formatType}`,
        metadata: {
          ...context?.metadata,
          formatType,
          value: String(value),
        },
      },
      timestamp: new Date(),
    };

    this.processError(handledError);
    return handledError;
  }

  /**
   * Trata um erro de validação de campo.
   *
   * @param error - Erro original que ocorreu
   * @param field - Nome do campo que falhou na validação
   * @param value - Valor que falhou na validação
   * @param context - Contexto adicional sobre onde o erro ocorreu
   * @returns Objeto HandledError com informações sobre o erro tratado
   *
   * @example
   * ```ts
   * try {
   *   validateEmail(email);
   * } catch (error) {
   *   errorHandler.handleValidationError(error, "email", email, {
   *     source: "EmailField"
   *   });
   * }
   * ```
   */
  handleValidationError(
    error: Error | unknown,
    field: string,
    value: unknown,
    context?: ErrorContext,
  ): HandledError {
    const handledError: HandledError = {
      category: "validation",
      userMessage: `Erro de validação no campo ${field}.`,
      technicalMessage: `Erro de validação: ${this.getErrorMessage(error)}`,
      originalError: error,
      context: {
        ...context,
        action: "validation",
        metadata: {
          ...context?.metadata,
          field,
          value: String(value),
        },
      },
      timestamp: new Date(),
    };

    this.processError(handledError);
    return handledError;
  }

  /**
   * Trata um erro ocorrido em um componente Vue.
   *
   * @param error - Erro original que ocorreu
   * @param componentName - Nome do componente onde o erro ocorreu
   * @param action - Ação que estava sendo executada quando o erro ocorreu
   * @param context - Contexto adicional sobre onde o erro ocorreu
   * @returns Objeto HandledError com informações sobre o erro tratado
   *
   * @example
   * ```ts
   * try {
   *   await loadData();
   * } catch (error) {
   *   errorHandler.handleComponentError(error, "TorqDataTable", "load_data", {
   *     metadata: { tableId: "users-table" }
   *   });
   * }
   * ```
   */
  handleComponentError(
    error: Error | unknown,
    componentName: string,
    action: string,
    context?: ErrorContext,
  ): HandledError {
    const handledError: HandledError = {
      category: "component",
      userMessage: "Ocorreu um erro inesperado. Tente recarregar a página.",
      technicalMessage: `Erro no componente ${componentName}: ${this.getErrorMessage(error)}`,
      originalError: error,
      context: {
        ...context,
        source: componentName,
        action,
      },
      timestamp: new Date(),
    };

    this.processError(handledError);
    return handledError;
  }

  /**
   * Trata um erro de rede (requisições HTTP, timeouts, etc.).
   *
   * @param error - Erro original que ocorreu
   * @param url - URL da requisição que falhou (opcional)
   * @param context - Contexto adicional sobre onde o erro ocorreu
   * @returns Objeto HandledError com informações sobre o erro tratado
   *
   * @example
   * ```ts
   * try {
   *   await fetch("/api/users");
   * } catch (error) {
   *   errorHandler.handleNetworkError(error, "/api/users", {
   *     source: "UserService",
   *     action: "fetch_users"
   *   });
   * }
   * ```
   */
  handleNetworkError(error: Error | unknown, url?: string, context?: ErrorContext): HandledError {
    const handledError: HandledError = {
      category: "network",
      userMessage: "Erro de conexão. Verifique sua internet e tente novamente.",
      technicalMessage: `Erro de rede: ${this.getErrorMessage(error)}`,
      originalError: error,
      context: {
        ...context,
        action: "network_request",
        metadata: {
          ...context?.metadata,
          url,
        },
      },
      timestamp: new Date(),
    };

    this.processError(handledError);
    return handledError;
  }

  /**
   * Trata um erro genérico que não se encaixa em outras categorias.
   *
   * @param error - Erro original que ocorreu
   * @param context - Contexto adicional sobre onde o erro ocorreu
   * @returns Objeto HandledError com informações sobre o erro tratado
   *
   * @example
   * ```ts
   * try {
   *   processData();
   * } catch (error) {
   *   errorHandler.handleUnknownError(error, {
   *     source: "DataProcessor",
   *     action: "process"
   *   });
   * }
   * ```
   */
  handleUnknownError(error: Error | unknown, context?: ErrorContext): HandledError {
    const handledError: HandledError = {
      category: "unknown",
      userMessage: "Ocorreu um erro inesperado.",
      technicalMessage: `Erro desconhecido: ${this.getErrorMessage(error)}`,
      originalError: error,
      context: context || {},
      timestamp: new Date(),
    };

    this.processError(handledError);
    return handledError;
  }

  /**
   * Processa o erro (log e handler de produção)
   */
  private processError(error: HandledError): void {
    // Log em desenvolvimento
    logger.error(error.technicalMessage, error.originalError, error.context);

    // Adicionar à fila
    this.errorQueue.push(error);
    if (this.errorQueue.length > this.maxQueueSize) {
      this.errorQueue.shift();
    }

    // Handler de produção (ex: enviar para Sentry)
    if (this.productionHandler) {
      try {
        this.productionHandler(error);
      } catch (handlerError) {
        logger.error("Erro ao processar handler de produção", handlerError);
      }
    }
  }

  /**
   * Obtém mensagem de erro de forma segura
   */
  private getErrorMessage(error: Error | unknown): string {
    if (error instanceof Error) {
      return error.message;
    }
    if (typeof error === "string") {
      return error;
    }
    return "Erro desconhecido";
  }

  /**
   * Obtém todos os erros da fila de erros.
   * A fila mantém os últimos 50 erros processados.
   *
   * @returns Array imutável com todos os erros na fila
   *
   * @example
   * ```ts
   * const errors = errorHandler.getErrors();
   * console.log(`Total de erros: ${errors.length}`);
   * ```
   */
  getErrors(): readonly HandledError[] {
    return [...this.errorQueue];
  }

  /**
   * Limpa a fila de erros.
   * Útil para resetar o estado após processar os erros ou em testes.
   *
   * @example
   * ```ts
   * errorHandler.clearErrors();
   * ```
   */
  clearErrors(): void {
    this.errorQueue = [];
  }

  /**
   * Método genérico para tratar qualquer erro, tentando categorizá-lo automaticamente.
   * Analisa a mensagem do erro para determinar a categoria apropriada.
   *
   * @param error - Erro original que ocorreu
   * @param context - Contexto adicional sobre onde o erro ocorreu
   * @returns Objeto HandledError com informações sobre o erro tratado
   *
   * @example
   * ```ts
   * try {
   *   await apiCall();
   * } catch (error) {
   *   errorHandler.handle(error, {
   *     source: "ApiService",
   *     action: "api_call"
   *   });
   * }
   * ```
   */
  handle(error: Error | unknown, context?: ErrorContext): HandledError {
    if (error instanceof Error) {
      // Tentar categorizar baseado na mensagem ou tipo
      if (error.message.includes("network") || error.message.includes("fetch")) {
        return this.handleNetworkError(error, undefined, context);
      }
      if (error.message.includes("validation") || error.message.includes("invalid")) {
        return this.handleValidationError(error, "unknown", undefined, context);
      }
    }
    return this.handleUnknownError(error, context);
  }
}

// Instância singleton exportada
export const errorHandler = new ErrorHandler();
