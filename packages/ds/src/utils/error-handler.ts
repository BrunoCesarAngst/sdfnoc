/**
 * Sistema centralizado de tratamento de erros
 *
 * Este sistema:
 * - Captura e categoriza erros
 * - Fornece mensagens amigáveis ao usuário
 * - Pode integrar com serviços de monitoramento (Sentry, LogRocket, etc.)
 * - Mantém contexto sobre onde o erro ocorreu
 */

import { logger } from './logger';

export type ErrorCategory =
  | 'validation'
  | 'network'
  | 'format'
  | 'component'
  | 'unknown';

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
   * Configura o handler de produção
   */
  configure(handler: (error: HandledError) => void): void {
    this.productionHandler = handler;
  }

  /**
   * Trata um erro de formatação (i18n, números, datas, etc.)
   */
  handleFormatError(
    error: Error | unknown,
    formatType: string,
    value: unknown,
    context?: ErrorContext
  ): HandledError {
    const handledError: HandledError = {
      category: 'format',
      userMessage: 'Erro ao formatar dados. Tente novamente.',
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
   * Trata um erro de validação
   */
  handleValidationError(
    error: Error | unknown,
    field: string,
    value: unknown,
    context?: ErrorContext
  ): HandledError {
    const handledError: HandledError = {
      category: 'validation',
      userMessage: `Erro de validação no campo ${field}.`,
      technicalMessage: `Erro de validação: ${this.getErrorMessage(error)}`,
      originalError: error,
      context: {
        ...context,
        action: 'validation',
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
   * Trata um erro de componente
   */
  handleComponentError(
    error: Error | unknown,
    componentName: string,
    action: string,
    context?: ErrorContext
  ): HandledError {
    const handledError: HandledError = {
      category: 'component',
      userMessage: 'Ocorreu um erro inesperado. Tente recarregar a página.',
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
   * Trata um erro de rede
   */
  handleNetworkError(
    error: Error | unknown,
    url?: string,
    context?: ErrorContext
  ): HandledError {
    const handledError: HandledError = {
      category: 'network',
      userMessage: 'Erro de conexão. Verifique sua internet e tente novamente.',
      technicalMessage: `Erro de rede: ${this.getErrorMessage(error)}`,
      originalError: error,
      context: {
        ...context,
        action: 'network_request',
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
   * Trata um erro genérico
   */
  handleUnknownError(
    error: Error | unknown,
    context?: ErrorContext
  ): HandledError {
    const handledError: HandledError = {
      category: 'unknown',
      userMessage: 'Ocorreu um erro inesperado.',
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
    logger.error(
      error.technicalMessage,
      error.originalError,
      error.context
    );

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
        logger.error('Erro ao processar handler de produção', handlerError);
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
    if (typeof error === 'string') {
      return error;
    }
    return 'Erro desconhecido';
  }

  /**
   * Obtém todos os erros da fila
   */
  getErrors(): readonly HandledError[] {
    return [...this.errorQueue];
  }

  /**
   * Limpa a fila de erros
   */
  clearErrors(): void {
    this.errorQueue = [];
  }
}

// Instância singleton exportada
export const errorHandler = new ErrorHandler();

// Tipos já exportados acima como interfaces

