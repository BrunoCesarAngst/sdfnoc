import { describe, it, expect, beforeEach, vi } from 'vitest';
import { errorHandler, type HandledError, type ErrorCategory } from '@torq/ds';

describe('ErrorHandler', () => {
  beforeEach(() => {
    errorHandler.clearErrors();
  });

  describe('handleFormatError', () => {
    it('deve tratar erro de formatação corretamente', () => {
      const error = new Error('Format error');
      const handled = errorHandler.handleFormatError(error, 'number', 123);

      expect(handled.category).toBe('format');
      expect(handled.userMessage).toContain('formatar dados');
      expect(handled.technicalMessage).toContain('formatar number');
      expect(handled.originalError).toBe(error);
      expect(handled.context.action).toBe('format_number');
      expect(handled.context.metadata?.formatType).toBe('number');
      expect(handled.context.metadata?.value).toBe('123');
    });

    it('deve incluir contexto adicional quando fornecido', () => {
      const error = new Error('Format error');
      const handled = errorHandler.handleFormatError(
        error,
        'date',
        new Date(),
        {
          source: 'useTorqIntl',
          action: 'formatDate',
          metadata: { locale: 'pt-BR' },
        }
      );

      expect(handled.context.source).toBe('useTorqIntl');
      expect(handled.context.metadata?.locale).toBe('pt-BR');
    });
  });

  describe('handleValidationError', () => {
    it('deve tratar erro de validação corretamente', () => {
      const error = new Error('Validation error');
      const handled = errorHandler.handleValidationError(error, 'email', 'invalid@');

      expect(handled.category).toBe('validation');
      expect(handled.userMessage).toContain('validação no campo email');
      expect(handled.technicalMessage).toContain('validação');
      expect(handled.context.metadata?.field).toBe('email');
    });
  });

  describe('handleComponentError', () => {
    it('deve tratar erro de componente corretamente', () => {
      const error = new Error('Component error');
      const handled = errorHandler.handleComponentError(
        error,
        'TorqTreeView',
        'loadChildren'
      );

      expect(handled.category).toBe('component');
      expect(handled.userMessage).toContain('erro inesperado');
      expect(handled.technicalMessage).toContain('TorqTreeView');
      expect(handled.context.source).toBe('TorqTreeView');
      expect(handled.context.action).toBe('loadChildren');
    });
  });

  describe('handleNetworkError', () => {
    it('deve tratar erro de rede corretamente', () => {
      const error = new Error('Network error');
      const handled = errorHandler.handleNetworkError(error, 'https://api.example.com');

      expect(handled.category).toBe('network');
      expect(handled.userMessage).toContain('conexão');
      expect(handled.technicalMessage).toContain('rede');
      expect(handled.context.metadata?.url).toBe('https://api.example.com');
    });
  });

  describe('handleUnknownError', () => {
    it('deve tratar erro desconhecido corretamente', () => {
      const error = new Error('Unknown error');
      const handled = errorHandler.handleUnknownError(error);

      expect(handled.category).toBe('unknown');
      expect(handled.userMessage).toContain('erro inesperado');
      expect(handled.technicalMessage).toContain('desconhecido');
    });

    it('deve aceitar erro não-Error', () => {
      const handled = errorHandler.handleUnknownError('string error');

      expect(handled.category).toBe('unknown');
      expect(handled.originalError).toBe('string error');
    });
  });

  describe('Fila de erros', () => {
    it('deve manter fila de erros', () => {
      errorHandler.handleFormatError(new Error('Error 1'), 'number', 1);
      errorHandler.handleFormatError(new Error('Error 2'), 'number', 2);
      errorHandler.handleFormatError(new Error('Error 3'), 'number', 3);

      const errors = errorHandler.getErrors();
      expect(errors.length).toBe(3);
    });

    it('deve limpar fila de erros', () => {
      errorHandler.handleFormatError(new Error('Error 1'), 'number', 1);
      errorHandler.clearErrors();

      const errors = errorHandler.getErrors();
      expect(errors.length).toBe(0);
    });

    it('deve limitar tamanho da fila', () => {
      // Adicionar mais de 50 erros
      for (let i = 0; i < 60; i++) {
        errorHandler.handleFormatError(new Error(`Error ${i}`), 'number', i);
      }

      const errors = errorHandler.getErrors();
      expect(errors.length).toBeLessThanOrEqual(50);
    });
  });

  describe('Handler de produção', () => {
    it('deve chamar handler customizado quando configurado', () => {
      const productionHandler = vi.fn();
      errorHandler.configure(productionHandler);

      const error = new Error('Test error');
      errorHandler.handleFormatError(error, 'number', 123);

      expect(productionHandler).toHaveBeenCalledTimes(1);
      const handledError = productionHandler.mock.calls[0][0] as HandledError;
      expect(handledError.category).toBe('format');
    });

    it('deve tratar erro no handler customizado', () => {
      const productionHandler = vi.fn(() => {
        throw new Error('Handler error');
      });
      errorHandler.configure(productionHandler);

      // Não deve lançar erro
      expect(() => {
        errorHandler.handleFormatError(new Error('Test'), 'number', 123);
      }).not.toThrow();
    });
  });

  describe('Timestamp', () => {
    it('deve incluir timestamp nos erros', () => {
      const before = new Date();
      const handled = errorHandler.handleFormatError(
        new Error('Test'),
        'number',
        123
      );
      const after = new Date();

      expect(handled.timestamp).toBeInstanceOf(Date);
      expect(handled.timestamp.getTime()).toBeGreaterThanOrEqual(before.getTime());
      expect(handled.timestamp.getTime()).toBeLessThanOrEqual(after.getTime());
    });
  });
});

