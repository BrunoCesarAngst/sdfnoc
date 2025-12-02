import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { logger, type LoggerConfig } from "@torq/ds";

describe("Logger", () => {
  let originalEnv: string | undefined;
  let consoleDebugSpy: ReturnType<typeof vi.spyOn>;
  let consoleInfoSpy: ReturnType<typeof vi.spyOn>;
  let consoleWarnSpy: ReturnType<typeof vi.spyOn>;
  let consoleErrorSpy: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    // Salvar e limpar spies
    originalEnv = process.env.NODE_ENV;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    consoleDebugSpy = vi.spyOn(console, "debug" as any).mockImplementation(() => {});
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    consoleInfoSpy = vi.spyOn(console, "info" as any).mockImplementation(() => {});
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    consoleWarnSpy = vi.spyOn(console, "warn" as any).mockImplementation(() => {});
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    consoleErrorSpy = vi.spyOn(console, "error" as any).mockImplementation(() => {});
  });

  afterEach(() => {
    // Restaurar
    if (originalEnv !== undefined) {
      process.env.NODE_ENV = originalEnv;
    }
    consoleDebugSpy.mockRestore();
    consoleInfoSpy.mockRestore();
    consoleWarnSpy.mockRestore();
    consoleErrorSpy.mockRestore();
    // Resetar configuração do logger
    logger.configure({
      enabled: true,
      minLevel: "debug",
    });
  });

  describe("Configuração", () => {
    it("deve configurar o logger corretamente", () => {
      const config: Partial<LoggerConfig> = {
        enabled: true,
        minLevel: "warn",
      };
      logger.configure(config);
      expect(logger).toBeDefined();
    });

    it("deve permitir desabilitar logs", () => {
      logger.configure({ enabled: false });
      logger.debug("test");
      logger.info("test");
      logger.warn("test");
      logger.error("test");

      expect(consoleDebugSpy).not.toHaveBeenCalled();
      expect(consoleInfoSpy).not.toHaveBeenCalled();
      expect(consoleWarnSpy).not.toHaveBeenCalled();
      expect(consoleErrorSpy).not.toHaveBeenCalled();
    });

    it("deve respeitar o nível mínimo de log", () => {
      logger.configure({ minLevel: "warn" });
      logger.debug("debug message");
      logger.info("info message");
      logger.warn("warn message");
      logger.error("error message");

      expect(consoleDebugSpy).not.toHaveBeenCalled();
      expect(consoleInfoSpy).not.toHaveBeenCalled();
      expect(consoleWarnSpy).toHaveBeenCalled();
      expect(consoleErrorSpy).toHaveBeenCalled();
    });
  });

  describe("Níveis de log", () => {
    beforeEach(() => {
      logger.configure({ enabled: true, minLevel: "debug" });
    });

    it("deve logar mensagens de debug", () => {
      logger.debug("Debug message", { data: "test" });
      expect(consoleDebugSpy).toHaveBeenCalledWith(
        expect.stringContaining("[TorqDS Debug] Debug message"),
        { data: "test" },
      );
    });

    it("deve logar mensagens de info", () => {
      logger.info("Info message", { data: "test" });
      expect(consoleInfoSpy).toHaveBeenCalledWith(
        expect.stringContaining("[TorqDS Info] Info message"),
        { data: "test" },
      );
    });

    it("deve logar mensagens de warn", () => {
      logger.warn("Warn message", { data: "test" });
      expect(consoleWarnSpy).toHaveBeenCalledWith(
        expect.stringContaining("[TorqDS Warn] Warn message"),
        { data: "test" },
      );
    });

    it("deve logar mensagens de error com Error object", () => {
      const error = new Error("Test error");
      logger.error("Error message", error, { data: "test" });
      expect(consoleErrorSpy).toHaveBeenCalledWith(
        expect.stringContaining("[TorqDS Error] Error message"),
        error,
        { data: "test" },
      );
    });

    it("deve logar mensagens de error sem Error object", () => {
      logger.error("Error message", "string error", { data: "test" });
      expect(consoleErrorSpy).toHaveBeenCalledWith(
        expect.stringContaining("[TorqDS Error] Error message"),
        "string error",
        { data: "test" },
      );
    });
  });

  describe("Handler de produção", () => {
    it("deve chamar handler customizado quando desabilitado", () => {
      const productionHandler = vi.fn();
      logger.configure({
        enabled: false,
        productionHandler,
      });

      logger.debug("test");
      logger.info("test");
      logger.warn("test");
      logger.error("test");

      expect(productionHandler).toHaveBeenCalledTimes(4);
      expect(productionHandler).toHaveBeenCalledWith("debug", "test");
      expect(productionHandler).toHaveBeenCalledWith("info", "test");
      expect(productionHandler).toHaveBeenCalledWith("warn", "test");
      expect(productionHandler).toHaveBeenCalledWith("error", "test", undefined);
    });

    it("não deve chamar console quando handler customizado está configurado", () => {
      const productionHandler = vi.fn();
      logger.configure({
        enabled: false,
        productionHandler,
      });

      logger.debug("test");
      expect(consoleDebugSpy).not.toHaveBeenCalled();
      expect(productionHandler).toHaveBeenCalled();
    });
  });
});
