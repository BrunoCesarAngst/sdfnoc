/**
 * Sistema de logging condicional para o Design System
 *
 * Este sistema:
 * - Mostra logs apenas em desenvolvimento (NODE_ENV !== 'production')
 * - Em produção, pode ser integrado com serviços de monitoramento
 * - Fornece diferentes níveis de log (debug, info, warn, error)
 */

type LogLevel = "debug" | "info" | "warn" | "error";

interface LoggerConfig {
  /** Se os logs devem ser exibidos (padrão: apenas em desenvolvimento) */
  enabled: boolean;
  /** Nível mínimo de log a ser exibido */
  minLevel: LogLevel;
  /** Callback customizado para produção (ex: enviar para Sentry) */
  productionHandler?: (level: LogLevel, message: string, ...args: unknown[]) => void;
}

/** Callback para subscribers de logs */
type LogSubscriber = (level: LogLevel, message: string, ...args: unknown[]) => void;

interface BufferedLog {
  level: LogLevel;
  message: string;
  args: unknown[];
  timestamp: Date;
}

class Logger {
  private config: LoggerConfig;
  private subscribers: Set<LogSubscriber> = new Set();
  private logBuffer: BufferedLog[] = [];
  private maxBufferSize = 1000; // Limitar buffer para não consumir muita memória

  constructor() {
    // Verificar ambiente de forma segura (funciona em Node e browser)
    const isDevelopment = (() => {
      try {
        // Node.js - usar type assertion para evitar erro de tipo

        const nodeProcess =
          typeof (globalThis as any).process !== "undefined"
            ? ((globalThis as any).process as { env?: { NODE_ENV?: string } })
            : null;
        if (nodeProcess?.env?.NODE_ENV) {
          return nodeProcess.env.NODE_ENV !== "production";
        }
        // Vite/Browser
        if (typeof import.meta !== "undefined" && import.meta.env) {
          return import.meta.env.MODE !== "production";
        }
        // Fallback: assumir desenvolvimento se não conseguir determinar
        return true;
      } catch {
        return true;
      }
    })();

    this.config = {
      enabled: isDevelopment,
      minLevel: "debug",
    };
  }

  /**
   * Configura o logger
   */
  configure(config: Partial<LoggerConfig>): void {
    this.config = { ...this.config, ...config };
  }

  /**
   * Inscreve um callback para receber todos os logs
   * Útil para interfaces visuais de debug
   * @param callback Função que será chamada para cada log
   * @param replayBuffer Se true, repassa todos os logs do buffer histórico
   */
  subscribe(callback: LogSubscriber, replayBuffer = true): () => void {
    this.subscribers.add(callback);

    // Repassar logs do buffer se solicitado
    if (replayBuffer && this.logBuffer.length > 0) {
      // Usar setTimeout para não bloquear a UI
      setTimeout(() => {
        this.logBuffer.forEach((bufferedLog) => {
          try {
            callback(bufferedLog.level, bufferedLog.message, ...bufferedLog.args);
          } catch (error) {
            console.error("Erro ao repassar log do buffer:", error);
          }
        });
      }, 0);
    }

    // Retorna função para desinscrever
    return () => {
      this.subscribers.delete(callback);
    };
  }

  /**
   * Adiciona log ao buffer histórico
   */
  private addToBuffer(level: LogLevel, message: string, ...args: unknown[]): void {
    // Limitar tamanho do buffer
    if (this.logBuffer.length >= this.maxBufferSize) {
      this.logBuffer.shift(); // Remove o mais antigo
    }

    this.logBuffer.push({
      level,
      message,
      args,
      timestamp: new Date(),
    });
  }

  /**
   * Notifica todos os subscribers sobre um log
   */
  private notifySubscribers(level: LogLevel, message: string, ...args: unknown[]): void {
    // Adicionar ao buffer primeiro
    this.addToBuffer(level, message, ...args);

    // Notificar subscribers
    this.subscribers.forEach((callback) => {
      try {
        callback(level, message, ...args);
      } catch (error) {
        // Não quebrar se um subscriber falhar
        console.error("Erro em subscriber de log:", error);
      }
    });
  }

  /**
   * Verifica se um nível de log deve ser exibido no console
   */
  private shouldLog(level: LogLevel): boolean {
    // Se desabilitado, nunca loga no console
    if (!this.config.enabled) {
      return false;
    }

    const levels: LogLevel[] = ["debug", "info", "warn", "error"];
    const minIndex = levels.indexOf(this.config.minLevel);
    const currentIndex = levels.indexOf(level);
    return currentIndex >= minIndex;
  }

  /**
   * Log de debug (mais detalhado)
   */
  debug(message: string, ...args: unknown[]): void {
    // Notifica subscribers primeiro (sempre, independente de enabled)
    this.notifySubscribers("debug", message, ...args);

    if (this.shouldLog("debug")) {
      console.debug(`[TorqDS Debug] ${message}`, ...args);
    }
    // Sempre chama handler de produção se configurado, mesmo quando enabled=false
    if (this.config.productionHandler && !this.config.enabled) {
      this.config.productionHandler("debug", message, ...args);
    }
  }

  /**
   * Log de informação
   */
  info(message: string, ...args: unknown[]): void {
    // Notifica subscribers primeiro (sempre, independente de enabled)
    this.notifySubscribers("info", message, ...args);

    if (this.shouldLog("info")) {
      console.info(`[TorqDS Info] ${message}`, ...args);
    }
    // Sempre chama handler de produção se configurado, mesmo quando enabled=false
    if (this.config.productionHandler && !this.config.enabled) {
      this.config.productionHandler("info", message, ...args);
    }
  }

  /**
   * Log de aviso
   */
  warn(message: string, ...args: unknown[]): void {
    // Notifica subscribers primeiro (sempre, independente de enabled)
    this.notifySubscribers("warn", message, ...args);

    if (this.shouldLog("warn")) {
      console.warn(`[TorqDS Warn] ${message}`, ...args);
    }
    // Sempre chama handler de produção se configurado, mesmo quando enabled=false
    if (this.config.productionHandler && !this.config.enabled) {
      this.config.productionHandler("warn", message, ...args);
    }
  }

  /**
   * Log de erro
   */
  error(message: string, error?: Error | unknown, ...args: unknown[]): void {
    // Notifica subscribers primeiro (sempre, independente de enabled)
    this.notifySubscribers("error", message, error, ...args);

    if (this.shouldLog("error")) {
      if (error instanceof Error) {
        console.error(`[TorqDS Error] ${message}`, error, ...args);
      } else {
        console.error(`[TorqDS Error] ${message}`, error, ...args);
      }
    }
    // Sempre chama handler de produção se configurado, mesmo quando enabled=false
    if (this.config.productionHandler && !this.config.enabled) {
      this.config.productionHandler("error", message, error, ...args);
    }
  }
}

// Instância singleton exportada
export const logger = new Logger();

// Exportar tipos
export type { LogLevel, LoggerConfig };
