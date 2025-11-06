/**
 * Sistema de logging condicional para o Design System
 *
 * Este sistema:
 * - Mostra logs apenas em desenvolvimento (NODE_ENV !== 'production')
 * - Em produção, pode ser integrado com serviços de monitoramento
 * - Fornece diferentes níveis de log (debug, info, warn, error)
 */

type LogLevel = 'debug' | 'info' | 'warn' | 'error';

interface LoggerConfig {
  /** Se os logs devem ser exibidos (padrão: apenas em desenvolvimento) */
  enabled: boolean;
  /** Nível mínimo de log a ser exibido */
  minLevel: LogLevel;
  /** Callback customizado para produção (ex: enviar para Sentry) */
  productionHandler?: (level: LogLevel, message: string, ...args: unknown[]) => void;
}

class Logger {
  private config: LoggerConfig;

  constructor() {
    // Verificar ambiente de forma segura (funciona em Node e browser)
    const isDevelopment = (() => {
      try {
        // Node.js - usar type assertion para evitar erro de tipo
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const nodeProcess = typeof (globalThis as any).process !== 'undefined'
          ? (globalThis as any).process as { env?: { NODE_ENV?: string } }
          : null;
        if (nodeProcess?.env?.NODE_ENV) {
          return nodeProcess.env.NODE_ENV !== 'production';
        }
        // Vite/Browser
        if (typeof import.meta !== 'undefined' && import.meta.env) {
          return import.meta.env.MODE !== 'production';
        }
        // Fallback: assumir desenvolvimento se não conseguir determinar
        return true;
      } catch {
        return true;
      }
    })();

    this.config = {
      enabled: isDevelopment,
      minLevel: 'debug',
    };
  }

  /**
   * Configura o logger
   */
  configure(config: Partial<LoggerConfig>): void {
    this.config = { ...this.config, ...config };
  }

  /**
   * Verifica se um nível de log deve ser exibido no console
   */
  private shouldLog(level: LogLevel): boolean {
    // Se desabilitado, nunca loga no console
    if (!this.config.enabled) {
      return false;
    }

    const levels: LogLevel[] = ['debug', 'info', 'warn', 'error'];
    const minIndex = levels.indexOf(this.config.minLevel);
    const currentIndex = levels.indexOf(level);
    return currentIndex >= minIndex;
  }

  /**
   * Log de debug (mais detalhado)
   */
  debug(message: string, ...args: unknown[]): void {
    if (this.shouldLog('debug')) {
      console.debug(`[TorqDS Debug] ${message}`, ...args);
    }
    // Sempre chama handler de produção se configurado, mesmo quando enabled=false
    if (this.config.productionHandler && !this.config.enabled) {
      this.config.productionHandler('debug', message, ...args);
    }
  }

  /**
   * Log de informação
   */
  info(message: string, ...args: unknown[]): void {
    if (this.shouldLog('info')) {
      console.info(`[TorqDS Info] ${message}`, ...args);
    }
    // Sempre chama handler de produção se configurado, mesmo quando enabled=false
    if (this.config.productionHandler && !this.config.enabled) {
      this.config.productionHandler('info', message, ...args);
    }
  }

  /**
   * Log de aviso
   */
  warn(message: string, ...args: unknown[]): void {
    if (this.shouldLog('warn')) {
      console.warn(`[TorqDS Warn] ${message}`, ...args);
    }
    // Sempre chama handler de produção se configurado, mesmo quando enabled=false
    if (this.config.productionHandler && !this.config.enabled) {
      this.config.productionHandler('warn', message, ...args);
    }
  }

  /**
   * Log de erro
   */
  error(message: string, error?: Error | unknown, ...args: unknown[]): void {
    if (this.shouldLog('error')) {
      if (error instanceof Error) {
        console.error(`[TorqDS Error] ${message}`, error, ...args);
      } else {
        console.error(`[TorqDS Error] ${message}`, error, ...args);
      }
    }
    // Sempre chama handler de produção se configurado, mesmo quando enabled=false
    if (this.config.productionHandler && !this.config.enabled) {
      this.config.productionHandler('error', message, error, ...args);
    }
  }
}

// Instância singleton exportada
export const logger = new Logger();

// Exportar tipos
export type { LogLevel, LoggerConfig };

